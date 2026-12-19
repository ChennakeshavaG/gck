---
title: "[Draft] Bayes' theorem from a table of counts: will the player play?"
date: 2026-11-21
description: "How every piece of Bayes' theorem is counted from 14 days of past data, why the answer equals the share read straight off one row of the table, when the theorem is really needed, and why choosing a class needs only the numerators."
---

A classifier learns from rows whose class is known and then names the class of a new row ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). The smallest classifier has one feature, two classes, and a handful of past rows. For that case [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) gives the probability of each class from the feature, and a table of counts supplies every piece of the formula. The Naive Bayes classifier of week 5 does the same counting with many features.

## The question: 14 days of weather and play

A player's record covers 14 past days. For each day it notes the weather, which was sunny, overcast or rainy, and whether the player played. The question asks how likely it is that he plays if tomorrow is sunny, and how likely that he does not.

```figure
days
The 14 days as recorded, one tile each. A triangle marks a day he played, a square a day he did not.
```

In the words of machine learning, the weather is the feature, play is the class label, yes and no are the two classes, and the 14 days are the training data. On some sunny days he played and on others he did not, so "sunny means no" and "sunny means yes" are both wrong, and the answer is a probability for each class.

## The formula says what to count

Write $S$ for "the day is sunny", $Y$ for "he played" and $N$ for "he did not play". The question asks for $P(Y \mid S)$ and $P(N \mid S)$. Bayes' theorem gives them from the conditionals the other way round, $P(S \mid Y)$ and $P(S \mid N)$, which the table supplies. The table also gives the answer directly, from the sunny row alone; that shorter route comes after this one. For $P(Y \mid S)$ the theorem reads

$$
P(Y \mid S) = \frac{P(S \mid Y)\,P(Y)}{P(S)}
$$

with the denominator expanded by the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) over the two classes:

$$
\begin{aligned}
P(S) &= P(S \mid Y)\,P(Y) \\
&\quad + P(S \mid N)\,P(N)
\end{aligned}
$$

$P(S \mid Y)$ is the chance that a day is sunny, given that he played, and $P(S \mid N)$ the same given that he did not. $P(Y)$ and $P(N)$ are the chances that he plays or does not, before the weather is known. $P(S)$ is the chance that a day is sunny. In the names of [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), $P(Y)$ and $P(N)$ are the priors, $P(S \mid Y)$ and $P(S \mid N)$ the likelihoods, and $P(S)$ the evidence.

Written out like this, the formula is a list of the five numbers the table must supply: $P(Y)$, $P(N)$, $P(S \mid Y)$, $P(S \mid N)$ and $P(S)$.

## From raw rows to a frequency table

The 14 rows are hard to read as they stand, so the first job is to count them. The procedure for a problem like this has four steps:

1. Look at the raw data: one row per day.
2. Turn the rows into a frequency table: count the days in each pair of weather and play.
3. Add the rows and the columns, and divide the totals by 14 to get probabilities.
4. Put the probabilities into Bayes' theorem.

Step 1 is the figure of 14 tiles above. Step 2 and the totals of step 3 are drawn below; the division by 14 is in the next section.

```figure
count
The days sorted into a grid of weather by play, then counted, with the totals of each row and each column boxed.
```

A frequency table counts how often each value occurs ([The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/)); with two variables, one along the rows and one along the columns, it is a contingency table, the kind [the loan defaults table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/) was. Overcast and no is 0: on none of the four overcast days did he stay away.

## The pieces, read from the table

Each probability here is an empirical one, the share of the 14 days on which something happened ([Three definitions of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/)). The column totals give the two classes, and the row total of sunny gives $P(S)$:

$$
\begin{aligned}
P(Y) &= \tfrac{9}{14} \\
P(N) &= \tfrac{5}{14} \\
P(S) &= \tfrac{5}{14}
\end{aligned}
$$

A total over the grand total is a marginal probability ([Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)): the chance of one event, whatever the other variable did. Overcast is $\frac{4}{14}$ and rainy $\frac{5}{14}$, and the three weathers add to $\frac{14}{14}$.

$P(S \mid Y)$ comes from the definition of [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/). The sunny and yes cell holds 3 of the 14 days, so

$$
\begin{aligned}
P(S \mid Y) &= \frac{P(S \cap Y)}{P(Y)} \\
&= \frac{3/14}{9/14} = \frac{3}{9}
\end{aligned}
$$

