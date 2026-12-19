---
title: "[Draft] Conditional probability: the chance of B once A is known"
date: 2026-11-14
description: "How the news that one event has happened changes the probability of another: the notation P(B | A), the formula as a share of the condition, why the condition becomes the new sample space, the product form, and what independence means in these terms."
---

A spam filter looks at the words in a mail and works out how likely the mail is to be spam ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). That number is a conditional probability: the chance of one event once another is known to have happened. It is the first of three ideas of this week, with independent events and the law of total probability, and the three together are the footing for Bayes' theorem.

So far most probabilities have been found by counting: the favourable outcomes divided by all the outcomes, the classical probability of [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/). [Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/) already met one conditional probability, the share of $A$ that is also in $B$ (2 of the 4 faces), without its notation or its rules. A plain count assumes nothing is known about the outcome. Often something is: partial information arrives after the probabilities were first assigned, and it should revise them. The words come from [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/): the sample space $S$ is the set of all possible outcomes, an event is a subset of $S$, and the intersection $A \cap B$ holds the outcomes in both $A$ and $B$.

## When news changes a probability

Twenty people come to a clinic with the same symptoms, and 8 of them have a particular disease. Each is given a blood test, which comes back negative for 11 of them and positive for 9. The numbers are made up, small enough to count. Before looking at the figure, decide: for a person whose test comes back negative, does the chance of having the disease drop to zero, drop part of the way, or stay as it was?

```figure
news
The same 20 people twice, one square each. The rows sort them by test result: 11 negative on top, 9 positive below. The fill shows the disease: a filled square has it, an empty square does not. Over all 20 people, 8 squares are filled. Once the test is known to be negative, only the 11 people in the box count, and 1 of them is filled.
```

The same 20 people as counts. The rows are the test result. The columns say whether the person has the disease: Ill means they have it, Not ill means they do not.

| Test | Ill | Not ill | All |
| --- | --- | --- | --- |
| Negative | 1 | 10 | 11 |
| Positive | 7 | 2 | 9 |
| All | 8 | 12 | 20 |

Before the test, the chance that a person has the disease is $\frac{8}{20} = 0.4$. After a negative test, only the 11 negatives count, and 1 of them has the disease, so the chance falls to $\frac{1}{11}$, about 0.09.

It falls, and it does not reach zero, because blood tests are not infallible. One of the 8 people with the disease tested negative: a false negative, a case the test should have caught and missed ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). A test is a [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), a model that sorts each case into a class, and a classifier can make that mistake.

The negative test does not change whether the person has the disease; that was settled before the blood was drawn. It changes the *probability* assigned to the disease, because it is new information about which outcome happened. When news that $A$ happened changes the probability of $B$, the two events are dependent. Independent events are the other case, where the news changes nothing ([Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/)).

## The notation P(B | A)

The conditional probability of $B$ given $A$ is the probability that $B$ happens when $A$ is known to have happened. It is written

$$
P(B \mid A)
$$

and read "the probability of $B$ given $A$". The event after the bar, $A$, is the **conditioning event**: the news. The event before the bar, $B$, is the one asked about. In the clinic, $B$ is "the person has the disease", $A$ is "the test is negative", and $P(B \mid A) = \frac{1}{11}$.

The plain $P(B)$, with no condition, is the **unconditional probability** of $B$: 0.4 in the clinic.

Some texts write $P(B/A)$. The slash there means "given", not division, and the expression is still read "B given A", not "B by A". Some also write $\mathbb{P}$ for $P$; it is the same thing.

## The formula

In the clinic the answer was a count, 1 person in both events out of the 11 in the condition. Over all 20 people, that is the chance of both divided by the chance of the condition. The chance that both $A$ and $B$ happen is $P(A \cap B)$; many texts write it $P(A \text{ and } B)$, as the figure does.

```figure
formula
The two ways round. The top of each fraction is the same, the chance that both happen. The bottom is the probability of the event after the bar, A in the first, B in the second.
```

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

This is the definition of conditional probability: the chance of both over the chance of the condition. In the clinic:

$$
\begin{aligned}
P(B \mid A) &= \frac{1/20}{11/20} \\
&= \frac{1}{11}
\end{aligned}
$$

The 20s cancel and leave the count, 1 over 11, as in the figure above.

The other way round, $P(A \mid B)$ asks how likely $A$ is once $B$ has happened:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

One rule covers both: the top is always the intersection, and the bottom is the probability of the event after the bar. $A \cap B$ and $B \cap A$ are the same set, the outcomes in both events, so the top is one number whichever way round the question is asked. The formula is defined only when the bottom is above 0, since dividing by 0 has no meaning.

```figure
twoways
The ringed person, sick and tested negative, is the top of both fractions. As a share of the 11 negatives, the person is 1/11; as a share of the 8 with the disease, 1/8.
```

In the clinic, $P(A \mid B) = \frac{1}{8}$. Here $\frac{1}{11}$ is the chance of disease after a negative test, and $\frac{1}{8}$ is the share of sick people the test misses.

When the events overlap, the tops cancel in $P(A \mid B)$ divided by $P(B \mid A)$, which leaves $P(A)$ divided by $P(B)$. So the two are equal only if $P(A) = P(B)$, and far apart when one condition is much larger than the other. Of 100 students, 50 play cricket (call it $A$), 10 play football ($B$), and 8 play both. Each panel of the next figure keeps only the condition, as the box did in the first figure. Before looking at it, decide which is larger: the chance that a footballer plays cricket, or the chance that a cricketer plays football.

```figure
apart
The circles are to scale with each other; the box is not. The same 8 students are the top of both shares. Given B, the whole is the 10 footballers; given A, it is the 50 cricketers.
```

$$
\begin{aligned}
P(A \mid B) &= \tfrac{8}{10} = 0.8 \\
P(B \mid A) &= \tfrac{8}{50} = 0.16
\end{aligned}
$$

Nearly every footballer plays cricket, and few cricketers play football. The ratio $0.8 / 0.16 = 5$ is $P(A) / P(B) = 0.5 / 0.1$. Reading one for the other is a common mistake, worked on a table of loan defaults in [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/).

The direction has come up before. The confidence of a rule in [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) is "of the baskets that hold X, the share that also hold Y", a conditional probability. That is why "milk, then eggs" had a confidence of 3 of 4 and "eggs, then milk" 3 of 3: the same 3 baskets, over the 4 with milk and over the 3 with eggs.

## Shrinking the sample space

Conditioning on an event $B$ means assuming that $B$ has happened. The figure redraws the clinic as a Venn diagram, with $A$ the negative tests and $B$ the people with the disease, and conditions on $B$, asking what share of the 8 people with the disease tested negative: $\frac{1}{8}$. Conditioning on $A$ works the same way, with the 11 negatives of the first figure's box as the whole.

```figure
shrink
Top: the overlap measured against the whole sample space, 1 person of 20. Bottom: once B is known, everything outside B is excluded and B becomes the whole, so the same overlap is 1 of 8.
```

$B$ is then the new sample space, called the **reduced sample space**, or the new effective sample space. The overlap $A \cap B$ is measured against $B$ instead of against $S$, and dividing by $P(B)$ does exactly that: it rescales $B$ so that it counts as the whole, with probability 1. (Some texts write the sample space as $\Omega$, the Greek capital omega, instead of $S$.)

The top panel's $P(A \cap B)$ is a share of the whole sample space: its bottom is $P(S)$, which is 1, so it is not written. Conditioning on $B$ keeps that top, the overlap, and changes only the whole, from $S$ to $B$.

A conditional probability is never more than 1. The overlap $A \cap B$ is a part of $B$, as the bottom panel shows, so $0 \le P(A \cap B) \le P(B)$, and dividing by $P(B)$ gives

$$
0 \le P(A \mid B) \le 1
$$

It is 1 when $B$ lies wholly inside $A$, and 0 when the two share nothing. The same holds for conditions built from several events, however long their formulas: [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/).

