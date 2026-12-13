---
title: "[Draft] Bayes' theorem: turning a conditional probability round"
date: 2026-11-21
description: "How to find the chance of each possible cause once its effect has been seen, from the chance of the effect under each cause: the statement of Bayes' theorem, why each condition is there, how it differs from the law of total probability, and the proof one step at a time."
---

A conditional probability has a direction, and past data usually give it the wrong way round for the question being asked. Records say how often a sign-in from each source gets flagged, or how often a spam email contains a given word. The question is the reverse: this sign-in was flagged, so where did it come from; this email contains the word, so how likely is it to be spam. Bayes' theorem turns a conditional probability round, from the chance of what was seen under each possible cause to the chance of each cause once it has been seen. That is why it is used for prediction and forecasting from past data. The Naive Bayes classifiers listed in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) work this way: they count how often each feature value appears with each class in the training data, and Bayes' theorem turns those counts into the chance of each class given the features. The theorem rests on three ideas of week 3: [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/), [the multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) and [the law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability/).

## A question already turned round once

Week 3's channel, in [A noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-binary-channel/), asked this kind of question. Its error rates give the chance of what is received once the sent signal is known: a sent 1 arrives as a 1 with probability 0.95, a sent 0 arrives as a 1 with probability 0.1, and 40 percent of the signals sent are 1s. Part (b) asked the reverse, the chance that a 1 was sent once a 1 is received. The answer came from the definition of conditional probability, with the top of the fraction found by the multiplication rule and the bottom by total probability:

$$
\begin{aligned}
&P(\text{1 sent} \mid \text{1 received}) \\
&\quad = \frac{0.95 \times 0.4}{0.95 \times 0.4 + 0.1 \times 0.6} \\
&\quad = \frac{0.38}{0.44} \approx 0.864
\end{aligned}
$$

That recipe, written for any number of possible causes, is Bayes' theorem.

## The statement

A system records 100 sign-ins in a day, and each came in one of four ways.

```figure
signins
Each square is one sign-in, and each band is the way it came in. The 20 filled squares are the sign-ins flagged as risky, the event A. No console sign-in was flagged.
```

Take each sign-in as equally likely to be picked, so a probability is a count out of 100, the classical probability of [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/). The bands are events: $E_1$ is "came in through the web", $E_2$ through the app and $E_3$ through the API. They are mutually exclusive, which means no two of them share an outcome ([Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/)), because a sign-in comes in one way only. The same post gives two words the proof below rests on: the union $E_1 \cup E_2$ is the outcomes in either event, and the intersection $E_1 \cap E_2$ is the outcomes in both. The 10 console sign-ins belong to none of the three events. The event $A$ is "flagged".

The records give each way in its flag rate, such as $P(A \mid E_3) = 9/10$. The question goes the other way: given that a sign-in was flagged, find the chance that it came through the API. Work it out from the picture before reading on.

Bayes' theorem answers it with a formula. Let $E_1, E_2, \dots, E_n$ be mutually exclusive events of a sample space $S$, each with $P(E_i) > 0$. Let $A$ be an event of $S$ with $P(A) > 0$ that lies inside their union, $A \subseteq E_1 \cup \dots \cup E_n$. Then for each $i$ from 1 to $n$:

$$
\begin{aligned}
&P(E_i \mid A) \\
&\quad = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)}
\end{aligned}
$$

Here $E_i$ is the one event asked about and $A$ is the event that was observed. $P(E_i)$ is the chance of $E_i$ before anything is observed, and $P(A \mid E_i)$ is the chance of observing $A$ when $E_i$ holds. The sum in the denominator runs over all the events $E_1$ to $E_n$, so it has its own index letter, $j$; written with $i$, it would clash with the one event on top. Week 3 called the same events $A_1, \dots, A_k$ and the observed event $B$.

Each condition has a job. $P(E_i) > 0$ is needed because $P(A \mid E_i)$ is defined as $P(A \cap E_i) / P(E_i)$, and a division by zero has no value. $P(A) > 0$ is needed for the same reason on the left: $P(E_i \mid A)$ divides by $P(A)$. The last two conditions, mutually exclusive events and $A$ inside their union, are what the proof uses to find $P(A)$.

On the sign-ins, $P(E_1) = 0.5$, $P(E_2) = 0.3$ and $P(E_3) = 0.1$, and the flag rates are 0.1, 0.2 and 0.9. The three products $P(A \mid E_j)\,P(E_j)$ are $0.1 \times 0.5 = 0.05$, $0.2 \times 0.3 = 0.06$ and $0.9 \times 0.1 = 0.09$, and the one for $E_3$ goes on top:

$$
\begin{aligned}
&P(E_3 \mid A) \\
&\quad = \frac{0.09}{0.05 + 0.06 + 0.09} \\
&\quad = \frac{0.09}{0.20} = 0.45
\end{aligned}
$$

That is 9 of the 20 filled squares, the count the picture gives.

## Reading the formula

The left side is the definition of conditional probability. The event after the bar is the one known to have happened, so its probability is the bottom of the fraction:

$$
P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)}
$$

A quick reading of this fraction gives $P(A \mid E_i)$, which is the wrong way round: dividing by $P(A)$ makes $A$ the condition. The right side of Bayes' theorem writes out the top and the bottom of this same fraction in terms that are known.

The numerator is the multiplication rule. From $P(A \mid E_i) = P(A \cap E_i) / P(E_i)$, multiplying both sides by $P(E_i)$ gives $P(A \cap E_i) = P(A \mid E_i)\,P(E_i)$. To remember it, reverse the condition: $E_i$ given $A$ on the left becomes $A$ given $E_i$ on top, times $P(E_i)$.

The denominator is $P(A)$, written by the law of total probability as a sum with one term for each $E_j$. It is the total probability of this one event $A$. For another observed event the bottom is another number; on the sign-ins it is 0.20, the share of all sign-ins that were flagged. Each part, on the sign-ins, with the numerator and the denominator in the last two rows:

| Part | Share of | Share |
| --- | --- | --- |
| $P(E_3 \mid A)$ | the 20 flagged | $\dfrac{9}{20}$ |
| $P(A \mid E_3)$ | the 10 API | $\dfrac{9}{10}$ |
| $P(E_3)$ | all 100 | $\dfrac{10}{100}$ |
| $P(A \cap E_3)$ | all 100 | $\dfrac{9}{100}$ |
| $P(A)$ | all 100 | $\dfrac{20}{100}$ |

## What changes from total probability

Both results start from the same picture: mutually exclusive events $E_1$ to $E_n$ and an event $A$ lying across them. Both need the $E_i$ to be mutually exclusive, so that is not where they differ. The law of total probability also needs the $E_i$ to be exhaustive, which means their union is the whole sample space, $E_1 \cup \dots \cup E_n = S$. Bayes' theorem asks only that their union contains $A$.

```figure
conditions
The same strips and the same oval A twice. On top the strips fill S, as the law of total probability needs. Below, S is bigger than the strips, and only A has to lie inside them.
```

A rectangle cut into strips, as in the upper panel, can look as if the strips must fill the sample space. They do not have to. The statement's words "mutually exclusive events of a sample space $S$" say that each $E_i$ is a subset of $S$ and that the $E_i$ do not overlap; their union can still leave part of $S$ out. A second, larger box drawn round the strips is then the sample space, and the margin between the two boxes holds the outcomes in no $E_i$. In the sign-ins, the console band is that margin.

| | Total prob. | Bayes |
| --- | --- | --- |
| $E_i$ mutually exclusive | yes | yes |
| union of the $E_i$ | all of $S$ | contains $A$ |
| gives | $P(A)$ | $P(E_i \mid A)$ |

In this week's letters, the two formulas are:

$$
\begin{gathered}
P(A) = \textstyle\sum_{j=1}^{n} P(A \mid E_j)\,P(E_j) \\
P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{P(A)}
\end{gathered}
$$

The weaker condition costs nothing in practice. If the $E_i$ only cover $A$, add one more event made of everything outside them, $E_{n+1} = S \setminus (E_1 \cup \dots \cup E_n)$, the outcomes of $S$ in no $E_i$. The events $E_1, \dots, E_{n+1}$ are then mutually exclusive and exhaustive, a partition in week 3's word. When $P(E_{n+1}) > 0$, as the theorem asks of each event in the list, the new event can join the others in the formula. $A$ shares nothing with $E_{n+1}$, so the new term $P(A \cap E_{n+1})$ is 0 and the sum does not change. In the sign-ins the console band would be $E_4$, with $P(A \mid E_4) = 0$. So Bayes' theorem for events that only cover $A$ is the same formula as for a partition. In this week's word problems the events are exhaustive anyway: the three candidates for manager, with $\frac49 + \frac29 + \frac13 = 1$, flu or measles, spam or not spam ([Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/)), and play or not play ([Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)).

## The proof, step by step

