---
title: "The Naive Bayes classifier, worked on a spam filter"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Training a spam filter by counting 24 labelled emails, scoring a new email with Dear and Friend, and classifying with the MAP rule. Then the same method on a table with several features."
---

A spam filter that learns from labelled mail is one of the [best-known uses of machine learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). The Naive Bayes classifier is a well-known way to build one. We looked at the [definition of this classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) earlier: apply Bayes' theorem with the class as the hypothesis and the features as the evidence, then assume the features are conditionally independent given the class.

This post runs the classifier from start to finish. We will count a small training set of emails to learn all the probabilities, score a new email to see which class wins, and then do it again on a table with four features. Training is counting, done once. Classifying a new example uses those counts and nothing else.

We [did this before for one feature](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/), the weather, where each probability was a count over a count. The same idea works with many features, each counted on its own.

One thing to keep in mind: Bayes' theorem holds no data of its own. Every probability in it is counted from past examples whose class is known, the [training data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

## The classifier in four steps

The input is a new example with features $X_1, \dots, X_n$. The output is one of the classes $y_1, y_2, \dots$. Let $Y$ be the class and $y_k$ one of its values. Let $X$ stand for all features together. $P(y_k)$ is short for $P(Y = y_k)$.

**Step 1.** Write Bayes' theorem with the class as the hypothesis. The posterior of $y_k$ is its probability once the features are seen:

$$
\begin{aligned}
P(y_k \mid X) &= \frac{P(y_k)\,P(X \mid y_k)}
{P(X)}
\end{aligned}
$$

Here $P(y_k)$ is the [prior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), $P(X \mid y_k)$ is the likelihood, and $P(X)$ is the evidence. By [total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), the evidence is the prior times likelihood added over every class $y$:

$$
P(X) = \sum_{y} P(y)\,P(X \mid y)
$$

**Step 2.** Assume the features are [conditionally independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) given the class. That lets us replace the joint likelihood with one factor per feature:

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid y_k) \\
&\quad = \prod_{j=1}^{n} P(X_j \mid y_k)
\end{aligned}
$$

**Step 3.** Pick the class with the largest posterior. This decision rule is called the **maximum a posteriori (MAP) rule**. "A posteriori" means after the evidence. The denominator $P(X)$ is the same for every class and positive, so it can be left out of the comparison:

$$
\begin{aligned}
\hat{Y} = \arg\max_{y_k} \; &P(y_k) \\
&\times \prod_{j=1}^{n} P(X_j \mid y_k)
\end{aligned}
$$

$\hat{Y}$ ("Y hat") is the predicted class. $\arg\max_{y_k}$ gives the value of $y_k$ that makes the expression after it largest, not the largest value itself. It returns a class such as "spam", not a number such as 0.89.

In Java terms: the scores are a map from class to number, and $\arg\max$ is the key of the largest entry. You would write a loop that keeps the best key so far.

**Step 4.** The new example gets the class $\hat{Y}$. With two classes, there is one comparison: the larger posterior wins.

This is a [generative model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/04-generative-and-discriminative-models/): it learns $P(X \mid Y)$ and $P(Y)$, then gets $P(Y \mid X)$ from them by Bayes' theorem.

## The training data

Suppose we have 24 labelled emails, each containing one word. The label is "yes" (spam) or "no" (normal, also called ham). The table is printed in two halves side by side, so each line holds two emails, not one email of two words.

| Emails 1 to 12 | Spam | Emails 13 to 24 | Spam |
| --- | --- | --- | --- |
| Dear | yes | Friend | no |
| Friend | no | Friend | yes |
| Dear | no | Dear | no |
| Dear | no | Lunch | no |
| Dear | no | Friend | no |
| Friend | no | Dear | no |
| Lunch | no | Dear | no |
| Friend | no | Dear | no |
| Lunch | no | Dear | no |
| Dear | yes | Money | yes |
| Money | yes | Money | no |
| Money | yes | Money | yes |

The same word can go either way. Money appears as spam 4 times and as normal once. Dear is normal 8 times and spam twice. Friend is normal 5 times and spam once. Only Lunch settles the class on its own here: it has never been seen in a spam email. So the word alone does not tell us the answer. We need a probability for each class and then compare.

## The question

A new email holds the words "Dear" and "Friend". We need to compare two posteriors:

$$
\begin{aligned}
&P(\text{Normal} \mid
  \text{Dear}, \text{Friend}) \\
&P(\text{Spam} \mid
  \text{Dear}, \text{Friend})
\end{aligned}
$$

If the first is larger, we classify the email as normal. If the second is larger, spam. Which do you expect it to be?

To keep the formulas short, let $D$ stand for Dear, $F$ for Friend, $N$ for the class normal, and $S$ for the class spam. (Here $S$ is not the sample space of week 2 or the "sunny" of week 4, and $N$ is not week 4's "did not play".)

## Deriving the formula

Before plugging in any numbers, it helps to write the full formula out. That shows us exactly which probabilities we need to count from the training data.

Start with the normal posterior. By Bayes' theorem:

$$
\begin{aligned}
&P(N \mid D, F) \\
&\quad = \frac{P(D, F \mid N)\,P(N)}
{P(D, F)}
\end{aligned}
$$

The numerator contains $P(D, F \mid N)$, the chance of seeing both Dear and Friend together in a normal email. By the [conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) assumption, that splits into two factors:

$$
P(D \mid N)\,P(F \mid N)\,P(N)
$$

The denominator $P(D, F)$ is the chance that any email holds both words, whatever its class. Why is there more than one term in it? Every email is normal or spam, and none is both, so there are two cases to add. This is [total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/). Each case uses the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/): $P(D, F \mid N)\,P(N)$ and $P(D, F \mid S)\,P(S)$. Splitting both of those by conditional independence gives:

