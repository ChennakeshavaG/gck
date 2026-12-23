---
title: "Conditional probability: the chance of B once A is known"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How news that one event happened changes the chance of another: the notation P(B | A), the formula, the condition as the new sample space, the product form, and independence in these terms."
---

A spam filter looks at the words in a mail and works out how likely it is [spam](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). That number is the chance of one event once another is known to have happened. The word for it is **conditional probability**, and it is the subject of this post.

So far, most of our probability has been the [classical count](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/): equally likely outcomes, favourable over all. That count assumes nothing is known about the outcome. But often something is known. Partial information arrives after the probabilities were first assigned, and they should be revised.

We have already met this idea once, without notation or rules. When we looked at [independent and dependent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/), we took one fair die, $A = \{1, 2, 3, 4\}$, and $B = \{1, 2, 5\}$, and found that 2 of the 4 faces in $A$ are also in $B$. That fraction, 2 out of 4, was a conditional probability waiting for a name.

This post is the first of three ideas this week: conditional probability, independent events revisited, and the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/). Together they are the footing for [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) in week 4.

A few reminders from the post on [sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/). $S$ is the sample space, the set of all possible outcomes. An event is a subset of $S$. $A \cap B$ is the set of outcomes in both $A$ and $B$.

## How news changes a probability

Consider a clinic with made-up numbers, small enough to count. Twenty people arrive with the same symptoms. Eight of them have a disease. Each one takes a blood test: 11 come back negative, 9 come back positive.

Before looking at a figure, think about this: a person's test comes back negative. Does the chance that they have the disease drop to zero, drop part of the way, or stay the same?

```figure
news
Twenty people, each one square. A filled square has the disease; an empty one does not. Top: all 20, with 8 filled. Bottom: only the 11 negatives count, inside a box, with 1 filled.
```

Here are the counts:

| Test | Ill | Not ill | All |
| --- | --- | --- | --- |
| Negative | 1 | 10 | 11 |
| Positive | 7 | 2 | 9 |
| All | 8 | 12 | 20 |

Before the test, the chance of the disease is $\frac{8}{20} = 0.4$. After a negative result, only the 11 people who tested negative count, and 1 of them has the disease: $\frac{1}{11}$, about 0.09.

The answer is that the probability drops part of the way. It does not reach zero because blood tests make mistakes. One of the 8 ill people tested negative: a [false negative](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). The test acts as a [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), sorting each case into a class.

The test does not change whether the person is ill. That was settled before the blood was drawn. What it changes is the *probability* given to the disease: new information narrows down which outcome happened.

When news of $A$ changes the probability of $B$, the two events are dependent. When the news changes nothing, they are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

## The notation

The **conditional probability** of $B$ given $A$ is the probability that $B$ happens when $A$ is known to have happened. It is written $P(B \mid A)$ and read "the probability of $B$ given $A$."

The event after the bar, $A$, is the **conditioning event**: the news. The event before the bar, $B$, is the event asked about.

In the clinic: $A$ is "the test is negative," $B$ is "the person has the disease," and $P(B \mid A) = \frac{1}{11}$. These letters stay the same throughout, except where another example names its own.

The **unconditional probability** of $B$ is the plain $P(B)$, with no condition. In the clinic, that is 0.4.

Some books write $P(B/A)$, where the slash means "given," not division. It is still read "B given A," not "B by A." Others use $\mathbb{P}$ in place of $P$; the meaning is the same.

## The formula

Look back at the clinic. One person is in both events, out of 11 in the condition. If we divide both counts by the total of 20, we get the chance of both over the chance of the condition.

Write $P(A \cap B)$ for the chance that both happen. Many books write $P(A \text{ and } B)$, as the figures in this post do.

The definition of conditional probability, for $P(A) > 0$:

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

The top is the probability that both events happen. The bottom is the probability of the event after the bar. The bottom must be above zero: dividing by zero has no meaning, so the conditional probability is not defined by this formula when $P(A) = 0$.

For the clinic, the factors of 20 cancel and the count is left:

$$
\begin{aligned}
P(B \mid A) &= \frac{1/20}{11/20} \\
&= \frac{1}{11}
\end{aligned}
$$

The other way round asks how likely $A$ is once $B$ has happened. For $P(B) > 0$:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

```figure
formula
The two formulas, one above the other. Same top in each, the chance that both happen. Each bottom is the probability of the event after its bar, underlined.
```

How to remember both: the top is always the intersection, and the bottom is always the probability of the event after the bar. Because $A \cap B$ and $B \cap A$ are the same set, the two formulas share one numerator.

## The two directions differ

The one person in the clinic who is ill and tested negative sits in both events. That person is a share of the 11 negatives, $\frac{1}{11}$, and also a share of the 8 ill, $\frac{1}{8}$. Same person on top, different group on the bottom.

```figure
twoways
Two rows of squares. Top: the 11 who tested negative, with the one person who has the disease ringed, giving P(B given A) as 1/11. Bottom: the 8 who have the disease, with the same person ringed, giving P(A given B) as 1/8.
```

In the clinic, $P(B \mid A) = \frac{1}{11}$ is the chance of the disease after a negative test. $P(A \mid B) = \frac{1}{8}$ is the share of ill people the test misses. These are different questions with different answers.

When $P(A \cap B) > 0$, dividing one conditional probability by the other cancels the shared top:

$$
\frac{P(A \mid B)}{P(B \mid A)} = \frac{P(A)}{P(B)}
$$

So with an overlap above zero, the two directions are equal only if $P(A) = P(B)$. They are far apart when one condition is much more likely than the other.

### The sports example

One hundred students: 50 play cricket, 10 play football, 8 play both. Call cricket $A$ and football $B$.

Which is larger: the chance that a footballer plays cricket, or the chance that a cricketer plays football?

```figure
apart
Two Venn pictures of 100 students. Regions: 42 cricket only, 8 both, 2 football only, 48 neither. Top: given football, the 10 footballers as the whole, 8 of them play cricket. Bottom: given cricket, the 50 cricketers as the whole, 8 of them play football. The circles are to scale with each other; the box is not.
```

$$
\begin{aligned}
P(A \mid B) &= \tfrac{8}{10} = 0.8 \\
P(B \mid A) &= \tfrac{8}{50} = 0.16
\end{aligned}
$$

Nearly every footballer plays cricket, but few cricketers play football. The ratio is $0.8 / 0.16 = 5$, the same as $P(A) / P(B) = 0.5 / 0.1 = 5$, exactly as the formula above predicts.

Reading one direction for the other is a [common mistake](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/), worked there on a table of loan defaults.

### The card example

Draw one card from a shuffled deck of 52, all equally likely. What is the chance of an ace, given that the card is a heart? The condition is hearts: 13 cards. Both events hold at once only for the ace of hearts: 1 card.

$$
\begin{aligned}
P(\text{ace} \mid \text{heart})
  &= \frac{1/52}{13/52}
  = \frac{1}{13} \\
P(\text{heart} \mid \text{ace})
  &= \frac{1/52}{4/52}
  = \frac{1}{4}
\end{aligned}
$$

$\frac{1}{4}$ would be the wrong answer to the original question. It divides by the 4 aces, so it answers "a heart, given an ace." A quick check: the bottom should be the probability of the event after "given."

This kind of direction appears in association rules too. The [confidence of a rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) "X, then Y" is the share of baskets holding X that also hold Y, which is a conditional probability. "Milk, then eggs" was 3 of 4; "eggs, then milk" was 3 of 3. The same 3 baskets with both items sit on top, but the bottom changes: 4 baskets with milk, or 3 baskets with eggs.

## Shrinking the sample space

Back to the clinic, where $A$ is the negative test and $B$ is the disease. Conditioning on $B$ means taking it as known that $B$ happened. Outcomes outside $B$ are excluded. What remains is the **reduced sample space**: $B$ is now the whole. It is also called the new effective sample space.

