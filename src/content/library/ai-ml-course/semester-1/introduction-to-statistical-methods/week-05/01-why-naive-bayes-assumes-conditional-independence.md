---
title: "Why Naive Bayes assumes conditional independence: counting the parameters"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A classifier with n yes-or-no features needs 2(2^n - 1) + 1 probabilities without the Naive Bayes assumption, but only 2n + 1 with it. Why that difference decides whether the probabilities can be learned at all, and what the assumption costs."
---

A spam filter learns from emails already marked spam or not spam, then names the class of a new email. The Naive Bayes classifier is behind many such filters. It rests on two things: Bayes' theorem, and one assumption, that the [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) (the columns recorded about every email) are conditionally independent given the class.

Why make that assumption? The short answer is: count the probabilities the classifier has to learn. Without it, the count more than doubles with every feature added. With it, each feature adds only two. This post works through that count.

## Bayes' theorem, briefly

[Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) comes with conditions. Events $E_1, \dots, E_n$ must be mutually exclusive (no two can happen together), and each must have $P(E_i) > 0$. An event $A$ with $P(A) > 0$ must lie inside their union: $A \subseteq E_1 \cup \dots \cup E_n$. Then for each $i$:

$$
\begin{aligned}
&P(E_i \mid A) \\
&\quad = \frac{
  P(A \mid E_i)\,P(E_i)
}{
  \sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)
}
\end{aligned}
$$

The numerator is $P(A \cap E_i)$, written out by the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/). The denominator is $P(A)$, written out by the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/). So the theorem is the definition of conditional probability with both parts expanded.

