---
title: "The Gini index and CART"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A second measure of mixture that uses squares instead of logs, and the CART algorithm that builds two-way trees with it."
---

## Another way to measure mixture

A decision tree picks the split that separates classes the most. To compare candidates, we need a number that says how mixed a group is. [Entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) does this with a logarithm. There is a second measure that does it with squares only: the **Gini index**.

Given a group with $k$ classes, let $p_i$ be the share of class $i$ in the group. The Gini index is

$$
\text{Gini} = 1 - \sum_{i=1}^{k} p_i^2
$$

The sum $\sum p_i^2$ is the chance that two rows picked at random with replacement belong to the same class: a row of class $i$ comes up both times with probability $p_i \times p_i$, and you add that over every class. Subtracting from 1 gives the chance that the two rows have *different* classes. A pure group scores 0 (the two rows always match), and a more mixed group scores higher. Like entropy, low is good.

The Gini index is sometimes called the Gini ratio. That is the same thing. It is not the [gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/), which is a different concept.

### A first example

The [ten-loan data set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/) has 3 defaults (Yes) and 7 non-defaults (No). Its Gini index is

$$
\begin{aligned}
&1 - \left(\tfrac{3}{10}\right)^2
  - \left(\tfrac{7}{10}\right)^2 \\
&= 1 - 0.09 - 0.49 \\
&= 0.42
\end{aligned}
$$

You can check this against the meaning directly. The chance of picking Yes then No is $0.3 \times 0.7 = 0.21$. The chance of No then Yes is also 0.21. Those are the only two ways the rows can differ, so the total is 0.42.

### Extreme values

For a [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) group, every row is the same class, so the Gini index is 0. At the other end, an even split of two classes gives

$$
1 - 0.5^2 - 0.5^2 = 0.5
$$

which is the highest possible for two classes. In general, $k$ classes with equal shares give $1 - 1/k$, the maximum for $k$ classes. For three equal classes that is about 0.667. The Gini index is always below 1.

When there are only two classes and $p$ is the share of one of them, the formula simplifies to $\text{Gini} = 2p(1-p)$.

### Three classes

For a group of 6 rows with class counts (3, 2, 1):

$$
\begin{aligned}
&1 - \tfrac{9 + 4 + 1}{36} = 0.611
\end{aligned}
$$

## Gini index beside entropy

The table below shows both measures for a two-class group at several shares of Yes. Because the curves are symmetric (share 0.7 gives the same values as share 0.3, and so on), only one half is listed.

| Share of Yes | Gini | Entropy |
| --- | --- | --- |
| 0.1 | 0.18 | 0.469 |
| 0.2 | 0.32 | 0.722 |
| 0.3 | 0.42 | 0.881 |
| 0.4 | 0.48 | 0.971 |
| 0.5 | 0.5 | 1 |

```figure
twocurves
Gini index and entropy of a two-class group, against the share of Yes. Both curves are zero at the ends and highest at an even mix. Entropy reads at share 0.3 as 0.881, Gini as 0.42.
```

Both curves start at 0, rise to their peak at an even mix, and fall back to 0. But their peaks differ: 0.5 for the Gini index and 1 for entropy. Because of this, a Gini value and an entropy value are on different scales. You should never compare a split's weighted Gini with another split's weighted entropy. Pick one measure and use it for every candidate.

In practice, the two measures usually choose the same split, though not always. We will see an example of disagreement further down. Since the Gini index has no logarithm, it takes a little less computing and is easier to work through by hand.

## Weighted Gini and gain

The steps are the same ones used for [weighted entropy and information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/). Only the measure changes.

1. Compute the Gini index of the parent (the node before splitting).
2. For each candidate split, compute the Gini index of each of the two resulting groups.
3. Compute the weighted Gini: each group's Gini index times its share of the parent's rows, added together.
4. The gain is the parent's Gini index minus the weighted Gini.
5. The split with the lowest weighted Gini (equivalently, the highest gain) wins. Because the parent is the same for every candidate, lowest weighted and highest gain always agree.

$$
\begin{aligned}
\text{Gini}_{\text{split}} &= \tfrac{n_1}{n}\,\text{Gini}_1 \\
  &\quad + \tfrac{n_2}{n}\,\text{Gini}_2
\end{aligned}
$$

Here $n$ is the number of rows at the node, and $n_1$, $n_2$ are the rows in each group. The gain is never negative. It is 0 when both groups have exactly the parent's class shares.

## CART

**CART** stands for Classification and Regression Trees. It is an algorithm for growing a decision tree, like [ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/), but with two rules of its own:

1. It uses the Gini index (for classification problems).
2. Every split is two-way. A node always produces exactly two branches, never three or more.

The two-way rule applies to every kind of column. A column with two values gives one split. A column with $k$ categories is split into two groups, and [every possible grouping is tried](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/): that is $2^{k-1} - 1$ of them. A numeric column is split at a cut point, and [every cut is tried](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/). Each candidate is a single yes-or-no question. All candidates from all columns compete in one list, and the one with the lowest weighted Gini wins.

