---
title: "Bayes' theorem: turning a conditional probability round"
date: 2026-11-21
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How to get from the chance of what was seen under each possible cause to the chance of each cause once it has been seen: the statement of Bayes' theorem, what each condition is for, how it differs from the law of total probability, and the proof step by step."
---

A [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) has a direction. The data you have often point in the opposite direction from the question you need to answer.

Your records might tell you how often a sign-in from each source is flagged, or how often a spam email contains a given word. But the question at hand goes the other way: this sign-in was flagged, so where did it come from? This email contains the word, so how likely is it spam?

Bayes' theorem turns the conditional probability round. Given the chance of what was observed under each possible cause, it gives you the chance of each cause once the observation has been made. It is used for prediction and forecasting from past data, and it is built on three ideas you have already seen: [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/), the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), and the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/).

In machine learning, [Naive Bayes classifiers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) count how often each feature value appears with each class in the training data. Bayes' theorem then turns those counts into the chance of each class given the features of a new example.

## A question already turned round once

Consider a [noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/): a link that carries only 0s and 1s, where noise can flip a signal. The known facts describe what happens to each signal that is sent:

- A sent 1 arrives as 1 with probability 0.95.
- A sent 0 arrives as 1 with probability 0.1.
- 40% of the signals sent are 1s, so 60% are 0s.

These are the chances of what is received given what was sent. But the receiver sees only what arrived. The question they care about is the reverse: a 1 was received, so what is the chance that a 1 was sent?

By the definition of conditional probability, the answer is the chance that a 1 was sent and a 1 was received, divided by the chance that a 1 was received. The numerator comes from the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), and the denominator is $P(\text{1 received})$ found by [total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), one term for each possible cause:

$$
\begin{aligned}
&P(\text{1 sent} \mid \text{1 received}) \\
&\quad = \frac{
  0.95 \times 0.4
}{
  0.95 \times 0.4 + 0.1 \times 0.6
} \\
&\quad = \frac{0.38}{0.44}
  \approx 0.864
\end{aligned}
$$

The same recipe works for any number of possible causes. That recipe is Bayes' theorem.

## The running example: 100 sign-ins

A system records 100 sign-ins in a day. Each came in one of four ways, and some were flagged as risky.

| Way in | Count | Flagged |
| --- | --- | --- |
| web, $E_1$ | 50 | 5 |
| app, $E_2$ | 30 | 6 |
| API, $E_3$ | 10 | 9 |
| console | 10 | 0 |

$E_1$, $E_2$ and $E_3$ are the events that a sign-in came through the web, the app and the API. The console has no event of its own.

Let $A$ be the event "flagged." There are 20 flagged sign-ins in all.

```figure
signins
One square per sign-in, one band per way in. The 20 flagged squares are filled. None are in the console band.
```

Pick one sign-in at random, with each equally likely. Because there are exactly 100 sign-ins, the probability of an event is a count out of 100: this is [classical probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).

The events $E_1$, $E_2$, $E_3$ are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/): no two share an outcome, because every sign-in comes in exactly one way. The 10 console sign-ins belong to none of the three events, and that is deliberate.

