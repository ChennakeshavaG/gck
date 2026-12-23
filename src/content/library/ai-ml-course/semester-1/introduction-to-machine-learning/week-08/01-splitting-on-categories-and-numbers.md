---
title: "Splitting on many categories and on numbers"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How a decision tree handles columns with more than two categories and columns of numbers, with worked examples on the ten-loan data set."
---

So far the columns we have split on had two or three categories, with one branch per value. [ID3 as defined](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) handles only columns of categories, with one branch for each. Two problems appear as soon as a real table shows up: a column of categories might have many values, and a column of numbers might have a different value in every row. This post works through both.

## The ten loans again

Here is the [loan data set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) we have been using, written out in full. The target is "Defaulted?", with 3 Yes and 7 No.

| Row | Owner, status, income | Defaulted? |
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

Home Owner has two values. There is only one way to split a binary column.

Marital Status has three categories. We could give each its own branch, or we could combine two of them and make a two-way split. Which categories go together, and why?

Annual Income is a number, and the ten rows have ten different values. One branch per value would give ten [leaves](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) of one row each, every one [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) and useless for a new income such as 82K.

The [earlier loan tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) already handled both situations: Single and Divorced shared one branch, and income was [cut at 80K](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/). But those choices were simply given. This post is about where they come from.

Every calculation below needs the parent [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/), so we compute it once. The [root](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) has 3 Yes and 7 No:

$$
\begin{aligned}
H(3, 7) &= -\tfrac{3}{10} \log_2 \tfrac{3}{10} \\
  &\quad - \tfrac{7}{10} \log_2 \tfrac{7}{10} \\
  &= 0.521 + 0.360 \\
  &= 0.881
\end{aligned}
$$

## Many categories

### Multi-way and binary splits

A **multi-way split** gives one branch per category. For Marital Status that means three branches: Single, Married, Divorced. Every category is kept apart, but the tree gets more nodes and leaves, and each branch holds fewer rows.

A **binary split** puts the categories into two groups. With three categories there are exactly 3 groupings:

- {Married} against {Single, Divorced}
- {Single} against {Married, Divorced}
- {Divorced} against {Single, Married}

Why 3? Each category goes to the left group or the right group, giving $2^3 = 8$ assignments. Swapping left and right gives the same split, so we halve that to 4. One of those assignments puts every category on the same side, leaving the other side empty, so we subtract 1. That gives $2^{k-1} - 1$ groupings for $k$ categories. For $k = 3$: 3. For $k = 4$: 7. For $k = 10$: 511. The count grows fast.

A grouping can be chosen in two ways. First, by meaning: someone who knows the field might say "Single and Divorced both mean the person does not live with a spouse". That needs domain knowledge, and another expert might group differently. Second, by measuring every grouping with [weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) and picking the best.

### Categories with an order

Some categories have a natural order. Shirt sizes Small, Medium, Large, Extra Large are [ordinal](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/): one size is larger than another. When an order exists, the groups should respect it. A cut runs along the line of sizes, so {Small, Medium} against {Large, Extra Large} is fine, and {Small} against {Medium, Large, Extra Large} is fine. But {Small, Large} against {Medium, Extra Large} is not allowed, because Medium lies between Small and Large. "Small or large but not medium" is seldom a sensible question.

Four sizes in order give 3 possible cuts, instead of the 7 unordered groupings. In general, $k$ ordered categories give $k - 1$ cuts.

Marital Status has no order (it is [nominal](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)), so all 3 groupings are candidates.

### Measuring the groupings

Before looking at the numbers, try to predict: the three categories have these counts (Yes, No): Married (0, 3), Single (2, 3), Divorced (1, 1). If you had to put one category alone on its own branch, which one would give the lowest weighted entropy?

```figure
groupings
Three groupings of Marital Status into two groups, with the counts and weighted entropy of each. The best grouping is shaded.
```

**{Married} against {Single, Divorced}.** The Married group holds rows 2, 4, 9: counts (0, 3), entropy 0. The combined group holds rows 1, 3, 5, 6, 7, 8, 10: counts (3, 4), entropy 0.985.

$$
\begin{aligned}
&\tfrac{3}{10} \times 0
  + \tfrac{7}{10} \times 0.985 \\
&= 0.690
\end{aligned}
$$

The [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) is $0.881 - 0.690 = 0.192$. (That 0.192 comes from the unrounded entropies; the rounded values give 0.191.)

**{Single} against {Married, Divorced}.** Single: (2, 3), entropy 0.971. Married and Divorced together: (1, 4), entropy 0.722.

$$
\begin{aligned}
&\tfrac{5}{10} \times 0.971
  + \tfrac{5}{10} \times 0.722 \\
&= 0.846
\end{aligned}
$$

**{Divorced} against {Single, Married}.** Divorced: (1, 1), entropy 1. Single and Married together: (2, 6), entropy 0.811.

$$
\begin{aligned}
&\tfrac{2}{10} \times 1
  + \tfrac{8}{10} \times 0.811 \\
&= 0.849
\end{aligned}
$$

| Alone in its group | Weighted entropy | Gain |
|----|----|----|
| Married | 0.690 | 0.192 |
| Single | 0.846 | 0.035 |
| Divorced | 0.849 | 0.032 |

The best binary split is {Married} against {Single, Divorced}. The numbers agree with the grouping by meaning: Married is the only category whose rows are all one class (pure), so separating it out does the most good.

### Multi-way compared with two-way

The [three-branch split on Marital Status](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) has weighted entropy 0.685 and gain 0.196, a little better than the best binary grouping. That is no surprise: dividing a group further never raises weighted entropy, on any table. So a multi-way split never has a lower gain than a grouping of the same categories. But that is not proof it is a better question. Gain [leans towards columns with many values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/); [gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/), covered later this week, is meant to correct for that.