ID3 would split a column like Marital Status (Single, Married, Divorced) into three branches at once. CART cannot. It must choose two groups, such as {Married} against {Single, Divorced}.

The Gini index itself does not require two-way splits. That limit belongs to CART.

The name says "regression" because CART also handles numeric targets. When predicting a number instead of a class, a leaf gives the mean of its rows, and splits are chosen by the drop in squared error rather than by the Gini index.

A note on reading problems: "CART" means Gini index with two-way splits. "ID3" means [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/). When no measure is named, the default is information gain.

## Choosing the root for the ten loans

Here is the loan data again (the full version is in [the earlier post on splitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/)):

| Row | Owner, status, income | Default? |
| --- | --- | --- |
| 1 | yes, Single, 125K | No |
| 2 | no, Married, 100K | No |
| 3 | no, Single, 70K | No |
| 4 | yes, Married, 120K | No |
| 5 | no, Divorced, 95K | Yes |
| 6 | no, Single, 60K | No |
| 7 | yes, Divorced, 220K | No |
| 8 | no, Single, 85K | Yes |
| 9 | no, Married, 75K | No |
| 10 | no, Single, 90K | Yes |

The parent has counts (3 Yes, 7 No), so its Gini index is 0.420 as computed above.

### Home Owner

Owners (rows 1, 4, 7) have counts (0, 3). Their Gini index is $1 - 0^2 - 1^2 = 0$: a [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) group. Non-owners (the other seven rows) have counts (3, 4):

$$
\begin{aligned}
&1 - \left(\tfrac{3}{7}\right)^2
  - \left(\tfrac{4}{7}\right)^2 \\
&= 1 - \tfrac{9}{49} - \tfrac{16}{49} \\
&= \tfrac{24}{49} = 0.490
\end{aligned}
$$

The [weighted Gini](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) is

$$
\begin{aligned}
&\tfrac{3}{10} \times 0
  + \tfrac{7}{10} \times 0.490 \\
&= 0.343
\end{aligned}
$$

The gain is $0.420 - 0.343 = 0.077$.

```figure
ownersplit
Ten rows split by Home Owner. Owners: 3 rows, all no-default, Gini 0, weight 3/10. Non-owners: 7 rows, 3 defaults and 4 not, Gini 0.490, weight 7/10. Weighted Gini 0.343.
```

### Marital Status

Because CART splits two ways, the three values of Marital Status give [three groupings](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/): one value alone against the other two.

| Alone | Counts: alone; rest | Wt. Gini |
| --- | --- | --- |
| Married | (0,3); (3,4) | 0.343 |
| Single | (2,3); (1,4) | 0.400 |
| Divorced | (1,1); (2,6) | 0.400 |

{Married} alone has exactly the same counts as Home Owner (three rows with no default against seven rows with three), so the weighted Gini is the same 0.343, with gain 0.077. The rows are not the same ones: rows 2, 4 and 9 are married, and rows 1, 4 and 7 are owners.

For {Single} alone, the two groups have Gini values 0.48 and 0.32. The groups are equal in size (5 and 5), so the weighted Gini is $0.5 \times 0.48 + 0.5 \times 0.32 = 0.400$, and the gain is 0.020.

For {Divorced} alone, the groups give 0.5 and 0.375. Weighted: $0.2 \times 0.5 + 0.8 \times 0.375 = 0.400$, gain 0.020.

The best grouping of Marital Status is {Married} against {Single, Divorced}. Entropy [chose the same one](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).

### Income

For a numeric column, [only cuts where the class changes can be best](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/). That rule holds for the Gini index too. The class-change cuts here are at 80 and 97.5.

At 80, the groups have counts (0, 3) below and (3, 4) above: weighted Gini 0.343, the same as Home Owner.

At 97.5, the groups are (3, 3) below and (0, 4) above. The below group has Gini 0.5, and the above group is pure at 0. The weighted Gini is $\frac{6}{10} \times 0.5 + 0 = 0.300$, and the gain is 0.120.

Here are all nine cuts, so you can verify any of them:

| Cut | Below; above | Wt. Gini |
| --- | --- | --- |
| 65 | (0,1); (3,6) | 0.400 |
| 72.5 | (0,2); (3,5) | 0.375 |
| 80 | (0,3); (3,4) | 0.343 |
| 87.5 | (1,3); (2,4) | 0.417 |
| 92.5 | (2,3); (1,4) | 0.400 |
| **97.5** | **(3,3); (0,4)** | **0.300** |
| 110 | (3,4); (0,3) | 0.343 |
| 122.5 | (3,5); (0,2) | 0.375 |
| 172.5 | (3,6); (0,1) | 0.400 |

A cut below 60 or above 220 would leave one side empty: the weighted Gini would equal the parent's 0.420, and the gain would be 0.