The proof is the proof of the law of total probability with its first line changed. That proof started from $B = B \cap S$ and then replaced $S$ by the union of the events, which needs the events to fill $S$. Here $A$ lies inside the union, so $A$ already equals $A$ intersected with the union, and the proof starts there. The figure runs the steps on the 20 flagged sign-ins.

```figure
proof
The steps of the proof on the 20 flagged sign-ins. In step 1 each group of squares lies in one band, and no flagged sign-in came through the console. In step 4 each piece is its band's flag rate times the band's share of all sign-ins: for the web, 0.1 times 0.5.
```

In symbols, for any number $n$ of events, steps 1 to 4 find the denominator. Here $\bigcup_{i=1}^{n} E_i$ is short for $E_1 \cup \dots \cup E_n$, and $\sum_{i=1}^{n}$ for a sum of $n$ terms.

$$
\begin{aligned}
A &= A \cap \textstyle\left[ \bigcup_{i=1}^{n} E_i \right] \\
&= \textstyle\bigcup_{i=1}^{n} (A \cap E_i) \\
P(A) &= \textstyle\sum_{i=1}^{n} P(A \cap E_i) \\
&= \textstyle\sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)
\end{aligned}
$$

Each line has its own reason.

1. $A \subseteq \bigcup E_i$, and a set intersected with a larger set that contains it is the set itself.
2. Intersection distributes over union: $A \cap (E_1 \cup E_2)$ is the same set as $(A \cap E_1) \cup (A \cap E_2)$, and the same holds for any number of sets. This cuts $A$ into one piece for each $E_i$.
3. The pieces do not overlap, because the $E_i$ do not: for $i \ne j$, $(A \cap E_i) \cap (A \cap E_j)$ is $A \cap (E_i \cap E_j)$, which is $\varnothing$, the empty set. The probability of a union of mutually exclusive events is the sum of their probabilities, axiom 3 of [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/), here for $n$ events.
4. The multiplication rule, once for each piece.

Step 5 puts one piece over the sum. That piece is the numerator, $P(A \cap E_i)$, and the same rule gives it. Putting the numerator and the denominator into the definition gives the theorem:

$$
\begin{aligned}
&P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)} \\
&\quad = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)}
\end{aligned}
$$

Step 1 is where the proof uses that the $E_i$ cover $A$, and step 3 is where it uses that they are mutually exclusive. A part of $A$ outside every $E_i$ would be missing from the sum, and an outcome in two of the $E_i$ would be counted twice.

## How to remember it

Reverse the condition for the numerator, and add up the same product for every $E_j$ for the denominator. A tree diagram ([Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/)) shows the formula as a picture. The first branches are the $E_i$ with their probabilities, the second branches are $A$ or not $A$ given each one, and multiplying along a path gives the probability of its leaf.

```figure
tree
The sign-ins as a tree. The four A leaves are the numerators of Bayes' theorem, one for each way in, and their sum, 0.20, is the denominator. E3 given A is one A leaf's share of all the A leaves.
```

Read forwards, the tree gives the chance of each path. Read backwards from the $A$ leaves, it gives Bayes' theorem: once $A$ is known, only the paths that end in $A$ are possible, and each $E_i$ gets its leaf's share of them. The shares of the four ways in add to 1, because a flagged sign-in came in through one of them. Week 3's channel tree, read the same way, gives its 0.864: the 0.38 leaf's share of the two leaves that end in a received 1, $0.38 + 0.06 = 0.44$. The names that machine learning gives these parts, prior for $P(E_i)$, likelihood for $P(A \mid E_i)$ and posterior for $P(E_i \mid A)$, are in [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/).

## The mistake to avoid

$P(A \mid E_i)$ and $P(E_i \mid A)$ are different numbers. On the sign-ins $P(A \mid E_3) = 0.9$ and $P(E_3 \mid A) = 0.45$.

```figure
reversed
The same 100 sign-ins and the same 9 squares, counted as shares of two different wholes. The whole is the event after the bar: the API band on top, the flagged sign-ins below.
```

Both shares have the same top, the 9 sign-ins that are flagged and came through the API. They differ in the whole they are a share of, and the whole is the event after the bar, the reduced sample space of [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/). A word problem makes the mix-up easy, since the sentence that gives $P(A \mid E_1)$ can sound like the question about $P(E_1 \mid A)$; the managers example of [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/) gives $P(A \mid E_1) = \frac{3}{10}$ and asks for $P(E_1 \mid A)$.