Which style of split is used depends on the algorithm. [CART always makes a binary split. ID3 and C4.5 give one branch per category.](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/)

## Splitting on a number

### The idea: a threshold

The idea is simple: turn the number into a yes-or-no column, and then everything we already know still works. Given a column $A$ and a **threshold** (or cut) $c$:

$$
A_c = \begin{cases}
\text{true} & \text{if } A < c \\
\text{false} & \text{otherwise}
\end{cases}
$$

For Income with $c = 80$: 60, 70, 75 are true (below 80); the seven others are false. True and false may be swapped, or $\le$ used in place of $<$, with the same groups as long as no row lies exactly on the cut. A new income of exactly 80K would go to the false side under $<$.

The threshold is also written $T$ or $\tau$ ("tau").

We have met a threshold before: [one feature and a threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), where every threshold was tried and the one with the [fewest mistakes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) was kept. Here the goal is different: lowest weighted entropy.

```figure
tenniscuts
The tennis decision tree when humidity and wind speed are numbers instead of categories. Same shape, with threshold questions at the inner nodes.
```

The [tennis tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) keeps its shape when humidity and wind speed are measured as numbers instead of High/Normal and Strong/Weak. Humidity above 75% leads to No, otherwise Yes. Wind above 20 leads to No, otherwise Yes.

### Where does the cut come from?

There are three sources:

1. **A person who knows the field** picks a value: "80K is a reasonable boundary."

2. **[Bins](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) made beforehand** turn the numbers into categories before the tree is built. For example, income below 10K, 10K to 25K, 25K to 50K, 50K to 80K, above 80K. Or ages as infants, kids, teens, middle-aged, seniors. Each bin becomes one branch in a multi-way split. The bins must not overlap: 11 to 15 then 16 to 20 is fine, but 11 to 15 then 15 to 20 is not, because a value of 15 would fit in two bins.

   A quick clarification: does [binning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) throw a value away, while bucketing keeps it? No. Binning, bucketing, and discretizing are one thing with three names. Each value is replaced by its group. No row is removed, but the detail inside a bin is lost.

3. **The rows themselves**, measured by entropy. That is what the rest of this post covers.

## Cutting where the class changes

Consider six days with a temperature and whether anyone played:

| Temperature | Played? |
|---|---|
| 40 | No |
| 48 | No |
| 60 | Yes |
| 72 | Yes |
| 80 | Yes |
| 90 | No |

Before reading on, look at that column: where would you cut?

The procedure has three steps. First, sort by the number (the table is already sorted). Second, find neighbours whose classes differ. Third, place a candidate cut halfway between each such pair.

Between 48 (No) and 60 (Yes) the class changes. The cut is $c_1 = (48 + 60)/2 = 54$. Between 80 (Yes) and 90 (No) it changes again: $c_2 = (80 + 90)/2 = 85$.

Why halfway? Any cut strictly above 48 and up to 60 produces the same two groups from these rows. The midpoint is a fair guess for new rows, sitting as far from both known values as possible.

The parent counts are (3, 3), entropy 1.

```figure
tempcuts
The six temperatures shown three times: once with both cuts, once with only the cut at 54, and once with only the cut at 85, with the counts and weighted entropy of each.
```

**Both cuts together (a three-way split).** Below 54: (0, 2). From 54 up to 85: (3, 0). 85 and above: (0, 1). All three parts are pure. Weighted entropy is 0, gain is 1.

**One cut at 54 (binary).** Left: (0, 2). Right: (3, 1).

$$
\begin{aligned}
&\tfrac{2}{6} \times 0
  + \tfrac{4}{6} \times 0.811 \\
&= 0.541
\end{aligned}
$$

Gain is $1 - 0.541 = 0.459$.

**One cut at 85 (binary).** Left: (3, 2). Right: (0, 1).

$$
\begin{aligned}
&\tfrac{5}{6} \times 0.971
  + \tfrac{1}{6} \times 0 \\
&= 0.809
\end{aligned}
$$

Gain is $1 - 0.809 = 0.191$.

As a single cut, 54 wins. Inside its right branch (60, 72, 80, 90), the cut at 85 can then be asked: all groups become pure, and the result matches the three-way split but takes two questions.

A caution: on noisy data the class changes at nearly every row. A branch at each change produces many tiny groups. So algorithms usually make one binary cut at a time.

## Trying every threshold on Income

The ten incomes, sorted, with their class:

| Incomes | Defaulted? |
|---|---|
| 60, 70, 75 | No |
| 85, 90, 95 | Yes |
| 100, 120, 125, 220 | No |

Candidate cuts lie halfway between each pair of neighbours: $(60 + 70)/2 = 65$, $(70 + 75)/2 = 72.5$, 80, 87.5, 92.5, 97.5, 110, 122.5, and $(125 + 220)/2 = 172.5$. With $n$ different values there are $n - 1$ cuts; here, 9.

Some tables add a cut below the smallest (55) and one above the largest (230). Those put everything on one side, giving weighted entropy 0.881 and gain 0. They split nothing and may be left out.

Sorting is needed to scan all cuts in order, but for any single given cut, counting the rows on each side is enough.

### Threshold 65 in full

```figure
sixtyfive
The ten loans sorted by income, with the question "Income below 65?" splitting one row to the left and nine to the right.
```

Below 65: one row (income 60, No). Counts: (0, 1). Above 65: nine rows. All 3 Yes are on this side, plus $9 - 3 = 6$ No. Counts: (3, 6). A quick check: (0, 1) + (3, 6) = (3, 7), matching the parent.