### Which column wins?

Before looking at the answer, try to pick the root yourself from the numbers above.

```figure
ranked
The best income cut, Home Owner, and each marital status alone against the other two, ranked by weighted Gini. Each bar runs from 0 to the parent Gini 0.420, divided into weighted Gini and gain. Income at 97.5 has the smallest weighted portion and the largest gain.
```

Income at 97.5 has the lowest weighted Gini of all candidates: 0.300. It becomes the [root](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).

Home Owner and {Married} against the rest tie at 0.343. If you compared only those two columns you would have a tie at the root, which is why it matters to measure Income as well.

Entropy also chose the cut at 97.5, with an [information gain of 0.281](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).

## Growing the rest of the tree

The right branch (income 97.5 and above) holds rows 1, 2, 4, and 7, with counts (0, 4): a pure No leaf.

The left branch (below 97.5) holds rows 3, 5, 6, 8, 9, and 10, with counts (3, 3) and Gini 0.5. It is mixed, so we keep splitting.

From here, [only these six rows matter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/). Weights are computed out of 6, not 10.

Home Owner cannot split these rows: all six borrowers are non-owners.

| Question | Counts | Wt. Gini |
| --- | --- | --- |
| Income below 80 | (0,3); (3,0) | 0 |
| Married | (0,1); (3,2) | 0.400 |
| Divorced | (1,0); (2,3) | 0.400 |
| Single | (2,2); (1,1) | 0.500 |

For {Married} alone: $\frac{1}{6} \times 0 + \frac{5}{6} \times 0.48 = 0.400$.

Income below 80 gives two pure groups, so its weighted Gini is 0 and the gain is 0.5, the full Gini of this node. That is the winner.

Below 80 (rows 3, 6, 9): leaf No. From 80 up to 97.5 (rows 5, 8, 10): leaf Yes.

```figure
band
The finished CART tree and the ten incomes in order. Two questions lead to three leaves. The shaded region between 80 and 97.5 marks the Yes leaf: defaults fall inside it.
```

The tree has two questions and three leaves, and classifies all 10 training rows correctly.

Notice that Income is asked twice on the same path, with different cut points. This is allowed: the rows that reach the second node still differ in income, so a second cut can separate them further. The same thing can happen with a category column of three or more values split into groups: a group can be divided again lower down. A two-valued column, though, cannot appear again on the same path, because one branch would be empty.

The two income cuts create a band from 80K to 97.5K. Inside the band, the tree predicts default; outside, it predicts no default. A single cut on a number line can only separate left from right. It takes two cuts to carve out a region in the middle.

Getting [10 of 10 on ten training rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/) says nothing about new loans. CART as published grows a large tree first, then prunes it back using [cost-complexity pruning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/).

## A shortcut for two classes

When there are only two classes (call them $a$ Yes and $b$ No in a group of $n = a + b$), the Gini index of that group is $2ab/n^2$. For a split of $N$ rows into two groups:

$$
\text{Gini}_{\text{split}}
  = \tfrac{2}{N}\!\left(
    \tfrac{a_1 b_1}{n_1}
    + \tfrac{a_2 b_2}{n_2}
  \right)
$$

A pure group contributes 0 to the sum, so you can skip it.

For Home Owner: $\frac{2}{10}\left(0 + \frac{12}{7}\right) = 0.343$. For Income at 97.5: $\frac{2}{10}\left(\frac{9}{6} + 0\right) = 0.300$. Same answers, fewer steps. This shortcut works only for two classes.

## In Java

```java
static double gini(int... counts) {
  int total = 0;
  for (int n : counts) total += n;
  double sum = 0;
  for (int n : counts) {
    double p = (double) n / total;
    sum += p * p;
  }
  return 1 - sum;
}
```

`gini(3, 7)` returns 0.42000000000000004, `gini(3, 3)` returns 0.5, and `gini(0, 3)` returns 0.0. Unlike entropy, there is no need to guard against a zero count, because there is no logarithm. The method does need at least one row.

To use this with the [`weighted`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) and [`bestCut`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/) methods from earlier posts, call `gini` in place of `entropy`. With that change, `bestCut` gives 97.5 on the incomes.

scikit-learn's `DecisionTreeClassifier` uses the Gini index by default and always splits two ways, like CART. It takes numbers only, so category columns must be turned into number columns first. On these ten loans it produces the same tree, with cuts at 97.5 and 80.

## Deeper

<details class="answers">
<summary>Deeper: when the two measures disagree</summary>

Consider a node with counts (5, 3) and two candidate splits:

| Split | Wt. Gini | Wt. entropy |
| --- | --- | --- |
| (1,2); (4,1) | **0.367** | 0.796 |
| (2,0); (3,3) | 0.375 | **0.750** |