The 14s cancel, which leaves a count over a count: 3 of the 9 days he played were sunny. That can be read off the yes column with no formula at all. Once "he played" is the condition, the sample space shrinks to those 9 days. A slip that is easy to make here is to take the sunny row total, 5, as the sunny count in that smaller space. The 5 counts sunny days over both classes; inside the 9 yes days only 3 are sunny.

In the same way the no column gives $P(S \mid N) = \frac{2}{5}$: 2 of the 5 days he did not play were sunny.

## The two answers

Before reading on, put the pieces into the formula for $P(Y \mid S)$, and do the same for $P(N \mid S)$, whose numerator is $P(S \mid N)\,P(N)$.

```figure
bayesroute
Bayes' theorem on the table: the share of sunny days in the yes column, scaled by two totals.
```

$$
\begin{aligned}
P(Y \mid S) &= \frac{\frac{3}{9} \times \frac{9}{14}}{\frac{5}{14}} = \frac{3/14}{5/14} \\
&= \frac{3}{5} = 0.6 \\[4pt]
P(N \mid S) &= \frac{\frac{2}{5} \times \frac{5}{14}}{\frac{5}{14}} = \frac{2/14}{5/14} \\
&= \frac{2}{5} = 0.4
\end{aligned}
$$

The two answers add to 1, as they must: on a sunny day he either plays or does not. The two numerators, $\frac{3}{14}$ and $\frac{2}{14}$, add to $\frac{5}{14}$, which is $P(S)$ again, the law of total probability checked on real counts. Since 0.6 is more than 0.4, the player is more likely to play when the weather is sunny.

## Reading it straight off the sunny row

The sunny row alone gives the same answers. Of the 5 sunny days he played on 3, so $\frac{3}{5} = 0.6$, and stayed away on 2, so $\frac{2}{5} = 0.4$. Overcast and rainy play no part, because the condition has fixed the weather as sunny, and the sunny total is 5 whichever class is asked about.

```figure
rowshare
The same table, read along the sunny row: 3 of its 5 days are yes days. The answer is 0.6, the same as by Bayes' theorem.
```

The two routes always agree on a table of counts, and the algebra shows why. Write $n$ for the number of days in a cell or a total, so $n(S \cap Y) = 3$, $n(Y) = 9$, $n(S) = 5$ and $n = 14$. Then

$$
\begin{aligned}
\frac{P(S \mid Y)\,P(Y)}{P(S)} &= \frac{\frac{n(S \cap Y)}{n(Y)} \cdot \frac{n(Y)}{n}}{\frac{n(S)}{n}} \\
&= \frac{n(S \cap Y)}{n(S)}
\end{aligned}
$$

$n(Y)$ cancels between the likelihood and the prior, and $n$ between the numerator and the denominator. What is left is the row share. The other rows read the same way: on overcast days he played every time, 100 percent yes and 0 percent no, and on rainy days 40 percent yes and 60 percent no. The [loan table of week 3](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/) was read in the same way, a row or a column at a time. The demo "Condition the table" in that post makes a row or a column the condition with a tap, and divides each cell left in it by that total.

$P(Y \mid S)$ is an ordinary conditional probability, so it can be computed from its definition with no Bayes' theorem: $P(Y \cap S) = \frac{3}{14}$ is a cell of the table, and

$$
P(Y \mid S) = \frac{3/14}{5/14} = \frac{3}{5}
$$

The multiplication rule gives the same numerator from the other direction, $P(S \mid Y)\,P(Y) = \frac{3}{9} \cdot \frac{9}{14} = \frac{3}{14}$. Bayes' theorem is the definition of conditional probability with the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) in the numerator and the law of total probability in the denominator, so with the full table it is a longer road to the same place. A conditional probability needs only the chance of both events and the chance of the condition, whether or not the events are dependent; "conditional" and "dependent" were told apart in the same way in [the law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/).

The long route is still worth working once, because it shows each piece of the theorem as a number that can be checked against the table. In database terms, with the full table the answer is a `GROUP BY` on weather and play followed by one division. Bayes' theorem is what remains when only per-class summaries were kept, such as "of the days he played, a third were sunny", and the rows themselves are gone.

## When Bayes' theorem is needed

Bayes' theorem is needed in two situations.

The first is when the joint counts are not given. The word problems of [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/) and the "offer" example of [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) give rates, $P(E \mid H)$ and $P(H)$, and no table. The cells have to be built from those rates by the multiplication rule, and that construction, followed by a share, is Bayes' theorem.

The second is when there are many features. Suppose a fuller record of 14 days, with the same counts by weather, also notes the temperature (hot, mild or cool), the humidity (high or normal) and whether it was windy. A day is then described by four values, the weather (called outlook in that record) and these three, and there are $3 \times 3 \times 2 \times 2 = 36$ combinations of them. Before looking at the figure, guess how many of the 36 combinations 14 days can fill.

