---
title: "[Draft] Why Naive Bayes assumes conditional independence: counting the parameters"
date: 2026-11-28
description: "How many probabilities a classifier with n yes-or-no features has to learn, with and without the Naive Bayes assumption, why the count falls from more than 2 to the power n to 2n + 1, why that decides whether the probabilities can be learned at all, and what the assumption costs."
---

The Naive Bayes classifier is one of the classifiers listed in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), and the one behind many spam filters: it learns from emails already marked spam or not, then names the class of a new email. It rests on Bayes' theorem and on one assumption, that the [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) (the columns recorded for each email) are conditionally independent given the class. Counting the probabilities it has to learn shows why it makes that assumption. Without it, the count more than doubles with every feature added; with it, each feature adds two.

## Bayes' theorem, in brief

Stating Bayes' theorem means giving its conditions as well as its formula. Let $E_1, \dots, E_n$ be mutually exclusive events, each with $P(E_i) > 0$, and let $A$ be an event with $P(A) > 0$ that lies inside their union, $A \subseteq E_1 \cup \dots \cup E_n$. Then for each $i$:

$$
\begin{aligned}
&P(E_i \mid A) \\
&\quad = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)}
\end{aligned}
$$

The numerator is $P(A \cap E_i)$ by [the multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) and the denominator is $P(A)$ by [the law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability/), so the theorem is the definition of $P(E_i \mid A)$ written out, the last step of [its proof](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/).

Week 4 worked the theorem on managers and on flu and measles ([Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/)), counted it from 14 days of weather and play ([Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)), and named its parts prior, likelihood, posterior and evidence ([Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)). In a classifier the hypotheses are the classes, which are mutually exclusive and cover every case, so the posteriors of the classes add to 1. The denominator, $P(X)$ for the features $X$, is the same for every class and only scales the numerators so that they add to 1: a normalising constant. Text, where every word can be a feature, comes in [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).

## Conditional independence, in brief

$X$ is conditionally independent of $Y$ given $Z$ when

$$
P(X \mid Y, Z) = P(X \mid Z)
$$

that is, once $Z$ is known, $Y$ adds nothing about $X$. A comma inside a probability means "and". Once lightning is known, rain says nothing more about thunder, so $P(\text{Thunder} \mid \text{Rain}, \text{Lightning})$ equals $P(\text{Thunder} \mid \text{Lightning})$. [Conditional independence, and the product rule for features given the class](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) works the definition on counts and proves the result a classifier uses. If the features $X_1, \dots, X_n$ are conditionally independent given the class $Y$, then

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&\qquad = \prod_{j=1}^{n} P(X_j \mid Y)
\end{aligned}
$$

where $\prod$, the product sign, multiplies the factors $P(X_1 \mid Y)$ to $P(X_n \mid Y)$. This product is the only form of the assumption the classifier ever uses.

## The Naive Bayes classifier

A classifier sees the features of a new row and has to name its class. Bayes' theorem answers with the class as the hypothesis and the features as the evidence:

$$
\begin{aligned}
&P(Y \mid X_1, \dots, X_n) \\
&\quad = \frac{P(X_1, \dots, X_n \mid Y)\,P(Y)}{P(X_1, \dots, X_n)}
\end{aligned}
$$

Here $Y$ is the class, $P(Y)$ its prior, and $X_1, \dots, X_n$ are the $n$ features of the row. The likelihood $P(X_1, \dots, X_n \mid Y)$ is the **joint distribution** of the features in the class: a probability for every combination of their values (the joint probability of [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), for every combination).

The **Naive Bayes classifier** is Bayes' theorem used this way, with the features assumed conditionally independent given the class, so that the joint distribution is replaced by the product:

$$
\begin{aligned}
&P(Y \mid X_1, \dots, X_n) \\
&\quad = \frac{P(Y) \prod_{j=1}^{n} P(X_j \mid Y)}{P(X_1, \dots, X_n)}
\end{aligned}
$$

Take a spam filter with two features: whether an email contains "Dear", and whether it contains "Friend". Naive Bayes takes $P(\text{Dear}, \text{Friend} \mid \text{spam})$ to be $P(\text{Dear} \mid \text{spam})\,P(\text{Friend} \mid \text{spam})$, two numbers each counted on its own. A filter that estimates $P(\text{Dear}, \text{Friend} \mid \text{spam})$ directly, as the share of spam emails that hold both words, is not Naive Bayes: it applies Bayes' theorem with no assumption. How the classifier then picks a class, and the steps of using it, are in [The Naive Bayes classifier, worked on a spam filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/).