```figure
shrink
Two Venn pictures of the clinic, A the 11 negatives and B the 8 ill. Regions: 10 in A only, 1 in both, 7 in B only, 2 in neither. Top: only the overlap is shaded against the whole S, giving P(A and B) as 1/20. Bottom: everything outside B is excluded, B is the new sample space, and the same overlap measured against B gives P(A given B) as 1/8.
```

In the top picture, the overlap is measured against the whole sample space $S$: $P(A \cap B) = \frac{1}{20}$. That probability is a share of $S$, whose total probability is $P(S) = 1$, so no denominator is written.

In the bottom picture, everything outside $B$ is excluded. The same overlap is now measured against $B$ alone. Dividing by $P(B)$ rescales so that $B$ counts as the whole, with probability 1. In the clinic: $\frac{1/20}{8/20} = \frac{1}{8}$.

Conditioning on $B$ keeps the same numerator, the overlap $P(A \cap B)$, and changes the whole from $S$ to $B$. The numerator is $P(A \cap B)$, never $P(A)$. Conditioning on $A$ works the same way: the 11 negatives become the whole.

When the outcomes are equally likely and at least one is in $A$, $P(B \mid A)$ is the count in both over the count in $A$. Without equally likely outcomes, use probabilities, not counts.

Some books write $\Omega$ (capital omega) for the sample space.

### Never more than 1

$A \cap B$ is a part of $B$, so $0 \le P(A \cap B) \le P(B)$. Divide every part of that inequality by $P(B) > 0$:

$$
0 \le P(A \mid B) \le 1
$$

The conditional probability is 1 when $B$ lies wholly inside $A$. It is 0 when the two events share no outcome. The same bound holds for [conditions built from several events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/), however long the formula.

### Every rule of probability holds inside a condition

Fix a condition $B$ with $P(B) > 0$. The numbers $P(E \mid B)$, one for each event $E$, satisfy the [three axioms of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).

Axiom 1: $P(S \mid B) = 1$, because $S \cap B = B$.

Axiom 2: each $P(E \mid B)$ is between 0 and 1, as shown above.

Axiom 3: suppose $E$ and $F$ share no outcome. Then $E \cap B$ and $F \cap B$ share none either, and together they make up $(E \cup F) \cap B$. So the probabilities of those two add:

$$
\begin{aligned}
&P(E \cup F \mid B) \\
&= \frac{P((E \cup F) \cap B)}{P(B)} \\
&= \frac{P(E \cap B) + P(F \cap B)}{P(B)} \\
&= P(E \mid B) + P(F \mid B)
\end{aligned}
$$

Because the other rules of probability are derived from the axioms, each one holds with the same condition after the bar in every term.

### The complement rule inside a condition

Recall that $B^c$, the [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) of $B$, is the set of outcomes not in $B$. In the clinic, $B^c$ means the person does not have the disease.

For $P(A) > 0$, with $A$ as the condition (the negative test):

$$
\begin{aligned}
P(B^c \mid A) &= 1 - P(B \mid A) \\
&= 1 - \tfrac{1}{11} = \tfrac{10}{11}
\end{aligned}
$$

Check by counting: 10 of the 11 negatives are not ill. The condition stays the same on both sides of the equation.

The post on [Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/) uses this rule and writes $B'$ for the complement, as many books do.

### As a database query

If you think in SQL, conditioning is a `WHERE` clause. Put the 20 people in a table. The unconditional probability is the share of all rows with the disease. The conditional probability is the same share, but only over the rows that pass the filter.

```sql
-- P(disease) = 8/20 = 0.4
SELECT AVG(CASE WHEN has_disease
                THEN 1.0 ELSE 0.0 END)
FROM people;

-- P(disease | negative) = 1/11
SELECT AVG(CASE WHEN has_disease
                THEN 1.0 ELSE 0.0 END)
FROM people
WHERE test_result = 'negative';
```

The same table appears in both queries. Only the rows being counted change.

## The product form