```figure
combos
Every combination of the four features: one block per outlook, the temperatures down the side in the same order in each block, and humidity and wind across the top. The 14 days of a fuller record fill 14 cells, no two in one cell, and 22 cells stay empty. Today, marked with a ring, falls in an empty cell.
```

The fuller record is the one week 5 works with. To answer for today, sunny, hot, normal humidity and calm, the row share needs the row for that combination, and no past day had it. No past day was both sunny and hot. With ten features of two values each there are $2^{10} = 1024$ combinations, and with 30 there are more than a billion, so with tens of features most combinations never occur in a record of realistic size, and those that do hold one or two days each.

Bayes' theorem on its own does not get round this. Its likelihood would be $P(\text{sunny, hot, normal, calm} \mid Y)$, the share of yes days with exactly that combination, and the same missing cell makes it 0. The theorem helps once each feature can be counted on its own, given the class: the chance of sunny among yes days, of hot among yes days, and so on, each read from a small table like the weather table above. That step needs an assumption, conditional independence, which is the subject of [Conditional independence, and the product rule for features given the class](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/). Week 5's [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) builds the classifier from it.

## Will he play? Compare the numerators

Often the question is only whether he will play, not how likely it is. Before reading on, look back at the two answers, 0.6 and 0.4, and decide which of the numbers that went into them are needed for that decision.

```figure
numerators
The two numerators on a scale from 0 to 1, then each divided by P(sunny). Dividing makes both parts larger by the same factor, so the yes part stays the longer one.
```

Both answers are divided by the same $P(S)$. When two fractions share a positive denominator, the one with the larger numerator is the larger:

$$
\frac{a}{b} > \frac{c}{b} \;\Longrightarrow\; a > c
$$

The step needs $b > 0$, since dividing by a negative number would turn the inequality round. Here $a = \frac{3}{14}$, $c = \frac{2}{14}$ and $b = \frac{5}{14}$. Since $\frac{3}{14} > \frac{2}{14}$, he will play, and $P(S)$ never had to be found. Each numerator is the [joint probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) of sunny and that class, written with a comma as $P(S, Y) = P(S \cap Y)$, so the decision comes down to the two counts of the sunny row, 3 against 2. The full formula, denominator included, is needed only when the probability itself is asked for.

This is the "proportional to" form from [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) put to work: $P(h \mid D) \propto P(D \mid h)\,P(h)$ says that the posterior is the numerator times a factor that is the same for every class. Choosing the class with the largest posterior is called the maximum a posteriori rule, which week 5 defines in [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/). This is its simplest case: one feature, two classes.

## Which events are which

Bayes' theorem, as stated in [Bayes' theorem: turning a conditional probability round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/), has mutually exclusive events $E_1, \dots, E_n$ whose union contains an observed event $A$:

$$
P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{P(A)}
$$

and its denominator is the sum

$$
P(A) = \sum_j P(A \mid E_j)\,P(E_j)
$$

Week 3 called the same events $A_i$ and $B$. The $E_i$ are the events summed over in the denominator, the ones whose probabilities are wanted, and $A$ is the event that was seen. In the formula used here the sum runs over play, so $E_1 = Y$, $E_2 = N$ and $A = S$. The three weathers are also mutually exclusive, but they would be the $E_i$ only of the reverse question, how likely each weather was given that he played.

Yes and no are mutually exclusive, since on any one day he either played or did not, and between them they cover every day. That is what the law of total probability needs in the denominator. Sunny and yes are a different pair: they happened together on 3 days, so they are not mutually exclusive. They are also dependent, since $P(Y \mid S) = 0.6$ differs from $P(Y) = \frac{9}{14} \approx 0.64$, and on overcast days the link is stronger still. Being linked and being mutually exclusive are separate ideas ([Independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/)).

The word "prior" is sometimes used loosely for all of the past data. The 14 days are the training data. As a named part of Bayes' theorem, the prior is only $P(Y)$ and $P(N)$, the chance of each class before the weather is known; the rest of the table supplies the likelihoods and the evidence.

## What to remember