The name "naive" says that the assumption is seldom true. In real mail "Dear" and "Friend" often come together as a greeting, so within one class an email holding one of the words is more likely to hold the other. The classifier ignores this and still often classifies well, because choosing a class needs only to know which class scores highest, not the exact probabilities.

## Counting the numbers to learn

Take $n$ features and a class, each of which is 0 or 1: a yes-or-no column, such as "contains Dear". The question is how many numbers it takes to describe $P(X_1, \dots, X_n \mid Y)$ and $P(Y)$. Each such number is a **parameter**, a number the model learns in training ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)); here every parameter is a probability counted from the training data.

Fewer parameters make a model cheaper to train, store and run, and this is the reason usually given for the assumption: it cuts the complexity and the computing time. The count says by how much. Before reading on, count the numbers for three features, first without the assumption and then with it.

## Without the assumption

```figure
full
Each cell is one probability. From step 2, a filled cell is a number to learn, and a dashed cell is worked out as 1 minus the rest of its row. The accent marks what each step adds.
```

Three yes-or-no features take $2 \times 2 \times 2 = 8$ combinations of values, and $n$ features take $2^n$. Without the assumption, a class needs a probability for each combination: the whole joint distribution. Their probabilities add to 1, so one of them is 1 minus the sum of the others and need not be learned, which leaves $2^n - 1$.

Each class has a table of its own, so two classes need $2(2^n - 1)$. The prior adds one number, $P(Y = 1)$, and only one, although $Y$ takes two values: $P(Y = 0) = 1 - P(Y = 1)$. The count is

$$
2(2^n - 1) + 1 = 2^{n+1} - 1
$$

The right side is a check. The $n$ features and the class are $n + 1$ yes-or-no variables, with $2^{n+1}$ combinations and so $2^{n+1} - 1$ free probabilities. The two class tables and the prior together say exactly what one table of all $n + 1$ variables says, so the two counts have to agree, and they do.

In code, the table for one class is a lookup map keyed on the features' bit pattern, such as `011`: $2^n$ keys, one probability each.

## Why one is taken off

The probabilities of all the combinations add to 1, the total probability of the class's table. So once all but one of them are known, the last one follows: it is 1 minus their sum. Two features in one class show it.

```figure
lastcell
Two features in one class have four combinations. Three probabilities are stored, and the fourth is worked out from them.
```

The fourth probability carries nothing the other three do not, so it does not count as a parameter. The $-1$ is taken once in each class's table, from the probabilities of the features' combinations. The class has its own $-1$ as well, inside the prior: of $P(Y = 0)$ and $P(Y = 1)$ only one is learned, which is why the prior adds 1 and not 2.

## With the assumption

```figure
naive
The same three features under the assumption, in the same cells. Each feature has a pair of cells per class, and one of each pair is worked out from the other.
```

Under the assumption the classifier needs each factor $P(X_j \mid Y)$ and nothing else. One factor is a table of two probabilities, for $X_j = 0$ and $X_j = 1$, and they add to 1:

$$
\begin{aligned}
&P(X_j = 1 \mid Y) \\
&\qquad = 1 - P(X_j = 0 \mid Y)
\end{aligned}
$$

So each feature needs one number in each class: $n$ for a class, $2n$ for both, and 1 more for the prior. For three features that is 7 against 15. In general:

$$
2n + 1
$$

## How fast the two counts grow

```figure
growth
Numbers to learn for one to four features, one small cell per number. Without the assumption the row more than doubles with each feature; with it, the row grows by two.
```

| Features | Without | With |
| --- | --- | --- |
| 1 | 3 | 3 |
| 2 | 7 | 5 |
| 3 | 15 | 7 |
| 10 | 2,047 | 21 |
| 30 | 2,147,483,647 | 61 |

With one feature the counts are equal: there is no other feature to be independent of, so the assumption changes nothing. From two features on, the first count roughly doubles with each feature, and the second grows by 2. A spam filter with a yes-or-no feature for each of 30 words would need more than two billion probabilities without the assumption, and 61 with it. Real filters use thousands of words.

## Filling the table: the larger gain

Speed is a real gain, and the larger one is that the probabilities can be learned at all. Each probability is a share of training rows, such as the share of spam emails that fall in a given cell. [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) drew the problem as a grid: four weather features have 36 combinations, and 14 days left 22 of them empty.

Without the assumption each class needs a probability for each of its $2^n$ cells. With 30 features that is over a billion cells per class, so even a million emails leave nearly every cell empty, with an estimated probability of 0, and many of the rest hold only a few, too few for a share to mean much. With the assumption each of the $2n + 1$ numbers is a share counted over all the emails of a class, or of all the emails for the prior, so every email helps fill every number.