The Gini index prefers the first split (lower weighted Gini). Entropy prefers the second, which has a pure group. Entropy rises faster near purity, so it rewards a pure group more. The differences are small. Neither answer is right or wrong. What matters is to name your measure and use it consistently.

</details>

<details class="answers">
<summary>Deeper: the tennis days under CART</summary>

The [tennis data set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) has 14 days, 9 played (Yes) and 5 not. The parent Gini index is $1 - \frac{81 + 25}{196} = 0.459$. Under two-way CART rules, every question is yes-or-no:

| Question | Counts | Wt. Gini |
| --- | --- | --- |
| Overcast? | (4,0); (5,5) | 0.357 |
| Humidity High? | (3,4); (6,1) | 0.367 |
| Sunny? | (2,3); (7,2) | 0.394 |
| Wind Strong? | (3,3); (6,2) | 0.429 |
| Hot? | (2,2); (7,3) | 0.443 |
| Cool? | (3,1); (6,4) | 0.450 |
| Rain? | (3,2); (6,3) | 0.457 |
| Mild? | (4,2); (5,3) | 0.458 |

Overcast? wins, with gain 0.102. ID3 also starts with Outlook, but gives three branches (Sunny, Overcast, Rain). CART puts Sunny and Rain together on one side. The next node takes the ten non-Overcast days, with counts (5, 5) and Gini 0.5. There, Humidity High? gives groups (1, 4) and (4, 1), with weighted Gini 0.320, the best at that node. Outlook can appear again lower in the tree, to separate Sunny days from Rain days.

</details>

<details class="answers">
<summary>Deeper: fewer groupings for two classes</summary>

When the target has only two classes, order the categories by their share of Yes. The lowest weighted Gini is always reached by a cut somewhere in that order, and the same is true of entropy. This means you need only $k - 1$ cuts instead of $2^{k-1} - 1$ groupings. For Marital Status the Yes-shares are: Married 0, Single 0.4, Divorced 0.5. The two possible cuts are {Married} alone and {Divorced} alone, so {Single} alone did not need measuring. With three or more classes there is no single share to order by, and ordering by the share of one class can miss the best grouping.

</details>

<details class="answers">
<summary>Deeper: CART when the target is a number</summary>

Suppose four rows have $x = 1, 2, 3, 4$ and targets 10, 12, 30, 32. With one leaf, the prediction is the mean, 21, and the squared errors add to $121 + 81 + 81 + 121 = 404$. Cut at 2.5 and the two leaves predict 11 and 31. The squared errors are now $2 + 2 = 4$, a drop of 400. The other two cuts, 1.5 and 3.5, each leave more than 200, so CART takes 2.5.

</details>

<details class="answers">
<summary>Deeper: how CART prunes the loan tree</summary>

Cost-complexity pruning scores a tree as its training error plus $\alpha$ (a price, 0 or more) times its number of leaves. The full loan tree has error 0 and three leaves, so it scores $3\alpha$. A single No leaf gets 3 of 10 wrong, so it scores $0.3 + \alpha$. Stopping after the first question also gets 3 of 10 wrong but has two leaves, so it scores $0.3 + 2\alpha$ and never beats the single leaf.

The full tree and the single leaf are equal when $2\alpha = 0.3$, that is at $\alpha = 0.15$. Below that price the full tree is kept, and above it only the single leaf is left. The value of $\alpha$ is chosen on rows that were not used to grow the tree. scikit-learn puts the leaves' weighted Gini in place of the training error, so there the change comes at 0.21.

</details>

## Symbols

| Symbol | How to read it |
| --- | --- |
| $p_i$ | "p i": share of class $i$ in a group |
| $\sum$ | "sum": add over all classes |
| $k$ | "k": number of classes in the Gini formula, or number of categories in $2^{k-1} - 1$ |
| $n$, $n_1$, $n_2$ | "n, n one, n two": rows at the node, and in its two groups ($N$ for the node in the two-class shortcut) |
| $\alpha$ | "alpha": price per leaf in cost-complexity pruning |
| $a$, $b$ | "a, b": Yes rows and No rows in one group |

## What to remember

The Gini index is $1 - \sum p_i^2$: the chance that two rows picked with replacement belong to different classes. It is 0 for a pure group and 0.5 for an even two-class mix. Low is good.

To compare splits, weight each group's Gini by its share of the parent's rows, then subtract from the parent's Gini to get the gain. CART uses the Gini index with two-way splits, trying every grouping of categories and every cut on numbers. A numeric column can be split again at a different cut lower in the tree.

## Test yourself

1. What is the Gini index of (6, 2), (5, 5), (0, 4), and of three equal classes (2, 2, 2)?
2. A node with counts (12, 8) is split into (9, 1) and (3, 7). What is the weighted Gini and the gain?
3. Build the whole CART tree by hand for this data. Yes means the parcel came late.