Why is $H(0, 1)$ zero? The group is all one class, nothing mixed. By the formula, $1 \times \log_2 1 = 0$, and a class with no rows adds nothing. At the other extreme, an even mix gives entropy 1, like a coin toss.

$H(3, 6)$ has the same shares as $H(1, 2)$: $0.528 + 0.390 = 0.918$.

$$
\begin{aligned}
&\tfrac{1}{10} \times H(0, 1)
  + \tfrac{9}{10} \times H(3, 6) \\
&= \tfrac{1}{10} \times 0
  + \tfrac{9}{10} \times 0.918 \\
&= 0.826
\end{aligned}
$$

Gain is $0.881 - 0.826 = 0.055$. The pure group has only one row, so it counts for just one tenth of the total.

### Threshold 72.5

Try this one yourself first. Below 72.5: incomes 60, 70. Counts (0, 2), [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) 0. Above: counts (3, 5), entropy 0.954.

$$
\begin{aligned}
&\tfrac{2}{10} \times 0
  + \tfrac{8}{10} \times 0.954 \\
&= 0.764
\end{aligned}
$$

Gain is $0.881 - 0.764 = 0.118$. Better than 65, because the pure side now holds two rows instead of one.

### All nine cuts

| Cut | Below; above | Wt. entropy |
|-----|----|----|
| 65 | (0,1); (3,6) | 0.826 |
| 72.5 | (0,2); (3,5) | 0.764 |
| 80 | (0,3); (3,4) | 0.690 |
| 87.5 | (1,3); (2,4) | 0.875 |
| 92.5 | (2,3); (1,4) | 0.846 |
| **97.5** | **(3,3); (0,4)** | **0.600** |
| 110 | (3,4); (0,3) | 0.690 |
| 122.5 | (3,5); (0,2) | 0.764 |
| 172.5 | (3,6); (0,1) | 0.826 |

The lowest weighted entropy is 0.600, at the cut 97.5:

$$
\begin{aligned}
&\tfrac{6}{10} \times 1
  + \tfrac{4}{10} \times 0 = 0.600 \\
&\text{gain } 0.881 - 0.600
  = 0.281
\end{aligned}
$$

Is 72.5 the best, since we worked it out? No, that was only an exercise. The winner is 97.5.

Why does 97.5 beat 80? Both leave one side pure, but 97.5 puts 4 rows in the pure group while 80 puts only 3. That leaves 6 rows on the mixed side instead of 7, and this matters more than their slightly higher entropy (1 against 0.985).

The cut at 97.5 was found from the rows alone, with no expert. An expert's cut of 80 gives gain 0.192 at this node.

```figure
scan
Weighted entropy plotted at each candidate cut. The two cuts where the class changes are marked with filled dots. The leftmost and rightmost dots are cuts that split nothing. The incomes are drawn evenly spaced, because only their order matters to a cut.
```

### A shortcut: only class-change cuts matter

In a node with more than one class, the lowest weighted entropy always lies at a cut where the class changes between neighbours. In the income data, only the cuts at 80 and 97.5 need measuring, not all 9. This holds for entropy with any number of classes.

The condition is that rows with the same value must stay together. If one value holds both classes (some 85K rows defaulted, some did not), no cut can separate them, and the cuts on both sides of that value count as class changes too.

The reverse is not true: a cut at a class change can still be poor, even with gain 0. (The exercises at the end have an example.)

### In Java

The [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) and [weighted](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) methods from last week do the heavy lifting. The method below takes a sorted array `x` (smallest first) and a boolean array `yes` giving the class of each row:

```java
static double bestCut(double[] x, boolean[] yes) {
  int[] below = {0, 0};
  int[] above = {0, 0};
  for (boolean y : yes) above[y ? 0 : 1]++;
  double lowest = entropy(above);
  double best = Double.NaN;
  for (int i = 0; i + 1 < x.length; i++) {
    int k = yes[i] ? 0 : 1;
    below[k]++;
    above[k]--;
    if (x[i] == x[i + 1]) continue;
    double w = weighted(below, above);
    if (w < lowest) {
      lowest = w;
      best = (x[i] + x[i + 1]) / 2;
    }
  }
  return best;
}
```

The key idea is that one row moves from `above` to `below` at each step, so the counts are updated, never recounted from scratch. That gives one pass after the sort. When two neighbours have equal values, no cut is placed between them. If no cut lowers the entropy, the method returns `NaN`.

On the ten incomes, `bestCut` returns 97.5. On the six temperatures, it returns 54.0.

