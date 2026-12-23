---
title: "Week 5"
description: "The Naive Bayes classifier built from last week's theorem, then random variables and their distributions."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

This week splits into two halves that can be read independently. The first half takes everything from [Week 4](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/) (Bayes' theorem, priors, likelihoods, posteriors, evidence, and conditional independence) and turns it into a classifier: the class is the hypothesis, the features are the evidence, and the assumption of conditional independence from last week keeps the number of probabilities small enough to learn. Posts 1 through 4 walk through why the assumption is needed, how to train the classifier by counting, how to handle a zero count, and how to classify sentences.

The second half steps back to something more basic. A mean, a spread, or a bar chart needs numbers, but outcomes like heads or a pair of dice are not numbers on their own. Posts 5 and 6 introduce random variables, which assign a number to each outcome, then their distributions and the expected value. Features and the class label were random variables all along. Both halves lead into [Week 6](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/), which adds the rules for expected value, variance, continuous variables, joint distributions, and the binomial. Read the posts in order.

## By the end of this week

- Define the Naive Bayes classifier and say what is naive about it
- Count the probabilities needed for $n$ yes-or-no features and a yes-or-no class: $2(2^n - 1) + 1$ without the assumption, $2n + 1$ with it, and explain where each part comes from
- Say why the assumption matters (the full table has far more cells than there is data) and what it costs (features that go together are counted more than once, so the probabilities are often too confident)
- Train the classifier by counting labelled rows, whether the data is one word per email or a table with several features
- Classify a new row with the MAP (maximum a posteriori) rule, and say why the denominator can be left out when only the class is wanted
- Say why arg max gives a class and not a number
- Say why one count of 0 makes a whole product 0, and fix it with Laplace smoothing, adding the right number to the denominator
- Tell a zero count (a recorded value) from a missing value
- Classify a sentence with the smoothed formula, with $N_{ic}$, $N_c$, and $T$ counted correctly
- Show with a small case that smoothing can change which class wins
- Say why programs add logarithms in place of multiplying probabilities
- Define a random variable as a function that gives each outcome one number; tell $X$ from $x$; read $X = x$ as an event
- Tell discrete from continuous, and a random variable from its distribution
- Check whether a formula or table is a valid probability function, and find a missing probability or an unknown constant
- Find the expected value, and say why it is usually not the plain average of the values

## If your class notes say something else

- The prior adds one number to the count, $P(Y = 1)$, because $P(Y = 0)$ is 1 minus it. "Y can take two values, so count it" sounded like two. See [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/).
- The last factor of the product is $P(X_n \mid Y)$. The handwriting on the slide has $P(X_n \mid X)$. See [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/).
- Dear Friend: the posteriors are 0.892 and 0.108. The slide has 0.891 and 0.109, because it rounds before dividing. See [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/).
- Two species of animal: in S1 the share of tall is 1/4 and of short 3/4. The slide's table has them the other way round. Its final working uses the right 1/4. See [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/).
- Lunch and four Moneys, before smoothing: the classifier does decide. It says normal, with posterior 1, because the denominator is small but not 0. Class said that the total probability becomes 0, and the slide says that it cannot classify. It fails to decide only when every class scores 0 (or on an exact tie). See [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/).
- Priors are usually the share of the training emails, 17/24 and 7/24, not smoothed. Class took them from the smoothed table, 21/32 and 11/32. The message is spam both ways. See [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/).
- Smoothing can change which class wins. Class said it is proved that it never does. See [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).
- $T$ counts the different words of all the training sentences, both classes together. Class first said "in that category", then corrected it. See [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).
- The prior of Sports is 3/5, the share of sentences, as on the slide. Class agreed to 11/20, the share of words. Both give Sports. See [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).
- The Sports score is 0.0000276. Class said 0.000276. See [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).
- Choosing the largest score is a decision rule, the MAP rule. Class called it an activation function, which belongs inside a neural network. See [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).
- $n$ dice have $6^n$ outcomes. "2 to the power n" was said; that is for coins. See [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/).
- Discrete means that the values can be listed. They need not be whole numbers: marks in halves are discrete. See [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/).
- For a continuous variable, one exact value has probability 0. Class used the probability of one exact height as an example. See [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/).
- The expected value equals the plain average of the values only in special cases, such as equally likely values. Class said that expectation, mean, and average are all the same. See [Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/).
- $f(x) = P(X = x)$ is the probability function, or probability mass function (pmf). The slide's handwriting calls it the probability distribution function; most books keep "distribution function" for $P(X \le x)$. See [Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/).

## For the exam

Counts are from 13 past mid-semester papers of 30 marks. Closed book.

### Naive Bayes

- Asked in 4 of the 13 papers, including two of the newest four. Worth 5 marks in three papers and 8 in one. It first appeared in July 2024, and 4 of the 8 papers since then ask it.
- The most common form (asked 3 times): a few short messages with their class (for example spam or not). Classify a new message with Laplace smoothing.
- Steps to show: the priors; the vocabulary size $V$ (the posts write $T$); the words in each class; (count + 1) / (words in the class + $V$) for each word of the new message; multiply with the prior; compare; name the class.
- Slips that cost marks: counting repeats in $V$ (each different word counts once); leaving repeats out of the words in a class (there every repeat counts); leaving $V$ out of the denominator; leaving the prior out.
- Asked once, for 8 marks: a table of 8 rows with 3 features, where one count is 0. The key gives 2 for setting up Bayes' theorem, 2 for the counts, 1 for the priors, 3 for the zero and the conclusion.
- That key treats the three features together and concludes that it cannot decide. With the naive assumption, one class scores 0 and the other does not, so there is a winner. Write the assumption down, then show the smoothed version too.
- For a table of features, smoothing adds 1 to the count and the number of values that feature can take to the denominator.
- When to smooth, as class said: when the question asks for it, or when a zero count would wipe out a product.
- The raw rows are given, not the counts, so count first.
- If only the class is asked, leave the denominator out. If a probability is asked, divide each score by the sum of the scores.
- "Use Naive Bayes" with one feature is Bayes from a table of counts: [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

### One discrete random variable

- Asked in 6 of the 13 papers, including two of the newest four, usually 3 to 5 marks.
- Find the constant $k$: 4 papers. Set the total to 1. One table had $k^2$ terms, which gives a quadratic: keep the root that makes no probability negative.
- Mean and variance: 4 papers. The variance is covered in [Week 6](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/). One paper also asked what the mean says: it is the long-run average.
- Probabilities of ranges: 4 papers. Look at $<$ and $\le$: they decide which values count.
- Is it valid: 1 paper. The values of $X$ may be negative. A probability may not.
- A pmf built by counting, for defective items drawn without replacement: 1 paper, 2 marks. Counting is in [Counting: permutations and combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/).
- To show that a function is valid, put in each value, check that none is below 0, check that they add to 1. Class also checks that none is above 1; that follows from the other two, and writing it does no harm.
- A paper can have more than one of these.

### Practise by hand

1. Four training messages:

| Message | Class |
| --- | --- |
| book flight now | Offer |
| cheap flight offer | Offer |
| cheap hotel | Offer |
| flight delayed today | Update |

Classify "cheap flight today" with Laplace smoothing, and give the posterior of the winner.

2. Eight support tickets:

| Priority, channel, repeat | Escalated |
| --- | --- |
| high, phone, yes | yes |
| high, web, yes | yes |
| high, phone, no | yes |
| low, phone, yes | yes |
| low, web, no | no |
| low, web, yes | no |
| high, web, no | no |
| low, web, no | no |

A new ticket has high priority, came by phone, and is not a repeat. Classify it without smoothing, then with it. What is wrong with the first answer?

3. A random variable $X$ takes values 0, 1, 2, 3:

| $x$ | $f(x)$ |
| --- | --- |
| 0 | $k$ |
| 1 | $3k$ |
| 2 | $2k^2$ |
| 3 | $10k^2$ |

Find $k$, then $P(0 < X < 3)$, $P(X \le 1)$, and $E(X)$. After week 6, find the variance too.

> **Answers.**
>
> **1.** Priors: 3/4 and 1/4. $V = 8$ (book, flight, now, cheap, offer, hotel, delayed, today). Offer has 8 words, Update has 3, so the denominators are $8 + 8 = 16$ and $3 + 8 = 11$.
>
> Offer: $\frac{3}{4} \times \frac{3}{16} \times \frac{3}{16} \times \frac{1}{16} = 0.00165$.
>
> Update: $\frac{1}{4} \times \frac{1}{11} \times \frac{2}{11} \times \frac{2}{11} = 0.000751$.
>
> The two scores add to 0.00240. Offer wins, with posterior $\frac{0.00165}{0.00240}$, about 0.687.
>
> **2.** Priors: 1/2 each.
>
> Without smoothing, escalated: $\frac{1}{2} \times \frac{3}{4} \times \frac{3}{4} \times \frac{1}{4} = \frac{9}{128} = 0.070$. Not escalated: $\frac{1}{2} \times \frac{1}{4} \times \frac{0}{4} \times \frac{3}{4} = 0$. The answer is escalated, with posterior 1. What is wrong is the certainty: it comes from only 4 tickets that were not escalated, none of them by phone.
>
> With smoothing, each feature has 2 values, so the denominators are $4 + 2 = 6$. Escalated: $\frac{1}{2} \times \frac{4}{6} \times \frac{4}{6} \times \frac{2}{6} = \frac{2}{27} = 0.0741$. Not escalated: $\frac{1}{2} \times \frac{2}{6} \times \frac{1}{6} \times \frac{4}{6} = \frac{1}{54} = 0.0185$. Still escalated, now with posterior 0.8.
>
> **3.** The total is 1, so $12k^2 + 4k - 1 = 0$. This factors as $(6k - 1)(2k + 1) = 0$, so $k = \frac{1}{6}$. The other root, $-\frac{1}{2}$, would make probabilities negative.
>
> The probabilities are 6/36, 18/36, 2/36 and 10/36.
>
> - $P(0 < X < 3) = \frac{20}{36} = \frac{5}{9}$
> - $P(X \le 1) = \frac{24}{36} = \frac{2}{3}$
> - $E(X) = \frac{18 + 4 + 30}{36} = \frac{13}{9}$, about 1.44
> - $E(X^2) = \frac{18 + 8 + 90}{36} = \frac{29}{9}$
> - Variance: $\frac{29}{9} - \frac{169}{81} = \frac{92}{81}$, about 1.14

All topics ranked, with a worked question each: [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/). A full paper to try: [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).