| Carrier | Fragile, km | Late? |
| --- | --- | --- |
| B | no, 3 | No |
| A | yes, 4 | No |
| C | yes, 7 | Yes |
| C | no, 10 | Yes |
| B | no, 11 | No |
| A | yes, 13 | No |
| A | yes, 14 | Yes |
| C | no, 15 | Yes |

4. A column has 4 categories. How many branches does ID3 give? How many candidate two-way splits does CART try?
5. A question says only "find the best root" and names no measure. Which measure do you use? What if it says "CART"?
6. One split has weighted Gini 0.35, another has weighted entropy 0.60. Which is better?
7. From last week: what is the [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) of (3, 3), and its Gini index?
8. Draw the loan tree and the income line with its band from memory.

> **Answers.**
>
> 1. $1 - (6/8)^2 - (2/8)^2 = 0.375$. $1 - 0.5^2 - 0.5^2 = 0.5$. $1 - 0 - 1 = 0$. $1 - 3 \times (1/3)^2 = 0.667$.
>
> 2. Parent: $1 - (12/20)^2 - (8/20)^2 = 0.48$. Group 1: $1 - (9/10)^2 - (1/10)^2 = 0.18$. Group 2: $1 - (3/10)^2 - (7/10)^2 = 0.42$. Weighted: $\frac{10}{20} \times 0.18 + \frac{10}{20} \times 0.42 = 0.30$. Gain: $0.48 - 0.30 = 0.18$.
>
> 3. Parent (4, 4), Gini 0.5. Candidates: 3 groupings of Carrier, 1 split of Fragile, and km cuts where the class changes: 5.5, 10.5, 13.5.
>
> | Question | Counts | Wt. Gini |
> | --- | --- | --- |
> | Carrier C? | (3,0); (1,4) | **0.200** |
> | Carrier B? | (0,2); (4,2) | 0.333 |
> | Carrier A? | (1,2); (3,2) | 0.467 |
> | Fragile? | (2,2); (2,2) | 0.500 |
> | km below 5.5 | (0,2); (4,2) | 0.333 |
> | km below 10.5 | (2,2); (2,2) | 0.500 |
> | km below 13.5 | (2,4); (2,0) | 0.333 |
>
> Root: Carrier C? gain 0.3. The C side: leaf Late (3 rows). The A-or-B side: 5 rows, counts (1, 4), Gini 0.32. Those five rows sorted by km: 3 No, 4 No, 11 No, 13 No, 14 Yes. The cut at 13.5 gives two pure groups, weighted Gini 0, gain 0.32. Tree: Carrier C? yes: Late. No: km below 13.5? yes: Not Late. No: Late. Classifies 8 of 8. The last leaf rests on a single row: weak evidence.
>
> 4. ID3: 4 branches. CART: $2^{4-1} - 1 = 7$ candidate splits.
>
> 5. Information gain (the default). If the question says CART: Gini index with two-way splits.
>
> 6. You cannot tell. The two measures are on different scales. Use one measure for both splits to compare them.
>
> 7. Entropy of (3, 3) is 1. Gini of (3, 3) is 0.5. Both are the highest possible value for two classes.
>
> 8. Below 97.5? No: leaf No (4 rows). Yes: below 80? Yes: leaf No (3 rows). No: leaf Yes (3 rows). The band from 80 to 97.5 on the income line is the Yes (default) region.

## Figures