The spam filter of [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) has a small case of an empty cell. Each of its 24 training emails holds one word, so no email holds both "Dear" and "Friend", and a new email with both words falls in a cell that is empty in both classes. The cell is empty because of how the data were made, and it stands in here for the empty cells of a large table: counted directly, the likelihood of the new email is 0 in both classes, while the product of one count per word still scores it, as [Why the product can score this email](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/#why-the-product-can-score-this-email) works out. A product can still be 0 when one word never appears in a class; that problem and its fix are in [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/).

## What the assumption costs

The assumption is wrong whenever features go together within a class. The extreme case is a redundant feature, one that can be worked out from others ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). In the house example of [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/), the area is the length times the breadth, and Naive Bayes, multiplying one factor per feature, counts the same evidence about size twice. The figure shows what that does, with a prior of 0.5 for each class and a feature found in 80% of spam and 20% of normal mail, recorded once and then twice under two names.

```figure
twice
One feature, counted once and then twice. The copy adds no information, yet P(spam) rises from 0.80 to 0.94. Spam wins both times.
```

A copy of a feature says nothing new, so the correct posterior stays at 0.80, and the product, counting the evidence twice, gives 0.94. Features that go together push the posteriors towards 0 and 1, so the probabilities Naive Bayes prints are often too confident. The ranking of the classes usually stays right, and classification uses only the ranking: which class is more likely, not by how much. When doubled evidence outweighs a feature that points the other way, the ranking can change too, so the classifier usually classifies well, not always.

## What to remember

- The Naive Bayes classifier is Bayes' theorem with the class as the hypothesis and the features as the evidence, with the features assumed conditionally independent given the class, so that their joint distribution in a class is the product of one factor $P(X_j \mid Y)$ per feature.
- "Naive": the assumption is seldom true, and the classifier often works anyway.
- For $n$ yes-or-no features and a yes-or-no class: without the assumption, $2(2^n - 1) + 1$ parameters; with it, $2n + 1$.
- $2^n$ is the number of combinations. One is taken off because the probabilities in a table add to 1, so the last is 1 minus the rest. The $+1$ is one number, the prior $P(Y = 1)$.
- The larger gain is in learning: the full table has far more cells than there is data, and with the assumption every number is counted over a whole class.
- The cost: features that go together are counted more than once, so the printed probabilities are often too confident, while the chosen class is usually still right.

## Test yourself

1. Five yes-or-no features and a yes-or-no class. How many parameters are needed without the assumption, and how many with it?
2. Find the error: "The class takes two values, 0 and 1, so the prior needs two numbers, and the count without the assumption is $2(2^n - 1) + 2$."
3. Each of two features takes three values (never, once, often), and the class is yes or no. Count the parameters without the assumption and with it.
4. Under the assumption, $P(X_1 = 1 \mid Y = 1) = 0.3$ and $P(X_2 = 1 \mid Y = 1) = 0.6$. Find $P(X_1 = 1, X_2 = 0 \mid Y = 1)$.
5. A filter has 20 yes-or-no word features and 1,000 training emails. How many cells does the full table of one class have, and at least how many of them are sure to be empty? How many parameters does Naive Bayes need?
6. Draw the cells for two features from memory: the full tables of both classes and the prior, and the Naive Bayes tables. Mark the cells worked out as 1 minus the rest, and count both.

> **Answers.**
>
> 1. Without: $2(2^5 - 1) + 1$, which is $2 \times 31 + 1 = 63$. With: $2 \times 5 + 1 = 11$.
> 2. $P(Y = 0) = 1 - P(Y = 1)$, so the prior adds one number. The count is $2(2^n - 1) + 1$.
> 3. Without: $3 \times 3 = 9$ combinations, 8 free per class, 16 for both, and 1 for the prior: 17. With: each feature has 3 values and 2 free numbers per class, so 4 per class, 8 for both, and 1 for the prior: 9.
> 4. $P(X_2 = 0 \mid Y = 1)$ is $1 - 0.6 = 0.4$, so the product is $0.3 \times 0.4 = 0.12$.
> 5. $2^{20} = 1{,}048{,}576$ cells. Each email of the class fills one cell, so at most 1,000 can hold an email, and at least $1{,}048{,}576 - 1{,}000$, which is $1{,}047{,}576$, are empty. Naive Bayes needs $2 \times 20 + 1 = 41$.
> 6. Full: four cells per class, one of them dashed, so 3 + 3, and the prior's pair with one dashed: 7. Naive Bayes: a pair per feature per class, one of each pair dashed, so 2 + 2, and the prior: 5.

## Figures