For a fixed condition $B$ with $P(B) > 0$, the numbers $P(E \mid B)$ meet the three axioms of [Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/), so every rule of probability holds inside a condition. First, $P(S \mid B) = 1$, since $S \cap B$ is $B$. Second, every $P(E \mid B)$ lies between 0 and 1, as shown above. Third, if two events $E$ and $F$ share no outcome, then neither do $E \cap B$ and $F \cap B$, which together make up $(E \cup F) \cap B$, so their probabilities add:

$$
\begin{aligned}
&P(E \cup F \mid B) \\
&= \frac{P((E \cup F) \cap B)}{P(B)} \\
&= \frac{P(E \cap B) + P(F \cap B)}{P(B)} \\
&= P(E \mid B) + P(F \mid B)
\end{aligned}
$$

Every rule is derived from the axioms, so each one holds with the condition written after the bar of every term. The complement rule, with the condition $A$, a negative test:

$$
\begin{aligned}
P(B^c \mid A) &= 1 - P(B \mid A) \\
&= 1 - \tfrac{1}{11} = \tfrac{10}{11}
\end{aligned}
$$

$B^c$ is the complement of $B$, the outcomes not in $B$: here, the person does not have the disease, and 10 of the 11 negatives do not. [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/) uses this rule, writing the complement $B'$ as many texts do.

In database terms, conditioning is a `WHERE` clause. With the 20 people as rows of a table, the unconditional probability is the share of rows with the disease, and the conditional one is the same share over the rows that pass the filter:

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

The table is the same in both queries. Only the rows being counted have changed.

## The product form

Multiplying each formula by its denominator gives the probability of both events:

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B \mid A) \\
&= P(B)\,P(A \mid B)
\end{aligned}
$$

Each form carries the condition of the formula it came from: the first came from dividing by $P(A)$, so it needs $P(A) \ne 0$, and the second needs $P(B) \ne 0$. Both give the same number. In the clinic:

$$
\begin{aligned}
P(A)\,P(B \mid A) &= \tfrac{11}{20} \times \tfrac{1}{11} = \tfrac{1}{20} \\
P(B)\,P(A \mid B) &= \tfrac{8}{20} \times \tfrac{1}{8} = \tfrac{1}{20}
\end{aligned}
$$

and $\frac{1}{20}$ is the one person in both events. The product form is useful when a conditional probability is known directly and the chance of both is wanted. For a blood test, the share of people with the disease and the share of them the test misses are often what is known: $0.4 \times \frac{1}{8} = 0.05$ gives the chance that a person both has the disease and tests negative. It is the two-event case of the multiplication rule, which [The multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) extends to three events and to any number.

## Independence, seen through conditioning

[Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/) gave the test for independence, $P(A \cap B) = P(A)\,P(B)$, and its section "The test" derived it: if $A$ has no effect on the chance of $B$, then $P(B \mid A) = P(B)$, the unconditional probability, and the first product form becomes $P(A)\,P(B)$. Before reading on, try the second form: if $B$ has no effect on the chance of $A$, what does $P(B)\,P(A \mid B)$ become?

It leads to the same place. Knowing $B$ changes nothing, so $P(A \mid B) = P(A)$, and

$$
\begin{aligned}
P(A \cap B) &= P(B)\,P(A \mid B) \\
&= P(B)\,P(A)
\end{aligned}
$$

Some texts take $P(A \mid B) = P(A)$ as the definition of independence; when the probabilities involved are above 0, it says the same as the product test. The product form needs no division, so it works even when $P(A) = 0$, which is why week 2 uses it as the test.

For independent events, then, conditioning has no effect. The conditional probability still exists and can be worked out; it equals the unconditional one, $P(B \mid A) = P(B)$.

The clinic is the opposite case. $P(B \mid A) = \frac{1}{11}$ and $P(B) = 0.4$ differ, so the disease and a negative test are dependent. The product test agrees: $P(A)\,P(B) = \frac{11}{20} \times \frac{8}{20} = 0.22$, against $P(A \cap B) = \frac{1}{20} = 0.05$. A blood test is useful only because of this dependence. A test whose result was independent of the disease would leave every patient's chance at 0.4.

## What to remember