```html figure=twocurves
<svg viewBox="0 0 300 240" role="img" aria-label="Entropy and the Gini index of a two-class group against the share of Yes. Both are arches, 0 at shares 0 and 1. Entropy peaks at 1 and Gini at 0.5, both at share 0.5. At share 0.3, entropy is 0.881 and Gini is 0.42.">
  <style>.twocurves-h { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 5 3; } .twocurves-g { fill: none; stroke: var(--accent); stroke-width: 2; } .twocurves-at { stroke: var(--muted); stroke-dasharray: 2 3; } .twocurves-dot { fill: var(--accent); } .twocurves-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 2; }</style>
  <line class="fig-line" x1="40" y1="196" x2="280" y2="196"/>
  <line class="fig-line" x1="40" y1="37" x2="40" y2="196"/>
  <text class="fig-note" x="32" y="200" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="125" text-anchor="end">0.5</text>
  <text class="fig-note" x="32" y="50" text-anchor="end">1</text>
  <text class="fig-note" x="40" y="214" text-anchor="middle">0</text>
  <text class="fig-note" x="100" y="214" text-anchor="middle">0.25</text>
  <text class="fig-note" x="160" y="214" text-anchor="middle">0.5</text>
  <text class="fig-note" x="220" y="214" text-anchor="middle">0.75</text>
  <text class="fig-note" x="280" y="214" text-anchor="middle">1</text>
  <path class="twocurves-h" d="M40 196 L40.5 192.9 L41.2 189.2 L42.4 183.9 L44 177.7 L48 164.4 L52 153 L56 143 L60 133.9 L64 125.7 L68 118 L72 111 L76 104.5 L80 98.5 L84 92.9 L88 87.7 L92 82.9 L96 78.4 L100 74.3 L104 70.5 L108 67 L112 63.8 L116 60.9 L120 58.3 L124 55.9 L128 53.8 L132 51.9 L136 50.4 L140 49 L144 47.9 L148 47.1 L152 46.5 L156 46.1 L160 46 L164 46.1 L168 46.5 L172 47.1 L176 47.9 L180 49 L184 50.4 L188 51.9 L192 53.8 L196 55.9 L200 58.3 L204 60.9 L208 63.8 L212 67 L216 70.5 L220 74.3 L224 78.4 L228 82.9 L232 87.7 L236 92.9 L240 98.5 L244 104.5 L248 111 L252 118 L256 125.7 L260 133.9 L264 143 L268 153 L272 164.4 L276 177.7 L277.6 183.9 L278.8 189.2 L279.5 192.9 L280 196"/>
  <path class="twocurves-g" d="M40 196 L40.5 195.4 L41.2 194.5 L42.4 193 L44 191.1 L48 186.3 L52 181.8 L56 177.3 L60 173.1 L64 169 L68 165.1 L72 161.3 L76 157.8 L80 154.3 L84 151.1 L88 148 L92 145.1 L96 142.3 L100 139.8 L104 137.3 L108 135.1 L112 133 L116 131.1 L120 129.3 L124 127.8 L128 126.3 L132 125.1 L136 124 L140 123.1 L144 122.3 L148 121.7 L152 121.3 L156 121.1 L160 121 L164 121.1 L168 121.3 L172 121.8 L176 122.3 L180 123.1 L184 124 L188 125.1 L192 126.3 L196 127.8 L200 129.3 L204 131.1 L208 133 L212 135.1 L216 137.3 L220 139.8 L224 142.3 L228 145.1 L232 148 L236 151.1 L240 154.3 L244 157.8 L248 161.3 L252 165.1 L256 169 L260 173.1 L264 177.3 L268 181.8 L272 186.3 L276 191.1 L277.6 193 L278.8 194.5 L279.5 195.4 L280 196"/>
  <line class="twocurves-at" x1="112" y1="63.8" x2="112" y2="196"/>
  <circle class="twocurves-ring" cx="112" cy="63.8" r="4"/>
  <circle class="twocurves-dot" cx="112" cy="133" r="4"/>
  <text class="fig-note" x="102" y="59.8" text-anchor="end">0.881</text>
  <text class="fig-text" x="121" y="149" text-anchor="start">0.42</text>
  <text class="fig-note" x="160" y="36" text-anchor="middle">entropy</text>
  <text class="fig-text" x="160" y="113" text-anchor="middle">Gini index</text>
  <text class="fig-note" x="160" y="232" text-anchor="middle">share of Yes</text>
</svg>
```

```html figure=ownersplit
<svg viewBox="0 0 300 252" role="img" aria-label="Ten rows, 3 default and 7 not, Gini 0.42, split by Home Owner. Owners: 3 rows, none default, Gini 0, weight 3/10. Others: 7 rows, 3 default and 4 not, Gini 0.490, weight 7/10. Weighted Gini 0.343.">
  <style>.ownersplit-yes { fill: var(--accent); stroke: var(--accent); } .ownersplit-no { fill: var(--bg); stroke: var(--fg); }</style>
  <line class="fig-line" x1="150" y1="64" x2="66" y2="122"/>
  <line class="fig-line" x1="150" y1="64" x2="222" y2="122"/>
  <rect class="fig-box" x="80" y="28" width="140" height="36" rx="3"/>
  <text class="fig-note" x="150" y="18" text-anchor="middle">all ten rows</text>
  <path class="ownersplit-yes" d="M91.5 41 l5 9 h-10 z"/>
  <path class="ownersplit-yes" d="M104.5 41 l5 9 h-10 z"/>
  <path class="ownersplit-yes" d="M117.5 41 l5 9 h-10 z"/>
  <rect class="ownersplit-no" x="126.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="139.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="152.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="165.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="178.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="191.5" y="42" width="8" height="8"/>
  <rect class="ownersplit-no" x="204.5" y="42" width="8" height="8"/>
  <text class="fig-text" x="228" y="50" text-anchor="start">0.42</text>
  <text class="fig-note" x="96" y="90" text-anchor="end">owner: yes</text>
  <text class="fig-note" x="200" y="90" text-anchor="start">owner: no</text>
  <rect class="fig-box" x="36" y="122" width="60" height="36" rx="3"/>
  <rect class="fig-box" x="167" y="122" width="110" height="36" rx="3"/>
  <rect class="ownersplit-no" x="49" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="62" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="75" y="136" width="8" height="8"/>
  <path class="ownersplit-yes" d="M183 135 l5 9 h-10 z"/>
  <path class="ownersplit-yes" d="M196 135 l5 9 h-10 z"/>
  <path class="ownersplit-yes" d="M209 135 l5 9 h-10 z"/>
  <rect class="ownersplit-no" x="218" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="231" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="244" y="136" width="8" height="8"/>
  <rect class="ownersplit-no" x="257" y="136" width="8" height="8"/>
  <text class="fig-text" x="66" y="176" text-anchor="middle">Gini 0</text>
  <text class="fig-text" x="222" y="176" text-anchor="middle">Gini 0.490</text>
  <text class="fig-note" x="66" y="192" text-anchor="middle">weight 3/10</text>
  <text class="fig-note" x="222" y="192" text-anchor="middle">weight 7/10</text>
  <text class="fig-text" x="150" y="220" text-anchor="middle">weighted Gini 0.343</text>
  <path class="ownersplit-yes" d="M74 234 l5 9 h-10 z"/>
  <text class="fig-note" x="84" y="243" text-anchor="start">default</text>
  <rect class="ownersplit-no" x="146" y="235" width="8" height="8"/>
  <text class="fig-note" x="160" y="243" text-anchor="start">no default</text>
</svg>
```