A quick reminder of two set operations that the proof will use. The [union](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $E_1 \cup E_2$ is the outcomes in either event or both. The [intersection](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $E_1 \cap E_2$ is the outcomes in both.

The data give the flag rate of each way in: for example, $P(A \mid E_3) = \frac{9}{10}$. That is the chance of being flagged given the sign-in came through the API.

Before reading further, look at the figure and try to answer this: a sign-in was flagged. What is the chance it came through the API?

## The statement

**Conditions.** Let $E_1, E_2, \dots, E_n$ be mutually exclusive events of a [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $S$, with each $P(E_i) > 0$. Let $A$ be an event of $S$ with $P(A) > 0$, and suppose $A$ lies inside the union of the $E_i$:

$$
A \subseteq E_1 \cup \dots \cup E_n
$$

Then for each $i$ from 1 to $n$:

$$
\begin{aligned}
&P(E_i \mid A) \\
&\quad = \frac{
  P(A \mid E_i)\,P(E_i)
}{
  \sum_{j=1}^{n}
    P(A \mid E_j)\,P(E_j)
}
\end{aligned}
$$

Here $E_i$ is the one cause asked about, and $A$ is the event that was observed. $P(E_i)$ is the chance of $E_i$ before anything is observed. $P(A \mid E_i)$ is the chance of observing $A$ when $E_i$ holds.

The sum in the denominator runs over all of $E_1$ through $E_n$. It uses its own index letter $j$ because $i$ is already taken by the single event in the numerator.

If the letters look different from the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), it is only a change of names. What was written $A_1, \dots, A_k$ there is $E_1, \dots, E_n$ here, and $B$ there is $A$ here.

### What each condition is for

Each condition prevents the formula from breaking:

- $P(E_i) > 0$: the [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) $P(A \mid E_i)$ is defined as $P(A \cap E_i) / P(E_i)$, so dividing by zero must be ruled out.
- $P(A) > 0$: the left side, $P(E_i \mid A)$, divides by $P(A)$, so the same protection is needed.
- Mutually exclusive, and $A$ inside the union: both are used in the proof to find $P(A)$. Without them the sum could miss part of $A$ or count part of it twice.

### On the sign-ins

For the 100 sign-ins: $P(E_1) = 0.5$, $P(E_2) = 0.3$, $P(E_3) = 0.1$. The flag rates are 0.1, 0.2, and 0.9.

Compute each product $P(A \mid E_j)\,P(E_j)$:

- $0.1 \times 0.5 = 0.05$
- $0.2 \times 0.3 = 0.06$
- $0.9 \times 0.1 = 0.09$

The product for $E_3$ goes in the numerator, and all three go in the denominator:

$$
\begin{aligned}
&P(E_3 \mid A) \\
&\quad = \frac{0.09}{0.05 + 0.06 + 0.09} \\
&\quad = \frac{0.09}{0.20} = 0.45
\end{aligned}
$$

As a sanity check, count the squares directly: 9 of the 20 flagged sign-ins came through the API.

## Reading the formula

### The left side

Start from the definition of [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/). The event after the bar is the one known to have happened, and its probability goes in the denominator:

$$
P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)}
$$

An easy slip is to read this fraction as $P(A \mid E_i)$. Dividing by $P(A)$ makes $A$ the condition, so the result is $P(E_i \mid A)$.

### The right side

The right side of Bayes' theorem is the same numerator and the same denominator, rewritten in terms that are known from the data.

The numerator uses the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/). Starting from $P(A \mid E_i) = P(A \cap E_i) / P(E_i)$ and multiplying both sides by $P(E_i)$:

$$
P(A \cap E_i) = P(A \mid E_i)\,P(E_i)
$$

The denominator is $P(A)$, found by the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) with one term for each $E_j$.

Is the denominator really the total probability? Yes, of this one event $A$. A different observed event would give a different number. Here the denominator is 0.20, the share of all 100 sign-ins that were flagged.

The table below shows each part of the formula on the sign-ins. The fourth row is the numerator of the fraction, and the fifth row is the denominator.

| Part | Share of | Share |
| --- | --- | --- |
| $P(E_3 \mid A)$ | 20 flagged | $\dfrac{9}{20}$ |
| $P(A \mid E_3)$ | 10 API | $\dfrac{9}{10}$ |
| $P(E_3)$ | all 100 | $\dfrac{10}{100}$ |
| $P(A \cap E_3)$ | all 100 | $\dfrac{9}{100}$ |
| $P(A)$ | all 100 | $\dfrac{20}{100}$ |

## What changes from total probability

Both formulas share the same picture: mutually exclusive events, with $A$ lying across them. Because both need the events to be mutually exclusive, that is not the difference.

```figure
conditions
Two sample spaces. Top: the strips fill all of S, used for total probability. Bottom: S is larger than the strips, with a margin in no Ei, and A lies wholly inside the strips, used for Bayes' theorem.
```

The [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), as it is usually stated, requires the events to be [exhaustive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/): their union must be the whole sample space, $E_1 \cup \dots \cup E_n = S$. Bayes' theorem asks only that $A$ lie inside the union. The events do not need to fill $S$.

| | Total prob. | Bayes |
| --- | --- | --- |
| $E_i$ exclusive | yes | yes |
| union of $E_i$ | all of $S$ | contains $A$ |
| gives | $P(A)$ | $P(E_i \mid A)$ |

Written in the same letters, the two formulas are:

$$
\begin{gathered}
P(A) = \textstyle\sum_{j=1}^{n}
  P(A \mid E_j)\,P(E_j) \\
P(E_i \mid A) = \frac{
  P(A \mid E_i)\,P(E_i)
}{P(A)}
\end{gathered}
$$