The same turn comes up on call. Testing tells how often a compromised account trips an alert, $P(\text{alert} \mid \text{compromised})$. The person on call wants the other number, the chance that an account which tripped the alert is compromised. When compromised accounts are rare, most alerts can come from healthy accounts even if the alert catches nearly every compromised one. Bayes' theorem is how to get from the first number, with how rare compromise is and how often healthy accounts trip the alert, to the second.

## What to remember

- Bayes' theorem gives $P(E_i \mid A)$ from $P(A \mid E_i)$ and $P(E_i)$: the chance of each cause once the effect is seen, from the chance of the effect under each cause.
- On top, reverse the condition: $P(A \mid E_i)\,P(E_i)$, which is $P(A \cap E_i)$ by the multiplication rule. Below, $P(A)$: the same product summed over every $E_j$, by total probability.
- The conditions: the $E_i$ mutually exclusive, each with $P(E_i) > 0$; $P(A) > 0$; and $A$ inside the union of the $E_i$. The $E_i$ need not fill $S$, which the law of total probability asks for.
- The proof: $A = A \cap \bigcup E_i = \bigcup (A \cap E_i)$; the pieces do not overlap, so their probabilities add; each piece comes from the multiplication rule.
- On a tree, $P(E_i \mid A)$ is one $A$ leaf's share of all the $A$ leaves.
- $P(A \mid E_i)$ and $P(E_i \mid A)$ share a numerator and differ in the whole: the event after the bar.

## Test yourself

1. On the sign-ins, find $P(E_1 \mid A)$ and $P(E_2 \mid A)$ with the formula, and check each by counting squares. Do the shares of the four ways in add to 1?
2. Find the error: "90 percent of API sign-ins are flagged, so 90 percent of flagged sign-ins came through the API."
3. In the binary channel of week 3, a sent 0 arrives as a 0 with probability 0.9, and a sent 1 arrives as a 0 with probability 0.05. Suppose now that 70 percent of the signals sent are 1s, in place of 40 percent. A 0 is received. What is the chance a 0 was sent?
4. Roll one die, with $E_1 = \{1, 2\}$ and $E_2 = \{3, 4\}$. (a) With $A = \{1, 3\}$, do the conditions of Bayes' theorem hold? Find $P(E_1 \mid A)$ with the formula and check it by counting. (b) With $A = \{1, 5\}$, which condition fails, and what goes wrong if the formula is used anyway?
5. Sketch a sample space $S$, three strips $E_1$, $E_2$, $E_3$ that do not fill it, and an event $A$ the theorem allows. Shade the part of $A$ whose share of $A$ is $P(E_2 \mid A)$.
6. Without looking, write the four lines that prove $P(A) = \sum_{i} P(A \mid E_i)\,P(E_i)$, with the reason for each.

> **Answers.**
>
> 1. $P(E_1 \mid A) = 0.05 / 0.20 = 0.25$, from $0.1 \times 0.5 = 0.05$ on top; that is 5 of the 20 filled squares. $P(E_2 \mid A) = 0.06 / 0.20 = 0.30$, from $0.2 \times 0.3 = 0.06$; 6 of 20. With $P(E_3 \mid A) = 0.45$ and 0 for the console, the four add to $0.25 + 0.30 + 0.45 + 0 = 1$.
> 2. 90 percent is $P(A \mid E_3)$, a share of the 10 API sign-ins. The share of flagged sign-ins that came through the API is $P(E_3 \mid A) = 9/20 = 0.45$, a share of the 20 flagged ones. The two have the same top, 9, and different wholes.
> 3. Now 30 percent of the signals sent are 0s, so the numerator is $0.9 \times 0.3 = 0.27$. The denominator adds the other way to receive a 0, a sent 1 flipped: $0.27 + 0.05 \times 0.7$, which is $0.27 + 0.035 = 0.305$. So the chance a 0 was sent is $0.27 / 0.305 \approx 0.885$. With 40 percent 1s it was $0.54 / 0.56 \approx 0.964$; with fewer 0s sent, a received 0 is less likely to have been sent as a 0.
> 4. (a) Yes. $E_1$ and $E_2$ share nothing, each has probability $\frac13$, $P(A) = \frac26 > 0$, and $A$ lies inside $\{1, 2, 3, 4\}$. They are not exhaustive, since 5 and 6 are in neither, and the theorem does not need that. $P(A \mid E_1) = P(A \mid E_2) = \frac12$, so each product is $\frac12 \times \frac13 = \frac16$, and $P(E_1 \mid A) = \frac{1/6}{1/6 + 1/6} = \frac12$. By counting, $A$ has two faces and one of them, the 1, is in $E_1$: $\frac12$. (b) The 5 is in no $E_i$, so $A$ is not inside their union. The formula gives $\frac{1/6}{1/6 + 0} = 1$, but the true value is $\frac{1/6}{2/6} = \frac12$. The sum in the denominator misses the 5, so it is $\frac16$ and not $P(A) = \frac26$.
> 5. A box $S$ with a smaller rectangle inside cut into three strips, a margin of $S$ outside the strips, and $A$ drawn wholly inside the rectangle, crossing the strips. The shaded part is the piece of $A$ in the $E_2$ strip.
> 6. $A = A \cap \bigcup E_i$, because $A$ lies inside the union. $= \bigcup (A \cap E_i)$, because intersection distributes over union. $P(A) = \sum P(A \cap E_i)$, because the pieces do not overlap (the $E_i$ do not), so axiom 3 adds them. $= \sum P(A \mid E_i)\,P(E_i)$, by the multiplication rule for each piece.