```html figure=lastcell
<svg viewBox="0 0 300 190" role="img" aria-label="Two yes-or-no features in one class have four combinations, 00, 01, 10 and 11. 1: three probabilities are stored, 0.4, 0.3 and 0.2, and the fourth is unknown. 2: the three add to 0.9. 3: the fourth is 1 minus 0.9, which is 0.1.">
  <style>.lastcell-box { fill: none; stroke: var(--muted); } .lastcell-boxnew { fill: none; stroke: var(--accent); stroke-width: 2; } .lastcell-calc { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; } .lastcell-calcnew { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; } .lastcell-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">1  three numbers stored</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">2<tspan dy="-4">2</tspan><tspan dy="4"> = 4 cells</tspan></text>
  <rect class="lastcell-box" x="60" y="24" width="52" height="24" rx="2"/>
  <text class="fig-text" x="86" y="40" text-anchor="middle">0.4</text>
  <rect class="lastcell-box" x="118" y="24" width="52" height="24" rx="2"/>
  <text class="fig-text" x="144" y="40" text-anchor="middle">0.3</text>
  <rect class="lastcell-box" x="176" y="24" width="52" height="24" rx="2"/>
  <text class="fig-text" x="202" y="40" text-anchor="middle">0.2</text>
  <rect class="lastcell-calc" x="234" y="24" width="52" height="24" rx="2"/>
  <text class="fig-note" x="260" y="40" text-anchor="middle">?</text>
  <text class="fig-note" x="8" y="62">X<tspan dy="3">1</tspan><tspan dy="-3"></tspan>X<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="86" y="62" text-anchor="middle">00</text>
  <text class="fig-note" x="144" y="62" text-anchor="middle">01</text>
  <text class="fig-note" x="202" y="62" text-anchor="middle">10</text>
  <text class="fig-note" x="260" y="62" text-anchor="middle">11</text>
  <path class="fig-line" d="M8 74 H292"/>
  <text class="fig-note" x="8" y="92">2  add the three</text>
  <text class="fig-text" x="292" y="92" text-anchor="end">0.4 + 0.3 + 0.2 = 0.9</text>
  <rect class="lastcell-boxnew" x="60" y="100" width="52" height="24" rx="2"/>
  <text class="fig-text lastcell-acc" x="86" y="116" text-anchor="middle">0.4</text>
  <rect class="lastcell-boxnew" x="118" y="100" width="52" height="24" rx="2"/>
  <text class="fig-text lastcell-acc" x="144" y="116" text-anchor="middle">0.3</text>
  <rect class="lastcell-boxnew" x="176" y="100" width="52" height="24" rx="2"/>
  <text class="fig-text lastcell-acc" x="202" y="116" text-anchor="middle">0.2</text>
  <rect class="lastcell-calc" x="234" y="100" width="52" height="24" rx="2"/>
  <text class="fig-note" x="260" y="116" text-anchor="middle">?</text>
  <path class="fig-line" d="M8 134 H292"/>
  <text class="fig-note" x="8" y="152">3  last = 1 minus the sum</text>
  <text class="fig-text" x="292" y="152" text-anchor="end">1 - 0.9 = 0.1</text>
  <rect class="lastcell-box" x="60" y="160" width="52" height="24" rx="2"/>
  <text class="fig-text" x="86" y="176" text-anchor="middle">0.4</text>
  <rect class="lastcell-box" x="118" y="160" width="52" height="24" rx="2"/>
  <text class="fig-text" x="144" y="176" text-anchor="middle">0.3</text>
  <rect class="lastcell-box" x="176" y="160" width="52" height="24" rx="2"/>
  <text class="fig-text" x="202" y="176" text-anchor="middle">0.2</text>
  <rect class="lastcell-calcnew" x="234" y="160" width="52" height="24" rx="2"/>
  <text class="fig-text lastcell-acc" x="260" y="176" text-anchor="middle">0.1</text>
</svg>
```