- On a table of counts, each piece of Bayes' theorem is a count over a count: a column total over the grand total for the prior, a cell over a column total for the likelihood, a row total over the grand total for the evidence.
- The procedure: raw rows, frequency table, row and column totals, then the formula.
- Bayes' theorem on a full table gives the row share, $\frac{n(S \cap Y)}{n(S)}$, because the class total and the grand total cancel. Here $P(Y \mid S) = \frac{3}{5} = 0.6$ and $P(N \mid S) = \frac{2}{5} = 0.4$.
- The theorem is needed when only rates such as $P(E \mid H)$ and $P(H)$ are known, and, with one more assumption, when there are many features and most combinations of their values never occur.
- To choose a class, compare the numerators $P(S \mid \text{class})\,P(\text{class})$: the denominator is shared and positive. Compute it only when the probability itself is asked for.
- In $P(E_i \mid A)$, the $E_i$ are the classes summed over and $A$ is what was observed. Mutually exclusive and dependent are different ideas.

## Test yourself

1. From the table, find $P(Y \mid R)$ and $P(N \mid R)$ for a rainy day, once with Bayes' theorem and once from the rainy row. Check that both routes agree.
2. Find the error: "Given that he played, the sample space is the 9 yes days, and sunny has 5 days, so $P(S \mid Y) = \frac{5}{9}$."
3. Without finding any denominator, decide whether he plays on an overcast day and on a rainy day. Write down the two numerators each time.
4. A clinic's records give only rates: 2 percent of patients have a condition, a test is positive for 95 percent of those who have it and for 10 percent of those who do not. Can the answer to "how likely is the condition, given a positive test?" be read as a row share, or is Bayes' theorem needed? Find the probability.
5. From week 2: test whether sunny and yes are independent events by comparing $P(S \cap Y)$ with $P(S)\,P(Y)$.
6. Draw the 3 by 2 table with its row and column totals from memory, and box the two numbers whose ratio is $P(S \mid N)$.

> **Answers.**
>
> 1. Bayes: $P(R \mid Y) = \frac{2}{9}$, $P(R \mid N) = \frac{3}{5}$ and $P(R) = \frac{5}{14}$. The numerators are $\frac{2}{9} \times \frac{9}{14} = \frac{2}{14}$ and $\frac{3}{5} \times \frac{5}{14} = \frac{3}{14}$, so $P(Y \mid R) = \frac{2}{5} = 0.4$ and $P(N \mid R) = \frac{3}{5} = 0.6$. The rainy row has 2 yes and 3 no out of 5: the same 0.4 and 0.6.
> 2. The 5 is the sunny total over both classes. Inside the 9 yes days, 3 are sunny, so $P(S \mid Y) = \frac{3}{9}$.
> 3. Overcast: $\frac{4}{9} \times \frac{9}{14} = \frac{4}{14}$ for yes against $0 \times \frac{5}{14} = 0$ for no, so he plays. Rainy: $\frac{2}{14}$ for yes against $\frac{3}{5} \times \frac{5}{14} = \frac{3}{14}$ for no, so he does not play.
> 4. There is no table of joint counts, only rates, so Bayes' theorem is needed (building a table of imagined patients from the rates is the same calculation). The numerator is $0.02 \times 0.95 = 0.019$, the denominator adds $0.98 \times 0.10 = 0.098$ to it, and $\frac{0.019}{0.117} \approx 0.162$.
> 5. $P(S \cap Y) = \frac{3}{14} \approx 0.214$ and $P(S)\,P(Y) = \frac{5}{14} \times \frac{9}{14}$, which is $\frac{45}{196} \approx 0.230$. They differ, so the events are dependent, though only slightly.
> 6. Rows sunny 2, 3 (total 5), overcast 0, 4 (4), rainy 3, 2 (5); column totals 5 and 9; grand total 14. $P(S \mid N)$ is the sunny and no cell, 2, over the no column total, 5.

## Figures