## Figures

```html figure=signins
<svg viewBox="0 0 300 210" role="img" aria-label="100 sign-ins drawn as a grid of 100 squares in four bands: E1, web, 50 sign-ins, 5 of them flagged; E2, app, 30, 6 flagged; E3, API, 10, 9 flagged; console, 10, none flagged. The 20 flagged sign-ins, the event A, are filled. Every flagged square lies in E1, E2 or E3.">
  <style>.signins-cell { fill: var(--surface); stroke: var(--line); } .signins-a { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="15">100 sign-ins</text>
  <text class="fig-text" x="292" y="15" text-anchor="end">filled: flagged, A</text>
  <text class="fig-note" x="8" y="73">E1 web: 5 of 50</text>
  <text class="fig-note" x="8" y="143">E2 app: 6 of 30</text>
  <text class="fig-note" x="8" y="181">E3 API: 9 of 10</text>
  <text class="fig-note" x="8" y="203">console: 0 of 10</text>
  <g data-count="100"><rect class="signins-cell" x="124" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="252" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="30" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="252" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="46" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="252" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="62" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="252" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="78" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="252" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="94" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="252" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="116" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="252" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="132" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="252" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="148" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="140" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="156" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="172" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="188" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="204" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="220" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="236" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="252" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-a" x="268" y="170" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="124" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="140" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="156" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="172" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="188" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="204" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="220" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="236" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="252" y="192" width="14" height="14" rx="2" data-item/><rect class="signins-cell" x="268" y="192" width="14" height="14" rx="2" data-item/></g>
</svg>
```

```html figure=conditions
<svg viewBox="0 0 300 276" role="img" aria-label="Two pictures of a sample space S with strips E1, E2, E3 and so on to En, and an oval event A lying across the strips. Top, the case of total probability: the strips fill all of S. Bottom, the case of Bayes' theorem: the strips sit inside a larger S, with a margin of S that is in no Ei, and A lies wholly inside the strips.">
  <style>.conditions-frame { fill: none; stroke: var(--muted); } .conditions-strip { fill: none; stroke: var(--fg); stroke-width: 1.5; } .conditions-a { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); stroke-width: 1.5; } .conditions-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">total probability: Ei fill S</text>
  <ellipse class="conditions-a" cx="122" cy="82" rx="70" ry="20"/>
  <rect class="conditions-frame" x="8" y="24" width="284" height="100" rx="4"/>
  <rect class="conditions-strip" x="8" y="24" width="284" height="100"/>
  <path class="conditions-strip" d="M64.8 24 V124"/>
  <path class="conditions-strip" d="M121.6 24 V124"/>
  <path class="conditions-strip" d="M178.4 24 V124"/>
  <path class="conditions-strip" d="M235.2 24 V124"/>
  <text class="fig-note" x="36.4" y="38" text-anchor="middle">E1</text>
  <text class="fig-note" x="93.2" y="38" text-anchor="middle">E2</text>
  <text class="fig-note" x="150" y="38" text-anchor="middle">E3</text>
  <text class="fig-note" x="206.8" y="38" text-anchor="middle">...</text>
  <text class="fig-note" x="263.6" y="38" text-anchor="middle">En</text>
  <text class="fig-text conditions-acc" x="150" y="86" text-anchor="middle">A</text>
  <text class="fig-note" x="284" y="116" text-anchor="end">S</text>
  <text class="fig-text" x="8" y="156">Bayes' theorem: Ei cover A</text>
  <ellipse class="conditions-a" cx="122" cy="222" rx="70" ry="20"/>
  <rect class="conditions-frame" x="8" y="164" width="284" height="100" rx="4"/>
  <rect class="conditions-strip" x="24" y="176" width="196" height="76"/>
  <path class="conditions-strip" d="M63.2 176 V252"/>
  <path class="conditions-strip" d="M102.4 176 V252"/>
  <path class="conditions-strip" d="M141.6 176 V252"/>
  <path class="conditions-strip" d="M180.8 176 V252"/>
  <text class="fig-note" x="43.6" y="190" text-anchor="middle">E1</text>
  <text class="fig-note" x="82.8" y="190" text-anchor="middle">E2</text>
  <text class="fig-note" x="122" y="190" text-anchor="middle">E3</text>
  <text class="fig-note" x="161.2" y="190" text-anchor="middle">...</text>
  <text class="fig-note" x="200.4" y="190" text-anchor="middle">En</text>
  <text class="fig-text conditions-acc" x="122" y="226" text-anchor="middle">A</text>
  <text class="fig-note" x="284" y="256" text-anchor="end">S</text>
  <text class="fig-note" x="256" y="218" text-anchor="middle">in no Ei</text>
</svg>
```

