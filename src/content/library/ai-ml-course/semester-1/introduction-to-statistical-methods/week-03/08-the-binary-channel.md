---
title: "A noisy binary channel: total probability, and turning a condition round"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A channel that sometimes flips a 0 or a 1. The chance that a 1 arrives, by the law of total probability. The chance that a received 1 was sent as a 1, by turning a conditional probability round."
---

Think of a classifier as a noisy channel. The true class goes in one end, the predicted class comes out the other, and some predictions come out flipped. Two questions matter: how often does the classifier say "positive"? And when it does say "positive", how likely is that case to really be positive? The second question is the classifier's [precision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

Both questions can be answered exactly on the simplest channel there is, one that carries only 0s and 1s. The tools are three results from this week:

- [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/): $P(B \mid A)$, read "B given A", the chance of $B$ once $A$ is known to have happened. Defined as $P(A \cap B) / P(A)$, and needs $P(A) > 0$.
- The [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/): $P(A \cap B) = P(B \mid A)\,P(A)$.
- The [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/): add such products over a partition, a set of events that cut the [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $S$ into pieces with no gaps and no overlaps.

## The channel

A **binary channel** is a link that carries only two signals, 0 and 1. Noise on the way can turn either into the other. A bit sent over a wire or by radio is one example.

Here are the numbers for ours:

- 40 percent of the time, a 1 is sent (transmitted).
- A sent 1 is correctly received, arriving as a 1, with probability 0.95.
- A sent 0 is correctly received, arriving as a 0, with probability 0.90.

```figure
channel
The channel. Sent on the left, received on the right. The shares 0.4 and 0.6 show how often each signal is sent. Each arrow carries the chance of what arrives, once the signal sent is known. The two dashed crossing arrows are the flips.
```

Two questions:

- **(a)** What is the chance that a 1 is received?
- **(b)** Given that a 1 is received, what is the chance that a 1 was sent?

A received 1 could be a sent 1 that came through, or a sent 0 that flipped. Part (b) asks how far the receiver can trust a received 1.

Before working it out, make a guess about (b). Is it 0.95, more than 0.95, or less?

## Naming the events

One use of the channel has two parts: a signal is sent, and a signal is received. The [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $S$, the set of all possible outcomes, has four members.

- $A$: a 1 is sent.
- $\bar{A}$: a 0 is sent.
- $B$: a 1 is received.
- $\bar{B}$: a 0 is received.

The notation $\bar{A}$, read "A bar" or "not A", means the [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) of $A$: every outcome not in $A$. It is the same as $A^c$, and the figures write it as "not A". Here $\bar{A}$ means "a 0 is sent" only because every signal sent is either a 0 or a 1.

Four separate letters (say $A$, $C$, $B$, $D$) would also work, as long as each is defined. The bar notation shows at a glance which events are complements, which matters once the working starts.

```figure
outcomes
The four outcomes of the channel as a table. Signal sent runs down the side, signal received across the top. The top row, outlined, is A. The left column, filled, is B. The four cells are the same size, though their probabilities differ.
```

## From sentences to probabilities

The statement in words is easy to misread. The safe step is to turn each sentence into a probability of a named event. Sentences about receiving become conditional probabilities, with the signal sent after the bar.

| The statement says | Symbols | Value |
| --- | --- | --- |
| 40% of the time a 1 is sent | $P(A)$ | 0.4 |
| (a 0 is sent the rest) | $P(\bar{A})$ | 0.6 |
| a sent 1 is correctly received | $P(B \mid A)$ | 0.95 |
| (a sent 1 arrives as 0) | $P(\bar{B} \mid A)$ | 0.05 |
| a sent 0 is correctly received | $P(\bar{B} \mid \bar{A})$ | 0.90 |
| (a sent 0 arrives as 1) | $P(B \mid \bar{A})$ | 0.10 |

Look at the third row. "A sent 1 is correctly received" names two things: "sent" tells you the condition, "received" tells you the event whose chance is given. The sent signal goes after the bar. So $P(B \mid A) = 0.95$ is the share of the sent 1s that arrive as 1s. That is not the answer to (b).

The rows in brackets are not stated directly. Each comes from the row above by the [complement rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/), $P(\bar{A}) = 1 - P(A)$. This rule works inside a condition too: once $A$ has happened, $A$ becomes the whole sample space (the [reduced sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)). Probabilities given $A$ follow every rule that ordinary probabilities do, as long as $P(A) > 0$.

$$
\begin{aligned}
P(\bar{B} \mid A)
  &= 1 - P(B \mid A) \\
  &= 1 - 0.95 = 0.05
\end{aligned}
$$

One thing to watch: the same condition must appear on both sides. The values $P(B \mid A) = 0.95$ and $P(B \mid \bar{A}) = 0.1$ add to 1.05, not 1. That is fine. They are shares of two different groups, the sent 1s and the sent 0s, so there is no reason for them to add to 1.

A quick check on the table: if a sent 0 is not correctly received, what can it arrive as? Only a 1, because there is no third signal and the channel is taken to lose nothing. Its chance is $1 - 0.90 = 0.10$.

## Part (a): the chance that a 1 is received

There are two ways for a 1 to arrive: a 1 is sent and kept, or a 0 is sent and flipped. A [tree diagram](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) lays out both stages in order. Each branch carries the chance of its stage given the path so far.

```figure
tree
The channel drawn as a tree. Each leaf is the product along its path: 0.38, 0.02, 0.06, 0.54, adding to 1. The two outlined leaves where a 1 is received add to 0.44.
```

Each leaf is the chance of both stages happening together, found by the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/). For the top leaf:

$$
P(A \cap B) = 0.95 \times 0.4 = 0.38
$$

The events $A$ and $\bar{A}$ are mutually exclusive (no signal is sent as both) and exhaustive (one of them is always sent). They form a partition of $S$ in two pieces. Using the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) with $k = 2$, $A_1 = A$, $A_2 = \bar{A}$:

$$
\begin{aligned}
P(B) &= \sum_{i=1}^{2}
  P(B \mid A_i)\,P(A_i) \\
&= P(B \mid A)\,P(A) \\
&\quad + P(B \mid \bar{A})\,P(\bar{A}) \\
&= 0.95 \times 0.4
  + 0.1 \times 0.6 \\
&= 0.38 + 0.06 \\
&= 0.44
\end{aligned}
$$

In counts: on average, out of every 100 signals, 40 are 1s and 38 of those arrive as 1s. The other 60 are 0s, and 6 of those arrive as 1s. That gives 44 received 1s in all.

You can also read 0.44 as a weighted average. It lies between the two rates of arriving as a 1, 0.1 and 0.95, but nearer to 0.1 because 0s make up 60 percent of what is sent.

## Part (b): turning the condition round

We are given $P(B \mid A)$, the chance of what arrives once the sent signal is known. Part (b) asks for $P(A \mid B)$: the same two events, but with the condition moved to the other side of the bar.

By the definition of conditional probability, with condition $B$ underneath (this needs $P(B) > 0$, and we have $P(B) = 0.44$):

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

The bottom, $P(B)$, is the answer to part (a).

The top, $P(A \cap B)$, is the chance that a 1 is both sent and received. It is not in the statement directly, but we already have it from the multiplication rule: $P(A \cap B) = P(B \mid A)\,P(A)$. It is the top leaf of the tree.

Before looking at the figure below, see if you can find the top (one cell of the table), the bottom (a column total), and the share.

```figure
steps
Part b in three steps on the table of joint probabilities, with signal sent down the side and signal received across the top. Step 1, the top of the fraction is one cell, 0.38. Step 2, the bottom is the total of the received-1 column, 0.44. Step 3, the share is 0.38 over 0.44, about 0.864.
```

