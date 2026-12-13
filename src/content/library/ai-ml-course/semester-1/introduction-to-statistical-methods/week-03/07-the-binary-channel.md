---
title: "[Draft] A noisy binary channel: total probability, and turning a condition round"
date: 2026-11-14
description: "How to find the chance that a 1 arrives over a channel that sometimes flips its signals, with the law of total probability, and then the chance that a received 1 was really sent as a 1, by turning a conditional probability round."
---

A classifier can be pictured as a noisy channel: the true class goes in, a predicted class comes out, and some predictions come out flipped. Two questions come up about such a model: how often it says "positive", and how likely a case it calls positive is to be positive. The second is the model's precision ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). Both have exact answers on the simplest channel, one that carries only 0s and 1s, using three tools from this week.

A [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) $P(B \mid A)$, read "B given A", is the chance of $B$ once $A$ is known to have happened, $P(A \cap B) / P(A)$. [The multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) multiplies $P(A)$ across: $P(A \cap B) = P(B \mid A)\,P(A)$. [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability/) adds such products over events that cut the sample space $S$ into pieces with no gaps and no overlaps.

## The channel

A **binary channel** is a link that carries only two signals, 0 and 1, where noise on the way can turn either signal into the other, as with a bit sent over a wire or a radio link. This channel is described by three numbers: 40 percent of the time a 1 is sent (transmitted); a sent 0 is correctly received (arrives as a 0) with probability 0.90; and a sent 1 is correctly received with probability 0.95.

```figure
channel
The 0.4 and 0.6 coming in are the shares sent. Each arrow between the boxes carries the chance of what arrives once the signal sent is known; the two dashed ones that cross are the flips.
```

Two questions are asked about it:

- (a) the chance that a 1 is received;
- (b) given that a 1 is received, the chance that a 1 was sent.

A received 1 may be a 1 that came through or a 0 that flipped, so question (b) asks how far the receiver can trust a 1. Before reading on, guess the answer to (b): 0.95, more than 0.95, or less.

## Naming the events

Each use of the channel has two parts, the signal sent and the signal received, so the sample space $S$, the set of all possible outcomes ([Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/)), holds four outcomes.

```figure
outcomes
The four outcomes of one signal, sent down the side and received across the top. A, a 1 sent, is the top row, outlined; B, a 1 received, is the left column, filled. The cells are drawn the same size; their chances differ, as the tree below shows.
```

The four events used throughout are:

- $A$: a 1 is sent, and $\bar{A}$: a 0 is sent;
- $B$: a 1 is received, and $\bar{B}$: a 0 is received.

The bar is read "A bar" or "not A". It is the complement $A^c$ of week 2, every outcome not in $A$, as many textbooks write it. Only two signals exist, so $\bar{A}$ is exactly the bottom row, and $\bar{B}$ the right column.

Four separate letters, such as $A$, $B$, $C$ and $D$, would work as well, as long as each one is defined. The bar shows at a glance which events are complements, which the working below uses.

## From sentences to probabilities

The statement is easy to misread, so take it one sentence at a time and write each as a probability of a named event. The sentences about receiving become conditional probabilities given the signal sent.

| The statement says | In symbols | Value |
| --- | --- | --- |
| 40 percent of the time a 1 is sent | $P(A)$ | 0.4 |
| (so a 0 is sent the rest of the time) | $P(\bar{A})$ | 0.6 |
| a sent 1 is correctly received | $P(B \mid A)$ | 0.95 |
| (so a sent 1 arrives as 0) | $P(\bar{B} \mid A)$ | 0.05 |
| a sent 0 is correctly received | $P(\bar{B} \mid \bar{A})$ | 0.90 |
| (so a sent 0 arrives as 1) | $P(B \mid \bar{A})$ | 0.10 |

In "a sent 1 is correctly received", "sent" names the condition and "received" the event whose chance is given, so the sent signal goes after the bar: $P(B \mid A) = 0.95$, the share of the sent 1s that arrive as 1s. It says nothing directly about the received 1s, which question (b) is about.

