# Facts for "A noisy binary channel: total probability, and turning a condition round"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- a channel that sometimes flips a 0 or a 1. chance that a 1 arrives, by the law of total probability. chance that a received 1 was sent as a 1, by turning a conditional probability round

## Links (full addresses, use each once or more)
- precision: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- confusion matrix, recall: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- sample space, complement: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- complement rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent events, the product test: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- conditional probability, reduced sample space, complement rule inside a condition, the blood test: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- multiplication rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- recall and precision as one cell over two totals: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- tree diagram, first drawn. spam features: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- law of total probability, partition: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- Bayes' theorem, general statement and proof: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/

## What other pages rely on, keep
- the numbers 0.4, 0.95, 0.90, 0.1, 0.44, 0.864, and the names part (a) and part (b)
- the bar notation $\bar{A}$ for the complement, explained here (another post links here for it)
- the leaves 0.38 and 0.06, 0.38 as a share of 0.44
- recall and precision as a condition turned round, one cell over two totals

## What problem this solves
- a classifier as a noisy channel: true class goes in, predicted class comes out, some come out flipped
- two questions: how often it says "positive". how likely a case it calls positive is to be positive, which is its precision (link)
- both answered exactly on the simplest channel, only 0s and 1s
- three tools, all from this week:
  - $P(B \mid A)$, "B given A", chance of $B$ once $A$ is known to have happened, $\frac{P(A \cap B)}{P(A)}$, needs $P(A) > 0$ (link: conditional probability)
  - $P(A \cap B) = P(B \mid A)\,P(A)$ (link: multiplication rule)
  - law of total probability: adds such products over a partition, events that cut the sample space $S$ into pieces with no gaps and no overlaps (link)

## The channel. Figure `channel`
- **binary channel**: a link that carries only two signals, 0 and 1. noise on the way can turn either into the other. example: a bit sent over a wire or by radio
- given: 40 percent of the time a 1 is sent (transmitted). a sent 0 is correctly received, arrives as 0, with probability 0.90. a sent 1 is correctly received with probability 0.95
- `channel`: sent on the left, received on the right. 0.4 and 0.6 coming in: shares sent. arrows between boxes: chance of what arrives once the signal sent is known. two dashed crossing arrows: the flips
- asked: (a) chance that a 1 is received. (b) given that a 1 is received, chance that a 1 was sent
- a received 1: either a 1 that came through or a 0 that flipped. (b) asks how far the receiver can trust a 1
- question for the reader, before going on: guess (b): 0.95, more, or less

## Naming the events. Figure `outcomes`
- one use of the channel has two parts, signal sent and signal received. $S$, the set of all possible outcomes (link), has four outcomes
- $A$: a 1 is sent. $\bar{A}$: a 0 is sent. $B$: a 1 is received. $\bar{B}$: a 0 is received
- $\bar{A}$, "A bar" or "not A": complement, every outcome not in $A$. same as $A^c$ (link)
- $\bar{A}$ is "a 0 is sent" only because every signal sent is a 0 or a 1
- four separate letters also work, if each is defined. the bar shows at a glance which events are complements, which the working uses
- `outcomes`: four cells, sent down the side, received across the top. $A$: top row, outlined. $B$: left column, filled. cells drawn the same size, their chances differ

## From sentences to probabilities
- the statement is easy to misread: turn each sentence into a probability of a named event. sentences about receiving become probabilities given the signal sent

| The statement says | In symbols | Value |
| --- | --- | --- |
| 40 percent of the time a 1 is sent | $P(A)$ | 0.4 |
| (so a 0 is sent the rest of the time) | $P(\bar{A})$ | 0.6 |
| a sent 1 is correctly received | $P(B \mid A)$ | 0.95 |
| (so a sent 1 arrives as 0) | $P(\bar{B} \mid A)$ | 0.05 |
| a sent 0 is correctly received | $P(\bar{B} \mid \bar{A})$ | 0.90 |
| (so a sent 0 arrives as 1) | $P(B \mid \bar{A})$ | 0.10 |

- "a sent 1 is correctly received": "sent" names the condition, "received" the event whose chance is given. sent signal goes after the bar. $P(B \mid A) = 0.95$: share of the sent 1s that arrive as 1s. not the answer to (b)
- rows in brackets: not stated. each from the row above by the complement rule, $P(\bar{A}) = 1 - P(A)$ (link)
- why the rule holds inside a condition: once $A$ has happened, $A$ is the whole sample space (reduced sample space, link). chances given $A$ follow every rule of probability. needs $P(A) > 0$

$$
\begin{aligned}
P(\bar{B} \mid A) &= 1 - P(B \mid A) \\
&= 1 - 0.95 = 0.05
\end{aligned}
$$