Multiply each of the two formulas by its denominator, and both give the chance that both events happen:

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B \mid A) \\
&= P(B)\,P(A \mid B)
\end{aligned}
$$

The first form requires $P(A) \ne 0$, since it came from dividing by $P(A)$. The second requires $P(B) \ne 0$.

In the clinic, with $A$ the negative test and $B$ the disease, both give the one person who is in both events:

$$
\begin{aligned}
P(A)\,P(B \mid A)
  &= \tfrac{11}{20} \times \tfrac{1}{11}
  = \tfrac{1}{20} \\
P(B)\,P(A \mid B)
  &= \tfrac{8}{20} \times \tfrac{1}{8}
  = \tfrac{1}{20}
\end{aligned}
$$

The product form is useful when a conditional probability is known directly and you want the chance that both events happen. For the blood test, it is often the case that you know the share of people with the disease, 0.4, and the share of them the test misses, $\frac{1}{8}$. The chance of being ill and testing negative is then $0.4 \times \frac{1}{8} = 0.05$.

This is the two-event case of the **multiplication rule**. The version for [three events and any number](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) is the next post.

## Independence, seen through conditioning

The [product test for independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) says $P(A \cap B) = P(A)\,P(B)$. It was derived there from the share of $A$ that is also in $B$. In the notation of this post, for $P(A) > 0$: news of $A$ leaves the chance of $B$ as it was, $P(B \mid A) = P(B)$, so the first product form becomes $P(A)\,P(B)$.

Here is a question: if news of $B$ leaves the chance of $A$ as it was, what does the second product form $P(B)\,P(A \mid B)$ become?

> **Answers.** For $P(B) > 0$: $P(A \mid B) = P(A)$, so the second form becomes the same product:
>
> $$
> \begin{aligned}
> P(A \cap B) &= P(B)\,P(A \mid B) \\
> &= P(B)\,P(A)
> \end{aligned}
> $$

Some books define independence by $P(A \mid B) = P(A)$. For $P(B) > 0$, this says the same thing as the product test. The product test has no division, so it still works when a probability is zero. That is why it is used as the standard test.

For independent events, the conditional probability still exists and can be worked out. It simply equals the unconditional one. Conditioning has no effect on it.

The card example shows this. We found $P(\text{ace} \mid \text{heart}) = \frac{1}{13}$, and $P(\text{ace}) = \frac{4}{52} = \frac{1}{13}$. These are equal, so being a heart and being an ace are independent.

The clinic, with $A$ the negative test and $B$ the disease, shows the opposite. $P(B \mid A) = \frac{1}{11}$ while $P(B) = 0.4$: these differ, so the events are dependent. The product test agrees: $\frac{11}{20} \times \frac{8}{20} = 0.22$, but $P(A \cap B) = \frac{1}{20} = 0.05$.

A blood test is useful only because of this dependence. If the result were independent of the disease, every patient's probability would stay at 0.4 no matter what the test said.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $S$ | "the sample space": all possible outcomes. Some books use $\Omega$, "omega" |
| $P(B)$ | "P of B": unconditional probability of $B$ |
| $P(B \mid A)$ | "probability of B given A": chance of $B$ once $A$ is known to have happened. Also written $P(B/A)$ |
| $A \cap B$ | "A intersection B" or "A and B": both happen |
| $B^c$ | "B complement" or "not B": outcomes not in $B$. Some books use $B'$ |

## What to remember

- $P(B \mid A)$ is the chance of $B$ once $A$ is known to have happened, read "B given A." $A$ is the conditioning event. $P(B)$ is the unconditional probability.
- The formula is $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ for $P(A) > 0$: intersection on top, event after the bar on the bottom.
- The condition is the new sample space. In the clinic: given $A$, a negative test, the 11 negatives; given $B$, the disease, the 8 ill. With equally likely outcomes: count in both over count in the condition.
- $P(B \mid A)$ and $P(A \mid B)$ share the same top but have different bottoms, so in general they differ. Eight of 10 footballers play cricket; 8 of 50 cricketers play football.
- A conditional probability is between 0 and 1, because the top is a part of the bottom. Every rule of probability holds inside a condition, such as $P(B^c \mid A) = 1 - P(B \mid A)$.
- The product form: $P(A \cap B) = P(A)\,P(B \mid A)$ for $P(A) \ne 0$, and $P(B)\,P(A \mid B)$ for $P(B) \ne 0$.
- For $P(A) > 0$: events are independent exactly when $P(B \mid A) = P(B)$. The product form then gives $P(A)\,P(B)$.