The rows in brackets are not stated. Each follows from the row above it by the complement rule of [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/), $P(\bar{A}) = 1 - P(A)$, used inside a condition. Once $A$ is known to have happened, $A$ becomes the whole sample space (the reduced sample space), and the chances given $A$ follow every rule of probability. So

$$
\begin{aligned}
P(\bar{B} \mid A) &= 1 - P(B \mid A) \\
&= 1 - 0.95 = 0.05
\end{aligned}
$$

The rule needs the same condition on both sides. $P(B \mid A) = 0.95$ and $P(B \mid \bar{A}) = 0.1$ add to 1.05, and need not add to 1: they are shares of two different groups, the sent 1s and the sent 0s.

For a sent 0, "not correctly received" can only mean arriving as a 1, with chance $1 - 0.90 = 0.10$: the channel has no third signal, and the problem takes it that no signal is lost.

## (a) The chance that a 1 is received

A 1 can arrive in two ways: a 1 is sent and kept, or a 0 is sent and flipped. A tree diagram, first drawn in [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/), shows both stages in order, with each branch carrying the chance of its stage given the path so far.

```figure
tree
The channel as a tree. Each leaf is the product along its path, and the four leaves add to 1. The two outlined leaves are where a 1 is received; their sum, 0.44, is the chance of a received 1.
```

By the multiplication rule each leaf is a chance of both stages together: the top leaf is $P(A \cap B) = 0.95 \times 0.4 = 0.38$. The events $A$ and $\bar{A}$ are mutually exclusive, since a signal is sent as a 0 or as a 1 and never both, and exhaustive, since one of them is always sent. So they cut $S$ into two pieces, and the law of total probability applies with $k = 2$, $A_1 = A$ and $A_2 = \bar{A}$:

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

In counts: of every 100 signals sent, on average 40 are 1s and 38 of those arrive as 1s, and 60 are 0s and 6 of those arrive as 1s, so 44 arrive as 1s. Read as a weighted average, 0.44 lies between the two rates of arriving as 1, 0.1 and 0.95, and nearer to 0.1, because 0s make up 60 percent of what is sent.

## (b) Turning the condition round

The statement gives $P(B \mid A)$, the chance of what arrives once the sent signal is known. Question (b) asks for $P(A \mid B)$: the same two events, with the condition moved to the other side of the bar.

```figure
hundred
The same 100 signals, ten to a row, with the 40 sent as 1 in the top four rows. On the left the whole is those 40, outlined, and 38 of them arrive as 1. On the right the whole is the 44 received as 1, inside the dashed frame: 38 in the accent colour, sent as 1, and 6 grey, sent as 0.
```

Both chances have the same 38 signals, those in $A \cap B$, on top; the 6 flipped 0s in the larger whole make a received 1 less certain than 0.95 suggests.

The definition gives the answer, with the condition $B$ underneath:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

The bottom, $P(B)$, is the answer to (a). The top, the chance that a 1 is both sent and received, is not in the statement, but the multiplication rule gives it from what is: $P(A \cap B) = P(B \mid A)\,P(A)$, the top leaf of the tree. Work out the top, the bottom and the share before reading the figure.

```figure
steps
Part (b) in three steps on the tree's four leaves as a table, sent down the side and received across the top; the rows add to 0.4 and 0.6. The top of the fraction is one cell; the bottom is the total of the outlined column of received 1s.
```

$$
\begin{aligned}
P(A \mid B) &= \frac{P(B \mid A)\,P(A)}{P(B)} \\
&= \frac{0.95 \times 0.4}{0.44} = \frac{0.38}{0.44} \\
&= 0.8636\ldots \approx 0.864
\end{aligned}
$$

Of every 44 ones received, 38 were sent as ones, and the other 6, about 14 percent, were 0s that flipped. So the answer to the guess is less than 0.95.

## The step has a name: Bayes' theorem

Finding $P(A \mid B)$ from $P(B \mid A)$ turns a conditional probability round, from the chance of what is seen given its cause (the signal received, given the signal sent) to the chance of the cause given what is seen. The recipe used for (b), the multiplication rule on top and the law of total probability underneath, is called Bayes' theorem. Its statement for any number of causes, and its proof, are in [Bayes' theorem: turning a conditional probability round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/).