- $P(B \mid A)$ is the probability of $B$ once $A$ is known to have happened, read "B given A". $A$ is the conditioning event. $P(B)$ with no condition is the unconditional probability.
- $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ when $P(A) > 0$: the intersection on top, the event after the bar below.
- Conditioning on an event makes it the new sample space: given $A$, the 11 negatives; given $B$, the 8 with the disease. With equally likely outcomes, $P(B \mid A)$ is the count in both over the count in $A$.
- $P(B \mid A)$ and $P(A \mid B)$ share a top and have different bottoms, so in general they differ: 8 of 10 footballers play cricket, and 8 of 50 cricketers play football.
- A conditional probability lies between 0 and 1, because the top is a part of the bottom. It meets the three axioms, so every rule of probability holds inside a condition, for example $P(B^c \mid A) = 1 - P(B \mid A)$.
- $P(A \cap B) = P(A)\,P(B \mid A)$ for $P(A) \ne 0$, and $P(B)\,P(A \mid B)$ for $P(B) \ne 0$.
- With $P(A) > 0$, $A$ and $B$ are independent when $P(B \mid A) = P(B)$: the news changes nothing, and the product form becomes $P(A)\,P(B)$.

## Test yourself

1. In the clinic, a person's test comes back positive. What is the chance that they have the disease, and how does it compare with 0.4?
2. Find the error: "Of the 8 people with the disease, 1 tested negative, so the chance of disease given a negative test is $\frac{1}{8}$."
3. One die is rolled. $A$ is "the roll is even", $\{2, 4, 6\}$, and $B$ is $\{4, 5, 6\}$. Find $P(B \mid A)$ by counting in the reduced sample space, then with the formula. Are $A$ and $B$ independent?
4. $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cap B) = 0.2$. Find $P(B \mid A)$ and $P(A \mid B)$, and say whether $A$ and $B$ are independent. Could $P(A \cap B)$ have been 0.45 instead?
5. 30 percent of the mail a filter sees contains the word "free", and 60 percent of those mails are spam. What share of all mail contains "free" and is spam? Which form of the product did you use?
6. From memory, draw the two Venn pictures of conditioning on $B$: the overlap against the whole sample space, and $B$ as the new sample space. Write the fraction each one shows.

> **Answers.**
>
> 1. The 9 positives are the new sample space, and 7 of them have the disease, so the chance is $\frac{7}{9}$, about 0.78. It is up from 0.4: news can raise a probability as well as lower it.
> 2. The bottom must be the event after the bar, the negative test, with 11 people. The right answer is $\frac{1}{11}$. The $\frac{1}{8}$ is $P(\text{negative} \mid \text{disease})$, the other direction.
> 3. Given $A$, the sample space is $\{2, 4, 6\}$, and $B$ holds 4 and 6 of it, so $P(B \mid A) = \frac{2}{3}$. With the formula, $P(A \cap B) = P(\{4, 6\}) = \frac{2}{6}$ and $P(A) = \frac{3}{6}$, so $P(B \mid A) = \frac{2/6}{3/6} = \frac{2}{3}$. Since $P(B) = \frac{1}{2}$, the news that the roll is even raises the chance of $B$, so $A$ and $B$ are dependent.
> 4. $P(B \mid A) = \frac{0.2}{0.5} = 0.4 = P(B)$, and $P(A \mid B) = \frac{0.2}{0.4} = 0.5 = P(A)$. Each is equal to the unconditional probability, so $A$ and $B$ are independent; the product test agrees, $0.5 \times 0.4 = 0.2$. It could not have been 0.45: $A \cap B$ is a part of $B$, so $P(A \cap B)$ is at most $P(B) = 0.4$, and 0.45 would give $P(A \mid B) = 1.125$, more than 1.
> 5. With $A$ = "contains free" and $B$ = "spam", $P(A \cap B) = P(A)\,P(B \mid A)$, which is $0.3 \times 0.6 = 0.18$. It is the first form, since the 60 percent is a share of the mails that contain "free".
> 6. Top: a box $S$ holding two overlapping circles, only the overlap shaded: $P(A \cap B)$. Bottom: everything outside $B$ excluded, the overlap shaded inside $B$: $P(A \cap B) / P(B) = P(A \mid B)$.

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