Do the strips have to fill the sample space? No. Each $E_i$ is a subset of $S$, and the mutually exclusive condition says they do not overlap. But the union may leave part of $S$ out. The larger box in the lower picture is $S$, and the margin between the strips and the box is outcomes in no $E_i$. In the sign-ins, that margin is the console band.

### Why the weaker condition costs nothing

Take all the outcomes of $S$ that are in no $E_i$ and call them $E_{n+1}$:

$$
E_{n+1} = S \setminus (E_1 \cup \dots \cup E_n)
$$

Now $E_1, \dots, E_{n+1}$ are mutually exclusive and exhaustive, together forming a [partition](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) of $S$. If $P(E_{n+1}) > 0$, it can join the list in the theorem. If its probability is 0, leave it out.

But $A$ shares nothing with $E_{n+1}$, because every outcome of $A$ is already inside the union of $E_1$ through $E_n$. So $P(A \cap E_{n+1}) = 0$, and the extra term adds zero to the sum. The denominator does not change.

In the sign-ins, the console band plays the role of $E_4$. It has $P(A \mid E_4) = 0$: no console sign-in was flagged.

So the formula gives the same answer whether the events merely cover $A$ or fill the whole sample space. In the [later problems](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/) the events are exhaustive anyway: three candidates for manager with chances $\frac{4}{9} + \frac{2}{9} + \frac{1}{3} = 1$, flu or measles, spam or not spam. The same is true of [play or not play](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

## The proof, step by step

The proof follows the same plan as the [proof of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), with a different starting point. That proof began by writing the event as itself intersected with $S$, then replacing $S$ by the union, which needs exhaustive events. Here, $A$ already lies inside the union, so $A$ equals $A$ intersected with the union at once.

```figure
proof
Five steps on the 20 flagged sign-ins, shown as a row of 20 squares. The bands cut A into pieces of 5, 6, and 9 that do not overlap. Each piece is a flag rate times a band share. One piece over the sum gives 0.45.
```

A note on notation: $\bigcup_{i=1}^{n} E_i$ is shorthand for $E_1 \cup \dots \cup E_n$, and $\sum_{i=1}^{n}$ is a sum of $n$ terms.

**Steps 1 through 4** build the denominator, one line each:

$$
\begin{aligned}
A &= A \cap \textstyle\left[
  \bigcup_{i=1}^{n} E_i \right] \\
&= \textstyle\bigcup_{i=1}^{n}
  (A \cap E_i) \\
P(A) &= \textstyle\sum_{i=1}^{n}
  P(A \cap E_i) \\
&= \textstyle\sum_{i=1}^{n}
  P(A \mid E_i)\,P(E_i)
\end{aligned}
$$

**Step 1.** Because $A \subseteq \bigcup E_i$, every outcome of $A$ is in the union. A set intersected with a set that contains it gives the original set back, so the intersection is just $A$.

**Step 2.** Intersection distributes over union: $A \cap (E_1 \cup E_2)$ is the same set as $(A \cap E_1) \cup (A \cap E_2)$, and likewise for any number of sets. This cuts $A$ into one piece per $E_i$.

**Step 3.** The pieces do not overlap, because the $E_i$ do not. For $i \ne j$:

$$
\begin{aligned}
&(A \cap E_i) \cap (A \cap E_j) \\
&\quad = A \cap (E_i \cap E_j) = \varnothing
\end{aligned}
$$

Since $E_i \cap E_j$ is the empty set, so is the intersection of the two pieces. The probability of the union is therefore the sum of the probabilities, by [axiom 3](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) applied to $n$ mutually exclusive events.

**Step 4.** Each term $P(A \cap E_i)$ is rewritten using the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/). This is allowed because each $P(E_i) > 0$.

**Step 5** puts one piece over the sum. The piece $P(A \cap E_i)$ in the numerator is the same multiplication rule applied once, and $P(A) > 0$ allows the division:

$$
\begin{aligned}
&P(E_i \mid A)
  = \frac{P(A \cap E_i)}{P(A)} \\
&\quad = \frac{
  P(A \mid E_i)\,P(E_i)
}{
  \sum_{j=1}^{n}
    P(A \mid E_j)\,P(E_j)
}
\end{aligned}
$$

To summarize where each condition is used: the covering condition ($A$ inside the union) enters at step 1, and the mutually exclusive condition enters at step 3. Without the first, any part of $A$ outside every $E_i$ would be missing from the sum. Without the second, an outcome of $A$ in two of the $E_i$ would be counted twice.

## How to remember it