```html figure=days
<svg viewBox="0 0 300 166" role="img" aria-label="Fourteen tiles, one per past day in the order recorded, each with its weather and a mark for play: a triangle if the player played, a square if he did not. In order: sunny no, overcast yes, rainy yes, sunny yes, sunny yes, overcast yes, rainy no, rainy no, sunny yes, rainy yes, sunny no, overcast yes, overcast yes, rainy no.">
  <style>.days-tile { fill: var(--surface); stroke: var(--line); } .days-mark { fill: var(--muted); }</style>
  <rect class="days-tile" x="8" y="8" width="68" height="34" rx="3"/>
  <text class="fig-note" x="16" y="22">sunny</text>
  <rect class="days-tile" x="80" y="8" width="68" height="34" rx="3"/>
  <text class="fig-note" x="88" y="22">overcast</text>
  <rect class="days-tile" x="152" y="8" width="68" height="34" rx="3"/>
  <text class="fig-note" x="160" y="22">rainy</text>
  <rect class="days-tile" x="224" y="8" width="68" height="34" rx="3"/>
  <text class="fig-note" x="232" y="22">sunny</text>
  <rect class="days-tile" x="8" y="46" width="68" height="34" rx="3"/>
  <text class="fig-note" x="16" y="60">sunny</text>
  <rect class="days-tile" x="80" y="46" width="68" height="34" rx="3"/>
  <text class="fig-note" x="88" y="60">overcast</text>
  <rect class="days-tile" x="152" y="46" width="68" height="34" rx="3"/>
  <text class="fig-note" x="160" y="60">rainy</text>
  <rect class="days-tile" x="224" y="46" width="68" height="34" rx="3"/>
  <text class="fig-note" x="232" y="60">rainy</text>
  <rect class="days-tile" x="8" y="84" width="68" height="34" rx="3"/>
  <text class="fig-note" x="16" y="98">sunny</text>
  <rect class="days-tile" x="80" y="84" width="68" height="34" rx="3"/>
  <text class="fig-note" x="88" y="98">rainy</text>
  <rect class="days-tile" x="152" y="84" width="68" height="34" rx="3"/>
  <text class="fig-note" x="160" y="98">sunny</text>
  <rect class="days-tile" x="224" y="84" width="68" height="34" rx="3"/>
  <text class="fig-note" x="232" y="98">overcast</text>
  <rect class="days-tile" x="8" y="122" width="68" height="34" rx="3"/>
  <text class="fig-note" x="16" y="136">overcast</text>
  <rect class="days-tile" x="80" y="122" width="68" height="34" rx="3"/>
  <text class="fig-note" x="88" y="136">rainy</text>
  <g data-count="14"><rect class="days-mark" x="16.5" y="29.5" width="7" height="7" data-item/><path class="days-mark" d="M92 28.5 L96.5 36.5 L87.5 36.5 Z" data-item/><path class="days-mark" d="M164 28.5 L168.5 36.5 L159.5 36.5 Z" data-item/><path class="days-mark" d="M236 28.5 L240.5 36.5 L231.5 36.5 Z" data-item/><path class="days-mark" d="M20 66.5 L24.5 74.5 L15.5 74.5 Z" data-item/><path class="days-mark" d="M92 66.5 L96.5 74.5 L87.5 74.5 Z" data-item/><rect class="days-mark" x="160.5" y="67.5" width="7" height="7" data-item/><rect class="days-mark" x="232.5" y="67.5" width="7" height="7" data-item/><path class="days-mark" d="M20 104.5 L24.5 112.5 L15.5 112.5 Z" data-item/><path class="days-mark" d="M92 104.5 L96.5 112.5 L87.5 112.5 Z" data-item/><rect class="days-mark" x="160.5" y="105.5" width="7" height="7" data-item/><path class="days-mark" d="M236 104.5 L240.5 112.5 L231.5 112.5 Z" data-item/><path class="days-mark" d="M20 142.5 L24.5 150.5 L15.5 150.5 Z" data-item/><rect class="days-mark" x="88.5" y="143.5" width="7" height="7" data-item/></g>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 236" role="img" aria-label="The 14 days counted in two steps. Step 2, count: the marks sorted into a grid of weather by play, squares under no and triangles under yes: sunny 2 no and 3 yes, overcast 0 no and 4 yes, rainy 3 no and 2 yes. Step 3, add the totals: the same counts with their totals: rows sunny 5, overcast 4, rainy 5; columns no 5, yes 9; 14 days in all. The totals are boxed.">
  <style>.count-tile { fill: var(--surface); stroke: var(--line); } .count-mark { fill: var(--muted); } .count-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 2: count</text>
  <text class="fig-note" x="130" y="34" text-anchor="middle">no</text>
  <text class="fig-note" x="198" y="34" text-anchor="middle">yes</text>
  <text class="fig-note" x="8" y="54">sunny</text>
  <rect class="count-tile" x="98" y="40" width="64" height="20" rx="3"/>
  <text class="fig-text" x="156" y="54" text-anchor="end">2</text>
  <rect class="count-tile" x="166" y="40" width="64" height="20" rx="3"/>
  <text class="fig-text" x="224" y="54" text-anchor="end">3</text>
  <text class="fig-note" x="8" y="78">overcast</text>
  <rect class="count-tile" x="98" y="64" width="64" height="20" rx="3"/>
  <text class="fig-text" x="156" y="78" text-anchor="end">0</text>
  <rect class="count-tile" x="166" y="64" width="64" height="20" rx="3"/>
  <text class="fig-text" x="224" y="78" text-anchor="end">4</text>
  <text class="fig-note" x="8" y="102">rainy</text>
  <rect class="count-tile" x="98" y="88" width="64" height="20" rx="3"/>
  <text class="fig-text" x="156" y="102" text-anchor="end">3</text>
  <rect class="count-tile" x="166" y="88" width="64" height="20" rx="3"/>
  <text class="fig-text" x="224" y="102" text-anchor="end">2</text>
  <g data-count="14"><rect class="count-mark" x="103.5" y="47" width="7" height="7" data-item/><rect class="count-mark" x="114.5" y="47" width="7" height="7" data-item/><path class="count-mark" d="M175 46 L179.5 54 L170.5 54 Z" data-item/><path class="count-mark" d="M186 46 L190.5 54 L181.5 54 Z" data-item/><path class="count-mark" d="M197 46 L201.5 54 L192.5 54 Z" data-item/><path class="count-mark" d="M175 70 L179.5 78 L170.5 78 Z" data-item/><path class="count-mark" d="M186 70 L190.5 78 L181.5 78 Z" data-item/><path class="count-mark" d="M197 70 L201.5 78 L192.5 78 Z" data-item/><path class="count-mark" d="M208 70 L212.5 78 L203.5 78 Z" data-item/><rect class="count-mark" x="103.5" y="95" width="7" height="7" data-item/><rect class="count-mark" x="114.5" y="95" width="7" height="7" data-item/><rect class="count-mark" x="125.5" y="95" width="7" height="7" data-item/><path class="count-mark" d="M175 94 L179.5 102 L170.5 102 Z" data-item/><path class="count-mark" d="M186 94 L190.5 102 L181.5 102 Z" data-item/></g>
  <text class="fig-text" x="8" y="130">step 3: add the totals</text>
  <rect class="count-box" x="240" y="151" width="44" height="56" rx="3"/>
  <rect class="count-box" x="4" y="209" width="292" height="20" rx="3"/>
  <text class="fig-note" x="130" y="146" text-anchor="middle">no</text><text class="fig-note" x="198" y="146" text-anchor="middle">yes</text><text class="fig-note" x="262" y="146" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="162">sunny</text><text class="fig-note" x="130" y="162" text-anchor="middle">2</text><text class="fig-note" x="198" y="162" text-anchor="middle">3</text><text class="fig-text" x="262" y="162" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="180">overcast</text><text class="fig-note" x="130" y="180" text-anchor="middle">0</text><text class="fig-note" x="198" y="180" text-anchor="middle">4</text><text class="fig-text" x="262" y="180" text-anchor="middle">4</text>
  <text class="fig-note" x="8" y="198">rainy</text><text class="fig-note" x="130" y="198" text-anchor="middle">3</text><text class="fig-note" x="198" y="198" text-anchor="middle">2</text><text class="fig-text" x="262" y="198" text-anchor="middle">5</text>
  <text class="fig-text" x="10" y="222">total</text><text class="fig-text" x="130" y="222" text-anchor="middle">5</text><text class="fig-text" x="198" y="222" text-anchor="middle">9</text><text class="fig-text" x="262" y="222" text-anchor="middle">14</text>
</svg>
```