## Where these calculations are used

The same two calculations come up wherever a hidden state is judged from a signal that can be wrong: the error rates are measured on cases whose true state is known, and the question that matters in use runs the other way.

- A medical test, such as the blood test of [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/): its rates are measured on people whose condition is known, and a patient with a positive result wants the chance of the disease given the result.
- A spam filter that judges email by features, like the spam features of [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/): training data give how often a word appears in spam, and the filter needs the chance that an email with that word is spam.
- A channel with noise, as here.
- Scoring a classifier. Recall is $P(\text{flagged} \mid \text{positive})$ and precision is $P(\text{positive} \mid \text{flagged})$: one cell over two different totals, as [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/) explains. They are the same turn as part (b).

The step figure's table is laid out like a confusion matrix ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)), with the truth (the signal sent) down the side and what is reported (the signal received) across the top. Taking a 1 as the positive class and a received 1 as a flag, the channel's recall is 0.95, a share of the top row, and its precision is 0.864, a share of the left column.

An alerting rule on a sign-in service is the same pair. Testing it on known attacks and on normal sign-ins gives the chance it fires in each case. The engineer paged at night needs the chance of an attack given that it fired, and when attacks are rare that can be far lower than the chance it fires on an attack.

## What to remember

- A binary channel's error rates are conditional probabilities given the signal sent.
- Name the events, then turn each sentence into a probability. "A sent 1 is correctly received" is $P(B \mid A)$: the sent signal goes after the bar.
- The complement rule holds inside one condition, $P(\bar{B} \mid A) = 1 - P(B \mid A)$. Chances with different conditions, such as $P(B \mid A)$ and $P(B \mid \bar{A})$, need not add to 1.
- (a) $A$ and $\bar{A}$ cut $S$ in two, so total probability gives $P(B) = 0.44$.
- (b) $P(A \mid B) = 0.38 / 0.44 \approx 0.864$: the same top as $P(B \mid A)$, over a different whole.
- Turning a condition round is Bayes' theorem. Recall and precision are one such pair.

## Test yourself

1. A 0 is received. Find the chance that a 0 was sent.
2. A 1 is received. Find the chance that a 0 was sent, in two ways: from the table, and from the answer to part (b).
3. Find the error: "A sent 1 arrives as 1 with probability 0.95 and a sent 0 arrives as 1 with probability 0.1. These add to 1.05, so the channel is described wrongly."
4. Are the events $A$ (1 sent) and $B$ (1 received) independent? Use the test of [Independent events, and how they differ from mutually exclusive ones](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/), and say what the answer means for the channel.
5. A spam filter flags 90 percent of the spam it sees, and 97 percent of the emails it flags are spam. Write each number as a conditional probability, and say which is the recall and which the precision.
6. Draw the channel's tree from memory, with a number on every branch and every leaf. Mark the leaves where a 0 is received and add them.

> **Answers.**
>
> 1. A 0 is received at two leaves, so $P(\bar{B}) = 0.02 + 0.54 = 0.56$, which is also $1 - 0.44$. Of those, $P(\bar{A} \cap \bar{B}) = 0.9 \times 0.6 = 0.54$, so $P(\bar{A} \mid \bar{B}) = 0.54 / 0.56 \approx 0.964$. A received 0 is more trustworthy than a received 1.
> 2. From the table: $P(\bar{A} \mid B) = 0.06 / 0.44 \approx 0.136$. From part (b): given $B$, $A$ and $\bar{A}$ are complements under one condition, so $P(\bar{A} \mid B) = 1 - 0.8636 \approx 0.136$.
> 3. The two numbers are shares of different groups, the sent 1s and the sent 0s, so nothing makes them add to 1. The pairs that add to 1 share a condition: 0.95 and 0.05 given a 1 is sent, 0.1 and 0.9 given a 0 is sent.
> 4. $P(A)\,P(B) = 0.4 \times 0.44 = 0.176$, and $P(A \cap B) = 0.38$. They differ, so $A$ and $B$ are dependent. The received signal carries information about the sent one: knowing a 1 arrived raises the chance a 1 was sent from 0.4 to 0.864. A channel whose output was independent of its input would tell the receiver nothing.
> 5. $P(\text{flagged} \mid \text{spam}) = 0.90$ is the recall: the condition is the true class. $P(\text{spam} \mid \text{flagged}) = 0.97$ is the precision: the condition is the filter's answer.
> 6. The tree is the one under part (a), with leaves 0.38, 0.02, 0.06 and 0.54. The two "0 received" leaves add to 0.02 + 0.54 = 0.56.