(Note: the variable `k` in the code is the class's position in the counts array, unrelated to the $k$ for number of categories used earlier.)

## Where the best cut fits in the tree

The best cut stands for the whole column. Its gain is compared with the gains of the other columns at that [parent node](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/).

At the root of the loans: Income below 97.5 has gain 0.281, Marital Status has gain 0.196 with three branches (or 0.192 with two), and Home Owner has gain 0.192. Income goes first.

Before this, with income cut-offs not scored, only category columns could be compared.

## Comparing ready-made bins

What if we had [binned](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) the incomes before building the tree? Here are two binnings.

**Three bins.** Up to 85K: (1, 3), entropy 0.811. Above 85K up to 200K: (2, 3), entropy 0.971. Above 200K: (0, 1), entropy 0.

$$
\begin{aligned}
&\tfrac{4}{10} \times 0.811
  + \tfrac{5}{10} \times 0.971 \\
&\quad + \tfrac{1}{10} \times 0
  = 0.810
\end{aligned}
$$

Gain is $0.881 - 0.810 = 0.071$.

**Two bins.** Up to 90K: (2, 3), entropy 0.971. Above 90K: (1, 4), entropy 0.722.

$$
\begin{aligned}
&\tfrac{5}{10} \times 0.971
  + \tfrac{5}{10} \times 0.722 \\
&= 0.846
\end{aligned}
$$

Gain is $0.881 - 0.846 = 0.035$.

Of these two binnings, the three bins win, but neither comes close to the scan's best of 0.281 at 97.5. The reason: the bin edges at 85 and 90 fall in or beside the run of defaults (85, 90, 95) and break it up. The 85K income is itself a default and lands in the low bin instead of with the other defaults. Bins fixed beforehand do not look at the target class. A scan does.

## A number column can be asked again

A column of categories with one branch per value is [asked at most once on a path](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) through the tree, because all rows with a given value go to the same branch. A number column can appear again lower down with a different cut, because the rows in a branch still hold different values.

For example, below 97.5 there are six rows left: 60, 70, 75 (No) and 85, 90, 95 (Yes). Counts (3, 3), entropy 1. A cut at 80 gives (0, 3) and (3, 0), gain 1. Two income questions, and all ten training rows are classified correctly. The defaults lie between 80K and 97.5K.

The cuts are worked out again at every node, using only [that node's rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/). In the [earlier loan tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) the income question came after Home Owner and Marital Status. The rows reaching that node were 60, 70 (No) and 85, 90, 95 (Yes). Halfway between 70 and 85 is 77.5, not 80 (the 75K income belongs to a married row that went down a different branch). Still, 80 divides those five rows the same way as 77.5 would.

The same applies to categories split into groups: {Single, Divorced} can be divided further at a later node.

Ten rows are few. A perfect fit on the training data says nothing about new loans, a point to keep in mind when thinking about [overfitting by tiny leaves](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $A_c$ | "A sub c": the yes-or-no column made from a number column $A$ at threshold $c$ |
| $c$ | "c": the threshold, or cut |
| $k$ | "k": number of categories in a column |
| $2^{k-1} - 1$ | "two to the k minus one, minus one": ways to put $k$ categories into two groups |
| $H(3, 7)$ | "H of three, seven": entropy of a group with 3 Yes and 7 No |

## What to remember

- Many categories: give each its own branch, or put them into two groups. Measure the groupings; keep the order if there is one.
- A number: sort, cut halfway between neighbours, measure weighted entropy at each candidate, keep the lowest.
- The best cut always lies at a class change. A value that holds both classes counts as a change on both of its sides.
- On the loans: Married against the rest has gain 0.192. Income at 97.5 has gain 0.281 and is the best first question.
- A number column may be asked again on the same path with a different threshold.

## Test yourself

1. Test scores 55, 60, 75, 80, 85, 95 with classes No, No, Yes, Yes, No, Yes. What is the parent entropy? Which cuts lie at class changes? What is the gain of each? Which is best?

2. In your own words: how does a tree that handles only yes-or-no questions use a column of numbers?

3. A column has 5 categories with no order. How many ways can you split them into two groups? What if they have an order?

4. Is {Small, Extra Large} against {Medium, Large} a good candidate for [shirt sizes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/)?

5. The largest income, 220K, was typed wrong and is really 2,200K. Does the best cut move?

6. From last week: a row number used as a column has the highest gain. Why is a number column cut in two not the same trouble?

7. Draw the line of six temperatures with both cuts from memory, with the counts in each part.

> **Answers.**
>
> 1. Parent is (3, 3), entropy 1. Class changes between 60 and 75, between 80 and 85, and between 85 and 95. Cuts: 67.5, 82.5, 90. At 67.5: below (0, 2), above (3, 1), weighted entropy 0.541, gain 0.459. At 82.5: below (2, 2), above (1, 1), weighted entropy 1, gain 0. At 90: below (2, 3), above (1, 0), weighted entropy 0.809, gain 0.191. Best is 67.5. The cut at 82.5 shows that a class change can be a useless cut.
>
> 2. Sort the values, find the halfway points where the class changes, treat each one as a column "below $c$?", compute the gain of each, and pick the best. That single best cut stands for the column when compared against the other columns.
>
> 3. $2^4 - 1 = 15$ groupings without order. With order: 4 cuts.
>
> 4. No. It breaks the order. Medium and Large lie between Small and Extra Large, so the two ends cannot form a group without them.
>
> 5. No. The order of the ten incomes is unchanged, so the best cut is still 97.5 with weighted entropy 0.600. Only the cut between 125 and the last value moves (from 172.5 to 1162.5).
>
> 6. A row number with one branch per value makes groups of one row each. One cut makes only two groups, usually of many rows. (Many cuts one after another can still end in [tiny leaves](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), though.)
>
> 7. Cuts at 54 and 85. Left part (0, 2), middle part (3, 0), right part (0, 1).

## Figures

```html figure=groupings
<svg viewBox="0 0 300 246" role="img" aria-label="Three ways to make two groups from Marital Status, ten loans, counts are default, no default. Married (0, 3) against Single, Divorced (3, 4): weighted entropy 0.690, the lowest. Single (2, 3) against Married, Divorced (1, 4): 0.846. Divorced (1, 1) against Single, Married (2, 6): 0.849.">
  <style>.groupings-yes { fill: var(--accent); stroke: var(--accent); } .groupings-no { fill: var(--bg); stroke: var(--fg); } .groupings-best { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <path class="groupings-yes" d="M20 11 L25 20 L15 20 z"/>
  <text class="fig-note" x="30" y="20" text-anchor="start">default</text>
  <rect class="groupings-no" x="94" y="12" width="8" height="8"/>
  <text class="fig-note" x="108" y="20" text-anchor="start">no default</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">weighted</text>
  <text class="fig-text" x="12" y="48" text-anchor="start">Married</text>
  <rect class="groupings-best" x="12" y="55" width="50" height="24" rx="3"/>
  <rect class="groupings-no" x="19" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="33" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="47" y="63" width="8" height="8"/>
  <text class="fig-note" x="12" y="93" text-anchor="start">(0, 3)</text>
  <text class="fig-text" x="100" y="48" text-anchor="start">Single, Divorced</text>
  <rect class="groupings-best" x="100" y="55" width="106" height="24" rx="3"/>
  <path class="groupings-yes" d="M111 62 L116 71 L106 71 z"/>
  <path class="groupings-yes" d="M125 62 L130 71 L120 71 z"/>
  <path class="groupings-yes" d="M139 62 L144 71 L134 71 z"/>
  <rect class="groupings-no" x="149" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="163" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="177" y="63" width="8" height="8"/>
  <rect class="groupings-no" x="191" y="63" width="8" height="8"/>
  <text class="fig-note" x="100" y="93" text-anchor="start">(3, 4)</text>
  <text class="fig-text" x="292" y="71" text-anchor="end">0.690</text>
  <text class="fig-note" x="12" y="116" text-anchor="start">Single</text>
  <rect class="fig-box" x="12" y="123" width="78" height="24" rx="3"/>
  <path class="groupings-yes" d="M23 130 L28 139 L18 139 z"/>
  <path class="groupings-yes" d="M37 130 L42 139 L32 139 z"/>
  <rect class="groupings-no" x="47" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="61" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="75" y="131" width="8" height="8"/>
  <text class="fig-note" x="12" y="161" text-anchor="start">(2, 3)</text>
  <text class="fig-note" x="100" y="116" text-anchor="start">Married, Divorced</text>
  <rect class="fig-box" x="100" y="123" width="78" height="24" rx="3"/>
  <path class="groupings-yes" d="M111 130 L116 139 L106 139 z"/>
  <rect class="groupings-no" x="121" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="135" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="149" y="131" width="8" height="8"/>
  <rect class="groupings-no" x="163" y="131" width="8" height="8"/>
  <text class="fig-note" x="100" y="161" text-anchor="start">(1, 4)</text>
  <text class="fig-note" x="292" y="139" text-anchor="end">0.846</text>
  <text class="fig-note" x="12" y="184" text-anchor="start">Divorced</text>
  <rect class="fig-box" x="12" y="191" width="36" height="24" rx="3"/>
  <path class="groupings-yes" d="M23 198 L28 207 L18 207 z"/>
  <rect class="groupings-no" x="33" y="199" width="8" height="8"/>
  <text class="fig-note" x="12" y="229" text-anchor="start">(1, 1)</text>
  <text class="fig-note" x="100" y="184" text-anchor="start">Single, Married</text>
  <rect class="fig-box" x="100" y="191" width="120" height="24" rx="3"/>
  <path class="groupings-yes" d="M111 198 L116 207 L106 207 z"/>
  <path class="groupings-yes" d="M125 198 L130 207 L120 207 z"/>
  <rect class="groupings-no" x="135" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="149" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="163" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="177" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="191" y="199" width="8" height="8"/>
  <rect class="groupings-no" x="205" y="199" width="8" height="8"/>
  <text class="fig-note" x="100" y="229" text-anchor="start">(2, 6)</text>
  <text class="fig-note" x="292" y="207" text-anchor="end">0.849</text>
</svg>
```

```html figure=tempcuts
<svg viewBox="0 0 300 262" role="img" aria-label="Six temperatures on a line: 40 No, 48 No, 60 Yes, 72 Yes, 80 Yes, 90 No, shown three times. Cut at 54 and 85, three pure groups, weighted entropy 0. Cut at 54 only, groups (0, 2) and (3, 1), 0.541. Cut at 85 only, groups (3, 2) and (0, 1), 0.809.">
  <style>.tempcuts-yes { fill: var(--accent); stroke: var(--accent); } .tempcuts-no { fill: var(--bg); stroke: var(--fg); } .tempcuts-cut { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <path class="tempcuts-yes" d="M20 9 L25 18 L15 18 z"/>
  <text class="fig-note" x="30" y="18" text-anchor="start">played</text>
  <rect class="tempcuts-no" x="88" y="10" width="8" height="8"/>
  <text class="fig-note" x="102" y="18" text-anchor="start">did not</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">weighted</text>
  <text class="fig-text" x="12" y="40" text-anchor="start">cuts at 54 and 85</text>
  <text class="fig-text" x="292" y="40" text-anchor="end">0</text>
  <line class="fig-line" x1="12" y1="66" x2="288" y2="66"/>
  <rect class="tempcuts-no" x="20" y="57" width="8" height="8"/>
  <text class="fig-note" x="24" y="81" text-anchor="middle">40</text>
  <rect class="tempcuts-no" x="60.3" y="57" width="8" height="8"/>
  <text class="fig-note" x="64.3" y="81" text-anchor="middle">48</text>
  <path class="tempcuts-yes" d="M124.8 55.5 L129.8 64.5 L119.8 64.5 z"/>
  <text class="fig-note" x="124.8" y="81" text-anchor="middle">60</text>
  <path class="tempcuts-yes" d="M185.3 55.5 L190.3 64.5 L180.3 64.5 z"/>
  <text class="fig-note" x="185.3" y="81" text-anchor="middle">72</text>
  <path class="tempcuts-yes" d="M225.6 55.5 L230.6 64.5 L220.6 64.5 z"/>
  <text class="fig-note" x="225.6" y="81" text-anchor="middle">80</text>
  <rect class="tempcuts-no" x="272" y="57" width="8" height="8"/>
  <text class="fig-note" x="276" y="81" text-anchor="middle">90</text>
  <line class="tempcuts-cut" x1="94.6" y1="48" x2="94.6" y2="86"/>
  <line class="tempcuts-cut" x1="250.8" y1="48" x2="250.8" y2="86"/>
  <text class="fig-note" x="53.3" y="96" text-anchor="middle">(0, 2)</text>
  <text class="fig-note" x="172.7" y="96" text-anchor="middle">(3, 0)</text>
  <text class="fig-note" x="269.4" y="96" text-anchor="middle">(0, 1)</text>
  <text class="fig-text" x="12" y="116" text-anchor="start">cut at 54 only</text>
  <text class="fig-text" x="292" y="116" text-anchor="end">0.541</text>
  <line class="fig-line" x1="12" y1="142" x2="288" y2="142"/>
  <rect class="tempcuts-no" x="20" y="133" width="8" height="8"/>
  <text class="fig-note" x="24" y="157" text-anchor="middle">40</text>
  <rect class="tempcuts-no" x="60.3" y="133" width="8" height="8"/>
  <text class="fig-note" x="64.3" y="157" text-anchor="middle">48</text>
  <path class="tempcuts-yes" d="M124.8 131.5 L129.8 140.5 L119.8 140.5 z"/>
  <text class="fig-note" x="124.8" y="157" text-anchor="middle">60</text>
  <path class="tempcuts-yes" d="M185.3 131.5 L190.3 140.5 L180.3 140.5 z"/>
  <text class="fig-note" x="185.3" y="157" text-anchor="middle">72</text>
  <path class="tempcuts-yes" d="M225.6 131.5 L230.6 140.5 L220.6 140.5 z"/>
  <text class="fig-note" x="225.6" y="157" text-anchor="middle">80</text>
  <rect class="tempcuts-no" x="272" y="133" width="8" height="8"/>
  <text class="fig-note" x="276" y="157" text-anchor="middle">90</text>
  <line class="tempcuts-cut" x1="94.6" y1="124" x2="94.6" y2="162"/>
  <text class="fig-note" x="53.3" y="172" text-anchor="middle">(0, 2)</text>
  <text class="fig-note" x="191.3" y="172" text-anchor="middle">(3, 1)</text>
  <text class="fig-text" x="12" y="192" text-anchor="start">cut at 85 only</text>
  <text class="fig-text" x="292" y="192" text-anchor="end">0.809</text>
  <line class="fig-line" x1="12" y1="218" x2="288" y2="218"/>
  <rect class="tempcuts-no" x="20" y="209" width="8" height="8"/>
  <text class="fig-note" x="24" y="233" text-anchor="middle">40</text>
  <rect class="tempcuts-no" x="60.3" y="209" width="8" height="8"/>
  <text class="fig-note" x="64.3" y="233" text-anchor="middle">48</text>
  <path class="tempcuts-yes" d="M124.8 207.5 L129.8 216.5 L119.8 216.5 z"/>
  <text class="fig-note" x="124.8" y="233" text-anchor="middle">60</text>
  <path class="tempcuts-yes" d="M185.3 207.5 L190.3 216.5 L180.3 216.5 z"/>
  <text class="fig-note" x="185.3" y="233" text-anchor="middle">72</text>
  <path class="tempcuts-yes" d="M225.6 207.5 L230.6 216.5 L220.6 216.5 z"/>
  <text class="fig-note" x="225.6" y="233" text-anchor="middle">80</text>
  <rect class="tempcuts-no" x="272" y="209" width="8" height="8"/>
  <text class="fig-note" x="276" y="233" text-anchor="middle">90</text>
  <line class="tempcuts-cut" x1="250.8" y1="200" x2="250.8" y2="238"/>
  <text class="fig-note" x="131.4" y="248" text-anchor="middle">(3, 2)</text>
  <text class="fig-note" x="269.4" y="248" text-anchor="middle">(0, 1)</text>
</svg>
```

```html figure=sixtyfive
<svg viewBox="0 0 300 236" role="img" aria-label="Ten loans sorted by income, 3 defaults and 7 not, entropy 0.881. Asked whether income is below 65: yes takes one row, 60, no default, entropy 0. No takes nine rows, 3 defaults and 6 not, entropy 0.918. The weighted entropy is 0.826.">
  <style>.sixtyfive-yes { fill: var(--accent); stroke: var(--accent); } .sixtyfive-no { fill: var(--bg); stroke: var(--fg); } </style>
  <path class="sixtyfive-yes" d="M20 9 L25 18 L15 18 z"/>
  <text class="fig-note" x="30" y="18" text-anchor="start">default</text>
  <rect class="sixtyfive-no" x="94" y="10" width="8" height="8"/>
  <text class="fig-note" x="108" y="18" text-anchor="start">no default</text>
  <text class="fig-text" x="290" y="18" text-anchor="end">H = 0.881</text>
  <rect class="fig-box" x="10" y="28" width="280" height="42" rx="3"/>
  <text class="fig-note" x="26" y="43" text-anchor="middle">60</text>
  <rect class="sixtyfive-no" x="22" y="54" width="8" height="8"/>
  <text class="fig-note" x="53.5" y="43" text-anchor="middle">70</text>
  <rect class="sixtyfive-no" x="49.5" y="54" width="8" height="8"/>
  <text class="fig-note" x="81" y="43" text-anchor="middle">75</text>
  <rect class="sixtyfive-no" x="77" y="54" width="8" height="8"/>
  <text class="fig-note" x="108.5" y="43" text-anchor="middle">85</text>
  <path class="sixtyfive-yes" d="M108.5 53 L113.5 62 L103.5 62 z"/>
  <text class="fig-note" x="136" y="43" text-anchor="middle">90</text>
  <path class="sixtyfive-yes" d="M136 53 L141 62 L131 62 z"/>
  <text class="fig-note" x="163.5" y="43" text-anchor="middle">95</text>
  <path class="sixtyfive-yes" d="M163.5 53 L168.5 62 L158.5 62 z"/>
  <text class="fig-note" x="191" y="43" text-anchor="middle">100</text>
  <rect class="sixtyfive-no" x="187" y="54" width="8" height="8"/>
  <text class="fig-note" x="218.5" y="43" text-anchor="middle">120</text>
  <rect class="sixtyfive-no" x="214.5" y="54" width="8" height="8"/>
  <text class="fig-note" x="246" y="43" text-anchor="middle">125</text>
  <rect class="sixtyfive-no" x="242" y="54" width="8" height="8"/>
  <text class="fig-note" x="273.5" y="43" text-anchor="middle">220</text>
  <rect class="sixtyfive-no" x="269.5" y="54" width="8" height="8"/>
  <line class="fig-line" x1="150" y1="70" x2="150" y2="84"/>
  <line class="fig-line" x1="150" y1="108" x2="22" y2="150"/>
  <line class="fig-line" x1="150" y1="108" x2="168" y2="150"/>
  <rect class="fig-box" x="92" y="84" width="116" height="24" rx="3"/>
  <text class="fig-text" x="150" y="100" text-anchor="middle">Income &lt; 65?</text>
  <text class="fig-note" x="72" y="126" text-anchor="end">yes</text>
  <text class="fig-note" x="174" y="132" text-anchor="start">no</text>
  <rect class="fig-box" x="8" y="150" width="28" height="42" rx="3"/>
  <rect class="fig-box" x="44" y="150" width="248" height="42" rx="3"/>
  <text class="fig-note" x="22" y="165" text-anchor="middle">60</text>
  <rect class="sixtyfive-no" x="18" y="176" width="8" height="8"/>
  <text class="fig-note" x="58" y="165" text-anchor="middle">70</text>
  <rect class="sixtyfive-no" x="54" y="176" width="8" height="8"/>
  <text class="fig-note" x="85.5" y="165" text-anchor="middle">75</text>
  <rect class="sixtyfive-no" x="81.5" y="176" width="8" height="8"/>
  <text class="fig-note" x="113" y="165" text-anchor="middle">85</text>
  <path class="sixtyfive-yes" d="M113 175 L118 184 L108 184 z"/>
  <text class="fig-note" x="140.5" y="165" text-anchor="middle">90</text>
  <path class="sixtyfive-yes" d="M140.5 175 L145.5 184 L135.5 184 z"/>
  <text class="fig-note" x="168" y="165" text-anchor="middle">95</text>
  <path class="sixtyfive-yes" d="M168 175 L173 184 L163 184 z"/>
  <text class="fig-note" x="195.5" y="165" text-anchor="middle">100</text>
  <rect class="sixtyfive-no" x="191.5" y="176" width="8" height="8"/>
  <text class="fig-note" x="223" y="165" text-anchor="middle">120</text>
  <rect class="sixtyfive-no" x="219" y="176" width="8" height="8"/>
  <text class="fig-note" x="250.5" y="165" text-anchor="middle">125</text>
  <rect class="sixtyfive-no" x="246.5" y="176" width="8" height="8"/>
  <text class="fig-note" x="278" y="165" text-anchor="middle">220</text>
  <rect class="sixtyfive-no" x="274" y="176" width="8" height="8"/>
  <text class="fig-text" x="12" y="210" text-anchor="start">H = 0</text>
  <text class="fig-text" x="168" y="210" text-anchor="middle">H = 0.918</text>
  <text class="fig-note" x="12" y="226" text-anchor="start">1 of 10</text>
  <text class="fig-note" x="168" y="226" text-anchor="middle">9 of 10</text>
</svg>
```

```html figure=scan
<svg viewBox="0 0 300 258" role="img" aria-label="Weighted entropy for each of the eleven cuts between the sorted incomes: 55 gives 0.881, 65 gives 0.826, 72.5 gives 0.764, 80 gives 0.690, 87.5 gives 0.875, 92.5 gives 0.846, 97.5 gives 0.600, 110 gives 0.690, 122.5 gives 0.764, 172.5 gives 0.826, 230 gives 0.881. The lowest is at 97.5.">
  <style>.scan-yes { fill: var(--accent); stroke: var(--accent); } .scan-no { fill: var(--bg); stroke: var(--fg); } .scan-dot { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .scan-change { fill: var(--accent); stroke: var(--accent); } .scan-cut { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <text class="fig-note" x="12" y="18" text-anchor="start">weighted entropy after the cut</text>
  <text class="fig-note" x="32" y="44" text-anchor="end">0.9</text>
  <text class="fig-note" x="32" y="108" text-anchor="end">0.7</text>
  <text class="fig-note" x="32" y="172" text-anchor="end">0.5</text>
  <line class="fig-line" x1="38" y1="36" x2="38" y2="168"/>
  <line class="fig-line" x1="38" y1="168" x2="290" y2="168"/>
  <polyline class="fig-line" fill="none" points="40,46 64,63.5 88,83.7 112,107.3 136,47.8 160,57.1 184,136 208,107.3 232,83.7 256,63.5 280,46"/>
  <line class="scan-cut" x1="112" y1="114.3" x2="112" y2="191"/>
  <line class="scan-cut" x1="184" y1="143" x2="184" y2="191"/>
  <circle class="scan-dot" cx="40" cy="46" r="4"/>
  <circle class="scan-dot" cx="64" cy="63.5" r="4"/>
  <circle class="scan-dot" cx="88" cy="83.7" r="4"/>
  <circle class="scan-change" cx="112" cy="107.3" r="5"/>
  <circle class="scan-dot" cx="136" cy="47.8" r="4"/>
  <circle class="scan-dot" cx="160" cy="57.1" r="4"/>
  <circle class="scan-change" cx="184" cy="136" r="5"/>
  <circle class="scan-dot" cx="208" cy="107.3" r="4"/>
  <circle class="scan-dot" cx="232" cy="83.7" r="4"/>
  <circle class="scan-dot" cx="256" cy="63.5" r="4"/>
  <circle class="scan-dot" cx="280" cy="46" r="4"/>
  <text class="fig-text" x="104" y="125.3" text-anchor="end">80</text>
  <text class="fig-text" x="194" y="148" text-anchor="start">97.5: 0.600</text>
  <rect class="scan-no" x="48" y="180" width="8" height="8"/>
  <text class="fig-note" x="52" y="204" text-anchor="middle">60</text>
  <rect class="scan-no" x="72" y="180" width="8" height="8"/>
  <text class="fig-note" x="76" y="217" text-anchor="middle">70</text>
  <rect class="scan-no" x="96" y="180" width="8" height="8"/>
  <text class="fig-note" x="100" y="204" text-anchor="middle">75</text>
  <path class="scan-yes" d="M124 179 L129 188 L119 188 z"/>
  <text class="fig-note" x="124" y="217" text-anchor="middle">85</text>
  <path class="scan-yes" d="M148 179 L153 188 L143 188 z"/>
  <text class="fig-note" x="148" y="204" text-anchor="middle">90</text>
  <path class="scan-yes" d="M172 179 L177 188 L167 188 z"/>
  <text class="fig-note" x="172" y="217" text-anchor="middle">95</text>
  <rect class="scan-no" x="192" y="180" width="8" height="8"/>
  <text class="fig-note" x="196" y="204" text-anchor="middle">100</text>
  <rect class="scan-no" x="216" y="180" width="8" height="8"/>
  <text class="fig-note" x="220" y="217" text-anchor="middle">120</text>
  <rect class="scan-no" x="240" y="180" width="8" height="8"/>
  <text class="fig-note" x="244" y="204" text-anchor="middle">125</text>
  <rect class="scan-no" x="264" y="180" width="8" height="8"/>
  <text class="fig-note" x="268" y="217" text-anchor="middle">220</text>
  <path class="scan-yes" d="M60 235 L65 244 L55 244 z"/>
  <text class="fig-note" x="70" y="244" text-anchor="start">default</text>
  <rect class="scan-no" x="134" y="236" width="8" height="8"/>
  <text class="fig-note" x="148" y="244" text-anchor="start">no default</text>
</svg>
```

```html figure=tenniscuts
<svg viewBox="0 0 300 192" role="img" aria-label="The tennis tree with number columns. Outlook Sunny: humidity above 75 percent gives No, 75 or less gives Yes. Overcast gives Yes. Rain: wind above 20 gives No, 20 or less gives Yes.">
  <style>.tenniscuts-yes { fill: var(--accent); stroke: var(--accent); } .tenniscuts-no { fill: var(--bg); stroke: var(--fg); } .tenniscuts-best { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="34" x2="64" y2="90"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="90"/>
  <line class="fig-line" x1="150" y1="34" x2="236" y2="90"/>
  <line class="fig-line" x1="64" y1="114" x2="36" y2="158"/>
  <line class="fig-line" x1="64" y1="114" x2="93" y2="158"/>
  <line class="fig-line" x1="236" y1="114" x2="207" y2="158"/>
  <line class="fig-line" x1="236" y1="114" x2="264" y2="158"/>
  <rect class="fig-box" x="114" y="10" width="72" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">Outlook</text>
  <rect class="fig-box" x="12" y="90" width="104" height="24" rx="3"/>
  <text class="fig-text" x="64" y="106" text-anchor="middle">Humidity &gt; 75%</text>
  <rect class="fig-box" x="195" y="90" width="82" height="24" rx="3"/>
  <text class="fig-text" x="236" y="106" text-anchor="middle">Wind &gt; 20</text>
  <rect class="tenniscuts-best" x="130" y="90" width="40" height="24" rx="12"/>
  <text class="fig-text" x="150" y="106" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="16" y="158" width="40" height="24" rx="12"/>
  <text class="fig-text" x="36" y="174" text-anchor="middle">No</text>
  <rect class="tenniscuts-best" x="73" y="158" width="40" height="24" rx="12"/>
  <text class="fig-text" x="93" y="174" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="187" y="158" width="40" height="24" rx="12"/>
  <text class="fig-text" x="207" y="174" text-anchor="middle">No</text>
  <rect class="tenniscuts-best" x="244" y="158" width="40" height="24" rx="12"/>
  <text class="fig-text" x="264" y="174" text-anchor="middle">Yes</text>
  <text class="fig-note" x="92" y="60" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="84" text-anchor="start">Overcast</text>
  <text class="fig-note" x="208" y="60" text-anchor="start">Rain</text>
  <text class="fig-note" x="44" y="134" text-anchor="end">yes</text>
  <text class="fig-note" x="86" y="134" text-anchor="start">no</text>
  <text class="fig-note" x="215" y="134" text-anchor="end">yes</text>
  <text class="fig-note" x="257" y="134" text-anchor="start">no</text>
</svg>
```