- same condition on both sides needed. $P(B \mid A) = 0.95$ and $P(B \mid \bar{A}) = 0.1$ add to 1.05. need not add to 1: shares of two different groups, the sent 1s and the sent 0s
- question: a sent 0 not correctly received, what can it be? only a 1: no third signal, and the channel is taken to lose none. chance $1 - 0.90 = 0.10$

## (a) The chance that a 1 is received. Figure `tree`
- two ways for a 1 to arrive: a 1 sent and kept, or a 0 sent and flipped
- tree diagram (link: first drawn there): both stages in order, each branch carries the chance of its stage given the path so far
- `tree`: each leaf the product along its path. leaves 0.38, 0.02, 0.06, 0.54, adding to 1. two outlined leaves, 1 received, add to 0.44. it shows the answer to (a)
- leaf = chance of both stages, by the multiplication rule: $P(A \cap B) = 0.95 \times 0.4 = 0.38$
- $A$ and $\bar{A}$ mutually exclusive: no signal is sent as both. exhaustive: one of them is always sent. so a partition of $S$ in two pieces. law with $k = 2$, $A_1 = A$, $A_2 = \bar{A}$

$$
\begin{aligned}
P(B) &= \sum_{i=1}^{2} P(B \mid A_i)\,P(A_i) \\
&= P(B \mid A)\,P(A) \\
&\quad + P(B \mid \bar{A})\,P(\bar{A}) \\
&= 0.95 \times 0.4 + 0.1 \times 0.6 \\
&= 0.38 + 0.06 \\
&= 0.44
\end{aligned}
$$

- in counts, on average, of every 100 signals: 40 are 1s, 38 of them arrive as 1s. 60 are 0s, 6 of them arrive as 1s. 44 in all
- as a weighted average: 0.44 lies between the two rates of arriving as 1, 0.1 and 0.95. nearer to 0.1, because 0s are 60 percent of what is sent

## (b) Turning the condition round. Figure `steps`
- given: $P(B \mid A)$, chance of what arrives once the sent signal is known. asked: $P(A \mid B)$. same two events, condition moved to the other side of the bar
- definition, condition $B$ underneath, needs $P(B) > 0$, here 0.44:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

- bottom $P(B)$: the answer to (a)
- top: chance that a 1 is both sent and received. not in the statement. from what is given, by the multiplication rule: $P(A \cap B) = P(B \mid A)\,P(A)$, top leaf of the tree
- question for the reader, before the figure: the top, the bottom, the share
- `steps`: the four leaves as a table, sent down the side, received across the top. rows add to 0.4 and 0.6, columns to 0.44 and 0.56. step 1: the top is one cell, 0.38. step 2: the bottom is the total of the outlined column of received 1s, 0.44. step 3: the share

$$
\begin{aligned}
P(A \mid B) &= \frac{P(B \mid A)\,P(A)}{P(B)} \\
&= \frac{0.95 \times 0.4}{0.44} = \frac{0.38}{0.44} \\
&= 0.8636\ldots \approx 0.864
\end{aligned}
$$

- on average, of every 44 ones received, 38 were sent as ones. answer to the guess: less than 0.95

## Why 0.864 is lower than 0.95. Figure `area`
- the four leaves as areas in a rectangle of area 1, the sample space
- `area`: the same rectangle twice. each column as wide as its share of the signals sent, cut at the chance of what arrives, received 0 on top, received 1 below. area of a piece, width times height: a leaf of the tree. left: the whole is the 1-sent column, outlined. right: the whole is the two received-1 pieces, dashed frame
- $P(B \mid A)$: a share of the sent 1s, $\frac{0.38}{0.38 + 0.02} = \frac{0.38}{0.4} = 0.95$. $P(A \mid B)$: a share of the received 1s, $\frac{0.38}{0.38 + 0.06} = \frac{0.38}{0.44}$
- both wholes hold the same 0.38 piece. the sent 1s add 0.02, 1s that arrive as 0s. the received 1s add 0.06, 0s that flip. second whole larger, so its share smaller
- why 0.06 against 0.02, three times the area: twice as tall, a 0 flips more often than a 1, 0.1 against 0.05. and 1.5 times as wide, 0s are sent more often, 0.6 against 0.4

## The name of this step: Bayes' theorem
- finding $P(A \mid B)$ from $P(B \mid A)$: from the chance of what is seen given its cause (signal received, given signal sent) to the chance of the cause given what is seen
- the recipe of (b), multiplication rule on top, law of total probability underneath: called Bayes' theorem
- general statement for any number of causes, and proof: link. not stated here