## Figures

```html figure=channel
<svg viewBox="0 0 300 180" role="img" aria-label="The channel. On the left the signal sent: 1, the event A, 0.4 of all signals, and 0, not A, 0.6. On the right the signal received: 1, the event B, and 0, not B. Four arrows: a sent 1 arrives as 1 with probability 0.95 and as 0 with 0.05; a sent 0 arrives as 1 with 0.1 and as 0 with 0.9. The two crossing arrows, 0.05 and 0.1, are the flips.">
  <defs><marker id="channel-ar" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="channel-af" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="channel-afp" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.channel-flip { fill: none; stroke: var(--accent); stroke-dasharray: 5 3; } .channel-afp { fill: var(--accent); } .channel-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="88" y="14" text-anchor="middle">sent</text>
  <text class="fig-note" x="252" y="14" text-anchor="middle">received</text>
  <rect id="channel-a" class="fig-box" x="48" y="26" width="80" height="36" rx="3"/>
  <text class="fig-text" x="88" y="41" text-anchor="middle">1 sent</text>
  <text class="fig-note" x="88" y="55" text-anchor="middle">A</text>
  <rect id="channel-na" class="fig-box" x="48" y="136" width="80" height="36" rx="3"/>
  <text class="fig-text" x="88" y="151" text-anchor="middle">0 sent</text>
  <text class="fig-note" x="88" y="165" text-anchor="middle">not A</text>
  <rect id="channel-b" class="fig-box" x="212" y="26" width="80" height="36" rx="3"/>
  <text class="fig-text" x="252" y="41" text-anchor="middle">1 received</text>
  <text class="fig-note" x="252" y="55" text-anchor="middle">B</text>
  <rect id="channel-nb" class="fig-box" x="212" y="136" width="80" height="36" rx="3"/>
  <text class="fig-text" x="252" y="151" text-anchor="middle">0 received</text>
  <text class="fig-note" x="252" y="165" text-anchor="middle">not B</text>
  <text class="fig-text" x="8" y="48">0.4</text>
  <path class="fig-line" d="M30 44 H48" marker-end="url(#channel-ar)" data-to="channel-a"/>
  <text class="fig-text" x="8" y="158">0.6</text>
  <path class="fig-line" d="M30 154 H48" marker-end="url(#channel-ar)" data-to="channel-na"/>
  <path class="fig-line" d="M128 44 H212" marker-end="url(#channel-ar)" data-to="channel-b"/>
  <text class="fig-text" x="170" y="38" text-anchor="middle">0.95</text>
  <path class="fig-line" d="M128 154 H212" marker-end="url(#channel-ar)" data-to="channel-nb"/>
  <text class="fig-text" x="170" y="170" text-anchor="middle">0.9</text>
  <path class="channel-flip" d="M128 62 L212 136" marker-end="url(#channel-af)" data-to="channel-nb"/>
  <path class="channel-flip" d="M128 136 L212 62" marker-end="url(#channel-af)" data-to="channel-b"/>
  <text class="fig-text channel-acc" x="150" y="66">0.05</text>
  <text class="fig-text channel-acc" x="150" y="142">0.1</text>
  <text class="fig-note channel-acc" x="184" y="103">flips</text>
</svg>
```