The numerator reverses the condition: $E_i$ given $A$ on the left becomes $A$ given $E_i$, times $P(E_i)$, on the right. The denominator is the same product summed over every $E_j$.

A [tree diagram](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) makes this concrete. The first branches are the $E_i$ with their probabilities. The second branches are $A$ or not $A$, given each one. Multiply along a path to get the value at its leaf.

```figure
tree
A tree for the 100 sign-ins. The console is drawn as E4 so every sign-in has a branch. The A leaves are 0.05, 0.06, 0.09, and 0. The not-A leaves are 0.45, 0.24, 0.01, and 0.10. All eight add to 1. The A leaves add to 0.20.
```

The $A$ leaves are the possible numerators of the fraction, and their sum is the denominator.

Reading the tree forwards gives the chance of each path. Reading it backwards from the $A$ leaves answers a different question: if $A$ is known to have happened, only paths ending in $A$ are still possible. $P(E_i \mid A)$ is one $A$ leaf's share of all the $A$ leaves. For $E_3$: $0.09 / 0.20 = 0.45$. The shares of the four ways in add to 1, because every flagged sign-in came in one of the four ways.

The binary channel works the same way. Reading its tree backwards, the 0.38 leaf's share of the two leaves ending in "received 1", $0.38 + 0.06 = 0.44$, is $0.38 / 0.44 \approx 0.864$.

In machine learning, these quantities have [standard names](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/): $P(E_i)$ is the **prior** (the chance of the cause before seeing the data), $P(A \mid E_i)$ is the **likelihood** (how likely the data are under that cause), and $P(E_i \mid A)$ is the **posterior** (the chance of the cause after seeing the data).

## The mistake to avoid

$P(A \mid E_i)$ and $P(E_i \mid A)$ are different questions and, in general, different numbers. In the sign-ins, $P(A \mid E_3) = 0.9$ while $P(E_3 \mid A) = 0.45$.

```figure
reversed
The same 100 sign-ins drawn twice, with the same 9 squares filled. Top: the whole is the 10 API sign-ins. Bottom: the whole is the 20 flagged sign-ins.
```

Both fractions have the same numerator: the 9 sign-ins that are both flagged and through the API. What differs is the whole. The event after the bar is the [reduced sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/), the set of outcomes still in play. For $P(A \mid E_3)$ that whole is the 10 API sign-ins. For $P(E_3 \mid A)$ it is the 20 flagged ones.

In [word problems](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/), the sentence giving $P(A \mid E_1)$ can sound a lot like the question asking for $P(E_1 \mid A)$. The managers example gives $P(A \mid E_1) = \frac{3}{10}$ and asks for $P(E_1 \mid A)$.

### The same turn on call

Security testing gives you $P(\text{alert} \mid \text{compromised})$: how often a compromised account trips an alert. But the person on call needs $P(\text{compromised} \mid \text{alert})$: given that an alert fired, how likely is the account compromised?

When compromised accounts are rare, most alerts can come from healthy accounts, even if the alert catches nearly every compromised one. Bayes' theorem needs three numbers to find the answer: the alert rate on compromised accounts, how rare compromise is, and the alert rate on healthy accounts.

## Symbols

| Symbol | How to read it |
| --- | --- |
| $E_i$ | "E i": one of the $n$ possible causes |
| $A$ | the event observed |
| $P(E_i \mid A)$ | "probability of E i given A": chance of that cause once $A$ is seen |
| $P(A \mid E_i)$ | "probability of A given E i": chance of $A$ when that cause holds |
| $A \cap E_i$ | "A and E i": outcomes in both |
| $\bigcup_{i=1}^{n} E_i$ | "union of E i, i from 1 to n": outcomes in at least one |
| $A \subseteq \bigcup E_i$ | "A is inside the union": every outcome of $A$ is in some $E_i$ |
| $\sum_{j=1}^{n}$ | "sum over j from 1 to n" |
| $S \setminus D$ | "S without D": outcomes of $S$ not in $D$ |
| $\varnothing$ | "the empty set": no outcomes |

## What to remember