```html figure=proof
<svg viewBox="0 0 300 356" role="img" aria-label="The proof in five steps on the 20 flagged sign-ins, drawn as a row of 20 squares. Step 1: A lies inside E1, E2 and E3, one group of squares in each band, and none in the console band. Step 2: the bands cut A into three pieces of 5, 6 and 9 that do not overlap. Step 3: the pieces add up, 5 + 6 + 9 = 20, so P(A) is 0.20. Step 4: each piece is its rate times its band share: 0.1 x 0.5 = 0.05, 0.2 x 0.3 = 0.06, 0.9 x 0.1 = 0.09. Step 5: the API piece over the sum, 0.09 / 0.20 = 0.45.">
  <style>.proof-a { fill: var(--accent); } .proof-old { fill: var(--muted); } .proof-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; } .proof-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  A lies inside E1, E2, E3</text>
  <g data-count="20"><rect class="proof-a" x="19" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="31" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="43" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="55" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="67" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="91" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="103" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="115" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="127" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="139" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="151" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="175" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="187" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="199" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="211" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="223" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="235" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="247" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="259" y="26" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="271" y="26" width="10" height="10" rx="2" data-item/></g>
  <rect class="proof-cut" x="16" y="23" width="268" height="16" rx="2"/>
  <text class="fig-note" x="292" y="16" text-anchor="end">console: 0</text>
  <text class="fig-note" x="48" y="51" text-anchor="middle">E1</text>
  <text class="fig-note" x="126" y="51" text-anchor="middle">E2</text>
  <text class="fig-note" x="228" y="51" text-anchor="middle">E3</text>
  <text class="fig-text" x="8" y="64">2  the bands cut A into pieces</text>
  <g data-count="20"><rect class="proof-old" x="19" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="31" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="43" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="55" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="67" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="91" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="103" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="115" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="127" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="139" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="151" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="175" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="187" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="199" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="211" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="223" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="235" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="247" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="259" y="74" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="271" y="74" width="10" height="10" rx="2" data-item/></g>
  <rect class="proof-cut" x="16" y="71" width="64" height="16" rx="2"/>
  <rect class="proof-cut" x="88" y="71" width="76" height="16" rx="2"/>
  <rect class="proof-cut" x="172" y="71" width="112" height="16" rx="2"/>
  <text class="fig-note" x="48" y="99" text-anchor="middle">in E1: 5</text>
  <text class="fig-note" x="126" y="99" text-anchor="middle">in E2: 6</text>
  <text class="fig-note" x="228" y="99" text-anchor="middle">in E3: 9</text>
  <text class="fig-text" x="8" y="146">3  the pieces do not overlap: add</text>
  <g data-count="20"><rect class="proof-old" x="19" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="31" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="43" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="55" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="67" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="91" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="103" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="115" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="127" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="139" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="151" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="175" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="187" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="199" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="211" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="223" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="235" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="247" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="259" y="156" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="271" y="156" width="10" height="10" rx="2" data-item/></g>
  <text class="fig-text proof-acc" x="150" y="181" text-anchor="middle">5 + 6 + 9 = 20, P(A) = 0.20</text>
  <text class="fig-text" x="8" y="210">4  each piece: rate x band share</text>
  <g data-count="20"><rect class="proof-old" x="19" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="31" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="43" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="55" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="67" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="91" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="103" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="115" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="127" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="139" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="151" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="175" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="187" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="199" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="211" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="223" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="235" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="247" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="259" y="220" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="271" y="220" width="10" height="10" rx="2" data-item/></g>
  <text class="fig-note" x="48" y="245" text-anchor="middle">0.1 x 0.5</text>
  <text class="fig-text proof-acc" x="48" y="261" text-anchor="middle">0.05</text>
  <text class="fig-note" x="126" y="245" text-anchor="middle">0.2 x 0.3</text>
  <text class="fig-text proof-acc" x="126" y="261" text-anchor="middle">0.06</text>
  <text class="fig-note" x="228" y="245" text-anchor="middle">0.9 x 0.1</text>
  <text class="fig-text proof-acc" x="228" y="261" text-anchor="middle">0.09</text>
  <text class="fig-text" x="8" y="292">5  one piece over the sum</text>
  <g data-count="20"><rect class="proof-old" x="19" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="31" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="43" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="55" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="67" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="91" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="103" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="115" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="127" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="139" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-old" x="151" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="175" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="187" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="199" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="211" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="223" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="235" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="247" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="259" y="302" width="10" height="10" rx="2" data-item/><rect class="proof-a" x="271" y="302" width="10" height="10" rx="2" data-item/></g>
  <text class="fig-text proof-acc" x="150" y="327" text-anchor="middle">0.09 / 0.20 = 0.45</text>
</svg>
```