```html figure=full
<svg viewBox="0 0 300 286" role="img" aria-label="Four steps for three yes-or-no features. 1: one class, Y = 0, has 8 combinations of X1 X2 X3, from 000 to 111, one cell each: 2 to the n is 8. 2: the last cell is 1 minus the rest, so 7 are stored. 3: a second table for Y = 1, 14 stored. 4: the prior adds one stored number, P(Y = 1), with P(Y = 0) as 1 minus it: 15 in all.">
  <style>.full-old { fill: var(--muted); } .full-new { fill: var(--accent); } .full-calc { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; } .full-calcnew { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; } .full-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">1  every combination, one class</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">2<tspan dy="-4">n</tspan><tspan dy="4"> = 8</tspan></text>
  <g data-count="8"><rect class="full-new" x="52" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="82" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="112" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="142" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="172" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="202" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="232" y="24" width="26" height="16" rx="2" data-item/><rect class="full-new" x="262" y="24" width="26" height="16" rx="2" data-item/></g>
  <text class="fig-note" x="8" y="52">X<tspan dy="3">1</tspan><tspan dy="-3"></tspan>X<tspan dy="3">2</tspan><tspan dy="-3"></tspan>X<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="65" y="52" text-anchor="middle">000</text>
  <text class="fig-note" x="95" y="52" text-anchor="middle">001</text>
  <text class="fig-note" x="125" y="52" text-anchor="middle">010</text>
  <text class="fig-note" x="155" y="52" text-anchor="middle">011</text>
  <text class="fig-note" x="185" y="52" text-anchor="middle">100</text>
  <text class="fig-note" x="215" y="52" text-anchor="middle">101</text>
  <text class="fig-note" x="245" y="52" text-anchor="middle">110</text>
  <text class="fig-note" x="275" y="52" text-anchor="middle">111</text>
  <path class="fig-line" d="M8 66 H292"/>
  <text class="fig-note" x="8" y="84">2  last = 1 minus the rest</text>
  <text class="fig-text" x="292" y="84" text-anchor="end">2<tspan dy="-4">n</tspan><tspan dy="4"> - 1 = 7</tspan></text>
  <g data-count="7"><rect class="full-old" x="52" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="82" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="112" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="142" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="172" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="202" y="92" width="26" height="16" rx="2" data-item/><rect class="full-old" x="232" y="92" width="26" height="16" rx="2" data-item/></g>
  <rect class="full-calcnew" x="262" y="92" width="26" height="16" rx="2"/><text class="fig-note full-acc" x="275" y="104" text-anchor="middle">1-</text>
  <path class="fig-line" d="M8 120 H292"/>
  <text class="fig-note" x="8" y="138">3  one table per class</text>
  <text class="fig-text" x="292" y="138" text-anchor="end">2(2<tspan dy="-4">n</tspan><tspan dy="4"> - 1) = 14</tspan></text>
  <text class="fig-note" x="8" y="158">Y = 0</text>
  <text class="fig-note" x="8" y="178">Y = 1</text>
  <g data-count="14"><rect class="full-old" x="52" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="82" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="112" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="142" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="172" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="202" y="146" width="26" height="16" rx="2" data-item/><rect class="full-old" x="232" y="146" width="26" height="16" rx="2" data-item/><rect class="full-new" x="52" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="82" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="112" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="142" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="172" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="202" y="166" width="26" height="16" rx="2" data-item/><rect class="full-new" x="232" y="166" width="26" height="16" rx="2" data-item/></g>
  <rect class="full-calc" x="262" y="146" width="26" height="16" rx="2"/><text class="fig-note" x="275" y="158" text-anchor="middle">1-</text>
  <rect class="full-calcnew" x="262" y="166" width="26" height="16" rx="2"/><text class="fig-note full-acc" x="275" y="178" text-anchor="middle">1-</text>
  <path class="fig-line" d="M8 194 H292"/>
  <text class="fig-note" x="8" y="212">4  add the prior</text>
  <text class="fig-text" x="292" y="212" text-anchor="end">2(2<tspan dy="-4">n</tspan><tspan dy="4"> - 1) + 1 = 15</tspan></text>
  <text class="fig-note" x="8" y="232">Y = 0</text>
  <text class="fig-note" x="8" y="252">Y = 1</text>
  <text class="fig-note" x="8" y="272">P(Y)</text>
  <g data-count="15"><rect class="full-old" x="52" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="82" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="112" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="142" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="172" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="202" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="232" y="220" width="26" height="16" rx="2" data-item/><rect class="full-old" x="52" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="82" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="112" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="142" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="172" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="202" y="240" width="26" height="16" rx="2" data-item/><rect class="full-old" x="232" y="240" width="26" height="16" rx="2" data-item/><rect class="full-new" x="52" y="260" width="26" height="16" rx="2" data-item/></g>
  <rect class="full-calc" x="262" y="220" width="26" height="16" rx="2"/><text class="fig-note" x="275" y="232" text-anchor="middle">1-</text>
  <rect class="full-calc" x="262" y="240" width="26" height="16" rx="2"/><text class="fig-note" x="275" y="252" text-anchor="middle">1-</text>
  <rect class="full-calcnew" x="82" y="260" width="26" height="16" rx="2"/><text class="fig-note full-acc" x="95" y="272" text-anchor="middle">1-</text>
</svg>
```