## Where the two calculations are used
- wherever a hidden state is judged from a signal that can be wrong. error rates are measured on cases whose true state is known. the question in use runs the other way
- medical test, the blood test (link): rates from people whose condition is known. a patient with a positive result wants the chance of the disease given the result
- spam filter using email features (link): training data give how often a word appears in spam. the filter needs the chance that an email with that word is spam
- a channel with noise, this post
- scoring a classifier: recall is $P(\text{flagged} \mid \text{positive})$, precision is $P(\text{positive} \mid \text{flagged})$. one cell over two different totals (link: table of counts). same turn as (b)
- the table in `steps` is laid out like a confusion matrix (link): truth, the signal sent, down the side. report, the signal received, across the top. a 1 as the positive class, a received 1 as a flag: recall 0.95, a share of the top row. precision 0.864, a share of the left column
- alerting rule on a sign-in service: tests on known attacks and on normal sign-ins give the chance it fires in each case. the engineer paged at night needs the chance of an attack given that it fired. when attacks are rare and the rule sometimes fires on normal sign-ins, this can be far lower than the chance it fires on an attack

## Symbols
- $A$, "A": a 1 is sent
- $\bar{A}$, "A bar" or "not A": complement of $A$, a 0 is sent. same as $A^c$
- $B$, "B": a 1 is received
- $\bar{B}$, "B bar" or "not B": a 0 is received
- $P(B \mid A)$, "probability of B given A": share of the sent 1s that arrive as 1s
- $P(A \mid B)$, "probability of A given B": share of the received 1s that were sent as 1s
- $P(A \cap B)$, "probability of A and B": a 1 sent and a 1 received

## To remember
- a binary channel's error rates: conditional probabilities given the signal sent
- name the events, then turn each sentence into a probability. "a sent 1 is correctly received" is $P(B \mid A)$, sent signal after the bar
- complement rule inside one condition: $P(\bar{B} \mid A) = 1 - P(B \mid A)$. chances with different conditions need not add to 1
- (a) $A$ and $\bar{A}$ a partition of $S$, so total probability: $P(B) = 0.44$
- (b) $P(A \mid B) = \frac{0.38}{0.44} \approx 0.864$. same top as $P(B \mid A)$, larger whole: $0.38 + 0.06$ against $0.38 + 0.02$
- turning a condition round is Bayes' theorem. recall and precision are one such pair

## Test yourself
1. a 0 is received. chance that a 0 was sent? -> two leaves: $P(\bar{B}) = 0.02 + 0.54 = 0.56$, also $1 - 0.44$. $P(\bar{A} \cap \bar{B}) = 0.9 \times 0.6 = 0.54$. $P(\bar{A} \mid \bar{B}) = \frac{0.54}{0.56} \approx 0.964$. on this channel a received 0 can be trusted more than a received 1
2. a 1 is received. chance that a 0 was sent, two ways: from the table, and from the answer to (b) -> table: $P(\bar{A} \mid B) = \frac{0.06}{0.44} \approx 0.136$. from (b): $A$ and $\bar{A}$ are complements under the one condition $B$, so $1 - 0.8636 \approx 0.136$
3. find the error: "A sent 1 arrives as 1 with probability 0.95 and a sent 0 arrives as 1 with probability 0.1. These add to 1.05, so the channel is described wrongly." -> shares of different groups, the sent 1s and the sent 0s, nothing makes them add to 1. pairs that add to 1 share a condition: 0.95 and 0.05 given a 1 sent, 0.1 and 0.9 given a 0 sent
4. are $A$ and $B$ independent? use the product test (link: independent events), and say what it means for the channel -> $P(A)\,P(B) = 0.4 \times 0.44 = 0.176$, $P(A \cap B) = 0.38$. different, so dependent. received signal carries information about the sent one: a 1 arriving raises the chance that a 1 was sent from 0.4 to 0.864. output independent of input would tell the receiver nothing
5. a spam filter flags 90 percent of the spam it sees, and 97 percent of the emails it flags are spam. each as a conditional probability, which is recall, which precision? -> $P(\text{flagged} \mid \text{spam}) = 0.90$, recall, condition is the true class. $P(\text{spam} \mid \text{flagged}) = 0.97$, precision, condition is the filter's answer
6. draw the channel's tree from memory, a number on every branch and leaf. mark the leaves where a 0 is received and add them -> first 0.4 and 0.6. then 0.95 and 0.05, 0.1 and 0.9. leaves 0.38, 0.02, 0.06, 0.54. "0 received" leaves: $0.02 + 0.54 = 0.56$

## Figures, where they help
- `channel`: after the given numbers, before (a) and (b). `outcomes`: with the names of the events. `tree`: in part (a), after the two ways a 1 can arrive. `steps`: in part (b), after its question. `area`: at the start of why 0.864 is lower than 0.95