The parts have [names](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/). The **prior** $P(E_i)$ is the chance of a hypothesis before the evidence. The **likelihood** $P(A \mid E_i)$ is the chance of the evidence if the hypothesis is true. The **posterior** $P(E_i \mid A)$ is the chance of the hypothesis after the evidence. The denominator is the **evidence**. We have already [worked the theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/) on managers, on flu and measles, and on [14 days of weather and play](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

In a classifier the hypotheses are the classes. They are mutually exclusive and cover every case, so the posteriors of the classes add to 1. The letter $n$ in the theorem above counts the events $E_i$. Everywhere below, $n$ counts the features.

## Conditional independence, briefly

$X$ is [conditionally independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) of $Y$ given $Z$ when, once $Z$ is known, $Y$ adds nothing about $X$. A comma inside a probability means "and":

$$
P(X \mid Y, Z) = P(X \mid Z)
$$

The standard example is thunder. Once lightning is known, rain says nothing more about thunder:

$$
\begin{aligned}
&P(\text{Thunder} \mid
  \text{Rain}, \text{Lightning}) \\
&\quad = P(\text{Thunder} \mid
  \text{Lightning})
\end{aligned}
$$

For the classifier we need a result [proved in that post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/). Its condition is: given the class $Y$, each of $X_1, \dots, X_n$ is conditionally independent of the others taken together. Then:

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&\qquad = \prod_{j=1}^{n} P(X_j \mid Y)
\end{aligned}
$$

The $\prod$ sign means "multiply the factors": $P(X_1 \mid Y)$ times $P(X_2 \mid Y)$ through to $P(X_n \mid Y)$. This product is the only form of the assumption the classifier uses.

Notice that the letters change jobs. In the definition of conditional independence, $Y$ was the variable whose effect was dropped. Here $Y$ is the class, the condition that is kept.

## The Naive Bayes classifier

The task is: given the features of a new row, name its class. We apply Bayes' theorem with the class as hypothesis and the features as evidence:

$$
\begin{aligned}
&P(Y \mid X_1, \dots, X_n) \\
&\quad = \frac{
  P(X_1, \dots, X_n \mid Y)\,P(Y)
}{
  P(X_1, \dots, X_n)
}
\end{aligned}
$$

Here $Y$ is the class and $P(Y)$ is its prior. $X_1, \dots, X_n$ are the $n$ features of the row. The likelihood $P(X_1, \dots, X_n \mid Y)$ is the **joint distribution** of the features in the class: a [joint probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) (the chance of several things together) for every combination of the features' values.

The denominator $P(X_1, \dots, X_n)$ is the same for every class. It only scales the numerators so that they add to 1. Its name is the **normalising constant**.

The **Naive Bayes classifier** uses Bayes' theorem this way and assumes the features are conditionally independent given the class, so the joint distribution is replaced by the product:

$$
\begin{aligned}
&P(Y \mid X_1, \dots, X_n) \\
&\quad = \frac{
  P(Y) \prod_{j=1}^{n} P(X_j \mid Y)
}{
  P(X_1, \dots, X_n)
}
\end{aligned}
$$

Take a spam filter with two features: "email contains Dear" and "email contains Friend". Naive Bayes replaces the joint probability with two numbers, each counted on its own:

$$
\begin{aligned}
&P(\text{Dear}, \text{Friend}
  \mid \text{spam}) \\
&\quad = P(\text{Dear} \mid \text{spam}) \\
&\qquad \times P(\text{Friend}
  \mid \text{spam})
\end{aligned}
$$

A filter that counts $P(\text{Dear}, \text{Friend} \mid \text{spam})$ directly, as the share of spam emails holding both words, is not Naive Bayes. That would be Bayes' theorem with no assumption about independence.

The word "naive" is the point: the assumption is seldom true. In real mail, "Dear" and "Friend" often come together as a greeting, so within one class an email with one word is more likely to hold the other. But Naive Bayes still often classifies well, because choosing a class needs only which class scores highest, not exact probabilities.

How the classifier picks a class, step by step, is covered in the [next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/).

## Counting the numbers to learn

Suppose we have $n$ features and a class, each taking two values, 0 or 1: a yes-or-no column, such as "contains Dear". The counts below hold for this case only. A note near the end covers more values and more classes.

The question is: how many numbers describe $P(X_1, \dots, X_n \mid Y)$ and $P(Y)$? Each such number is a [parameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), a number the model learns in training. Here every parameter is a probability counted from the training data.

The usual reason given for the assumption is that fewer parameters make the model cheaper to train, store and run, with less complexity and computing time. The count below shows by how much.

Before reading on, try this yourself: with three yes-or-no features and a yes-or-no class, count the numbers the classifier needs to learn, first without the independence assumption, then with it.

## Without the assumption

Three yes-or-no features have $2 \times 2 \times 2 = 8$ combinations of values. In general, $n$ features have $2^n$ combinations, before anything is taken off.

Each class needs a probability for each combination. That is the whole joint distribution. The probabilities in one class add to 1 (this is total probability), so the last one is 1 minus the sum of the others. It carries no information the others do not, so it is not a parameter. That leaves $2^n - 1$ parameters per class.

```figure
lastcell
Two features in one class: four cells, one worked out.
```

To see why one is taken off, consider two features in one class. There are four combinations. Store three probabilities: 0.4, 0.3, and 0.2. They add to 0.9. The fourth must be $1 - 0.9 = 0.1$. It follows from the other three and is not a separate parameter.

Each class has its own table, so with two classes we need $2(2^n - 1)$ parameters. The prior adds one more number, $P(Y = 1)$. Only one, even though $Y$ takes two values, because $P(Y = 0) = 1 - P(Y = 1)$. The $-1$ inside $2^n - 1$ belongs to the combinations of the features, taken once in each class's table. The class has its own $-1$, inside the prior: of $P(Y = 0)$ and $P(Y = 1)$ only one is learned, so the prior adds 1, not 2.

The total is:

$$
2(2^n - 1) + 1 = 2^{n+1} - 1
$$

The right side follows by algebra: $2 \cdot 2^n - 2 + 1 = 2^{n+1} - 1$. It also serves as a check by a second way of counting: $n$ features and the class are $n + 1$ yes-or-no variables, giving $2^{n+1}$ combinations and $2^{n+1} - 1$ free probabilities. The two class tables and the prior together say exactly what one table of all $n + 1$ variables says.

For $n = 3$: $2 \times 7 + 1 = 15$, and $2^4 - 1 = 15$. Both routes agree.

```figure
full
Three yes-or-no features, without the assumption: building the full count in four steps. Each cell is one probability. From step 2, a filled cell is a number to learn, and a dashed cell is 1 minus the rest of its row. The accent colour marks what each step adds.
```

In code, one class's table is a lookup map keyed on the features' bit pattern, such as `011`. There are $2^n$ keys, one probability each, and one of them is computable from the rest.

## With the assumption

Under conditional independence, the classifier needs each factor $P(X_j \mid Y)$ and the prior. Nothing else.

One factor in one class has two probabilities, for $X_j = 0$ and $X_j = 1$, and they add to 1:

$$
\begin{aligned}
&P(X_j = 1 \mid Y) \\
&\qquad = 1 - P(X_j = 0 \mid Y)
\end{aligned}
$$

So there is one free number per feature per class. That gives $n$ parameters for a class, $2n$ for both classes, and 1 more for the prior:

$$
2n + 1
$$

For three features: $2 \times 3 + 1 = 7$, against 15 without the assumption.

```figure
naive
Three yes-or-no features, with the assumption: building the count in five steps. Each feature has a pair of cells per class, and one of each pair is worked out from the other.
```

## How fast the two counts grow

```figure
growth
Parameters to learn for one to four features, one cell per parameter.
```

| Features | Without | With |
| --- | --- | --- |
| 1 | 3 | 3 |
| 2 | 7 | 5 |
| 3 | 15 | 7 |
| 10 | 2,047 | 21 |
| 30 | 2,147,483,647 | 61 |

With one feature the two counts are equal. There is no other feature to be independent of, so the assumption changes nothing.

Each added feature doubles the first count and adds 1 (3 to 7, 7 to 15, 15 to 31). The second count grows by 2.

A spam filter with a yes-or-no feature for each of 30 words would need more than two billion probabilities without the assumption, against 61 with it. Real filters use [thousands of words](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).

## Filling the table: the larger gain

Speed is a real gain. The larger one is that the probabilities can be estimated from the data there is.

Each probability is a share of training rows, such as the share of spam emails that fall in one cell. We have [seen before](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) what happens with a table like this: four weather features gave 36 combinations but only 14 days of data, filling 14 cells and leaving 22 empty.

Without the assumption, 30 features produce $2^{30} = 1{,}073{,}741{,}824$ cells per class, over a billion. Each email fills one cell, so a million emails still leave more than 99.9% of a class's cells empty. Each empty cell has an estimated probability of 0 when counted directly. Many of the other cells hold only a few emails, too few for a share to mean much.

With the assumption, each feature's number in a class is a share over all the emails of that class. The prior is a share over all the emails. So one email helps every feature's number in its own class, and the prior.

A small case makes this concrete. The [spam filter worked in the next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) has 24 training emails, one word each. No email holds both "Dear" and "Friend", so a new email with both falls in a cell that is empty in both classes. Counted directly, the likelihood is 0 in both classes, and no decision can be made. The product of one count per word still scores it ([the working](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/#why-the-product-can-score-this-email) is in that post, not here). The cell is empty because each training email was made with one word, not because 24 emails are too few for 4 cells. It stands in for the empty cells of a large table.

A product can still be 0, when one word never appears in a class. That problem and its fix are covered in the [post on zero counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/).

## What the assumption costs

The assumption is wrong whenever features go together within a class. The extreme case is a [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), one that can be worked out from others. The [house example](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/): area is length times breadth. Naive Bayes multiplies one factor per feature, so evidence about size is counted twice.

```figure
twice
One feature recorded once, then twice under two names.
```

Set the prior to 0.5 for each class, and suppose one feature appears in 80% of spam and 20% of normal mail. Counted once, the numerators are:

- spam: $0.5 \times 0.8 = 0.40$
- normal: $0.5 \times 0.2 = 0.10$

The posterior is $P(\text{spam}) = \frac{0.40}{0.50} = 0.80$.

Now record the same feature a second time under a different name. The product multiplies it in again:

- spam: $0.5 \times 0.8^2 = 0.32$
- normal: $0.5 \times 0.2^2 = 0.02$

The posterior becomes $P(\text{spam}) = \frac{0.32}{0.34} \approx 0.94$.

A copy says nothing new, so the correct posterior stays 0.80. The product gives 0.94. Spam wins both times, but the probability is too confident. When features that agree go together, their shared evidence is counted more than once, which often pushes the posteriors too close to 0 or 1. So the printed probabilities are often overconfident.

The ranking of the classes usually stays right, and classification uses only the ranking: which class is more likely, not by how much.

But not always. The ranking can change when the doubled evidence outweighs something that points the other way, whether that is another feature or the prior.

<details class="answers">
<summary>Deeper: a case where the chosen class changes</summary>

Priors are 0.5. Feature $A$ appears in 80% of spam and 20% of normal mail. Feature $B$ points to normal: it appears in 10% of spam and 60% of normal mail. $A$ and $B$ are conditionally independent given the class. An email arrives with both features.

With $A$ counted once:

- spam: $0.5 \times 0.8 \times 0.1 = 0.04$
- normal: $0.5 \times 0.2 \times 0.6 = 0.06$

Normal wins. That is correct.

With $A$ recorded twice (under two names):

- spam: $0.5 \times 0.8^2 \times 0.1 = 0.032$
- normal: $0.5 \times 0.2^2 \times 0.6 = 0.012$

Spam wins. That is wrong.

</details>

So: the Naive Bayes classifier usually classifies well, but not always.

<details class="answers">
<summary>Deeper: more than two values, more than two classes</summary>

The same reasoning extends. Suppose $K$ classes, $n$ features, and each feature takes $m$ values.

Without the assumption, each class's table has $m^n$ combinations, one of which can be worked out. The prior has $K$ values, one of which can be worked out. The total is:

$$
K(m^n - 1) + (K - 1)
$$

With the assumption, each factor has $m$ values, one of which can be worked out, giving $m - 1$ free numbers per feature per class:

$$
Kn(m - 1) + (K - 1)
$$

Setting $K = 2$ and $m = 2$ gives back the formulas from earlier: $2(2^n - 1) + 1$ and $2n + 1$.

</details>

## Symbols

| Symbol | How to read it |
| --- | --- |
| $Y$ | "Y", the class, 0 or 1 |
| $X_j$ | "X j", feature $j$, 0 or 1 |
| $n$ | "n", how many features |
| $P(Y)$ | "P of Y", the prior |
| $P(X_j \mid Y)$ | "P of X j given Y", one factor |
| $P(X_1, \dots,$ $X_n \mid Y)$ | "P of X 1 to X n given Y", joint distribution of the features in a class |
| $\prod_{j=1}^{n}$ | "product over j from 1 to n", multiply the $n$ factors |
| $2^n$ | "2 to the n", combinations of $n$ yes-or-no features |

## What to remember

- Naive Bayes: Bayes' theorem with the class as hypothesis, the features as evidence, and features assumed conditionally independent given the class. That replaces the joint distribution with one factor $P(X_j \mid Y)$ per feature.
- "Naive": the assumption is seldom true. The classifier often works anyway.
- For yes-or-no features and class: $2(2^n - 1) + 1$ parameters without the assumption, $2n + 1$ with it.
- $2^n$ combinations. One off because each class's table adds to 1. The $+1$ is the prior $P(Y = 1)$.
- The larger gain: the full table has far more cells than there is data. With the assumption, every number is counted over a whole class, or over all the data for the prior.
- The cost: features that go together have their shared evidence counted more than once. The probabilities are often too confident. The chosen class is usually still right.

## Test yourself

1. Five yes-or-no features, yes-or-no class. How many parameters without the assumption, and how many with it?

2. Find the error: "The class takes two values, 0 and 1, so the prior needs two numbers, and the count without the assumption is $2(2^n - 1) + 2$."

3. Two features, each with three values (never, once, often), and a yes-or-no class. Count the parameters both ways.

4. Under the assumption, $P(X_1 = 1 \mid Y = 1) = 0.3$ and $P(X_2 = 1 \mid Y = 1) = 0.6$. Find $P(X_1 = 1, X_2 = 0 \mid Y = 1)$.

5. 20 yes-or-no word features, 1,000 training emails. How many cells are in the full table of one class? At least how many are sure to be empty? How many parameters does Naive Bayes need?

6. Draw the cells for two features from memory: the full tables of both classes and the prior, then the Naive Bayes tables. Mark cells that are worked out as 1 minus the rest. Count both totals.

> **Answers.**
>
> 1. Without: $2(2^5 - 1) + 1$, which is $2 \times 31 + 1 = 63$. With: $2 \times 5 + 1 = 11$.
>
> 2. $P(Y = 0) = 1 - P(Y = 1)$, so the prior adds one number, not two. The correct count is $2(2^n - 1) + 1$.
>
> 3. Without: $3 \times 3 = 9$ combinations, 8 free per class, 16 for both, 1 prior: 17. With: 2 free per feature per class, 4 per class, 8 for both, 1 prior: 9.
>
> 4. $P(X_2 = 0 \mid Y = 1)$ is $1 - 0.6 = 0.4$. The product is $0.3 \times 0.4 = 0.12$.
>
> 5. $2^{20} = 1{,}048{,}576$ cells. Each email of the class fills one cell, so at most 1,000 are filled and at least $1{,}047{,}576$ are empty. Naive Bayes needs $2 \times 20 + 1 = 41$ parameters.
>
> 6. Full: four cells per class, one dashed, so 3 + 3 stored. The prior's pair has one dashed, so 1 stored. Total: 7. Naive Bayes: a pair per feature per class, one of each pair dashed, so 2 + 2 stored. Prior: 1. Total: 5.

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