```html figure=naive
<svg viewBox="0 0 300 346" role="img" aria-label="Five steps for the same three features with the assumption. 1: one feature X1 in one class has two cells, for the values 0 and 1. 2: the second is 1 minus the first, so one number per feature. 3: X2 and X3 add one each, 3 for the class. 4: the same for Y = 1, 6 in all. 5: the prior P(Y = 1) makes 7.">
  <style>.naive-old { fill: var(--muted); } .naive-new { fill: var(--accent); } .naive-calc { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; } .naive-calcnew { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; } .naive-acc { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">1  one feature, one class</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">2</text>
  <g data-count="2"><rect class="naive-new" x="52" y="24" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="82" y="24" width="26" height="16" rx="2" data-item/></g>
  <text class="fig-note" x="65" y="52" text-anchor="middle">0</text>
  <text class="fig-note" x="95" y="52" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 62 H292"/>
  <text class="fig-note" x="8" y="80">2  one is 1 minus the other</text>
  <text class="fig-text" x="292" y="80" text-anchor="end">2 - 1 = 1</text>
  <g data-count="1"><rect class="naive-old" x="52" y="88" width="26" height="16" rx="2" data-item/></g>
  <rect class="naive-calcnew" x="82" y="88" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="95" y="100" text-anchor="middle">1-</text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-note" x="8" y="134">3  every feature</text>
  <text class="fig-text" x="292" y="134" text-anchor="end">n = 3</text>
  <g data-count="3"><rect class="naive-old" x="52" y="142" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="128" y="142" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="204" y="142" width="26" height="16" rx="2" data-item/></g>
  <rect class="naive-calc" x="82" y="142" width="26" height="16" rx="2"/><text class="fig-note" x="95" y="154" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="158" y="142" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="171" y="154" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="234" y="142" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="247" y="154" text-anchor="middle">1-</text>
  <text class="fig-note" x="80" y="170" text-anchor="middle">X<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="156" y="170" text-anchor="middle">X<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="232" y="170" text-anchor="middle">X<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M8 180 H292"/>
  <text class="fig-note" x="8" y="198">4  one set per class</text>
  <text class="fig-text" x="292" y="198" text-anchor="end">2n = 6</text>
  <text class="fig-note" x="8" y="218">Y = 0</text>
  <text class="fig-note" x="8" y="238">Y = 1</text>
  <g data-count="6"><rect class="naive-old" x="52" y="206" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="128" y="206" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="204" y="206" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="52" y="226" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="128" y="226" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="204" y="226" width="26" height="16" rx="2" data-item/></g>
  <rect class="naive-calc" x="82" y="206" width="26" height="16" rx="2"/><text class="fig-note" x="95" y="218" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="158" y="206" width="26" height="16" rx="2"/><text class="fig-note" x="171" y="218" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="234" y="206" width="26" height="16" rx="2"/><text class="fig-note" x="247" y="218" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="82" y="226" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="95" y="238" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="158" y="226" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="171" y="238" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="234" y="226" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="247" y="238" text-anchor="middle">1-</text>
  <path class="fig-line" d="M8 254 H292"/>
  <text class="fig-note" x="8" y="272">5  add the prior</text>
  <text class="fig-text" x="292" y="272" text-anchor="end">2n + 1 = 7</text>
  <text class="fig-note" x="8" y="292">Y = 0</text>
  <text class="fig-note" x="8" y="312">Y = 1</text>
  <text class="fig-note" x="8" y="332">P(Y)</text>
  <g data-count="7"><rect class="naive-old" x="52" y="280" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="128" y="280" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="204" y="280" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="52" y="300" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="128" y="300" width="26" height="16" rx="2" data-item/><rect class="naive-old" x="204" y="300" width="26" height="16" rx="2" data-item/><rect class="naive-new" x="52" y="320" width="26" height="16" rx="2" data-item/></g>
  <rect class="naive-calc" x="82" y="280" width="26" height="16" rx="2"/><text class="fig-note" x="95" y="292" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="158" y="280" width="26" height="16" rx="2"/><text class="fig-note" x="171" y="292" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="234" y="280" width="26" height="16" rx="2"/><text class="fig-note" x="247" y="292" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="82" y="300" width="26" height="16" rx="2"/><text class="fig-note" x="95" y="312" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="158" y="300" width="26" height="16" rx="2"/><text class="fig-note" x="171" y="312" text-anchor="middle">1-</text>
  <rect class="naive-calc" x="234" y="300" width="26" height="16" rx="2"/><text class="fig-note" x="247" y="312" text-anchor="middle">1-</text>
  <rect class="naive-calcnew" x="82" y="320" width="26" height="16" rx="2"/><text class="fig-note naive-acc" x="95" y="332" text-anchor="middle">1-</text>
</svg>
```