## Test yourself

1. In the clinic, the test comes back positive. What is the chance of the disease? Is it higher or lower than 0.4?

2. Find the error: "Of the 8 people with the disease, 1 tested negative, so the chance of disease given a negative test is $\frac{1}{8}$."

3. One fair die. $A = \{2, 4, 6\}$ (even), $B = \{4, 5, 6\}$. Find $P(B \mid A)$ by counting in the reduced sample space, then by the formula. Are $A$ and $B$ independent?

4. $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$. Find $P(B \mid A)$ and $P(A \mid B)$. Are the events independent? Could $P(A \cap B)$ have been 0.45?

5. Thirty percent of the mail a filter sees contains the word "free." Sixty percent of those mails are spam. What share of all mail contains "free" and is spam? Which product form did you use?

6. From memory, draw the two Venn pictures of conditioning on $B$: the overlap against the whole sample space, then $B$ as the new sample space. Write the fraction each one shows.

> **Answers.**
>
> 1. The 9 positives are the new sample space. Seven of them have the disease: $\frac{7}{9}$, about 0.78. This is higher than 0.4. News can raise a probability as well as lower it.
>
> 2. The bottom must be the event after the bar, which is the negative test: 11 people. The correct answer is $\frac{1}{11}$. The fraction $\frac{1}{8}$ is $P(\text{negative} \mid \text{disease})$, the other direction.
>
> 3. Given $A$: the reduced sample space is $\{2, 4, 6\}$. Of these, 4 and 6 are in $B$, so $P(B \mid A) = \frac{2}{3}$. By the formula: $P(A \cap B) = P(\{4, 6\}) = \frac{2}{6}$ and $P(A) = \frac{3}{6}$, so $\frac{2/6}{3/6} = \frac{2}{3}$. Since $P(B) = \frac{3}{6} = \frac{1}{2}$ and $\frac{2}{3} \ne \frac{1}{2}$, the news raises the probability of $B$, so the events are dependent.
>
> 4. $P(B \mid A) = \frac{0.2}{0.5} = 0.4 = P(B)$. $P(A \mid B) = \frac{0.2}{0.4} = 0.5 = P(A)$. Both conditional probabilities equal the unconditional ones, so the events are independent. The product test agrees: $0.5 \times 0.4 = 0.2$. The value 0.45 is impossible: $A \cap B$ is a part of $B$, so $P(A \cap B)$ is at most $P(B) = 0.4$. With 0.45, $P(A \mid B) = \frac{0.45}{0.4} = 1.125$, which is greater than 1.
>
> 5. Let $A$ be "contains free" and $B$ be "spam." The 60 percent is a share of the mails with "free," so it is $P(B \mid A)$. The first product form gives $P(A)\,P(B \mid A)$, which is $0.3 \times 0.6 = 0.18$.
>
> 6. Top picture: a box for $S$ with two overlapping circles, only the overlap shaded. The fraction is $P(A \cap B)$. Bottom picture: everything outside $B$ is excluded, the overlap is shaded inside $B$ as the new sample space. The fraction is $\frac{P(A \cap B)}{P(B)} = P(A \mid B)$.

## Next

The [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) extends the product form to three events and any number.

## Figures

