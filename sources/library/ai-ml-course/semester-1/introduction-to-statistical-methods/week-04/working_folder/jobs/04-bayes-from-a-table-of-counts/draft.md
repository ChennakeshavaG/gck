---
title: "Bayes' theorem from a table of counts: will the player play?"
date: 2026-11-21
description: "Every piece of Bayes' theorem counted from 14 days of past data, the row-share shortcut, and when the theorem is really needed."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

A [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) learns from rows whose [class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is known, then names the class of a new row. The smallest useful one has one [feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), two [classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), and a handful of past rows. [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) gives the probability of each class from the feature, and a table of counts supplies every piece of the formula. This post works through that table in full. The same counting, extended to many features, is what the [Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) does.

## The question

A player has a record of 14 past days. Each day notes the weather (sunny, overcast or rainy) and whether they played or not.

```figure
days
Fourteen days as recorded, one tile per day. A triangle means they played; a square means they did not.
```

The feature is weather. The [class label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is play. The two classes are yes and no. The 14 days are the [training data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

Tomorrow is sunny. How likely is it that they play? How likely is it that they do not?

Some sunny days they played, others they did not. So neither "sunny means yes" nor "sunny means no" holds. The answer is a probability for each class.

## The formula says what to count

Let $S$ mean the day is sunny, $Y$ mean they played, and $N$ mean they did not play.

The question asks for $P(Y \mid S)$ and $P(N \mid S)$. The [theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) gives them from the reverse conditionals, $P(S \mid Y)$ and $P(S \mid N)$:

$$
P(Y \mid S) = \frac{P(S \mid Y)\,P(Y)}{P(S)}
$$

The bottom comes from the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) over the two classes. This is allowed because yes and no do not overlap and together cover every day:

$$
\begin{aligned}
P(S) &= P(S \mid Y)\,P(Y) \\
&\quad + P(S \mid N)\,P(N)
\end{aligned}
$$

Each piece has a name from the [prior, likelihood, posterior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) vocabulary:

- $P(Y)$ and $P(N)$: the chances of play and no play before the weather is known. These are the **priors**.
- $P(S \mid Y)$ and $P(S \mid N)$: the chance that a day is sunny given that they played, or given that they did not. These are the **likelihoods**.
- $P(S)$: the chance that a day is sunny. This is the **evidence**.

So five numbers are needed from the table: $P(Y)$, $P(N)$, $P(S \mid Y)$, $P(S \mid N)$, and $P(S)$.

## From raw rows to a frequency table

Four steps turn a problem like this into a number:

1. Start with the raw data: one row per day.
2. Build a [frequency table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/): count the days in each pair of weather and play.
3. Add the rows and the columns. Divide the totals by 14 for probabilities.
4. Put the probabilities into Bayes' theorem.

```figure
count
The 14 days sorted into a grid of weather by play and counted (step 2), then the same counts with row and column totals boxed (step 3).
```

The counts are: sunny 2 no, 3 yes, total 5; overcast 0 no, 4 yes, total 4; rainy 3 no, 2 yes, total 5. The column totals are 5 no and 9 yes, and the grand total is 14.

A check worth doing: row totals and column totals should both add to 14. A missed row shows up here.

With two variables, one along the rows and one along the columns, this is a [contingency table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/), like the table of [loan defaults by age](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/).

The overcast-and-no cell is 0: on none of the four overcast days did the player stay away.

## The pieces, read from the table

Each is an [empirical probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/): the share of the 14 days on which something happened.

$$
\begin{aligned}
P(Y) &= \tfrac{9}{14} \\
P(N) &= \tfrac{5}{14} \\
P(S) &= \tfrac{5}{14}
\end{aligned}
$$

$P(N)$ and $P(S)$ happen to be equal: there are 5 no-play days and 5 sunny days, but they are different days.

Each of these is a total over the grand total: a [marginal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) probability, the probability of one event whatever the other variable did. The other weather marginals are overcast $\frac{4}{14}$ and rainy $\frac{5}{14}$, and the three weathers add to $\frac{14}{14}$.

Now the likelihoods. $P(S \mid Y)$ comes from the definition of [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/). The sunny-and-yes cell holds 3 of the 14 days:

$$
\begin{aligned}
P(S \mid Y) &= \frac{P(S \cap Y)}{P(Y)} \\
&= \frac{3/14}{9/14} = \frac{3}{9}
\end{aligned}
$$

The 14s cancel. What is left is a count over a count: 3 of the 9 days they played were sunny. This is readable straight off the yes column, no formula needed. Once "they played" is the condition, the sample space shrinks to those 9 days (the [reduced sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)).

An easy slip: taking the sunny row total, 5, as the sunny count inside the yes days. But 5 counts sunny days over both classes. Inside the 9 yes days, only 3 are sunny.

The other likelihood is $P(S \mid N) = \frac{2}{5}$: 2 of the 5 days they did not play were sunny.

## The two posteriors

Before reading on, try both [posteriors](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) yourself. The numerator for no is $P(S \mid N)\,P(N)$.

```figure
bayesroute
The table with the yes column boxed. The share of sunny days in that column, 3 out of 9, times the prior gives 3 over 14, then over the evidence gives 0.6.
```

$$
\begin{aligned}
P(Y \mid S) &= \frac{\frac{3}{9} \times \frac{9}{14}}{\frac{5}{14}} \\
&= \frac{3/14}{5/14} = \frac{3}{5} = 0.6
\end{aligned}
$$

$$
\begin{aligned}
P(N \mid S) &= \frac{\frac{2}{5} \times \frac{5}{14}}{\frac{5}{14}} \\
&= \frac{2/14}{5/14} = \frac{2}{5} = 0.4
\end{aligned}
$$

The two posteriors add to 1: on a sunny day the player either plays or does not.

The two numerators add up as a check: $\frac{3}{14} + \frac{2}{14} = \frac{5}{14} = P(S)$. This is the [total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) formula verified on real counts.

Since $0.6 > 0.4$, on a sunny day the player is more likely to play than not.

Notice that the posterior is not the same number as the likelihood: $P(S \mid Y) = \frac{1}{3}$, but $P(Y \mid S) = \frac{3}{5}$. Both use the same cell, 3, but divide by different totals.

## Reading it straight off the sunny row

There are 5 sunny days. The player played on 3 of them, $\frac{3}{5} = 0.6$, and stayed away on 2, $\frac{2}{5} = 0.4$. Same answers as before.

Overcast and rainy play no part: the condition has fixed the weather. The total is 5 whichever class is asked about.

```figure
rowshare
The same table with the sunny row boxed: 2 no, 3 yes, 5 in all. Three of the five sunny days are yes days.
```

The two routes always agree when every piece is counted from the same table (and the row and class totals are not 0). Write $n(\cdot)$ for the number of days, with $n(S \cap Y) = 3$, $n(Y) = 9$, $n(S) = 5$, $n = 14$:

$$
\begin{aligned}
&\frac{P(S \mid Y)\,P(Y)}{P(S)} \\
&\quad = \frac{\frac{n(S \cap Y)}{n(Y)} \cdot \frac{n(Y)}{n}}{\frac{n(S)}{n}} \\
&\quad = \frac{n(S \cap Y)}{n(S)}
\end{aligned}
$$

$n(Y)$ cancels between the likelihood and the prior. $n$ cancels between the top and the bottom. What is left is the row share: the cell count over the row total. The other rows work the same way:

| Weather | Played | Did not |
| --- | --- | --- |
| sunny | 3/5 = 0.6 | 2/5 = 0.4 |
| overcast | 4/4 = 1 | 0/4 = 0 |
| rainy | 2/5 = 0.4 | 3/5 = 0.6 |

The overcast shares, 1 and 0, are the shares of four recorded days, not proof that the player always plays when it is overcast. A zero count matters more with many features, where it can wipe out an entire probability; that problem is handled by [smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/).

A weather value with no row at all, such as snow here, gives $P = 0$ for the evidence, so the conditional is not defined. The table cannot answer.

The [loan table by age](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/) is read the same way, a row or a column at a time. Its demo "Condition the table" makes a row or a column the condition with a tap and divides each cell left in it by that total.

The row share also follows straight from the definition of conditional probability, without Bayes' theorem. The [joint probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) $P(Y \cap S) = \frac{3}{14}$ is a cell of the table over 14:

$$
P(Y \mid S) = \frac{3/14}{5/14} = \frac{3}{5}
$$

The same numerator comes from the other side through the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/): $\frac{3}{9} \cdot \frac{9}{14} = \frac{3}{14}$.

Bayes' theorem is the definition of conditional probability, with the multiplication rule on top and total probability in the bottom. When you have the full table, it is a longer road to the same place.

A [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) needs only the chance of both events and the chance of the condition, whether or not the events are dependent. ["Conditional" is not "dependent"](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/): the first is a way of computing, the second is a relationship between events.

So why work the long route once? Because each piece of the theorem becomes a number that is checkable against the table. The row share is then a quick check on a Bayes answer.

In database terms: with the rows, a `GROUP BY` on weather and play followed by one division is enough. Bayes' theorem is what remains when only per-class summaries were kept, such as "of the days they played, a third were sunny", and the rows are gone.

## Practice: will they play in the snow?

Another player, 14 days, four kinds of weather. In the order recorded: sunny yes, rainy no, cloudy yes, sunny no, sunny yes, snowy no, rainy no, cloudy yes, sunny yes, snowy no, cloudy yes, rainy no, snowy no, snowy yes.

If it is snowy, will the player play? Try counting the table first.

| Weather | Yes | No |
| --- | --- | --- |
| sunny | 3 | 1 |
| rainy | 0 | 3 |
| cloudy | 3 | 0 |
| snowy | 1 | 3 |
| total | 7 | 7 |

The row totals are 4, 3, 3, 4, adding to 14.

The priors are equal: $P(\text{yes}) = P(\text{no}) = \frac{7}{14}$. The likelihoods are $P(\text{snowy} \mid \text{yes}) = \frac{1}{7}$ and $P(\text{snowy} \mid \text{no}) = \frac{3}{7}$. The evidence is $P(\text{snowy}) = \frac{4}{14}$.

$$
\begin{aligned}
P(\text{yes} \mid \text{snowy})
  &= \frac{\frac{1}{7} \times \frac{7}{14}}{\frac{4}{14}} \\
  &= \frac{1/14}{4/14} \\
  &= \frac{1}{4} = 0.25
\end{aligned}
$$

$$
\begin{aligned}
P(\text{no} \mid \text{snowy})
  &= \frac{3/14}{4/14}
  = \frac{3}{4} = 0.75
\end{aligned}
$$

Check: the snowy row has 1 yes out of 4 days.

A full reply to "will they play?" gives both the probability and the decision. 0.25 against 0.75, so more likely not.

A question may say "use Naive Bayes" with a single feature. The calculation is exactly the same. There is nothing to assume about features when there is only one.

## A table already counted: loans by income

38,000 people who took a loan, counted by income and by whether they defaulted (failed to repay as agreed). This is not the loan table by age from above.

| Income | No default | Default |
| --- | --- | --- |
| low | 8,000 | 2,000 |
| middle | 15,000 | 5,000 |
| high | 7,000 | 1,000 |
| total | 30,000 | 8,000 |

Row totals are 10,000, 20,000, and 8,000, adding to 38,000.

(i) $P(\text{no default} \mid \text{middle})$: condition on middle income, read its row. $\frac{15000}{20000} = 0.75$.

(ii) $P(\text{middle} \mid \text{no default})$: condition on no default, read its column. $\frac{15000}{30000} = 0.5$.

Same cell, two totals. Which event comes after "given" decides the total.

Bayes' theorem goes from (ii) to (i):

$$
\frac{0.5 \times 30/38}{20/38} = \frac{15}{20} = 0.75
$$

## Comparing the numerators

Often only the decision is wanted, not the probability itself.

Which of the numbers behind 0.6 and 0.4 does the decision actually need?

```figure
numerators
The numerators 3 over 14 and 2 over 14 on a scale, then each divided by the evidence. Both grow by the same factor, and the yes part stays the longer segment.
```

Both posteriors divide by the same $P(S)$. For $b > 0$:

$$
\frac{a}{b} > \frac{c}{b} \;\Longrightarrow\; a > c
$$

And the reverse holds too: $a > c$ gives $\frac{a}{b} > \frac{c}{b}$, which is the direction used here. (A negative $b$ would turn the inequality round, but probabilities are not negative.) Here $a = \frac{3}{14}$, $c = \frac{2}{14}$, $b = \frac{5}{14}$.

Since $\frac{3}{14} > \frac{2}{14}$, "play" is the choice, and $P(S)$ never needed to be found.

Each numerator is the [joint probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) of sunny and that class. In the comma form, $P(S, Y) = P(S \cap Y)$. So the decision comes down to two counts from the sunny row: 3 against 2.

Comparing likelihoods alone is not enough. Here $P(S \mid Y) = \frac{3}{9} \approx 0.33$ and $P(S \mid N) = 0.4$: the larger likelihood points to no. But after multiplying by the priors, yes wins. In the snow example the priors are equal, so there the likelihoods alone would do.

Equal numerators mean a tie: the data does not decide.

The evidence is needed only when the probability itself is asked for.

This is the ["proportional to" form](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) in use: $P(h \mid D) \propto P(D \mid h)\,P(h)$. The posterior is the numerator times a scaling factor that is the same for every class. Picking the class with the largest posterior is the [maximum a posteriori (MAP) rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), here in its simplest case of one feature and two classes. The [Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) uses it.

## When Bayes' theorem is needed

### Joint counts not given

In [word problems](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/) and in the ["offer" example](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), only rates are given: $P(E \mid H)$ and $P(H)$, with no table of joint counts. The cells are built from the rates by the multiplication rule. That multiplication and then a share is exactly Bayes' theorem.

Shares inside each class are not enough on their own; the priors are needed too. Sunny is $\frac{1}{3}$ of the yes days and $\frac{2}{5}$ of the no days. With 9 yes days to 5 no days, $P(Y \mid S) = 0.6$. But the same two shares with equally many yes and no days give $\frac{1/3}{1/3 + 2/5} = \frac{5}{11} \approx 0.455$, and the decision changes.

### Many features

A [fuller record](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) of 14 days has the same weather counts, but also notes temperature (hot, mild, cool), humidity (high, normal), and wind (windy, calm). Weather is called outlook there. Each day has four values, giving $3 \times 3 \times 2 \times 2 = 36$ possible combinations.

How many of those 36 can 14 days fill?

```figure
combos
Every combination in a grid, three blocks by outlook, temperature down the side, humidity and wind across the top. The 14 days fill 14 cells with no two in the same cell; 22 cells are empty. Today, marked with a ring, falls in an empty cell.
```

Today is sunny, hot, normal humidity, calm. The row share needs past days with that exact combination. There are none: no past day was both sunny and hot.

With ten features of two values, there are $2^{10} = 1024$ combinations. With 30, more than a billion. With tens of features, most combinations never occur in a record of realistic size, and those that do hold one or two days each.

The plain theorem does not get round this. Its likelihood,

$$
P(\text{sunny, hot, normal, calm} \mid Y),
$$

is the share of yes days with exactly that combination. Same missing cell, so 0. Same for no days, giving 0 over 0 and no answer.

What helps is counting each feature on its own given the class: sunny among yes days, hot among yes days, each from a small table like the one above. This needs an assumption: [conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/). The [Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) is built on it, and the [reason it makes that assumption](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) is exactly the combinatorial problem here.

### Two features, when the cell is there

With a few features and a full table, the row share still works. Suppose joint shares are given for $x_1$, $x_2$ and a class $y$, all of them 0 or 1, with eight shares adding to 1:

| $x_1$, $x_2$ | $y = 0$ | $y = 1$ |
| --- | --- | --- |
| 1, 1 | 0.20 | 0.15 |
| 1, 0 | 0.10 | 0.02 |
| 0, 1 | 0.05 | 0.08 |
| 0, 0 | 0.15 | 0.25 |

What is the chance that $y = 1$ given $x_1 = 1$ and $x_2 = 0$? Read the "1, 0" row: $\frac{0.02}{0.10 + 0.02} = \frac{0.02}{0.12} = \frac{1}{6} \approx 0.167$. Shares of everyone in place of counts, same reading: cell over row total. The 0.02 is the chance of all three together, not the answer.

## Which events are which

The [theorem as stated](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) uses $E_1, \dots, E_n$ that are mutually exclusive, whose union contains the observed event $A$, with all probabilities divided by above 0:

$$
P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{P(A)}
$$

$$
P(A) = \sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)
$$