$$
\begin{aligned}
&P(D \mid N)\,P(F \mid N)\,P(N) \\
&\;+ P(D \mid S)\,P(F \mid S)\,P(S)
\end{aligned}
$$

Each term in the denominator is the numerator of one of the two posteriors, so the denominator equals the sum of the two numerators. Dividing by it makes the posteriors add to 1.

```figure
derive
Building the formula for P(N given D, F) in four panels, with the changed part underlined in panels 2 to 4. Panel 1 is Bayes' theorem, panel 2 splits the top by conditional independence, panel 3 writes the bottom by total probability, and panel 4 splits both of its terms like the top.
```

The spam posterior has the same denominator. Its numerator is $P(D \mid S)\,P(F \mid S)\,P(S)$. So we need six numbers altogether: $P(D \mid N)$, $P(F \mid N)$, $P(N)$, $P(D \mid S)$, $P(F \mid S)$, and $P(S)$.

## Counting the table

The procedure is the same as for [one feature](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/): start from the raw rows, build a frequency table, add row and column totals, and then read the numbers into the formula. A problem usually gives only the raw list, so counting is part of the work.

```figure
tally
The 24 emails sorted into a grid of word by class, with a triangle for each normal email, a square for each spam email, and all totals boxed.
```

The counts: Dear 8 normal and 2 spam (total 10). Friend 5 normal and 1 spam (6). Lunch 3 normal and 0 spam (3). Money 1 normal and 4 spam (5). The column totals are 17 normal and 7 spam, 24 in all.

A row total tells us how often a word occurs over both classes. A column total tells us how many emails are in each class.

If you think of this in SQL, training is one query with a [GROUP BY](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) on two columns:

```sql
SELECT word, spam, COUNT(*)
FROM emails
GROUP BY word, spam;
```

The result is a map from a pair (word, class) to a count. A pair that never occurs gives no row, so "Lunch in spam" is missing from the result and must be read as 0. Training builds the map. Classifying is a few lookups and a product.

## The six probabilities

A likelihood is a cell count divided by its column total. To find $P(D \mid N)$, consider that [the sample space shrinks to the condition](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/): given "normal", we look only at the 17 normal emails. Dear is 8 of them, so $P(D \mid N) = \frac{8}{17}$.

Before looking at the next figure, try to work out $P(F \mid N)$ the same way.

```figure
shares
The counts and their shares, with the six numbers needed for this email boxed. Lunch and Money are greyed because they are not in the email.
```

$P(F \mid N) = \frac{5}{17}$. For spam: $P(D \mid S) = \frac{2}{7}$, $P(F \mid S) = \frac{1}{7}$. The priors are the class totals over all 24 emails: $P(N) = \frac{17}{24}$, $P(S) = \frac{7}{24}$.