$$
\begin{aligned}
P(A \mid B)
  &= \frac{P(B \mid A)\,P(A)}
          {P(B)} \\[4pt]
  &= \frac{0.95 \times 0.4}{0.44}
   = \frac{0.38}{0.44} \\[4pt]
  &= 0.8636\ldots
   \approx 0.864
\end{aligned}
$$

On average, of every 44 ones received, 38 were sent as ones. And the answer to the guess from earlier: 0.864 is less than 0.95.

## Why 0.864 is lower than 0.95

Both $P(B \mid A)$ and $P(A \mid B)$ are shares that have the same piece, 0.38, on top. What differs is the whole they divide by.

```figure
area
The sample space drawn twice as a rectangle of area 1. Each column is as wide as its share of signals sent, and cut by the chance of what arrives, a received 0 on top and a received 1 below. The area of a piece, width times height, is a leaf of the tree. Left, given A: the whole is the 1-sent column, outlined. Right, given B: the whole is the two received-1 pieces, inside a dashed frame.
```

$P(B \mid A)$ is a share of the sent 1s:

$$
\frac{0.38}{0.38 + 0.02}
  = \frac{0.38}{0.4} = 0.95
$$

$P(A \mid B)$ is a share of the received 1s:

$$
\frac{0.38}{0.38 + 0.06}
  = \frac{0.38}{0.44} \approx 0.864
$$

Both wholes contain the same 0.38 piece. The sent 1s add 0.02, the 1s that arrive as 0s. The received 1s add 0.06, the 0s that flip to 1. The second whole is larger, so its share is smaller.

Why is the 0.06 piece three times the area of the 0.02 piece? Two reasons. First, it is twice as tall: a 0 flips more often than a 1 does (0.1 against 0.05). Second, it is 1.5 times as wide: 0s are sent more often than 1s (0.6 against 0.4).

## The name of this step: Bayes' theorem

Finding $P(A \mid B)$ from $P(B \mid A)$ means going from the chance of what is seen, given its cause (the signal received, given the signal sent), to the chance of the cause given what is seen.

The recipe used in part (b), the multiplication rule on top and the law of total probability underneath, is called **Bayes' theorem**. The [general statement for any number of causes, and its proof](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) are in the first post of week 4.

## Where the two calculations turn up

This pair of calculations appears wherever a hidden state is judged from a signal that can be wrong. The error rates are measured on cases whose true state is known. The question in use runs the other way.

- **Medical test.** The [blood test](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) gives rates from people whose condition is known. A patient with a positive result needs the chance of the disease given the result.
- **Spam filter.** Training data tell you [how often a word appears in spam](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/). The filter needs the chance that an email containing that word is spam.
- **A channel with noise**, the problem in this post.
- **Scoring a classifier.** [Recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) is $P(\text{flagged} \mid \text{positive})$; [precision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) is $P(\text{positive} \mid \text{flagged})$. Each is [one cell divided by one of two different totals](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/). Going from recall to precision is the same turn as part (b).
- **Alerting rule on a sign-in service.** Tests on known attacks and on normal sign-ins give the chance the rule fires in each case. The engineer paged at night needs the chance of a real attack given that it fired. When attacks are rare and the rule sometimes fires on normal sign-ins, this can be far lower than the chance the rule fires on an attack.

The table in the figure of part (b) is laid out like a [confusion matrix](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/): truth (the signal sent) down the side, report (the signal received) across the top. If you treat a 1 as the positive class and a received 1 as a flag, then recall is 0.95, a share of the top row, and precision is 0.864, a share of the left column.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $A$ | "A": a 1 is sent |
| $\bar{A}$ | "A bar" or "not A": complement of $A$, a 0 is sent. Same as $A^c$ |
| $B$ | "B": a 1 is received |
| $\bar{B}$ | "B bar" or "not B": a 0 is received |
| $P(B \mid A)$ | "probability of B given A": share of the sent 1s that arrive as 1s |
| $P(A \mid B)$ | "probability of A given B": share of the received 1s that were sent as 1s |
| $P(A \cap B)$ | "probability of A and B": a 1 sent and a 1 received |