The $E_i$ are the events summed over in the bottom, whose probabilities are wanted. $A$ is the event that was seen. Here $E_1 = Y$, $E_2 = N$, $A = S$.

The three weathers are also mutually exclusive, but they would be the $E_i$ only in the reverse question: how likely was each weather given that they played? That gives $\frac{3}{9}$, $\frac{4}{9}$, $\frac{2}{9}$ down the yes column.

Yes and no are mutually exclusive: on one day the player plays or does not. Together they cover every day. This is what [total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/) needs.

Sunny and yes happened together on 3 days, so they are not mutually exclusive. They are dependent in this record: $P(Y \mid S) = 0.6$ while $P(Y) = \frac{9}{14} \approx 0.643$. The link is stronger on overcast days, where $P(Y \mid \text{overcast}) = 1$ against 0.643. [Linked and mutually exclusive are separate ideas](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

One more note on language. "Prior" is sometimes used loosely for all the past data. The 14 days are the [training data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). The prior in Bayes' theorem is only $P(Y)$ and $P(N)$. The rest of the table gives likelihoods and evidence.

## Symbols

| Symbol | How to say it, what it means |
| --- | --- |
| $S$, $Y$, $N$ | "S", "Y", "N": the day is sunny; they played; they did not play |
| $P(Y)$ | "probability of Y": prior, a column total over the grand total |
| $P(S \mid Y)$ | "probability of S given Y": likelihood, a cell over its column total |
| $P(S)$ | "probability of S": evidence, a row total over the grand total |
| $P(Y \mid S)$ | "probability of Y given S": posterior, equal to a cell over its row total |
| $P(S, Y)$ | "probability of S and Y": joint probability, a cell over the grand total; same as $P(S \cap Y)$ |
| $n(S)$ | "n of S": number of days in $S$; $n$: all the days |
| $E_i$, $A$ | "E i", "A": the classes summed over; the event observed |

## What to remember

- With classes in the columns: prior is column total over grand total, likelihood is cell over column total, evidence is row total over grand total.
- Steps: raw rows, frequency table, totals, formula.
- On a full table Bayes gives the row share, $\frac{n(S \cap Y)}{n(S)}$: the class total and grand total cancel. $P(Y \mid S) = \frac{3}{5}$, $P(N \mid S) = \frac{2}{5}$.
- The event after "given" picks the row or column to divide by.
- The theorem is needed when only rates $P(E \mid H)$ and $P(H)$ are known, or with one more assumption, for many features, where most combinations never occur.
- Choosing a class: compare the numerators, likelihood times prior. They share a positive denominator. Work it out only when the probability itself is asked for.
- In $P(E_i \mid A)$: the $E_i$ are the classes, $A$ is the observation. Mutually exclusive and dependent are different ideas.

## Test yourself

1. Main table: find $P(Y \mid R)$ and $P(N \mid R)$ for a rainy day $R$, by Bayes' theorem and from the rainy row.

2. Find the error: "Given that they played, the sample space is the 9 yes days, and sunny has 5 days, so $P(S \mid Y) = \frac{5}{9}$."

3. Without working out the evidence: does the player play on an overcast day? On a rainy day? Find both numerators each time.

4. A clinic has these rates: 2 percent of patients have a condition. The test is positive for 95 percent of those with it, and 10 percent of those without. Can "how likely is the condition, given a positive test?" be read as a row share, or is Bayes' theorem needed? Find the answer.

5. Are sunny and yes independent? Compare $P(S \cap Y)$ with $P(S)\,P(Y)$.

6. From memory: draw the 3 by 2 table with totals. Box the two numbers whose ratio is $P(S \mid N)$.

7. 15 customers, the promotion each saw, and whether they bought. Email: yes, no, yes, yes, no, yes. Social media: no, yes, no, no, yes. TV ad: yes, yes, yes, no. A customer saw the social media promotion. Find the chance of a purchase by Bayes' theorem, check with the row, and say: buy or not?

8. Main table: what is the chance the player plays on a day that is not overcast? Is it $1 - 1 = 0$?

9. Of all workers, 50 percent have a retirement plan, 60 percent have health insurance, and 49 percent have both. Find the chance of insurance given a plan, the chance of a plan given insurance, and the chance of no insurance given a plan. Is Bayes' theorem needed?

> **Answers.**
>
> 1. $P(R \mid Y) = \frac{2}{9}$, $P(R \mid N) = \frac{3}{5}$, $P(R) = \frac{5}{14}$. Numerators: $\frac{2}{9} \times \frac{9}{14} = \frac{2}{14}$ and $\frac{3}{5} \times \frac{5}{14} = \frac{3}{14}$. Posteriors: $\frac{2}{5} = 0.4$ and $\frac{3}{5} = 0.6$. Row: 2 yes and 3 no out of 5, same answers.
>
> 2. 5 is the sunny total over both classes. Inside the 9 yes days, only 3 are sunny. The correct answer is $\frac{3}{9}$.
>
> 3. Overcast: $\frac{4}{9} \times \frac{9}{14} = \frac{4}{14}$ for yes, $0 \times \frac{5}{14} = 0$ for no. Plays. Rainy: $\frac{2}{14}$ for yes, $\frac{3}{14}$ for no. Does not play.
>
> 4. No joint counts are given, so Bayes' theorem is needed. (Building a table of imagined patients from the rates is the same calculation.) Numerator for the condition: $0.02 \times 0.95 = 0.019$. The other numerator: $0.98 \times 0.10 = 0.098$. Total: $0.117$. Posterior: $\frac{0.019}{0.117} \approx 0.162$.
>
> 5. $P(S \cap Y) = \frac{3}{14} \approx 0.214$. $P(S) \times P(Y) = \frac{5}{14} \times \frac{9}{14} = \frac{45}{196} \approx 0.230$. They differ, so the events are dependent in this record, though only slightly.
>
> 6. No column: sunny 2, overcast 0, rainy 3, total 5. Yes column: 3, 4, 2, total 9. Grand total 14. $P(S \mid N)$ is the 2 in the sunny-and-no cell, over the 5 at the foot of the no column.
>
> 7. Totals: 9 yes, 6 no. Email: 4 yes, 2 no. Social media: 2 yes, 3 no. TV: 3 yes, 1 no. $P(\text{social} \mid \text{yes}) = \frac{2}{9}$, prior $\frac{9}{15}$, evidence $\frac{5}{15}$. Numerator: $\frac{2}{9} \times \frac{9}{15} = \frac{2}{15}$. Posterior: $\frac{2/15}{5/15} = \frac{2}{5} = 0.4$. Row check: 2 yes of 5 social media customers. Not buying is 0.6, so more likely no purchase.
>
> 8. "Not overcast" covers two rows: sunny and rainy, 10 days, 5 played. $\frac{5}{10} = 0.5$. It is not $1 - 1 = 0$. The "$1$ minus" rule works for the other class under the same condition ($P(N \mid \text{overcast}) = 0$), not for the opposite condition.
>
> 9. No, Bayes' theorem is not needed: the chance of both is given directly. $P(\text{insurance} \mid \text{plan}) = \frac{0.49}{0.50} = 0.98$. $P(\text{plan} \mid \text{insurance}) = \frac{0.49}{0.60} \approx 0.817$. $P(\text{no insurance} \mid \text{plan}) = 1 - 0.98 = 0.02$.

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
<svg viewBox="0 0 300 198" role="img" aria-label="The table of counts with the yes column boxed. Below it, three steps: 3 of the 9 yes days are sunny, so P(sunny given yes) is 3/9; times P(yes), 9/14, gives 3/14; over P(sunny), 5/14, gives 0.6.">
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
<svg viewBox="0 0 300 142" role="img" aria-label="The same table of counts with the sunny row boxed: 2 no, 3 yes, 5 in all. 3 of the 5 sunny days are yes days, so P(yes given sunny) is 3/5, which is 0.6.">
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