```html figure=outcomes
<svg viewBox="0 0 300 172" role="img" aria-label="The sample space S of the channel as four cells, the signal sent down the side and the signal received across the top. The top row is A, 1 sent, outlined. The left column is B, 1 received, filled. Its top cell, 1 sent and kept, is A and B together. The other two cells off the diagonal are the flips.">
  <style>.outcomes-cell { fill: var(--surface); stroke: var(--line); } .outcomes-b { fill: var(--muted); } .outcomes-both { fill: var(--accent); } .outcomes-on { fill: var(--bg); } .outcomes-a { fill: none; stroke: var(--fg); stroke-width: 2; } .outcomes-frame { fill: none; stroke: var(--muted); }</style>
  <rect class="outcomes-frame" x="4" y="4" width="288" height="164" rx="4"/>
  <text class="fig-note" x="12" y="158">S</text>
  <text class="fig-text" x="140" y="26" text-anchor="middle">1 received</text>
  <text class="fig-note" x="140" y="42" text-anchor="middle">B</text>
  <text class="fig-note" x="224" y="26" text-anchor="middle">0 received</text>
  <text class="fig-note" x="224" y="42" text-anchor="middle">not B</text>
  <text class="fig-text" x="92" y="69" text-anchor="end">1 sent</text>
  <text class="fig-note" x="92" y="84" text-anchor="end">A</text>
  <text class="fig-note" x="92" y="113" text-anchor="end">0 sent</text>
  <text class="fig-note" x="92" y="128" text-anchor="end">not A</text>
  <g data-count="4">
  <rect class="outcomes-both" x="100" y="52" width="80" height="40" data-item/>
  <rect class="outcomes-cell" x="184" y="52" width="80" height="40" data-item/>
  <rect class="outcomes-b" x="100" y="96" width="80" height="40" data-item/>
  <rect class="outcomes-cell" x="184" y="96" width="80" height="40" data-item/>
  </g>
  <text class="fig-text outcomes-on" x="140" y="76" text-anchor="middle">kept</text>
  <text class="fig-note" x="224" y="76" text-anchor="middle">flipped</text>
  <text class="fig-text outcomes-on" x="140" y="120" text-anchor="middle">flipped</text>
  <text class="fig-note" x="224" y="120" text-anchor="middle">kept</text>
  <rect class="outcomes-a" x="100" y="52" width="164" height="40"/>
</svg>
```

```html figure=tree
<svg viewBox="0 0 300 226" role="img" aria-label="The channel as a tree. From the start, A, 1 sent, with 0.4, and not A, 0 sent, with 0.6. From A, B, 1 received, 0.95, and not B 0.05; from not A, B 0.1 and not B 0.9. The leaves, each the product along its path, are 0.38, 0.02, 0.06 and 0.54, adding to 1. The two B leaves, 0.38 and 0.06, add to 0.44.">
  <style>.tree-dot { fill: var(--fg); } .tree-hit { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tree-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">multiply along a path</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">leaf</text>
  <circle class="tree-dot" cx="12" cy="104" r="3"/>
  <path class="fig-line" d="M12 104 L48 52 H88"/>
  <text class="fig-note" x="68" y="47" text-anchor="middle">0.4</text>
  <text class="fig-text" x="92" y="56">1 sent</text>
  <text class="fig-note" x="92" y="70">A</text>
  <path class="fig-line" d="M140 52 L180 30 H204"/>
  <text class="fig-note" x="192" y="25" text-anchor="middle">0.95</text>
  <text class="fig-text tree-acc" x="210" y="34">B</text>
  <text class="fig-text tree-acc" x="288" y="34" text-anchor="end">0.38</text>
  <rect class="tree-hit" x="252" y="21" width="40" height="18" rx="3"/>
  <path class="fig-line" d="M140 52 L180 74 H204"/>
  <text class="fig-note" x="192" y="69" text-anchor="middle">0.05</text>
  <text class="fig-note" x="210" y="78">not B</text>
  <text class="fig-note" x="288" y="78" text-anchor="end">0.02</text>
  <path class="fig-line" d="M12 104 L48 156 H88"/>
  <text class="fig-note" x="68" y="151" text-anchor="middle">0.6</text>
  <text class="fig-text" x="92" y="160">0 sent</text>
  <text class="fig-note" x="92" y="174">not A</text>
  <path class="fig-line" d="M140 156 L180 134 H204"/>
  <text class="fig-note" x="192" y="129" text-anchor="middle">0.1</text>
  <text class="fig-text tree-acc" x="210" y="138">B</text>
  <text class="fig-text tree-acc" x="288" y="138" text-anchor="end">0.06</text>
  <rect class="tree-hit" x="252" y="125" width="40" height="18" rx="3"/>
  <path class="fig-line" d="M140 156 L180 178 H204"/>
  <text class="fig-note" x="192" y="173" text-anchor="middle">0.9</text>
  <text class="fig-note" x="210" y="182">not B</text>
  <text class="fig-note" x="288" y="182" text-anchor="end">0.54</text>
  <text class="fig-text tree-acc" x="292" y="206" text-anchor="end">B leaves: 0.38 + 0.06 = 0.44</text>
  <text class="fig-note" x="292" y="220" text-anchor="end">all four leaves: 1</text>
</svg>
```