- Bayes' theorem gives $P(E_i \mid A)$ from the $P(A \mid E_j)$ and the $P(E_j)$: the chance of each cause once the effect is seen.
- Numerator: reverse the condition, $P(A \mid E_i)\,P(E_i)$, which equals $P(A \cap E_i)$. Denominator: $P(A)$, the same product summed over every $E_j$.
- Conditions: $E_i$ mutually exclusive, each $P(E_i) > 0$, $P(A) > 0$, $A$ inside the union. The $E_i$ need not fill $S$.
- Proof: $A = A \cap \bigcup E_i = \bigcup (A \cap E_i)$. The pieces do not overlap, so their probabilities add. Each piece is rewritten by the multiplication rule.
- On a tree: one $A$ leaf's share of all the $A$ leaves.
- $P(A \mid E_i)$ and $P(E_i \mid A)$: same numerator, different whole. The event after the bar determines which.

## Test yourself

1. Use the formula to find $P(E_1 \mid A)$ and $P(E_2 \mid A)$ for the sign-ins. Check each by counting squares. Do the shares of the four ways in add to 1?

2. Find the error: "90 percent of API sign-ins are flagged, so 90 percent of flagged sign-ins came through the API."

3. The binary channel: a sent 0 arrives as 0 with probability 0.9, and a sent 1 arrives as 0 with probability 0.05. Now 70 percent of signals sent are 1s (not 40 percent as before). A 0 is received. What is the chance a 0 was sent?

4. One fair die. $E_1 = \{1, 2\}$, $E_2 = \{3, 4\}$. (a) $A = \{1, 3\}$: do the conditions hold? Find $P(E_1 \mid A)$ with the formula and check by counting. (b) $A = \{1, 5\}$: which condition fails, and what goes wrong if the formula is used anyway?

5. Sketch $S$ with three strips $E_1$, $E_2$, $E_3$ that do not fill it, and an $A$ that the theorem allows. Shade the part of $A$ whose share of $A$ is $P(E_2 \mid A)$.

6. From memory: write the four lines that prove $P(A) = \sum_i P(A \mid E_i)\,P(E_i)$, with the reason for each.

> **Answers.**
>
> 1. $P(E_1 \mid A) = 0.05 / 0.20 = 0.25$, and 5 of the 20 flagged squares are in the web band. $P(E_2 \mid A) = 0.06 / 0.20 = 0.30$, and 6 of the 20 flagged squares are in the app band. With 0.45 for the API and 0 for the console: $0.25 + 0.30 + 0.45 + 0 = 1$.
>
> 2. 90 percent is $P(A \mid E_3)$, a share of the 10 API sign-ins. The claim is about $P(E_3 \mid A) = 9/20 = 0.45$, a share of the 20 flagged sign-ins. Same numerator (9), different wholes (10 versus 20).
>
> 3. 30 percent of signals are 0s. The numerator is $0.9 \times 0.3 = 0.27$. The denominator adds the flipped 1s, $0.05 \times 0.7 = 0.035$, so it is $0.27 + 0.035 = 0.305$. The answer is $0.27 / 0.305 \approx 0.885$. With 40 percent 1s instead: $0.54 / 0.56 \approx 0.964$. The same error rates but fewer 0s sent, so a received 0 is less likely to have been sent as a 0.
>
> 4. (a) The conditions hold. $E_1$ and $E_2$ share nothing, each has probability $\frac{1}{3}$, $P(A) = \frac{2}{6} > 0$, and $A = \{1, 3\}$ lies inside $\{1, 2, 3, 4\}$. The events are not exhaustive (5 and 6 are left out), but that is not needed. $P(A \mid E_1) = P(A \mid E_2) = \frac{1}{2}$, each product is $\frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$, so $P(E_1 \mid A) = \frac{1/6}{1/6 + 1/6} = \frac{1}{2}$. By counting: one of the two faces in $A$, the 1, is in $E_1$. (b) The face 5 is in no $E_i$, so $A$ is not inside the union. The formula gives $\frac{1/6}{1/6 + 0} = 1$. The true value is $\frac{1/6}{2/6} = \frac{1}{2}$. The sum misses the 5, producing $\frac{1}{6}$ instead of $P(A) = \frac{2}{6}$.
>
> 5. Draw a box $S$. Inside it, draw a smaller rectangle divided into three strips $E_1$, $E_2$, $E_3$, leaving a margin between the strips and the box. Draw $A$ as an oval wholly inside the rectangle, crossing the three strips. Shade the piece of $A$ that lies in the $E_2$ strip.
>
> 6. $A = A \cap \bigcup E_i$ because $A$ is inside the union. $= \bigcup (A \cap E_i)$ because intersection distributes over union. $P(A) = \sum P(A \cap E_i)$ because the pieces do not overlap (axiom 3). $= \sum P(A \mid E_i)\,P(E_i)$ by the multiplication rule applied to each piece.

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