```html figure=tree
<svg viewBox="0 0 300 296" role="img" aria-label="A tree for the 100 sign-ins. From the start, four branches: E1 web 0.5, E2 app 0.3, E3 API 0.1, E4 console 0.1. From each, A (flagged) or not A: web 0.1 and 0.9, app 0.2 and 0.8, API 0.9 and 0.1, console 0 and 1. The eight leaves are 0.05, 0.45, 0.06, 0.24, 0.09, 0.01, 0 and 0.10, adding to 1. The four A leaves add to 0.20, and E3 given A is 0.09 over 0.20, 0.45.">
  <style>.tree-dot { fill: var(--fg); } .tree-hit { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tree-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">multiply along a path</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">leaf</text>
  <circle class="tree-dot" cx="12" cy="127" r="3"/>
  <path class="fig-line" d="M12 127 L48 43 H88"/>
  <text class="fig-note" x="68" y="38" text-anchor="middle">0.5</text>
  <text class="fig-text" x="92" y="47">E1 web</text>
  <path class="fig-line" d="M164 43 L208 32"/>
  <text class="fig-note" x="186" y="32.5" text-anchor="middle">0.1</text>
  <text class="fig-text tree-acc" x="212" y="36">A</text>
  <text class="fig-text tree-acc" x="288" y="36" text-anchor="end">0.05</text>
  <rect class="tree-hit" x="252" y="23" width="40" height="18" rx="3"/>
  <path class="fig-line" d="M164 43 L208 54"/>
  <text class="fig-note" x="186" y="61.5" text-anchor="middle">0.9</text>
  <text class="fig-note" x="212" y="58">not A</text>
  <text class="fig-note" x="288" y="58" text-anchor="end">0.45</text>
  <path class="fig-line" d="M12 127 L48 99 H88"/>
  <text class="fig-note" x="68" y="94" text-anchor="middle">0.3</text>
  <text class="fig-text" x="92" y="103">E2 app</text>
  <path class="fig-line" d="M164 99 L208 88"/>
  <text class="fig-note" x="186" y="88.5" text-anchor="middle">0.2</text>
  <text class="fig-text tree-acc" x="212" y="92">A</text>
  <text class="fig-text tree-acc" x="288" y="92" text-anchor="end">0.06</text>
  <rect class="tree-hit" x="252" y="79" width="40" height="18" rx="3"/>
  <path class="fig-line" d="M164 99 L208 110"/>
  <text class="fig-note" x="186" y="117.5" text-anchor="middle">0.8</text>
  <text class="fig-note" x="212" y="114">not A</text>
  <text class="fig-note" x="288" y="114" text-anchor="end">0.24</text>
  <path class="fig-line" d="M12 127 L48 155 H88"/>
  <text class="fig-note" x="68" y="150" text-anchor="middle">0.1</text>
  <text class="fig-text" x="92" y="159">E3 API</text>
  <path class="fig-line" d="M164 155 L208 144"/>
  <text class="fig-note" x="186" y="144.5" text-anchor="middle">0.9</text>
  <text class="fig-text tree-acc" x="212" y="148">A</text>
  <text class="fig-text tree-acc" x="288" y="148" text-anchor="end">0.09</text>
  <rect class="tree-hit" x="252" y="135" width="40" height="18" rx="3"/>
  <path class="fig-line" d="M164 155 L208 166"/>
  <text class="fig-note" x="186" y="173.5" text-anchor="middle">0.1</text>
  <text class="fig-note" x="212" y="170">not A</text>
  <text class="fig-note" x="288" y="170" text-anchor="end">0.01</text>
  <path class="fig-line" d="M12 127 L48 211 H88"/>
  <text class="fig-note" x="68" y="206" text-anchor="middle">0.1</text>
  <text class="fig-text" x="92" y="215">E4 console</text>
  <path class="fig-line" d="M164 211 L208 200"/>
  <text class="fig-note" x="186" y="200.5" text-anchor="middle">0</text>
  <text class="fig-text tree-acc" x="212" y="204">A</text>
  <text class="fig-text tree-acc" x="288" y="204" text-anchor="end">0</text>
  <rect class="tree-hit" x="252" y="191" width="40" height="18" rx="3"/>
  <path class="fig-line" d="M164 211 L208 222"/>
  <text class="fig-note" x="186" y="229.5" text-anchor="middle">1</text>
  <text class="fig-note" x="212" y="226">not A</text>
  <text class="fig-note" x="288" y="226" text-anchor="end">0.10</text>
  <text class="fig-text" x="8" y="256">A leaves: 0.05 + 0.06 + 0.09 + 0 = 0.20</text>
  <text class="fig-text tree-acc" x="8" y="276">E3 given A: 0.09 / 0.20 = 0.45</text>
</svg>
```