Because each email holds one word, "8 of the 17 normal emails contain Dear" and "8 of the 17 words in normal emails are Dear" are the same count. With longer messages the two differ, and the classifier counts words: each factor is the [share of the class's words](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/) that are this word.

Notice that we only need a factor for each word the email holds. Lunch and Money are absent, so they contribute no factor.

With [yes-or-no features](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/#counting-the-numbers-to-learn), each absent word would add a factor too, such as $P(\text{no Lunch} \mid N) = \frac{14}{17}$. Using that model on the same email gives normal with posterior about 0.937.

What we keep from training is one number per word and class, plus the two priors. We do not store a number for each combination of words. That is [the same kind of saving](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) as the count for yes-or-no features.

## The answer

Look at the shares table once more. Can you guess which class wins before we multiply?

We call the numerator of the normal posterior the **normal term** and the numerator of the spam posterior the **spam term**.

$$
\begin{aligned}
\tfrac{8}{17} \cdot \tfrac{5}{17}
  \cdot \tfrac{17}{24}
  &= \tfrac{40}{408}
  = \tfrac{5}{51} \\
&\approx 0.0980 \\[4pt]
\tfrac{2}{7} \cdot \tfrac{1}{7}
  \cdot \tfrac{7}{24}
  &= \tfrac{2}{168}
  = \tfrac{1}{84} \\
&\approx 0.0119
\end{aligned}
$$

Their sum is about 0.1099, which is the denominator. Each posterior is its term's share of the sum:

$$
\begin{aligned}
P(N \mid D, F)
  &= \frac{0.0980}{0.1099} \\
  &\approx 0.892 \\[4pt]
P(S \mid D, F)
  &= \frac{0.0119}{0.1099} \\
  &\approx 0.108
\end{aligned}
$$

The exact posteriors are $\frac{140}{157}$ and $\frac{17}{157}$. If you round to fewer places first (0.098, 0.012, and 0.11), you get 0.891 and 0.109, the same winning class.

```figure
answer
The two numerators and the two posteriors on the same scale, showing that normal wins easily.
```

The email is classified as normal. The two terms alone, 0.0980 against 0.0119, already decide the winner. As we saw [when comparing numerators](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/), the denominator changes the size of the posteriors but not their order.

## Why the product can score this email

No training email holds both Dear and Friend together; each holds just one word. If we tried to count the joint likelihood directly, we would get 0 of 17 normal and 0 of 7 spam. Both numerators would be zero, and there would be no decision.

The conditional independence assumption replaces the missing joint count with a product of two counts the data does have, each drawn from all the emails of the class. That is [the reason for the assumption](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/). It is the same trouble as the [mostly empty grid of 36 weather combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

There is a weak point. If a word in the email has a count of 0 in some class, its factor is 0, making that class's whole product 0, no matter what the other words say. The [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) covers the fix. Its [demo](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) scores any mix of the four words: setting Dear to 1, Friend to 1, and no smoothing reproduces the answer above.

## Several features: which species?

In the email example every feature was a word. In most tables each column is a different feature with its own values. The same four steps apply, with one small count table per column.

Here are 8 animals of two species, S1 and S2, described by four features: colour, legs, height, and smelly.

| Colour, legs, height, smelly | Species |
| --- | --- |
| white, 3, short, yes | S1 |
| green, 2, tall, no | S1 |
| green, 3, short, yes | S1 |
| white, 3, short, yes | S1 |
| green, 2, short, no | S2 |
| white, 2, tall, no | S2 |
| white, 2, tall, no | S2 |
| white, 2, short, yes | S2 |

A new animal is green, has 2 legs, is tall, and is not smelly. Which species?

First, write down the assumption: given the species, the four features are conditionally independent. This is assumed, not checked.

Then, for each species $s$, compute:

$$
\begin{aligned}
&P(s) \cdot P(\text{green} \mid s) \\
&\quad \cdot P(\text{2 legs} \mid s)
  \cdot P(\text{tall} \mid s) \\
&\quad \cdot P(\text{not smelly} \mid s)
\end{aligned}
$$

**Priors.** 4 of the 8 animals belong to each species, so $\frac{4}{8} = \frac{1}{2}$ for both. Because the priors are equal, the likelihoods alone decide.

**Counting.** Take the 4 rows of one species and go down one column at a time. The bottom of each fraction is always the rows of that species, 4, never all 8.

| Value | Given S1 | Given S2 |
| --- | --- | --- |
| white | 2/4 | 3/4 |
| green | 2/4 | 1/4 |
| 2 legs | 1/4 | 4/4 |
| 3 legs | 3/4 | 0/4 |
| tall | 1/4 | 2/4 |
| short | 3/4 | 2/4 |
| smelly | 3/4 | 1/4 |
| not smelly | 1/4 | 3/4 |

As a check on the counting: within one species, the shares of one feature add to 1. For example, white and green in S2: $\frac{3}{4} + \frac{1}{4} = 1$.

Before looking at the figure below, go through the table: which features point towards S1, and which towards S2?

```figure
factors
Each factor as a pair of bars for S1 and S2 on the same scale. Only green favours S1; the other three features favour S2.
```

Only "green" gives a larger share to S1 ($\frac{2}{4}$ vs $\frac{1}{4}$). The features "2 legs", "tall", and "not smelly" all favour S2.

**Scores.**

$$
\begin{aligned}
\text{S1: } &\tfrac{1}{2} \cdot \tfrac{2}{4}
  \cdot \tfrac{1}{4}
  \cdot \tfrac{1}{4}
  \cdot \tfrac{1}{4}
  = \tfrac{1}{256} \\
&\approx 0.0039 \\[4pt]
\text{S2: } &\tfrac{1}{2} \cdot \tfrac{1}{4}
  \cdot \tfrac{4}{4}
  \cdot \tfrac{2}{4}
  \cdot \tfrac{3}{4}
  = \tfrac{3}{64} \\
&\approx 0.0469
\end{aligned}
$$

Since $\frac{3}{64} = \frac{12}{256}$, the S2 score is 12 times the S1 score. S2 wins. For the posteriors, divide each by the sum $\frac{1}{256} + \frac{12}{256} = \frac{13}{256}$: S1 gets $\frac{1}{13} \approx 0.077$, S2 gets $\frac{12}{13} \approx 0.923$.

Worth noticing: the second training row (green, 2 legs, tall, not smelly) is exactly this animal, and it is an S1. If we counted whole combinations, we would get $\frac{1}{4}$ for S1 and $\frac{0}{4}$ for S2, so S1. Naive Bayes says S2, because it never looks at combinations: that one row is unlike the other three S1 rows in legs, height, and smell. Two methods, two answers. One row is thin evidence, and the assumption may be wrong, so 8 rows cannot say which answer is right.

## When one of the counts is 0

No S2 animal has 3 legs, so that share is $\frac{0}{4}$. It was harmless above, because the new animal has 2 legs and that share was never used.

Change one thing: green, 3 legs, tall, not smelly.

$$
\begin{aligned}
\text{S1: } &\tfrac{1}{2} \cdot \tfrac{2}{4}
  \cdot \tfrac{3}{4}
  \cdot \tfrac{1}{4}
  \cdot \tfrac{1}{4}
  = \tfrac{3}{256} \\
&\approx 0.0117 \\[4pt]
\text{S2: } &\tfrac{1}{2} \cdot \tfrac{1}{4}
  \cdot \tfrac{0}{4}
  \cdot \tfrac{2}{4}
  \cdot \tfrac{3}{4}
  = 0
\end{aligned}
$$

S1 wins with posterior exactly 1: certainty from only 4 S2 rows. A class is still chosen: one zero does not stop the decision. The scores give no decision only when the largest score is shared, either because every class scores 0 or because of an exact tie.

<details class="answers">
<summary>Deeper: the same animal with smoothing</summary>

[Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) adds 1 to each count. The bottom of each fraction grows by the number of values that feature can take, here 2 for every feature, so $4 + 2 = 6$. The priors are left as they are.

$$
\begin{aligned}
\text{S1: } &\tfrac{1}{2} \cdot \tfrac{3}{6}
  \cdot \tfrac{4}{6}
  \cdot \tfrac{2}{6}
  \cdot \tfrac{2}{6}
  = \tfrac{1}{54} \\
&\approx 0.0185 \\[4pt]
\text{S2: } &\tfrac{1}{2} \cdot \tfrac{2}{6}
  \cdot \tfrac{1}{6}
  \cdot \tfrac{3}{6}
  \cdot \tfrac{4}{6}
  = \tfrac{1}{108} \\
&\approx 0.0093
\end{aligned}
$$

S1 still wins, but with posterior $\frac{2}{3}$ in place of 1.

</details>

## When to use it

Naive Bayes suits a training set of moderate or large size, so that each share rests on enough rows, and features that are at least roughly conditionally independent given the class.

It is used for spam filters, sorting text, and face recognition.

Bayesian methods need probabilities at the start. When these are not known, they are estimated from background knowledge, earlier data, or an assumed form of distribution.

Finding the most probable hypothesis means scoring every candidate, so the cost grows in proportion to the number of candidates. In a classifier the candidates are the classes, and there are usually few of them, so the cost is low.

## Practice: will he play tennis?

This is the well-known play-tennis data set (with sunny and rainy swapped), a [fuller weather record](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

| Day | Outlook, temperature, humidity, wind | Played |
| --- | --- | --- |
| 1 | rainy, hot, high, calm | no |
| 2 | rainy, hot, high, windy | no |
| 3 | overcast, hot, high, calm | yes |
| 4 | sunny, mild, high, calm | yes |
| 5 | sunny, cool, normal, calm | yes |
| 6 | sunny, cool, normal, windy | no |
| 7 | overcast, cool, normal, windy | yes |
| 8 | rainy, mild, high, calm | no |
| 9 | rainy, cool, normal, calm | yes |
| 10 | sunny, mild, normal, calm | yes |
| 11 | rainy, mild, normal, windy | yes |
| 12 | overcast, mild, high, windy | yes |
| 13 | overcast, hot, normal, calm | yes |
| 14 | sunny, mild, high, windy | no |

Today is sunny, hot, normal humidity, calm. Does he play?

None of the 14 days had exactly this weather: the sunny days are 4, 5, 6, 10, and 14, and none of them is hot. It is an [empty cell of the grid of 36 combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/), the same situation as Dear with Friend was in [the email problem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/#filling-the-table-the-larger-gain). The product still scores it. Work it out in "Test yourself" below.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $Y$, $y_k$ | "Y", "y k". The class, one of its values |
| $X_j$ | "X j". Feature number $j$. $X$ is all of them; $n$ is how many |
| $P(y_k)$ | "P of y k". Prior of the class |
| $P(X_j \mid y_k)$ | "P of X j given y k". One factor: the share of the class with this value |
| $\prod_{j=1}^{n}$ | "product over j from 1 to n" |
| $\arg\max_{y_k}$ | "arg max over y k". The class that makes the expression largest |
| $\hat{Y}$ | "Y hat". The predicted class |
| $D, F, N, S$ | Dear, Friend, class normal, class spam |

## What to remember

- Each probability is a count over a count from the training data. Training is counting; classifying is lookups and a product.
- Four steps: Bayes' theorem, one factor per feature by conditional independence, MAP rule, new example gets $\hat{Y}$.
- $\arg\max$ gives the class, not the score.
- Likelihood: cell over its column total (rows of the class). Prior: class total over the grand total.
- Denominator: sum of the class numerators. It makes posteriors add to 1 but does not change the winner.
- Dear Friend: 0.892 normal, 0.108 spam, classified as normal.
- Several features: one small count table per feature, one factor from each, times the prior.
- The product scores combinations no training row holds. That is the reason for the assumption. One zero count makes a class's score 0.

## Test yourself

1. For the tennis data: compute the numerator for "played" and for "did not play" for today's weather (sunny, hot, normal, calm). What is the decision? What is the posterior of the winner?

2. A new email holds "Dear" and "Money". What class does the classifier assign, and what is the posterior?

3. A new animal is white, 2 legs, short, and smelly. Which species, and what is the posterior?

4. Find the error: "By the MAP rule, the email with Dear and Friend is classified as 0.892."

5. An email holds only the word "Lunch". Compute both numerators. What is odd about the result?

6. From the email frequency table, read $P(N \mid D)$ off the Dear row, then check with Bayes' theorem.

7. Draw the four-by-two frequency table with totals from memory, and box the two numbers whose ratio is $P(F \mid S)$.

> **Answers.**
>
> **1.** He played on 9 days and did not on 5. The shares:
>
> | Value | Played | Did not |
> | --- | --- | --- |
> | rainy | 2/9 | 3/5 |
> | overcast | 4/9 | 0/5 |
> | sunny | 3/9 | 2/5 |
> | hot | 2/9 | 2/5 |
> | mild | 4/9 | 2/5 |
> | cool | 3/9 | 1/5 |
> | high | 3/9 | 4/5 |
> | normal | 6/9 | 1/5 |
> | windy | 3/9 | 3/5 |
> | calm | 6/9 | 2/5 |
>
> Played:
>
> $$
> \begin{aligned}
> &\tfrac{9}{14} \cdot \tfrac{3}{9}
>   \cdot \tfrac{2}{9}
>   \cdot \tfrac{6}{9}
>   \cdot \tfrac{6}{9} \\
> &\quad = \tfrac{4}{189}
>   \approx 0.0212
> \end{aligned}
> $$
>
> Did not play:
>
> $$
> \begin{aligned}
> &\tfrac{5}{14} \cdot \tfrac{2}{5}
>   \cdot \tfrac{2}{5}
>   \cdot \tfrac{1}{5}
>   \cdot \tfrac{2}{5} \\
> &\quad = \tfrac{4}{875}
>   \approx 0.0046
> \end{aligned}
> $$
>
> He plays. Posterior of "played": $\frac{125}{152} \approx 0.822$.
>
> **2.** Normal:
>
> $$
> \begin{aligned}
> &\tfrac{8}{17} \cdot \tfrac{1}{17}
>   \cdot \tfrac{17}{24} \\
> &\quad = \tfrac{1}{51}
>   \approx 0.0196
> \end{aligned}
> $$
>
> Spam:
>
> $$
> \begin{aligned}
> &\tfrac{2}{7} \cdot \tfrac{4}{7}
>   \cdot \tfrac{7}{24} \\
> &\quad = \tfrac{1}{21}
>   \approx 0.0476
> \end{aligned}
> $$
>
> Spam wins. Posterior: $\frac{51}{72} = \frac{17}{24} \approx 0.708$. The same fraction as $P(N)$, a coincidence.
>
> **3.** The two scores:
>
> $$
> \begin{aligned}
> \text{S1: } &\tfrac{1}{2} \cdot \tfrac{2}{4}
>   \cdot \tfrac{1}{4}
>   \cdot \tfrac{3}{4}
>   \cdot \tfrac{3}{4} \\
> &= \tfrac{9}{256} \approx 0.0352 \\[4pt]
> \text{S2: } &\tfrac{1}{2} \cdot \tfrac{3}{4}
>   \cdot \tfrac{4}{4}
>   \cdot \tfrac{2}{4}
>   \cdot \tfrac{1}{4} \\
> &= \tfrac{3}{64} = \tfrac{12}{256} \approx 0.0469
> \end{aligned}
> $$
>
> S2, with posterior $\frac{12}{21} = \frac{4}{7} \approx 0.571$, a close call.
>
> **4.** The MAP rule returns a class, not a number. The email is classified as normal. 0.892 is the posterior of that class.
>
> **5.** Normal: $\frac{3}{17} \cdot \frac{17}{24} = \frac{3}{24} = 0.125$. Spam: $\frac{0}{7} \cdot \frac{7}{24} = 0$. Normal with posterior exactly 1, because Lunch never occurs in training spam. One [zero count](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) decides alone.
>
> **6.** From the Dear row: 8 of 10 emails containing Dear are normal, so $P(N \mid D) = \frac{8}{10} = 0.8$. By Bayes' theorem: the numerator is $\frac{8}{17} \cdot \frac{17}{24} = \frac{8}{24}$, $P(D) = \frac{10}{24}$, and their ratio is $\frac{8}{10}$.
>
> **7.** Dear 8, 2 (10). Friend 5, 1 (6). Lunch 3, 0 (3). Money 1, 4 (5). Column totals 17 and 7, grand total 24. Box the Friend-spam cell (1) and the spam column total (7): their ratio is $P(F \mid S) = \frac{1}{7}$.

## Figures

```html figure=tally
<svg viewBox="0 0 300 160" role="img" aria-label="The 24 emails counted in one grid of word by class. Each cell holds one mark per email, triangles for normal and squares for spam, and its count: Dear 8 normal and 2 spam, Friend 5 and 1, Lunch 3 and 0, Money 1 and 4. The row totals are Dear 10, Friend 6, Lunch 3, Money 5; the column totals are 17 normal and 7 spam, 24 emails in all. The totals are boxed.">
  <style>.tally-tile { fill: var(--surface); stroke: var(--line); } .tally-mark { fill: var(--muted); } .tally-box { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="115" y="16" text-anchor="middle">normal</text>
  <text class="fig-note" x="212" y="16" text-anchor="middle">spam</text>
  <text class="fig-note" x="270" y="16" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="38">Dear</text>
  <rect class="tally-tile" x="56" y="24" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="38" text-anchor="end">8</text>
  <rect class="tally-tile" x="178" y="24" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="38" text-anchor="end">2</text>
  <text class="fig-text" x="270" y="38" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="62">Friend</text>
  <rect class="tally-tile" x="56" y="48" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="62" text-anchor="end">5</text>
  <rect class="tally-tile" x="178" y="48" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="62" text-anchor="end">1</text>
  <text class="fig-text" x="270" y="62" text-anchor="middle">6</text>
  <text class="fig-note" x="8" y="86">Lunch</text>
  <rect class="tally-tile" x="56" y="72" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="86" text-anchor="end">3</text>
  <rect class="tally-tile" x="178" y="72" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="86" text-anchor="end">0</text>
  <text class="fig-text" x="270" y="86" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="110">Money</text>
  <rect class="tally-tile" x="56" y="96" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="110" text-anchor="end">1</text>
  <rect class="tally-tile" x="178" y="96" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="110" text-anchor="end">4</text>
  <text class="fig-text" x="270" y="110" text-anchor="middle">5</text>
  <g data-count="24"><path class="tally-mark" d="M65 30 L69.5 38 L60.5 38 Z" data-item/><path class="tally-mark" d="M76 30 L80.5 38 L71.5 38 Z" data-item/><path class="tally-mark" d="M87 30 L91.5 38 L82.5 38 Z" data-item/><path class="tally-mark" d="M98 30 L102.5 38 L93.5 38 Z" data-item/><path class="tally-mark" d="M109 30 L113.5 38 L104.5 38 Z" data-item/><path class="tally-mark" d="M120 30 L124.5 38 L115.5 38 Z" data-item/><path class="tally-mark" d="M131 30 L135.5 38 L126.5 38 Z" data-item/><path class="tally-mark" d="M142 30 L146.5 38 L137.5 38 Z" data-item/><rect class="tally-mark" x="183.5" y="30.5" width="7" height="7" data-item/><rect class="tally-mark" x="194.5" y="30.5" width="7" height="7" data-item/><path class="tally-mark" d="M65 54 L69.5 62 L60.5 62 Z" data-item/><path class="tally-mark" d="M76 54 L80.5 62 L71.5 62 Z" data-item/><path class="tally-mark" d="M87 54 L91.5 62 L82.5 62 Z" data-item/><path class="tally-mark" d="M98 54 L102.5 62 L93.5 62 Z" data-item/><path class="tally-mark" d="M109 54 L113.5 62 L104.5 62 Z" data-item/><rect class="tally-mark" x="183.5" y="54.5" width="7" height="7" data-item/><path class="tally-mark" d="M65 78 L69.5 86 L60.5 86 Z" data-item/><path class="tally-mark" d="M76 78 L80.5 86 L71.5 86 Z" data-item/><path class="tally-mark" d="M87 78 L91.5 86 L82.5 86 Z" data-item/><path class="tally-mark" d="M65 102 L69.5 110 L60.5 110 Z" data-item/><rect class="tally-mark" x="183.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="194.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="205.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="216.5" y="102.5" width="7" height="7" data-item/></g>
  <rect class="tally-box" x="250" y="20" width="40" height="100" rx="3"/>
  <rect class="tally-box" x="4" y="132" width="292" height="20" rx="3"/>
  <text class="fig-text" x="10" y="146">total</text><text class="fig-text" x="115" y="146" text-anchor="middle">17</text><text class="fig-text" x="212" y="146" text-anchor="middle">7</text><text class="fig-text" x="270" y="146" text-anchor="middle">24</text>
</svg>
```

```html figure=derive
<svg viewBox="0 0 300 278" role="img" aria-label="Four panels, one step each, for P(N given D, F). 1: Bayes' theorem, P(D, F given N) times P(N), over P(D, F). 2: the top is split by conditional independence into P(D given N) times P(F given N) times P(N). 3: the bottom, P(D, F), is written by total probability as P(D, F given N) P(N) plus P(D, F given S) P(S). 4: both terms of the bottom are split the same way, giving P(D given N) P(F given N) P(N) plus P(D given S) P(F given S) P(S). In each panel the part that changed is underlined.">
  <style>.derive-new { fill: var(--accent); } .derive-under { stroke: var(--accent); stroke-width: 1.5; fill: none; } .derive-bar { stroke: var(--fg); stroke-width: 1; fill: none; } .derive-frame { fill: none; stroke: var(--line); }</style>
  <rect class="derive-frame" x="4" y="4" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="18">1  Bayes' theorem for P(N|D,F)</text>
  <text class="fig-text" x="150" y="35" text-anchor="middle">P(D,F|N) P(N)</text>
  <text class="fig-text" x="150" y="57" text-anchor="middle">P(D,F)</text>
  <path class="derive-bar" d="M101.1 43 H198.9"/>
  <rect class="derive-frame" x="4" y="74" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="88">2  top: conditional independence</text>
  <text class="fig-text derive-new" x="150" y="105" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <path class="derive-under" d="M90.6 108 H209.4"/>
  <text class="fig-note" x="150" y="127" text-anchor="middle">P(D,F)</text>
  <path class="derive-bar" d="M84.6 113 H215.4"/>
  <rect class="derive-frame" x="4" y="144" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="158">3  bottom: total probability</text>
  <text class="fig-note" x="150" y="175" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <text class="fig-text derive-new" x="150" y="197" text-anchor="middle">P(D,F|N) P(N) + P(D,F|S) P(S)</text>
  <path class="derive-under" d="M54.3 200 H245.7"/>
  <path class="derive-bar" d="M48.3 183 H251.7"/>
  <rect class="derive-frame" x="4" y="214" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="228">4  bottom: split both terms</text>
  <text class="fig-note" x="150" y="245" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <text class="fig-text derive-new" x="150" y="267" text-anchor="middle">P(D|N)P(F|N)P(N) + P(D|S)P(F|S)P(S)</text>
  <path class="derive-under" d="M34.5 270 H265.5"/>
  <path class="derive-bar" d="M28.5 253 H271.5"/>
</svg>
```

```html figure=shares
<svg viewBox="0 0 300 186" role="img" aria-label="Two copies of the frequency table side by side. Left, the counts: Dear 8 normal and 2 spam, Friend 5 and 1, Lunch 3 and 0, Money 1 and 4, totals 17 and 7. Right, each count divided by its column total: Dear 8/17 and 2/7, Friend 5/17 and 1/7, Lunch 3/17 and 0/7, Money 1/17 and 4/7; the total row divided by 24 gives 17/24 and 7/24. The Dear and Friend rows and the total row on the right are boxed: these six numbers are the ones the email needs. Lunch and Money are greyed, as the email does not hold them.">
  <style>.shares-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .shares-rule { stroke: var(--line); fill: none; }</style>
  <text class="fig-text" x="116" y="16" text-anchor="middle">counts</text>
  <text class="fig-text" x="230" y="16" text-anchor="middle">shares</text>
  <text class="fig-note" x="96" y="36" text-anchor="middle">normal</text>
  <text class="fig-note" x="136" y="36" text-anchor="middle">spam</text>
  <text class="fig-note" x="204" y="36" text-anchor="middle">normal</text>
  <text class="fig-note" x="256" y="36" text-anchor="middle">spam</text>
  <text class="fig-text" x="8" y="56">Dear</text>
  <text class="fig-note" x="96" y="56" text-anchor="middle">8</text><text class="fig-note" x="136" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="204" y="56" text-anchor="middle">8/17</text><text class="fig-text" x="256" y="56" text-anchor="middle">2/7</text>
  <text class="fig-text" x="8" y="74">Friend</text>
  <text class="fig-note" x="96" y="74" text-anchor="middle">5</text><text class="fig-note" x="136" y="74" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="74" text-anchor="middle">5/17</text><text class="fig-text" x="256" y="74" text-anchor="middle">1/7</text>
  <text class="fig-note" x="8" y="92">Lunch</text>
  <text class="fig-note" x="96" y="92" text-anchor="middle">3</text><text class="fig-note" x="136" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="204" y="92" text-anchor="middle">3/17</text><text class="fig-note" x="256" y="92" text-anchor="middle">0/7</text>
  <text class="fig-note" x="8" y="110">Money</text>
  <text class="fig-note" x="96" y="110" text-anchor="middle">1</text><text class="fig-note" x="136" y="110" text-anchor="middle">4</text>
  <text class="fig-note" x="204" y="110" text-anchor="middle">1/17</text><text class="fig-note" x="256" y="110" text-anchor="middle">4/7</text>
  <path class="shares-rule" d="M8 118 H292"/>
  <text class="fig-text" x="8" y="136">total</text><text class="fig-note" x="96" y="136" text-anchor="middle">17</text><text class="fig-note" x="136" y="136" text-anchor="middle">7</text>
  <text class="fig-text" x="204" y="136" text-anchor="middle">17/24</text><text class="fig-text" x="256" y="136" text-anchor="middle">7/24</text>
  <rect class="shares-box" x="176" y="42" width="112" height="38" rx="3"/>
  <rect class="shares-box" x="176" y="122" width="112" height="20" rx="3"/>
  <text class="fig-note" x="8" y="164">Lunch, Money: not in the email</text>
  <text class="fig-note" x="8" y="178">shares: count over column total</text>
</svg>
```

```html figure=answer
<svg viewBox="0 0 300 186" role="img" aria-label="Two panels on the same scale from 0 to 1. Panel 1, the two numerators: normal 0.0980 and spam 0.0119, both short bars; together they make 0.1099. Panel 2, each divided by 0.1099: normal 0.892 and spam 0.108. Dividing makes both bars longer by the same factor, so normal stays the longer one.">
  <style>.answer-n { fill: var(--accent); } .answer-s { fill: var(--muted); } .answer-axis { stroke: var(--muted); fill: none; } .answer-brace { stroke: var(--fg); fill: none; }</style>
  <text class="fig-text" x="8" y="16">1  the two numerators</text>
  <text class="fig-text" x="8" y="36">normal</text>
  <rect class="answer-n" x="56" y="26" width="19.6" height="12" data-value="0.0980" data-dim="w"/>
  <text class="fig-text" x="81.6" y="36">0.0980</text>
  <text class="fig-note" x="8" y="56">spam</text>
  <rect class="answer-s" x="56" y="46" width="2.38" height="12" data-value="0.0119" data-dim="w"/>
  <text class="fig-note" x="64.4" y="56">0.0119</text>
  <path class="answer-axis" d="M56 68 H256"/>
  <path class="answer-axis" d="M56 68 V72"/>
  <text class="fig-note" x="56" y="83" text-anchor="middle">0</text>
  <path class="answer-axis" d="M156 68 V72"/>
  <text class="fig-note" x="156" y="83" text-anchor="middle">0.5</text>
  <path class="answer-axis" d="M256 68 V72"/>
  <text class="fig-note" x="256" y="83" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="104">2  each divided by 0.1099</text>
  <text class="fig-text" x="8" y="124">normal</text>
  <rect class="answer-n" x="56" y="114" width="178.34" height="12" data-value="0.8917" data-dim="w"/>
  <text class="fig-text" x="240.3" y="124">0.892</text>
  <text class="fig-note" x="8" y="144">spam</text>
  <rect class="answer-s" x="56" y="134" width="21.66" height="12" data-value="0.1083" data-dim="w"/>
  <text class="fig-note" x="83.7" y="144">0.108</text>
  <path class="answer-axis" d="M56 156 H256"/>
  <path class="answer-axis" d="M56 156 V160"/>
  <text class="fig-note" x="56" y="171" text-anchor="middle">0</text>
  <path class="answer-axis" d="M156 156 V160"/>
  <text class="fig-note" x="156" y="171" text-anchor="middle">0.5</text>
  <path class="answer-axis" d="M256 156 V160"/>
  <text class="fig-note" x="256" y="171" text-anchor="middle">1</text>
</svg>
```

```html figure=factors
<svg viewBox="0 0 300 232" role="img" aria-label="For each number that goes into the two scores, a pair of bars on one scale from 0 to 1, S1 above S2. Prior: 4/8 and 4/8. Green: 2/4 and 1/4. 2 legs: 1/4 and 4/4. Tall: 1/4 and 2/4. Not smelly: 1/4 and 3/4. Only green favours S1; the other three features favour S2. Multiplied together the scores are 1/256 for S1 and 12/256 for S2.">
  <style>.factors-one { fill: var(--muted); } .factors-two { fill: var(--accent); } .factors-rule { stroke: var(--line); fill: none; }</style>
  <text class="fig-text" x="8" y="27">prior</text>
  <text class="fig-note" x="86" y="19">S1</text>
  <rect class="factors-one" x="108" y="10" width="70" height="11" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="185" y="19">4/8</text>
  <text class="fig-note" x="86" y="35">S2</text>
  <rect class="factors-two" x="108" y="26" width="70" height="11" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="185" y="35">4/8</text>
  <text class="fig-text" x="8" y="65">green</text>
  <text class="fig-note" x="86" y="57">S1</text>
  <rect class="factors-one" x="108" y="48" width="70" height="11" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="185" y="57">2/4</text>
  <text class="fig-note" x="86" y="73">S2</text>
  <rect class="factors-two" x="108" y="64" width="35" height="11" data-value="0.25" data-dim="w"/>
  <text class="fig-text" x="150" y="73">1/4</text>
  <text class="fig-text" x="8" y="103">2 legs</text>
  <text class="fig-note" x="86" y="95">S1</text>
  <rect class="factors-one" x="108" y="86" width="35" height="11" data-value="0.25" data-dim="w"/>
  <text class="fig-text" x="150" y="95">1/4</text>
  <text class="fig-note" x="86" y="111">S2</text>
  <rect class="factors-two" x="108" y="102" width="140" height="11" data-value="1" data-dim="w"/>
  <text class="fig-text" x="255" y="111">4/4</text>
  <text class="fig-text" x="8" y="141">tall</text>
  <text class="fig-note" x="86" y="133">S1</text>
  <rect class="factors-one" x="108" y="124" width="35" height="11" data-value="0.25" data-dim="w"/>
  <text class="fig-text" x="150" y="133">1/4</text>
  <text class="fig-note" x="86" y="149">S2</text>
  <rect class="factors-two" x="108" y="140" width="70" height="11" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="185" y="149">2/4</text>
  <text class="fig-text" x="8" y="179">not smelly</text>
  <text class="fig-note" x="86" y="171">S1</text>
  <rect class="factors-one" x="108" y="162" width="35" height="11" data-value="0.25" data-dim="w"/>
  <text class="fig-text" x="150" y="171">1/4</text>
  <text class="fig-note" x="86" y="187">S2</text>
  <rect class="factors-two" x="108" y="178" width="105" height="11" data-value="0.75" data-dim="w"/>
  <text class="fig-text" x="220" y="187">3/4</text>
  <path class="factors-rule" d="M8 198 H292"/>
  <text class="fig-text" x="8" y="218">multiplied</text>
  <text class="fig-note" x="86" y="218">S1</text><text class="fig-text" x="108" y="218">1/256</text>
  <text class="fig-note" x="178" y="218">S2</text><text class="fig-text" x="200" y="218">12/256</text>
</svg>
```