```html figure=news
<svg viewBox="0 0 300 222" role="img" aria-label="The same 20 people drawn twice as squares; a filled square has the disease and an empty square does not. All 20 people: the top row of 11 is labelled 11 negative and the bottom row of 9 is labelled 9 positive; 8 squares are filled, 1 in the top row and 7 in the bottom row, so 8 of 20 have the disease, 0.4. After a negative test: the 11 people of the negative row are boxed; the positive row is faded and labelled 9 positive: out. 1 of the 11 has the disease, about 0.09.">
  <style>.news-sick { fill: var(--accent); } .news-well { fill: none; stroke: var(--fg); stroke-width: 1.2; } .news-box { fill: none; stroke: var(--fg); stroke-width: 1.5; } .news-fade { opacity: 0.3; }</style>
  <text class="fig-text" x="8" y="14">all 20 people</text>
  <g data-count="20">
  <rect data-item class="news-sick" x="12" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="30" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="48" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="66" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="84" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="102" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="120" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="138" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="156" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="174" y="24" width="14" height="14" rx="2"/><rect data-item class="news-well" x="192" y="24" width="14" height="14" rx="2"/>
  <rect data-item class="news-sick" x="12" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="30" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="48" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="66" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="84" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="102" y="50" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="120" y="50" width="14" height="14" rx="2"/><rect data-item class="news-well" x="138" y="50" width="14" height="14" rx="2"/><rect data-item class="news-well" x="156" y="50" width="14" height="14" rx="2"/>
  </g>
  <text class="fig-note" x="218" y="35">11 negative</text>
  <text class="fig-note" x="178" y="61">9 positive</text>
  <text class="fig-note" x="8" y="84">filled: disease, empty: no disease</text>
  <text class="fig-text" x="8" y="106">disease: 8 of 20 = 0.4</text>
  <text class="fig-text" x="8" y="134">given a negative test: 11 people</text>
  <rect class="news-box" x="6" y="141" width="206" height="26" rx="2"/>
  <g data-count="20">
  <rect data-item class="news-sick" x="12" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="30" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="48" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="66" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="84" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="102" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="120" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="138" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="156" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="174" y="147" width="14" height="14" rx="2"/><rect data-item class="news-well" x="192" y="147" width="14" height="14" rx="2"/>
  <g class="news-fade"><rect data-item class="news-sick" x="12" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="30" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="48" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="66" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="84" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="102" y="175" width="14" height="14" rx="2"/><rect data-item class="news-sick" x="120" y="175" width="14" height="14" rx="2"/><rect data-item class="news-well" x="138" y="175" width="14" height="14" rx="2"/><rect data-item class="news-well" x="156" y="175" width="14" height="14" rx="2"/></g>
  </g>
  <text class="fig-note" x="218" y="158">11 negative</text>
  <text class="fig-note" x="178" y="186">9 positive: out</text>
  <text class="fig-text" x="8" y="212">disease: 1 of 11</text>
</svg>
```

```html figure=formula
<svg viewBox="0 0 300 168" role="img" aria-label="The two formulas, one above the other. P(B given A) equals P(A and B) over P(A). P(A given B) equals P(A and B) over P(B). The tops are the same, the chance that both happen. Each bottom is the probability of the event after the bar, underlined together with that event.">
  <style>.formula-acc { fill: var(--accent); } .formula-mark { stroke: var(--accent); stroke-width: 1.5; fill: none; } .formula-bar { stroke: var(--fg); fill: none; }</style>
  <text class="fig-note" x="200" y="16" text-anchor="middle">top: both happen</text>
  <text class="fig-text" x="124" y="56" text-anchor="end">P(B | A)</text>
  <text class="fig-text" x="140" y="56" text-anchor="middle">=</text>
  <text class="fig-text" x="200" y="44" text-anchor="middle">P(A and B)</text>
  <path class="formula-bar" d="M160 51 H240"/>
  <text class="fig-text formula-acc" x="200" y="68" text-anchor="middle">P(A)</text>
  <path class="formula-mark" d="M110.8 61 H117.4 M186.8 72 H213.2"/>
  <text class="fig-text" x="124" y="118" text-anchor="end">P(A | B)</text>
  <text class="fig-text" x="140" y="118" text-anchor="middle">=</text>
  <text class="fig-text" x="200" y="106" text-anchor="middle">P(A and B)</text>
  <path class="formula-bar" d="M160 113 H240"/>
  <text class="fig-text formula-acc" x="200" y="130" text-anchor="middle">P(B)</text>
  <path class="formula-mark" d="M110.8 123 H117.4 M186.8 134 H213.2"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">bottom: the event after the bar</text>
</svg>
```