```html figure=growth
<svg viewBox="0 0 300 230" role="img" aria-label="Numbers to learn for n = 1 to 4 yes-or-no features, one small cell per number. Without the assumption: 3, 7, 15, 31, doubling plus one each time. With it: 3, 5, 7, 9, two more each time.">
  <style>.growth-old { fill: var(--muted); } .growth-new { fill: var(--accent); } .growth-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">n = 1</text>
  <text class="fig-note" x="8" y="27">without</text>
  <g data-count="3"><rect class="growth-old" x="62" y="18" width="5" height="10" data-item/><rect class="growth-old" x="68.8" y="18" width="5" height="10" data-item/><rect class="growth-old" x="75.6" y="18" width="5" height="10" data-item/></g>
  <text class="fig-note" x="85.6" y="27">3</text>
  <text class="fig-note" x="8" y="41">with</text>
  <g data-count="3"><rect class="growth-new" x="62" y="32" width="5" height="10" data-item/><rect class="growth-new" x="68.8" y="32" width="5" height="10" data-item/><rect class="growth-new" x="75.6" y="32" width="5" height="10" data-item/></g>
  <text class="fig-text growth-acc" x="85.6" y="41">3</text>
  <path class="fig-line" d="M8 54 H292"/>
  <text class="fig-text" x="8" y="72">n = 2</text>
  <text class="fig-note" x="8" y="87">without</text>
  <g data-count="7"><rect class="growth-old" x="62" y="78" width="5" height="10" data-item/><rect class="growth-old" x="68.8" y="78" width="5" height="10" data-item/><rect class="growth-old" x="75.6" y="78" width="5" height="10" data-item/><rect class="growth-old" x="82.4" y="78" width="5" height="10" data-item/><rect class="growth-old" x="89.2" y="78" width="5" height="10" data-item/><rect class="growth-old" x="96" y="78" width="5" height="10" data-item/><rect class="growth-old" x="102.8" y="78" width="5" height="10" data-item/></g>
  <text class="fig-note" x="112.8" y="87">7</text>
  <text class="fig-note" x="8" y="101">with</text>
  <g data-count="5"><rect class="growth-new" x="62" y="92" width="5" height="10" data-item/><rect class="growth-new" x="68.8" y="92" width="5" height="10" data-item/><rect class="growth-new" x="75.6" y="92" width="5" height="10" data-item/><rect class="growth-new" x="82.4" y="92" width="5" height="10" data-item/><rect class="growth-new" x="89.2" y="92" width="5" height="10" data-item/></g>
  <text class="fig-text growth-acc" x="99.2" y="101">5</text>
  <path class="fig-line" d="M8 114 H292"/>
  <text class="fig-text" x="8" y="132">n = 3</text>
  <text class="fig-note" x="8" y="147">without</text>
  <g data-count="15"><rect class="growth-old" x="62" y="138" width="5" height="10" data-item/><rect class="growth-old" x="68.8" y="138" width="5" height="10" data-item/><rect class="growth-old" x="75.6" y="138" width="5" height="10" data-item/><rect class="growth-old" x="82.4" y="138" width="5" height="10" data-item/><rect class="growth-old" x="89.2" y="138" width="5" height="10" data-item/><rect class="growth-old" x="96" y="138" width="5" height="10" data-item/><rect class="growth-old" x="102.8" y="138" width="5" height="10" data-item/><rect class="growth-old" x="109.6" y="138" width="5" height="10" data-item/><rect class="growth-old" x="116.4" y="138" width="5" height="10" data-item/><rect class="growth-old" x="123.2" y="138" width="5" height="10" data-item/><rect class="growth-old" x="130" y="138" width="5" height="10" data-item/><rect class="growth-old" x="136.8" y="138" width="5" height="10" data-item/><rect class="growth-old" x="143.6" y="138" width="5" height="10" data-item/><rect class="growth-old" x="150.4" y="138" width="5" height="10" data-item/><rect class="growth-old" x="157.2" y="138" width="5" height="10" data-item/></g>
  <text class="fig-note" x="167.2" y="147">15</text>
  <text class="fig-note" x="8" y="161">with</text>
  <g data-count="7"><rect class="growth-new" x="62" y="152" width="5" height="10" data-item/><rect class="growth-new" x="68.8" y="152" width="5" height="10" data-item/><rect class="growth-new" x="75.6" y="152" width="5" height="10" data-item/><rect class="growth-new" x="82.4" y="152" width="5" height="10" data-item/><rect class="growth-new" x="89.2" y="152" width="5" height="10" data-item/><rect class="growth-new" x="96" y="152" width="5" height="10" data-item/><rect class="growth-new" x="102.8" y="152" width="5" height="10" data-item/></g>
  <text class="fig-text growth-acc" x="112.8" y="161">7</text>
  <path class="fig-line" d="M8 174 H292"/>
  <text class="fig-text" x="8" y="192">n = 4</text>
  <text class="fig-note" x="8" y="207">without</text>
  <g data-count="31"><rect class="growth-old" x="62" y="198" width="5" height="10" data-item/><rect class="growth-old" x="68.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="75.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="82.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="89.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="96" y="198" width="5" height="10" data-item/><rect class="growth-old" x="102.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="109.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="116.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="123.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="130" y="198" width="5" height="10" data-item/><rect class="growth-old" x="136.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="143.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="150.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="157.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="164" y="198" width="5" height="10" data-item/><rect class="growth-old" x="170.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="177.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="184.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="191.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="198" y="198" width="5" height="10" data-item/><rect class="growth-old" x="204.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="211.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="218.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="225.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="232" y="198" width="5" height="10" data-item/><rect class="growth-old" x="238.8" y="198" width="5" height="10" data-item/><rect class="growth-old" x="245.6" y="198" width="5" height="10" data-item/><rect class="growth-old" x="252.4" y="198" width="5" height="10" data-item/><rect class="growth-old" x="259.2" y="198" width="5" height="10" data-item/><rect class="growth-old" x="266" y="198" width="5" height="10" data-item/></g>
  <text class="fig-note" x="276" y="207">31</text>
  <text class="fig-note" x="8" y="221">with</text>
  <g data-count="9"><rect class="growth-new" x="62" y="212" width="5" height="10" data-item/><rect class="growth-new" x="68.8" y="212" width="5" height="10" data-item/><rect class="growth-new" x="75.6" y="212" width="5" height="10" data-item/><rect class="growth-new" x="82.4" y="212" width="5" height="10" data-item/><rect class="growth-new" x="89.2" y="212" width="5" height="10" data-item/><rect class="growth-new" x="96" y="212" width="5" height="10" data-item/><rect class="growth-new" x="102.8" y="212" width="5" height="10" data-item/><rect class="growth-new" x="109.6" y="212" width="5" height="10" data-item/><rect class="growth-new" x="116.4" y="212" width="5" height="10" data-item/></g>
  <text class="fig-text growth-acc" x="126.4" y="221">9</text>
</svg>
```