## What to remember

- A binary channel's error rates are conditional probabilities given the signal sent.
- Name the events, then turn each sentence into a probability. "A sent 1 is correctly received" is $P(B \mid A)$: the sent signal goes after the bar.
- The complement rule works inside one condition: $P(\bar{B} \mid A) = 1 - P(B \mid A)$. Probabilities with different conditions need not add to 1.
- **(a)** $A$ and $\bar{A}$ partition $S$, so total probability gives $P(B) = 0.44$.
- **(b)** $P(A \mid B) = 0.38 / 0.44 \approx 0.864$. Same top as $P(B \mid A)$, but a larger whole: $0.38 + 0.06$ against $0.38 + 0.02$.
- Turning a condition round is Bayes' theorem. Recall and precision are one such pair.

## Test yourself

1. A 0 is received. What is the chance that a 0 was sent?

2. A 1 is received. Find the chance that a 0 was sent, in two ways: from the table, and from the answer to part (b).

3. Find the error: "A sent 1 arrives as 1 with probability 0.95 and a sent 0 arrives as 1 with probability 0.1. These add to 1.05, so the channel is described wrongly."

4. Are $A$ and $B$ [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/)? Use the product test, and say what the result means for the channel.

5. A spam filter flags 90 percent of the spam it sees, and 97 percent of the emails it flags are spam. Write each as a conditional probability. Which is recall, and which is precision?

6. Draw the channel's tree from memory, with a number on every branch and leaf. Mark the leaves where a 0 is received and add them.

> **Answers.**
>
> 1. The two leaves for "0 received" give $P(\bar{B}) = 0.02 + 0.54 = 0.56$ (also $1 - 0.44$). The joint probability is $P(\bar{A} \cap \bar{B}) = 0.9 \times 0.6 = 0.54$. So $P(\bar{A} \mid \bar{B}) = 0.54 / 0.56 \approx 0.964$. On this channel, a received 0 can be trusted more than a received 1.
>
> 2. From the table: $P(\bar{A} \mid B) = 0.06 / 0.44 \approx 0.136$. From part (b): $A$ and $\bar{A}$ are complements under the one condition $B$, so $1 - 0.8636 \approx 0.136$.
>
> 3. 0.95 and 0.1 are shares of different groups, the sent 1s and the sent 0s. Nothing requires them to add to 1. The pairs that must add to 1 share a condition: 0.95 and 0.05 (both given a 1 was sent), 0.1 and 0.9 (both given a 0 was sent).
>
> 4. $P(A)\,P(B) = 0.4 \times 0.44$, which is $0.176$. $P(A \cap B) = 0.38$. These are different, so $A$ and $B$ are dependent. The received signal carries information about the sent one: a 1 arriving raises the chance that a 1 was sent from 0.4 to 0.864. If the output were independent of the input, it would tell the receiver nothing.
>
> 5. $P(\text{flagged} \mid \text{spam}) = 0.90$. This is recall: the condition is the true class. $P(\text{spam} \mid \text{flagged}) = 0.97$. This is precision: the condition is the filter's answer.
>
> 6. First branches: 0.4 (1 sent) and 0.6 (0 sent). From "1 sent": 0.95 and 0.05. From "0 sent": 0.1 and 0.9. Leaves: 0.38, 0.02, 0.06, 0.54. The "0 received" leaves are 0.02 and 0.54, adding to $0.02 + 0.54 = 0.56$.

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