```html figure=bayesroute
<svg viewBox="0 0 300 192" role="img" aria-label="The table of counts with the yes column boxed. Below it, three steps: 3 of the 9 yes days are sunny, so P(sunny given yes) is 3/9; times P(yes), 9/14, gives 3/14; over P(sunny), 5/14, gives 0.6.">
  <style>.bayesroute-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="bayesroute-box" x="176" y="28" width="44" height="78" rx="3"/>
  <text class="fig-note" x="130" y="20" text-anchor="middle">no</text><text class="fig-text" x="198" y="20" text-anchor="middle">yes</text><text class="fig-note" x="262" y="20" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="42">sunny</text><text class="fig-note" x="130" y="42" text-anchor="middle">2</text><text class="fig-text" x="198" y="42" text-anchor="middle">3</text><text class="fig-note" x="262" y="42" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="60">overcast</text><text class="fig-note" x="130" y="60" text-anchor="middle">0</text><text class="fig-note" x="198" y="60" text-anchor="middle">4</text><text class="fig-note" x="262" y="60" text-anchor="middle">4</text>
  <text class="fig-note" x="8" y="78">rainy</text><text class="fig-note" x="130" y="78" text-anchor="middle">3</text><text class="fig-note" x="198" y="78" text-anchor="middle">2</text><text class="fig-note" x="262" y="78" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 86 H170 M226 86 H292"/>
  <text class="fig-note" x="8" y="101">total</text><text class="fig-note" x="130" y="101" text-anchor="middle">5</text><text class="fig-text" x="198" y="101" text-anchor="middle">9</text><text class="fig-note" x="262" y="101" text-anchor="middle">14</text>
  <text class="fig-note" x="8" y="134">3 of the 9 yes days: 3/9</text>
  <text class="fig-note" x="8" y="152">times P(yes) = 9/14: 3/14</text>
  <text class="fig-note" x="8" y="170">over P(sunny) = 5/14:</text>
  <text class="fig-text" x="8" y="188">P(yes | sunny) = 0.6</text>
</svg>
```