```html figure=twoways
<svg viewBox="0 0 300 140" role="img" aria-label="Two rows of squares. Top: the 11 people who tested negative; one of them, ringed and filled, has the disease, so P(B given A) is 1/11, about 0.09. Bottom: the 8 people with the disease, all filled; the same ringed person is the one who tested negative, so P(A given B) is 1/8, 0.125.">
  <style>.twoways-both { fill: var(--accent); } .twoways-well { fill: none; stroke: var(--muted); } .twoways-ring { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">given A, a negative test: 11</text>
  <g data-count="11"><rect data-item class="twoways-both" x="12" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="36" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="60" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="84" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="108" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="132" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="156" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="180" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="204" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="228" y="22" width="16" height="16" rx="2"/><rect data-item class="twoways-well" x="252" y="22" width="16" height="16" rx="2"/></g>
  <rect class="twoways-ring" x="8" y="18" width="24" height="24" rx="2"/>
  <text class="fig-text" x="8" y="58">P(B | A) = 1/11</text>
  <text class="fig-text" x="8" y="86">given B, the disease: 8</text>
  <g data-count="8"><rect data-item class="twoways-both" x="12" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="36" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="60" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="84" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="108" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="132" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="156" y="94" width="16" height="16" rx="2"/><rect data-item class="twoways-both" x="180" y="94" width="16" height="16" rx="2"/></g>
  <rect class="twoways-ring" x="8" y="90" width="24" height="24" rx="2"/>
  <text class="fig-text" x="8" y="130">P(A | B) = 1/8</text>
</svg>
```

```html figure=apart
<svg viewBox="0 0 300 368" role="img" aria-label="100 students as two Venn pictures, A the 50 who play cricket and B the 10 who play football; the circles are to scale with each other, the box is not. Regions: 42 cricket only, 8 both, 2 football only, 48 neither. Top: given B, everything outside B is faded and excluded, B is shaded as the new sample space, and the 8 in both are 8 of 10, 0.8. Bottom: given A, everything outside A is excluded, A is shaded as the new sample space, and the same 8 are 8 of 50, 0.16.">
  <style>.apart-gone { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .apart-new { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; } .apart-shade { fill: var(--accent); fill-opacity: 0.25; } .apart-acc { fill: var(--accent); } .apart-lead { stroke: var(--muted); fill: none; }</style>
  <text class="fig-text apart-acc" x="8" y="16">given B, football: 8 of 10 = 0.8</text>
  <rect class="apart-gone" x="8" y="26" width="284" height="144" rx="4"/>
  <circle class="apart-gone" cx="110" cy="91" r="52"/>
  <circle class="apart-new" cx="149.11" cy="91" r="23.26"/>
  <path class="apart-shade" d="M157.21 69.2 A23.26 23.26 0 1 0 157.21 112.8 A52 52 0 0 0 157.21 69.2 Z"/>
  <text class="fig-note" x="14" y="44">A cricket</text>
  <text class="fig-text" x="180" y="66">B football</text>
  <text class="fig-note" x="91.93" y="95" text-anchor="middle">42</text>
  <text class="fig-text" x="143.93" y="95" text-anchor="middle">8</text>
  <path class="apart-lead" d="M167.18 91 H184"/>
  <text class="fig-text" x="188" y="95">2</text>
  <text class="fig-note" x="262" y="95" text-anchor="middle">48</text>
  <text class="fig-note" x="14" y="164">outside B: excluded</text>
  <text class="fig-note" x="286" y="164" text-anchor="end">S: 100</text>
  <text class="fig-text apart-acc" x="8" y="206">given A, cricket: 8 of 50 = 0.16</text>
  <rect class="apart-gone" x="8" y="216" width="284" height="144" rx="4"/>
  <circle class="apart-new" cx="110" cy="281" r="52"/>
  <circle class="apart-gone" cx="149.11" cy="281" r="23.26"/>
  <path class="apart-shade" d="M157.21 259.2 A23.26 23.26 0 1 0 157.21 302.8 A52 52 0 0 0 157.21 259.2 Z"/>
  <text class="fig-text" x="14" y="234">A cricket</text>
  <text class="fig-note" x="180" y="256">B football</text>
  <text class="fig-text" x="91.93" y="285" text-anchor="middle">42</text>
  <text class="fig-text" x="143.93" y="285" text-anchor="middle">8</text>
  <path class="apart-lead" d="M167.18 281 H184"/>
  <text class="fig-note" x="188" y="285">2</text>
  <text class="fig-note" x="262" y="285" text-anchor="middle">48</text>
  <text class="fig-note" x="14" y="354">outside A: excluded</text>
  <text class="fig-note" x="286" y="354" text-anchor="end">S: 100</text>
</svg>
```