```html figure=twice
<svg viewBox="0 0 300 190" role="img" aria-label="A prior of 0.5 for each class and one feature with probability 0.8 in spam and 0.2 in normal mail. Counted once, the numerators are 0.40 and 0.10 and P(spam) is 0.80. The same feature counted twice gives 0.32 and 0.02, and P(spam) rises to 0.94. Spam wins both times.">
  <style>.twice-track { fill: none; stroke: var(--muted); } .twice-bar { fill: var(--accent); } .twice-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">counted once</text>
  <text class="fig-note" x="8" y="30">spam: 0.5 × 0.8 = 0.40</text>
  <text class="fig-note" x="8" y="45">normal: 0.5 × 0.2 = 0.10</text>
  <text class="fig-note" x="8" y="67">P(spam)</text>
  <rect class="twice-track" x="72" y="56" width="180" height="14" rx="2"/>
  <rect class="twice-bar" x="72" y="56" width="144.0" height="14" rx="2" data-value="0.800" data-dim="w"/>
  <text class="fig-text twice-acc" x="258" y="67">0.80</text>
  <text class="fig-note" x="72" y="84" text-anchor="middle">0</text>
  <text class="fig-note" x="252" y="84" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 94 H292"/>
  <text class="fig-text" x="8" y="112">counted twice</text>
  <text class="fig-note" x="8" y="130">spam: 0.5 × 0.8 × 0.8 = 0.32</text>
  <text class="fig-note" x="8" y="145">normal: 0.5 × 0.2 × 0.2 = 0.02</text>
  <text class="fig-note" x="8" y="167">P(spam)</text>
  <rect class="twice-track" x="72" y="156" width="180" height="14" rx="2"/>
  <rect class="twice-bar" x="72" y="156" width="169.4" height="14" rx="2" data-value="0.941" data-dim="w"/>
  <text class="fig-text twice-acc" x="258" y="167">0.94</text>
  <text class="fig-note" x="72" y="184" text-anchor="middle">0</text>
  <text class="fig-note" x="252" y="184" text-anchor="middle">1</text>
</svg>
```