```html figure=hundred
<svg viewBox="0 0 300 196" role="img" aria-label="The same 100 signals twice, ten rows of ten squares; the top four rows are the 40 signals sent as 1. Left: the whole is those 40, outlined, and 38 of them, filled, arrive as 1, so the chance is 38 of 40, 0.95. Right: the whole is the 44 signals received as 1, inside a dashed frame: 38 in the accent colour, sent as 1, and 6 grey below them, sent as 0, so the chance is 38 of 44, about 0.864.">
  <style>.hundred-sq { fill: var(--surface); stroke: var(--line); } .hundred-hi { fill: var(--accent); } .hundred-mid { fill: var(--muted); } .hundred-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .hundred-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 2; }</style>
  <text class="fig-text" x="8" y="14">given A: 1 sent</text>
  <g data-count="100"><rect class="hundred-hi" x="8" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="21" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="34" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="47" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="60" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="73" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="86" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="99" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="112" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="125" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="8" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="21" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="34" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="47" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="60" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="73" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="86" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="99" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="112" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="125" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="8" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="21" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="34" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="47" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="60" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="73" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="86" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="99" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="112" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="125" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="8" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="21" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="34" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="47" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="60" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="73" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="86" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="99" y="63" width="11" height="11" data-item/><rect class="hundred-sq" x="112" y="63" width="11" height="11" data-item/><rect class="hundred-sq" x="125" y="63" width="11" height="11" data-item/><rect class="hundred-sq" x="8" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="21" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="34" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="47" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="60" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="73" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="86" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="99" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="112" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="125" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="8" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="21" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="34" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="47" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="60" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="73" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="86" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="99" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="112" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="125" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="8" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="21" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="34" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="47" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="60" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="73" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="86" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="99" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="112" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="125" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="8" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="21" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="34" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="47" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="60" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="73" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="86" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="99" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="112" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="125" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="8" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="21" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="34" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="47" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="60" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="73" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="86" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="99" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="112" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="125" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="8" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="21" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="34" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="47" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="60" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="73" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="86" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="99" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="112" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="125" y="141" width="11" height="11" data-item/></g>
  <rect class="hundred-a" x="6" y="22" width="132" height="54"/>
  <text class="fig-text" x="8" y="172">38 of 40 = 0.95</text>
  <text class="fig-note" x="8" y="188">P(B | A)</text>
  <text class="fig-text" x="162" y="14">given B: 1 received</text>
  <g data-count="100"><rect class="hundred-hi" x="162" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="175" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="188" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="201" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="214" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="227" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="240" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="253" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="266" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="279" y="24" width="11" height="11" data-item/><rect class="hundred-hi" x="162" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="175" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="188" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="201" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="214" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="227" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="240" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="253" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="266" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="279" y="37" width="11" height="11" data-item/><rect class="hundred-hi" x="162" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="175" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="188" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="201" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="214" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="227" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="240" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="253" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="266" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="279" y="50" width="11" height="11" data-item/><rect class="hundred-hi" x="162" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="175" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="188" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="201" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="214" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="227" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="240" y="63" width="11" height="11" data-item/><rect class="hundred-hi" x="253" y="63" width="11" height="11" data-item/><rect class="hundred-sq" x="266" y="63" width="11" height="11" data-item/><rect class="hundred-sq" x="279" y="63" width="11" height="11" data-item/><rect class="hundred-mid" x="162" y="76" width="11" height="11" data-item/><rect class="hundred-mid" x="175" y="76" width="11" height="11" data-item/><rect class="hundred-mid" x="188" y="76" width="11" height="11" data-item/><rect class="hundred-mid" x="201" y="76" width="11" height="11" data-item/><rect class="hundred-mid" x="214" y="76" width="11" height="11" data-item/><rect class="hundred-mid" x="227" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="240" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="253" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="266" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="279" y="76" width="11" height="11" data-item/><rect class="hundred-sq" x="162" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="175" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="188" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="201" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="214" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="227" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="240" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="253" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="266" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="279" y="89" width="11" height="11" data-item/><rect class="hundred-sq" x="162" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="175" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="188" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="201" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="214" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="227" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="240" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="253" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="266" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="279" y="102" width="11" height="11" data-item/><rect class="hundred-sq" x="162" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="175" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="188" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="201" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="214" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="227" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="240" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="253" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="266" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="279" y="115" width="11" height="11" data-item/><rect class="hundred-sq" x="162" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="175" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="188" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="201" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="214" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="227" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="240" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="253" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="266" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="279" y="128" width="11" height="11" data-item/><rect class="hundred-sq" x="162" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="175" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="188" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="201" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="214" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="227" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="240" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="253" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="266" y="141" width="11" height="11" data-item/><rect class="hundred-sq" x="279" y="141" width="11" height="11" data-item/></g>
  <path class="hundred-b" d="M160 22 H292 V62 H265 V75 H239 V88 H160 Z"/>
  <text class="fig-text" x="162" y="172">38 of 44 = 0.864</text>
  <text class="fig-note" x="162" y="188">P(A | B)</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 310" role="img" aria-label="Part b in three steps on the table of the four joint probabilities, sent down the side and received across the top: 1 sent, 0.38 and 0.02, total 0.4; 0 sent, 0.06 and 0.54, total 0.6; column totals 0.44 and 0.56, and 1 in all. Step 1: the top of the fraction is the 1 sent and 1 received cell, 0.95 times 0.4, 0.38. Step 2: the bottom is the 1 received column, 0.38 plus 0.06, 0.44. Step 3: the share is 0.38 over 0.44, about 0.864.">
  <style>.steps-cell { fill: var(--surface); stroke: var(--line); } .steps-hi { fill: var(--accent); } .steps-on { fill: var(--bg); } .steps-col { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="150" y="12" text-anchor="middle">received</text>
  <text class="fig-note" x="112" y="27" text-anchor="middle">1</text>
  <text class="fig-note" x="188" y="27" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="27" text-anchor="middle">total</text>
  <text class="fig-text" x="8" y="50">Step 1. Top: 0.95 x 0.4 = 0.38</text>
  <text class="fig-note" x="8" y="71">1 sent</text>
  <rect class="steps-hi" x="76" y="58" width="72" height="18"/>
  <text class="fig-text steps-on" x="112" y="71" text-anchor="middle">0.38</text>
  <rect class="steps-cell" x="152" y="58" width="72" height="18"/>
  <text class="fig-note" x="188" y="71" text-anchor="middle">0.02</text>
  <rect class="steps-cell" x="228" y="58" width="64" height="18"/>
  <text class="fig-note" x="260" y="71" text-anchor="middle">0.4</text>
  <text class="fig-note" x="8" y="89">0 sent</text>
  <rect class="steps-cell" x="76" y="76" width="72" height="18"/>
  <text class="fig-note" x="112" y="89" text-anchor="middle">0.06</text>
  <rect class="steps-cell" x="152" y="76" width="72" height="18"/>
  <text class="fig-note" x="188" y="89" text-anchor="middle">0.54</text>
  <rect class="steps-cell" x="228" y="76" width="64" height="18"/>
  <text class="fig-note" x="260" y="89" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="107">total</text>
  <rect class="steps-cell" x="76" y="94" width="72" height="18"/>
  <text class="fig-note" x="112" y="107" text-anchor="middle">0.44</text>
  <rect class="steps-cell" x="152" y="94" width="72" height="18"/>
  <text class="fig-note" x="188" y="107" text-anchor="middle">0.56</text>
  <rect class="steps-cell" x="228" y="94" width="64" height="18"/>
  <text class="fig-note" x="260" y="107" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="140">Step 2. Bottom: 0.38 + 0.06 = 0.44</text>
  <text class="fig-note" x="8" y="161">1 sent</text>
  <rect class="steps-cell" x="76" y="148" width="72" height="18"/>
  <text class="fig-note" x="112" y="161" text-anchor="middle">0.38</text>
  <rect class="steps-cell" x="152" y="148" width="72" height="18"/>
  <text class="fig-note" x="188" y="161" text-anchor="middle">0.02</text>
  <rect class="steps-cell" x="228" y="148" width="64" height="18"/>
  <text class="fig-note" x="260" y="161" text-anchor="middle">0.4</text>
  <text class="fig-note" x="8" y="179">0 sent</text>
  <rect class="steps-cell" x="76" y="166" width="72" height="18"/>
  <text class="fig-note" x="112" y="179" text-anchor="middle">0.06</text>
  <rect class="steps-cell" x="152" y="166" width="72" height="18"/>
  <text class="fig-note" x="188" y="179" text-anchor="middle">0.54</text>
  <rect class="steps-cell" x="228" y="166" width="64" height="18"/>
  <text class="fig-note" x="260" y="179" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="197">total</text>
  <rect class="steps-hi" x="76" y="184" width="72" height="18"/>
  <text class="fig-text steps-on" x="112" y="197" text-anchor="middle">0.44</text>
  <rect class="steps-cell" x="152" y="184" width="72" height="18"/>
  <text class="fig-note" x="188" y="197" text-anchor="middle">0.56</text>
  <rect class="steps-cell" x="228" y="184" width="64" height="18"/>
  <text class="fig-note" x="260" y="197" text-anchor="middle">1</text>
  <rect class="steps-col" x="76" y="148" width="72" height="54"/>
  <text class="fig-text" x="8" y="230">Step 3. Share: 0.38 / 0.44 = 0.864</text>
  <text class="fig-note" x="8" y="251">1 sent</text>
  <rect class="steps-hi" x="76" y="238" width="72" height="18"/>
  <text class="fig-text steps-on" x="112" y="251" text-anchor="middle">0.38</text>
  <rect class="steps-cell" x="152" y="238" width="72" height="18"/>
  <text class="fig-note" x="188" y="251" text-anchor="middle">0.02</text>
  <rect class="steps-cell" x="228" y="238" width="64" height="18"/>
  <text class="fig-note" x="260" y="251" text-anchor="middle">0.4</text>
  <text class="fig-note" x="8" y="269">0 sent</text>
  <rect class="steps-cell" x="76" y="256" width="72" height="18"/>
  <text class="fig-note" x="112" y="269" text-anchor="middle">0.06</text>
  <rect class="steps-cell" x="152" y="256" width="72" height="18"/>
  <text class="fig-note" x="188" y="269" text-anchor="middle">0.54</text>
  <rect class="steps-cell" x="228" y="256" width="64" height="18"/>
  <text class="fig-note" x="260" y="269" text-anchor="middle">0.6</text>
  <text class="fig-note" x="8" y="287">total</text>
  <rect class="steps-hi" x="76" y="274" width="72" height="18"/>
  <text class="fig-text steps-on" x="112" y="287" text-anchor="middle">0.44</text>
  <rect class="steps-cell" x="152" y="274" width="72" height="18"/>
  <text class="fig-note" x="188" y="287" text-anchor="middle">0.56</text>
  <rect class="steps-cell" x="228" y="274" width="64" height="18"/>
  <text class="fig-note" x="260" y="287" text-anchor="middle">1</text>
  <rect class="steps-col" x="76" y="238" width="72" height="54"/>
</svg>
```