```html figure=shrink
<svg viewBox="0 0 300 344" role="img" aria-label="The clinic as two Venn pictures, with A the 11 negative tests and B the 8 people with the disease. Regions: 10 in A only, 1 in both, 7 in B only, 2 in neither, 20 in all. Top: only the overlap is shaded, measured against the whole sample space S: P(A and B) is 1/20. Bottom: everything outside B is faded and excluded, B is shaded as the new sample space, and the overlap is measured against it: P(A given B) is 1/8, which equals 1/20 divided by 8/20.">
  <style>.shrink-frame { fill: none; stroke: var(--muted); } .shrink-gone { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .shrink-circle { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shrink-new { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; } .shrink-shade { fill: var(--accent); fill-opacity: 0.25; } .shrink-acc { fill: var(--accent); }</style>
  <text class="fig-text shrink-acc" x="8" y="16">in S: P(A and B) = 1/20</text>
  <path class="shrink-shade" d="M150 51.53 A48 48 0 0 1 150 126.47 A48 48 0 0 1 150 51.53 Z"/>
  <rect class="shrink-frame" x="8" y="26" width="284" height="126" rx="4"/>
  <circle class="shrink-circle" cx="120" cy="89" r="48"/>
  <circle class="shrink-circle" cx="180" cy="89" r="48"/>
  <text class="fig-note" x="14" y="44">A negative</text>
  <text class="fig-note" x="286" y="44" text-anchor="end">B disease</text>
  <text class="fig-text" x="96" y="93" text-anchor="middle">10</text>
  <text class="fig-text" x="150" y="93" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="93" text-anchor="middle">7</text>
  <text class="fig-text" x="262" y="93" text-anchor="middle">2</text>
  <text class="fig-note" x="284" y="146" text-anchor="end">S: 20</text>
  <text class="fig-text shrink-acc" x="8" y="176">given B, 8 with disease: P(A | B) = 1/8</text>
  <rect class="shrink-gone" x="8" y="186" width="284" height="132" rx="4"/>
  <circle class="shrink-new" cx="180" cy="249" r="48"/>
  <path class="shrink-shade" d="M150 211.53 A48 48 0 0 1 150 286.47 A48 48 0 0 1 150 211.53 Z"/>
  <circle class="shrink-gone" cx="120" cy="249" r="48"/>
  <text class="fig-note" x="14" y="204">A negative</text>
  <text class="fig-note" x="286" y="204" text-anchor="end">B: the new S</text>
  <text class="fig-note" x="96" y="253" text-anchor="middle">10</text>
  <text class="fig-text" x="150" y="253" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="253" text-anchor="middle">7</text>
  <text class="fig-note" x="262" y="253" text-anchor="middle">2</text>
  <text class="fig-note" x="14" y="311">outside B: excluded</text>
  <text class="fig-text" x="8" y="338">(1/20) / (8/20) = 1/8</text>
</svg>
```