```html figure=rowshare
<svg viewBox="0 0 300 136" role="img" aria-label="The same table of counts with the sunny row boxed: 2 no, 3 yes, 5 in all. 3 of the 5 sunny days are yes days, so P(yes given sunny) is 3/5, which is 0.6.">
  <style>.rowshare-box { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="rowshare-box" x="4" y="28" width="292" height="20" rx="3"/>
  <text class="fig-note" x="130" y="20" text-anchor="middle">no</text><text class="fig-note" x="198" y="20" text-anchor="middle">yes</text><text class="fig-note" x="262" y="20" text-anchor="middle">total</text>
  <text class="fig-text" x="8" y="42">sunny</text><text class="fig-text" x="130" y="42" text-anchor="middle">2</text><text class="fig-text" x="198" y="42" text-anchor="middle">3</text><text class="fig-text" x="262" y="42" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="60">overcast</text><text class="fig-note" x="130" y="60" text-anchor="middle">0</text><text class="fig-note" x="198" y="60" text-anchor="middle">4</text><text class="fig-note" x="262" y="60" text-anchor="middle">4</text>
  <text class="fig-note" x="8" y="78">rainy</text><text class="fig-note" x="130" y="78" text-anchor="middle">3</text><text class="fig-note" x="198" y="78" text-anchor="middle">2</text><text class="fig-note" x="262" y="78" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="101">total</text><text class="fig-note" x="130" y="101" text-anchor="middle">5</text><text class="fig-note" x="198" y="101" text-anchor="middle">9</text><text class="fig-note" x="262" y="101" text-anchor="middle">14</text>
  <text class="fig-note" x="8" y="132">3 of the 5 sunny days: 3/5 = 0.6</text>
</svg>
```