```html figure=ranked
<svg viewBox="0 0 300 216" role="img" aria-label="Five bars of the same length, 0.420, each cut into weighted Gini and gain. Income at 97.5: 0.300 and 0.120. Home Owner: 0.343 and 0.077. Married alone: 0.343 and 0.077. Single alone: 0.400 and 0.020. Divorced alone: 0.400 and 0.020.">
  <style>.ranked-rest { fill: var(--surface); } .ranked-edge { fill: none; stroke: var(--muted); } .ranked-part { fill: var(--muted); } .ranked-top { fill: var(--accent); }</style>
  <text class="fig-note" x="100" y="18" text-anchor="start">still mixed</text>
  <text class="fig-text" x="292" y="18" text-anchor="end">gain</text>
  <text class="fig-text" x="82" y="45" text-anchor="end">Income 97.5</text>
  <rect class="ranked-rest" x="88" y="30" width="120" height="22" rx="0" data-value="0.3000" data-dim="w"/>
  <rect class="ranked-top" x="208" y="30" width="48" height="22" rx="0" data-value="0.1200" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="30" width="168" height="22" rx="0"/>
  <text class="fig-text" x="96" y="45" text-anchor="start">0.300</text>
  <text class="fig-text" x="294" y="45" text-anchor="end">0.120</text>
  <text class="fig-note" x="82" y="75" text-anchor="end">Home Owner</text>
  <rect class="ranked-rest" x="88" y="60" width="137.1" height="22" rx="0" data-value="0.3429" data-dim="w"/>
  <rect class="ranked-part" x="225.1" y="60" width="30.9" height="22" rx="0" data-value="0.0771" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="60" width="168" height="22" rx="0"/>
  <text class="fig-note" x="96" y="75" text-anchor="start">0.343</text>
  <text class="fig-note" x="294" y="75" text-anchor="end">0.077</text>
  <text class="fig-note" x="82" y="105" text-anchor="end">Married</text>
  <rect class="ranked-rest" x="88" y="90" width="137.1" height="22" rx="0" data-value="0.3429" data-dim="w"/>
  <rect class="ranked-part" x="225.1" y="90" width="30.9" height="22" rx="0" data-value="0.0771" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="90" width="168" height="22" rx="0"/>
  <text class="fig-note" x="96" y="105" text-anchor="start">0.343</text>
  <text class="fig-note" x="294" y="105" text-anchor="end">0.077</text>
  <text class="fig-note" x="82" y="135" text-anchor="end">Single</text>
  <rect class="ranked-rest" x="88" y="120" width="160" height="22" rx="0" data-value="0.4000" data-dim="w"/>
  <rect class="ranked-part" x="248" y="120" width="8" height="22" rx="0" data-value="0.0200" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="120" width="168" height="22" rx="0"/>
  <text class="fig-note" x="96" y="135" text-anchor="start">0.400</text>
  <text class="fig-note" x="294" y="135" text-anchor="end">0.020</text>
  <text class="fig-note" x="82" y="165" text-anchor="end">Divorced</text>
  <rect class="ranked-rest" x="88" y="150" width="160" height="22" rx="0" data-value="0.4000" data-dim="w"/>
  <rect class="ranked-part" x="248" y="150" width="8" height="22" rx="0" data-value="0.0200" data-dim="w"/>
  <rect class="ranked-edge" x="88" y="150" width="168" height="22" rx="0"/>
  <text class="fig-note" x="96" y="165" text-anchor="start">0.400</text>
  <text class="fig-note" x="294" y="165" text-anchor="end">0.020</text>
  <line class="fig-line" x1="88" y1="188" x2="256" y2="188"/>
  <line class="fig-line" x1="88" y1="183" x2="88" y2="193"/>
  <line class="fig-line" x1="256" y1="183" x2="256" y2="193"/>
  <text class="fig-note" x="172" y="206" text-anchor="middle">0.420 before any split</text>
</svg>
```