```html figure=area
<svg viewBox="0 0 300 276" role="img" aria-label="The sample space drawn twice as a rectangle of area 1. Two columns: 1 sent, 0.4 wide, and 0 sent, 0.6 wide. Each column is cut by the signal received, a received 1 at the bottom, so each piece's area is a chance of both: 1 sent and received 0.38, 1 sent but received as 0 0.02, 0 sent and received 0.54, 0 sent but received as 1 0.06. Left, given A: the whole is the 1-sent column, outlined, area 0.4, and the 0.38 piece in the accent colour is 0.95 of it. Right, given B: the whole is the two received-1 pieces inside a dashed frame, 0.38 in the accent colour and 0.06 grey, area 0.44, so the share is 0.38 over 0.44, about 0.864.">
  <style>.area-cell { fill: var(--surface); stroke: var(--line); } .area-hi { fill: var(--accent); } .area-mid { fill: var(--muted); } .area-on { fill: var(--bg); } .area-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .area-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 2; } .area-tick { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="14" y="14">given A: 1 sent</text>
  <text class="fig-note" x="38.8" y="33" text-anchor="middle">0.02</text>
  <rect class="area-cell" x="14" y="40" width="49.6" height="7.5"/>
  <rect class="area-hi" x="14" y="47.5" width="49.6" height="142.5"/>
  <rect class="area-cell" x="63.6" y="40" width="74.4" height="135"/>
  <rect class="area-cell" x="63.6" y="175" width="74.4" height="15"/>
  <text class="fig-text area-on" x="38.8" y="122.5" text-anchor="middle">0.38</text>
  <text class="fig-note" x="100.8" y="111.5" text-anchor="middle">0.54</text>
  <text class="fig-note" x="100.8" y="186.3" text-anchor="middle">0.06</text>
  <rect class="area-a" x="14" y="40" width="49.6" height="150"/>
  <path class="area-tick" d="M14 196 V204 M14 200 H63.6 M63.6 196 V204 M63.6 200 H138 M138 196 V204"/>
  <text class="fig-note" x="38.8" y="216" text-anchor="middle">0.4</text>
  <text class="fig-note" x="100.8" y="216" text-anchor="middle">0.6</text>
  <text class="fig-note" x="38.8" y="230" text-anchor="middle">1 sent</text>
  <text class="fig-note" x="100.8" y="230" text-anchor="middle">0 sent</text>
  <text class="fig-text" x="14" y="252">0.38 / 0.4 = 0.95</text>
  <text class="fig-note" x="14" y="268">P(B | A)</text>
  <text class="fig-text" x="162" y="14">given B: 1 received</text>
  <text class="fig-note" x="186.8" y="33" text-anchor="middle">0.02</text>
  <rect class="area-cell" x="162" y="40" width="49.6" height="7.5"/>
  <rect class="area-hi" x="162" y="47.5" width="49.6" height="142.5"/>
  <rect class="area-cell" x="211.6" y="40" width="74.4" height="135"/>
  <rect class="area-mid" x="211.6" y="175" width="74.4" height="15"/>
  <text class="fig-text area-on" x="186.8" y="122.5" text-anchor="middle">0.38</text>
  <text class="fig-note" x="248.8" y="111.5" text-anchor="middle">0.54</text>
  <text class="fig-text area-on" x="248.8" y="186.3" text-anchor="middle">0.06</text>
  <path class="area-b" d="M162 47.5 H211.6 V175 H286 V190 H162 Z"/>
  <path class="area-tick" d="M162 196 V204 M162 200 H211.6 M211.6 196 V204 M211.6 200 H286 M286 196 V204"/>
  <text class="fig-note" x="186.8" y="216" text-anchor="middle">0.4</text>
  <text class="fig-note" x="248.8" y="216" text-anchor="middle">0.6</text>
  <text class="fig-note" x="186.8" y="230" text-anchor="middle">1 sent</text>
  <text class="fig-note" x="248.8" y="230" text-anchor="middle">0 sent</text>
  <text class="fig-text" x="162" y="252">0.38 / 0.44 = 0.864</text>
  <text class="fig-note" x="162" y="268">P(A | B)</text>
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