```html figure=combos
<svg viewBox="0 0 300 226" role="img" aria-label="A grid of every combination of four weather features, 36 cells in three blocks, one per outlook: sunny, overcast, rainy. In each block the rows are hot, mild and cool, labelled in the first block only, and the columns are high humidity calm, high windy, normal calm and normal windy. Each of the 14 days of a fuller record fills one cell, a triangle for play and a square for no play; no two days share a cell, so 22 cells are empty. The cell for today, sunny, hot, normal humidity and calm, is empty and holds a ring and a question mark. The whole sunny and hot row is empty.">
  <style>.combos-cell { fill: var(--surface); stroke: var(--line); } .combos-mark { fill: var(--muted); } .combos-new { fill: none; stroke: var(--accent); stroke-width: 1.5; } .combos-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="160" y="16" text-anchor="middle">high</text>
  <text class="fig-note" x="248" y="16" text-anchor="middle">normal</text>
  <path class="fig-line" d="M120 20 H200 M208 20 H288"/>
  <text class="fig-note" x="138" y="34" text-anchor="middle">calm</text>
  <text class="fig-note" x="182" y="34" text-anchor="middle">windy</text>
  <text class="fig-note" x="226" y="34" text-anchor="middle">calm</text>
  <text class="fig-note" x="270" y="34" text-anchor="middle">windy</text>
  <text class="fig-text" x="8" y="73">sunny</text>
  <text class="fig-note" x="76" y="55">hot</text>
  <rect class="combos-cell" x="117" y="43" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="43" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="43" width="42" height="16" rx="2"/>
  <circle class="combos-new" cx="220" cy="51" r="4.5"/><text class="fig-text combos-acc" x="232" y="55" text-anchor="middle">?</text>
  <rect class="combos-cell" x="249" y="43" width="42" height="16" rx="2"/>
  <text class="fig-note" x="76" y="73">mild</text>
  <rect class="combos-cell" x="117" y="61" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="61" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="61" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="61" width="42" height="16" rx="2"/>
  <text class="fig-note" x="76" y="91">cool</text>
  <rect class="combos-cell" x="117" y="79" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="79" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="79" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="79" width="42" height="16" rx="2"/>
  <text class="fig-text" x="8" y="133">overcast</text>
  <rect class="combos-cell" x="117" y="103" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="103" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="103" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="103" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="117" y="121" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="121" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="121" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="121" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="117" y="139" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="139" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="139" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="139" width="42" height="16" rx="2"/>
  <text class="fig-text" x="8" y="193">rainy</text>
  <rect class="combos-cell" x="117" y="163" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="163" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="163" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="163" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="117" y="181" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="181" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="181" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="181" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="117" y="199" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="161" y="199" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="205" y="199" width="42" height="16" rx="2"/>
  <rect class="combos-cell" x="249" y="199" width="42" height="16" rx="2"/>
  <g data-count="14"><path class="combos-mark" d="M138 64.5 L142.5 72.5 L133.5 72.5 Z" data-item/><rect class="combos-mark" x="178.5" y="65.5" width="7" height="7" data-item/><path class="combos-mark" d="M226 64.5 L230.5 72.5 L221.5 72.5 Z" data-item/><path class="combos-mark" d="M226 82.5 L230.5 90.5 L221.5 90.5 Z" data-item/><rect class="combos-mark" x="266.5" y="83.5" width="7" height="7" data-item/><path class="combos-mark" d="M138 106.5 L142.5 114.5 L133.5 114.5 Z" data-item/><path class="combos-mark" d="M226 106.5 L230.5 114.5 L221.5 114.5 Z" data-item/><path class="combos-mark" d="M182 124.5 L186.5 132.5 L177.5 132.5 Z" data-item/><path class="combos-mark" d="M270 142.5 L274.5 150.5 L265.5 150.5 Z" data-item/><rect class="combos-mark" x="134.5" y="167.5" width="7" height="7" data-item/><rect class="combos-mark" x="178.5" y="167.5" width="7" height="7" data-item/><rect class="combos-mark" x="134.5" y="185.5" width="7" height="7" data-item/><path class="combos-mark" d="M270 184.5 L274.5 192.5 L265.5 192.5 Z" data-item/><path class="combos-mark" d="M226 202.5 L230.5 210.5 L221.5 210.5 Z" data-item/></g>
</svg>
```

```html figure=numerators
<svg viewBox="0 0 300 218" role="img" aria-label="Two stacked bars on one scale from 0 to 1. Top: the two numerators, yes 3/14 and no 2/14, which together make 5/14, P(sunny). Bottom: each divided by 5/14, yes 0.6 and no 0.4, which together make 1. Both parts grow by the same factor, and yes stays the longer part.">
  <style>.numerators-yes { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .numerators-no { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">1  numerators: 3/14 and 2/14</text>
  <rect class="numerators-yes" x="8" y="40" width="60.86" height="18" data-value="0.2143" data-dim="w"/>
  <rect class="numerators-no" x="68.86" y="40" width="40.57" height="18" data-value="0.1429" data-dim="w"/>
  <text class="fig-text" x="38.43" y="34" text-anchor="middle">yes 3/14</text>
  <text class="fig-note" x="89.14" y="72" text-anchor="middle">no 2/14</text>
  <text class="fig-note" x="116" y="53">total 5/14 = P(sunny)</text>
  <path class="fig-line" d="M8 84 H292 M8 84 V88 M150 84 V88 M292 84 V88"/>
  <text class="fig-note" x="8" y="100">0</text><text class="fig-note" x="150" y="100" text-anchor="middle">0.5</text><text class="fig-note" x="292" y="100" text-anchor="end">1</text>
  <text class="fig-text" x="8" y="124">2  over 5/14</text>
  <rect class="numerators-yes" x="8" y="148" width="170.4" height="18" data-value="0.6000" data-dim="w"/>
  <rect class="numerators-no" x="178.4" y="148" width="113.6" height="18" data-value="0.4000" data-dim="w"/>
  <text class="fig-text" x="93.2" y="142" text-anchor="middle">yes 0.6</text>
  <text class="fig-note" x="235.2" y="180" text-anchor="middle">no 0.4</text>
  <text class="fig-note" x="292" y="142" text-anchor="end">total 1</text>
  <path class="fig-line" d="M8 192 H292 M8 192 V196 M150 192 V196 M292 192 V196"/>
  <text class="fig-note" x="8" y="208">0</text><text class="fig-note" x="150" y="208" text-anchor="middle">0.5</text><text class="fig-note" x="292" y="208" text-anchor="end">1</text>
</svg>
```