```html figure=band
<svg viewBox="0 0 300 330" role="img" aria-label="The finished CART tree. First question: income below 97.5? No leads to the leaf No, 4 rows. Yes leads to: income below 80? Yes gives the leaf No, 3 rows. No gives the leaf Yes, 3 rows. Below the tree, the ten incomes in order, with the band from 80 to 97.5 shaded: it holds 85, 90 and 95, the three defaults.">
  <style>.band-yes { fill: var(--accent); stroke: var(--accent); } .band-no { fill: var(--bg); stroke: var(--fg); } .band-hot { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .band-cut { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <line class="fig-line" x1="180" y1="32" x2="96" y2="82"/>
  <line class="fig-line" x1="180" y1="32" x2="256" y2="82"/>
  <line class="fig-line" x1="96" y1="106" x2="48" y2="152"/>
  <line class="fig-line" x1="96" y1="106" x2="146" y2="152"/>
  <rect class="fig-box" x="112.6" y="8" width="134.8" height="24" rx="3"/>
  <text class="fig-text" x="180" y="24" text-anchor="middle">Income below 97.5?</text>
  <rect class="fig-box" x="35.2" y="82" width="121.6" height="24" rx="3"/>
  <text class="fig-text" x="96" y="98" text-anchor="middle">Income below 80?</text>
  <rect class="fig-box" x="232" y="82" width="48" height="24" rx="12"/>
  <text class="fig-text" x="256" y="98" text-anchor="middle">No</text>
  <rect class="fig-box" x="24" y="152" width="48" height="24" rx="12"/>
  <text class="fig-text" x="48" y="168" text-anchor="middle">No</text>
  <rect class="band-hot" x="122" y="152" width="48" height="24" rx="12"/>
  <text class="fig-text" x="146" y="168" text-anchor="middle">Yes</text>
  <text class="fig-note" x="128" y="54" text-anchor="end">yes</text>
  <text class="fig-note" x="230" y="54" text-anchor="start">no</text>
  <text class="fig-note" x="62" y="130" text-anchor="end">yes</text>
  <text class="fig-note" x="132" y="130" text-anchor="start">no</text>
  <text class="fig-note" x="256" y="122" text-anchor="middle">4 rows</text>
  <text class="fig-note" x="48" y="192" text-anchor="middle">3 rows</text>
  <text class="fig-note" x="146" y="192" text-anchor="middle">3 rows</text>
  <rect class="band-hot" x="95" y="216" width="78" height="40" rx="0"/>
  <line class="fig-line" x1="14" y1="236" x2="280" y2="236"/>
  <line class="band-cut" x1="95" y1="212" x2="95" y2="260"/>
  <line class="band-cut" x1="173" y1="212" x2="173" y2="260"/>
  <rect class="band-no" x="26" y="232" width="8" height="8"/>
  <text class="fig-note" x="30" y="284" text-anchor="middle">60</text>
  <rect class="band-no" x="52" y="232" width="8" height="8"/>
  <text class="fig-note" x="56" y="298" text-anchor="middle">70</text>
  <rect class="band-no" x="78" y="232" width="8" height="8"/>
  <text class="fig-note" x="82" y="284" text-anchor="middle">75</text>
  <path class="band-yes" d="M108 231 l5 9 h-10 z"/>
  <text class="fig-note" x="108" y="298" text-anchor="middle">85</text>
  <path class="band-yes" d="M134 231 l5 9 h-10 z"/>
  <text class="fig-note" x="134" y="284" text-anchor="middle">90</text>
  <path class="band-yes" d="M160 231 l5 9 h-10 z"/>
  <text class="fig-note" x="160" y="298" text-anchor="middle">95</text>
  <rect class="band-no" x="182" y="232" width="8" height="8"/>
  <text class="fig-note" x="186" y="284" text-anchor="middle">100</text>
  <rect class="band-no" x="208" y="232" width="8" height="8"/>
  <text class="fig-note" x="212" y="298" text-anchor="middle">120</text>
  <rect class="band-no" x="234" y="232" width="8" height="8"/>
  <text class="fig-note" x="238" y="284" text-anchor="middle">125</text>
  <rect class="band-no" x="260" y="232" width="8" height="8"/>
  <text class="fig-note" x="264" y="298" text-anchor="middle">220</text>
  <text class="fig-text" x="90" y="226" text-anchor="end">80</text>
  <text class="fig-text" x="178" y="226" text-anchor="start">97.5</text>
  <path class="band-yes" d="M74 312 l5 9 h-10 z"/>
  <text class="fig-note" x="84" y="321" text-anchor="start">default</text>
  <rect class="band-no" x="146" y="313" width="8" height="8"/>
  <text class="fig-note" x="160" y="321" text-anchor="start">no default</text>
</svg>
```