```html figure=reversed
<svg viewBox="0 0 300 470" role="img" aria-label="The 100 sign-ins twice. Top: the whole is the API band, E3, 10 sign-ins, and 9 of them are flagged, so A given E3 is 9 of 10, 0.9. Bottom: the whole is the 20 flagged sign-ins, A, and 9 of them came through the API, so E3 given A is 9 of 20, 0.45.">
  <style>.reversed-out { fill: none; stroke: var(--line); } .reversed-in { fill: var(--surface); stroke: var(--muted); } .reversed-hit { fill: var(--accent); } .reversed-whole { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="15">A given E3: 9 of 10 = 0.9</text>
  <text class="fig-note" x="8" y="73">E1 web</text>
  <text class="fig-note" x="8" y="143">E2 app</text>
  <text class="fig-note" x="8" y="181">E3 API</text>
  <text class="fig-note" x="8" y="203">console</text>
  <g data-count="100"><rect class="reversed-out" x="124" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="30" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="46" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="62" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="78" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="94" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="116" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="132" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="148" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="124" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="140" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="156" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="172" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="188" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="204" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="220" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="236" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="252" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="268" y="170" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="192" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="192" width="14" height="14" rx="2" data-item/></g>
  <rect class="reversed-whole" x="121.5" y="167.5" width="163" height="19" rx="2"/>
  <text class="fig-note" x="292" y="222" text-anchor="end">whole: the 10 API sign-ins</text>
  <text class="fig-text" x="8" y="257">E3 given A: 9 of 20 = 0.45</text>
  <text class="fig-note" x="8" y="315">E1 web</text>
  <text class="fig-note" x="8" y="385">E2 app</text>
  <text class="fig-note" x="8" y="423">E3 API</text>
  <text class="fig-note" x="8" y="445">console</text>
  <g data-count="100"><rect class="reversed-out" x="124" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="268" y="272" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="268" y="288" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="268" y="304" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="268" y="320" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="268" y="336" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="252" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="268" y="358" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="252" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="268" y="374" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="252" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-in" x="268" y="390" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="140" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="156" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="172" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="188" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="204" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="220" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="236" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="252" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-hit" x="268" y="412" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="124" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="140" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="156" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="172" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="188" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="204" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="220" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="236" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="252" y="434" width="14" height="14" rx="2" data-item/><rect class="reversed-out" x="268" y="434" width="14" height="14" rx="2" data-item/></g>
  <path class="reversed-whole" d="M265.5 269.5 L284.5 269.5 L284.5 428.5 L137.5 428.5 L137.5 409.5 L249.5 409.5 L249.5 355.5 L265.5 355.5 Z"/>
  <text class="fig-note" x="292" y="464" text-anchor="end">whole: the 20 flagged ones</text>
</svg>
```
