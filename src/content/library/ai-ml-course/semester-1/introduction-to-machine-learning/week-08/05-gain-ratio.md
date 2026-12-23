---
title: "Gain ratio: when a column has too many values"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Information gain favours columns with many values. Split information and gain ratio charge a price for too many groups."
---

## A column that wins and teaches nothing

Consider a small table with five rows and two columns: $x_1$ (the values 1 through 5) and a label (Yes or No).

| $x_1$ | Label |
| --- | --- |
| 1 | Yes |
| 2 | No |
| 3 | Yes |
| 4 | No |
| 5 | No |

If a decision tree splits on $x_1$, it creates five branches, one for each value. Every branch holds exactly one row, so every branch is [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/): its [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) is 0. The [weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) across all five branches is 0 as well.

```figure
fiverows
Five rows split by x1, one row per branch, every group pure.
```

The parent node has 2 Yes and 3 No, so its entropy is $H(2,3) = 0.971$. The [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) is $0.971 - 0 = 0.971$, which is all of the parent's entropy. No other column can beat that; it can only tie.

Is this a good split? Suppose a new row arrives with $x_1 = 6$. There is no branch for it. The tree has memorised each row but learned nothing about the pattern. The column $x_1$ here is really a row number. A customer ID, a date stamp, or a person's full name would behave the same way.

The reason gain is fooled is a property you have seen before: [dividing a group further never raises the weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/). So cutting the same groups into smaller ones can only keep the weighted entropy the same or push it lower. When every value appears exactly once, every branch is pure, the weighted entropy is 0, and the gain equals $H(S)$. Nothing else can score higher.

We need a way to charge a price for splitting into many small groups.

## Split information

**Split information** measures how finely a column divides the rows. It is the entropy of the group sizes themselves; the class labels play no part.

$$
\begin{aligned}
&\text{SplitInfo}(S, A) \\
&= -\sum_{v}
  \frac{|S_v|}{|S|}
  \log_2 \frac{|S_v|}{|S|}
\end{aligned}
$$

Here $S$ is the set of rows at the current node, $A$ is the column being tested, $S_v$ is the subset of rows whose value in column $A$ is $v$, and $|S|$ is the number of rows in $S$.

This is the same entropy formula from [the entropy post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/), but fed with group sizes instead of class counts. The more groups, and the more evenly sized they are, the higher the split information.

A few reference points help build intuition:

- Two equal groups: split information is 1.
- $k$ equal groups: $\log_2 k$.
- $n$ rows each in a group of its own: $\log_2 n$, the maximum for $n$ rows.
- All rows in one group: 0.

## Gain ratio

With split information in hand, the **gain ratio** divides the gain by it:

$$
\begin{aligned}
&\text{GainRatio}(S, A) \\
&= \frac{\text{Gain}(S, A)}
       {\text{SplitInfo}(S, A)}
\end{aligned}
$$

The division is defined only when the split information is above 0. If every row has the same value for column $A$, the split information is 0, the gain is also 0, and there is no split to consider.

A high gain ratio is good. The ratio is always between 0 and 1, because a column's gain never exceeds its own split information. The gain ratio is the measure used by **C4.5**, the successor of [ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/).

## Worked example: twenty customers

A table of 20 customers has 10 of class C0 and 10 of class C1. There are three columns: Gender, Car Type, and Customer ID (the numbers 1 through 20, all different). The class counts in each group are written as (C0, C1):

| Column | Groups |
| --- | --- |
| Gender | male (6,4), female (4,6) |
| Car Type | family (1,3), sports (8,0), luxury (1,7) |
| Customer ID | 20 groups of one row each: ten (1,0), ten (0,1) |

The parent entropy is $H(10,10) = 1$.

```figure
toscale
Twenty customers divided by Gender, Car Type and Customer ID, group widths to scale, with the split information beside each column.
```

### Gender

Both groups have 10 rows and the same mix shape: $H(6,4) = H(4,6) = 0.971$. The weighted entropy is $0.971$ with no further arithmetic, because both weights are $\tfrac{10}{20}$ and both entropies are equal. The gain is $1 - 0.971 = 0.029$.

Gender splits the rows into two equal halves, so its split information is 1. The gain ratio is $0.029 / 1 = 0.029$.

### Car Type

The three group entropies are $H(1,3) = 0.811$, $H(8,0) = 0$, and $H(1,7) = 0.544$. The weighted entropy is:

$$
\begin{aligned}
&\tfrac{4}{20} \times 0.811
  + \tfrac{8}{20} \times 0 \\
&\quad + \tfrac{8}{20} \times 0.544
  = 0.380
\end{aligned}
$$

The gain is $1 - 0.380 = 0.620$.

For the split information, the group sizes are 4, 8, and 8:

$$
\begin{aligned}
&-\tfrac{4}{20}\log_2\tfrac{4}{20}
  - 2 \times \tfrac{8}{20}\log_2\tfrac{8}{20} \\
&= 0.464 + 2 \times 0.529 \\
&= 1.522
\end{aligned}
$$

The gain ratio is $0.620 / 1.522 = 0.408$.

### Customer ID

Every one of the 20 branches holds a single row that is pure. The weighted entropy is 0, so the gain is $1 - 0 = 1$.

The split information is that of 20 equal groups:

$$
\begin{aligned}
&-20 \times \tfrac{1}{20}\log_2\tfrac{1}{20} \\
&= \log_2 20 = 4.322
\end{aligned}
$$

The gain ratio is $1 / 4.322 = 0.231$.

### Which column wins?

Before looking at the results, ask yourself: which column would information gain choose as the [root](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/)? Which would gain ratio choose?

| Column | Gain / split info | Ratio |
| --- | --- | --- |
| Gender | 0.029 / 1 | 0.029 |
| Car Type | 0.620 / 1.522 | **0.408** |
| Customer ID | **1** / 4.322 | 0.231 |

Information gain picks Customer ID, because a perfect gain of 1 is as high as it can go. Gain ratio picks Car Type, the useful column. Car Type becomes the root, with three branches (family, sports, luxury), and [only the rows that reached each branch count when growing the tree below it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/).

```figure
twopicks
Gain and gain ratio on the same scale. Gain picks Customer ID; gain ratio picks Car Type.
```

A common slip: using $\log_2 20$ as the split information for every column. That value belongs to Customer ID only, because Customer ID is the column with 20 distinct values. Each column has its own split information, computed from its own group sizes.

## A correction, not a guarantee

The [fourteen tennis days](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) are a small, well known table. This time keep the column Day (D1 through D14) instead of dropping it. Its gain is 0.940, the full parent entropy $H(9,5)$. Its split information is $\log_2 14 = 3.807$, so its gain ratio is $0.940 / 3.807 = 0.247$.

Outlook has gain 0.247, group sizes 5, 4, and 5, split information 1.577, and gain ratio $0.247 / 1.577 = 0.156$. (The number 0.247 appears for both Outlook's gain and Day's ratio by coincidence.)

| Column | Gain / split info | Ratio |
| --- | --- | --- |
| Day | 0.940 / 3.807 | **0.247** |
| Outlook | 0.247 / 1.577 | 0.156 |
| Humidity | 0.152 / 1 | 0.152 |
| Wind | 0.048 / 0.985 | 0.049 |
| Temperature | 0.029 / 1.557 | 0.019 |

```figure
stillday
Gain ratio of the five columns on the tennis days. Day is still the highest.
```

Day still comes first. The gap has shrunk, though: by gain, Day leads Outlook by a factor of 3.8; by gain ratio, the factor is only 1.6. If Day is removed, Outlook is the winner under both measures.

Why did gain ratio fix the customer table but not this one? Car Type is a strong column (gain 0.620), so once Customer ID is penalised, Car Type takes over easily. Outlook is a weak column (gain 0.247), and $\log_2 14 = 3.807$ is not a large enough penalty to push Day below it in a table with only 14 rows.

The lesson: remove identifier columns (row numbers, IDs, names, dates that identify a single row) by hand, before growing the tree, regardless of the measure you use. A date turned into a month or a weekday can be a fair column, because those values come back in new rows.

## When split information is near zero

If every row has the same value for a column, the split information is exactly 0. The gain is also 0, so the ratio would be 0/0. There is no split to make; skip the column.

The more subtle problem is split information near 0. That happens when nearly all rows land in one group. Dividing by a tiny number inflates even a tiny gain into a large ratio.

Consider 100 rows, evenly split at (50, 50), and two columns:

- Column P makes the groups (1,0) and (49,50).
- Column Q makes the groups (35,15) and (15,35).

| Column | Gain / split info | Ratio |
| --- | --- | --- |
| P | 0.010 / 0.081 | **0.125** |
| Q | **0.119** / 1 | 0.119 |

(The ratios come from unrounded values.) Column P peels off a single row and leaves the other 99 almost as mixed as before. Its gain is negligible, but its split information is so small that the ratio comes out on top. Column Q is the useful split: it separates the classes into two balanced, contrasting groups. Using gain ratio alone would pick P.

C4.5 handles this with a rule in four steps:

1. Compute the gain of every candidate column.
2. Take the average of those gains.
3. Keep only the columns whose gain is at least the average.
4. Among those, pick the one with the highest gain ratio.

For P and Q: the average gain is $(0.010 + 0.119) / 2 = 0.064$. P's gain of 0.010 is below the average, so P is excluded and Q wins.

In the customer example with three columns, the average gain is $(0.029 + 0.620 + 1) / 3 = 0.550$. Only Car Type (0.620) and Customer ID (1) pass the threshold. Among those two, Car Type has the higher ratio and wins, the same result as before.

For the tennis table with Day included, the average gain across all five columns is 0.283, and only Day passes it. Without Day, the average is 0.119, and Outlook (0.247) and Humidity (0.152) both pass, with Outlook winning on ratio. The rule guards against inflated ratios from low gain, but it does not guard against identifier columns that have genuinely high gain.

If an exercise says only "use gain ratio" without naming C4.5's rule, it means the highest ratio, with no average-gain step.

## The measures side by side

| Measure | Good when | Used by |
| --- | --- | --- |
| Weighted entropy | low | same choice as gain |
| Information gain | high | ID3 |
| Weighted Gini index | low | CART |
| Gain ratio | high | C4.5 |

In a sentence each: [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) is minus the sum of $p \log_2 p$. [Information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) is the parent's entropy minus the weighted entropy. The [Gini index](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/) is 1 minus the sum of $p^2$. Gain ratio is the gain divided by split information.

Never compare the values of different measures against each other. A gain of 0.620 and a Gini of 0.620 are not the same thing.

If you could keep only one measure, and your columns have different numbers of values with one branch per value, gain ratio is a sensible pick, because it is the only one that charges for creating many groups. But no measure is best on every table. The proper test is to compare the finished trees on held-back rows.

[CART](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/) sidesteps much of the problem by allowing only two groups per split. A column with many values still offers more possible ways to cut it into two groups, so some pull towards many-valued columns remains, but each individual split never creates more than two branches.

## In Java

The method below builds on [`entropy`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) and [`gain`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) from the earlier posts. Calling `entropy(sizes)` on the array of group sizes gives the split information, because it is the same formula with different input.

```java
static double gainRatio(int[] parent,
                        int[]... groups) {
  int[] sizes = new int[groups.length];
  for (int i = 0; i < groups.length; i++)
    for (int n : groups[i]) sizes[i] += n;
  double split = entropy(sizes);
  if (split == 0) return 0;  // one group
  return gain(parent, groups) / split;
}
```

For Car Type, with parent `{10, 10}` and groups `{1, 3}`, `{8, 0}` and `{1, 7}`, it returns 0.407587322891391.

When a column has only one distinct value, `split` is 0, the method returns 0, and the column is never chosen over one with a real gain.

Note that scikit-learn's `DecisionTreeClassifier` has no gain-ratio option.

## Deeper

<details class="answers">
<summary>Deeper: how large must a table be before an ID loses?</summary>

When every row has its own value, the gain is $H(S)$ and the split information is $\log_2 n$, so the gain ratio is exactly $H(S) / \log_2 n$. It falls slowly as $n$ grows. For an even two-class table, $H(S) = 1$:

| Rows | ID's ratio |
| --- | --- |
| 10 | 0.301 |
| 20 | 0.231 |
| 100 | 0.151 |
| 1000 | 0.100 |

The ID loses once some other column has a higher ratio than that. Even at 1000 rows, a set of weak columns can lose to it. Nodes lower in the tree have fewer rows, so the ID gets stronger there.

</details>

<details class="answers">
<summary>Deeper: C4.5's minimum group size</summary>

C4.5 has a second rule. By default, a split must have at least two branches with 2 rows or more. A column with a different value in every row fails this, so C4.5 does not use it. That covers Customer ID and Day. Column P above fails it too, because one of its two groups has a single row.

A column with a few rows per value, such as a household number, can pass. So still leave identifier columns out by hand.

</details>

<details class="answers">
<summary>Deeper: the shapes table with an Object ID</summary>

The [shapes table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) has 9 rows, 4 Allow and 5 Reject, with entropy 0.991. Number the objects 1 to 9 and keep that number as a column:

| Column | Gain / split info | Ratio |
| --- | --- | --- |
| Object ID | 0.991 / 3.170 | 0.313 |
| Shape | 0.324 / 1.530 | 0.212 |
| Size | 0.229 / 0.991 | 0.231 |
| Colour | 0.186 / 1.392 | 0.134 |

Object ID comes first by both measures, and it is not a usable column. Take it out, and gain picks Shape while gain ratio picks Size. With C4.5's average step the answer is Shape again: the average gain of the three columns is 0.247, and only Shape reaches it. So the measures can give different roots even with no ID column in the table.

</details>

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $S$, $A$ | "S", "A": rows at the node; the column asked about |
| $S_v$ | "S sub v": rows of $S$ whose value is $v$ |
| $\lvert S \rvert$ | "size of S": how many rows |
| $H(S)$ | "H of S": entropy of the class counts at the node |
| $\text{SplitInfo}(S, A)$ | "split info of S and A": entropy of the group sizes |
| $\log_2 n$ | "log base two of n": split information of $n$ single-row groups |

## What to remember

- Information gain favours columns with many values. When every value appears once, the gain equals $H(S)$ and no other column can beat it.
- Split information is the entropy of the group sizes. Gain ratio is the gain divided by the split information. High is good.
- On the twenty customers, gain picks Customer ID (gain 1), but gain ratio picks Car Type (ratio 0.408 against 0.231).
- Gain ratio is not a guarantee: Day still wins on the tennis table (ratio 0.247 against 0.156). Remove identifier columns by hand.
- Split information near 0 inflates the ratio. C4.5 compares ratios only among columns whose gain is at least the average gain across all candidates.

## Test yourself

1. What is the split information when 16 rows are divided into four groups of 4? When 16 rows are each in their own group? When all 16 rows are in one group?

2. The same 20 customers have another column, Shirt Size, with groups: small (3,2), medium (3,4), large (2,2), extra large (2,2). What are the gain, split information, and gain ratio?

3. Give one weakness of information gain, with an example, and a fix.

4. The [ten-loan table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) has 10 rows, (3, 7), parent entropy 0.881. Home Owner splits them into groups of 3 and 7, with gain 0.192. [Marital Status](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) has three branches with groups of 5, 3, and 2, with gain 0.196. If these are the only two columns, which is the root by gain? By gain ratio?

5. A column puts 999 of 1000 rows in one group and has the highest gain ratio. Why should you be careful, and what does C4.5 do?

6. Does [CART](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/) give Customer ID, treated as a category, 20 branches?

7. From memory, draw the twenty customers divided by Gender, Car Type, and Customer ID, with the split information beside each.

> **Answers.**
>
> 1. Four groups of 4: $\log_2 4 = 2$. Each row alone: $\log_2 16 = 4$. One group: 0.
>
> 2. The group entropies are $H(3,2) = 0.971$, $H(3,4) = 0.985$, $H(2,2) = 1$, and $H(2,2) = 1$. Weighted entropy: $\tfrac{5}{20}(0.971)$ + $\tfrac{7}{20}(0.985)$ + $\tfrac{4}{20}(1)$ + $\tfrac{4}{20}(1)$ = 0.988. Gain: $1 - 0.988 = 0.012$. Group sizes are 5, 7, 4, 4, giving split information 1.959. Gain ratio: $0.012 / 1.959 = 0.006$.
>
> 3. Information gain favours columns with many different values. For example, a Customer ID column makes every branch pure and achieves the highest possible gain, but a new row with an unseen ID has no branch. Fix: use gain ratio (gain divided by split information), and leave identifier columns out before growing the tree.
>
> 4. By gain: Marital Status (0.196 against 0.192), just barely. Split information for Home Owner, sizes 3 and 7: 0.881. Split information for Marital Status, sizes 5, 3, and 2: 1.485. Gain ratios: Home Owner $0.192 / 0.881 = 0.217$, Marital Status $0.196 / 1.485 = 0.132$. By gain ratio: Home Owner. (Home Owner's split information equals the parent's entropy only because its group sizes happen also to be 3 and 7.)
>
> 5. Split information is near 0 (about 0.011), so dividing by it makes even a tiny gain look large. C4.5 first computes the average gain across all candidate columns and keeps only those with at least the average gain, then picks the highest ratio among those.
>
> 6. No. CART always splits into exactly two groups, never more.
>
> 7. Gender: two groups of 10, split information 1. Car Type: groups of 4, 8, and 8, split information 1.522. Customer ID: twenty groups of one, split information 4.322.

## Figures

```html figure=fiverows
<svg viewBox="0 0 300 198" role="img" aria-label="Five rows, 2 Yes and 3 No, split by the column x1, which has the values 1 to 5. Each value gets a branch with one row: Yes, No, Yes, No, No. Every group is pure.">
  <style>.fiverows-yes { fill: var(--accent); stroke: var(--accent); } .fiverows-no { fill: var(--bg); stroke: var(--fg); }</style>
  <line class="fig-line" x1="150" y1="34" x2="30" y2="84"/>
  <line class="fig-line" x1="150" y1="34" x2="90" y2="84"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="84"/>
  <line class="fig-line" x1="150" y1="34" x2="210" y2="84"/>
  <line class="fig-line" x1="150" y1="34" x2="270" y2="84"/>
  <rect class="fig-box" x="135.4" y="10" width="29.2" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">x1</text>
  <text class="fig-note" x="228" y="26" text-anchor="middle">2 Yes, 3 No</text>
  <rect class="fig-box" x="8" y="84" width="44" height="48" rx="8"/>
  <path class="fiverows-yes" d="M30 95 l5 9 h-10 z"/>
  <text class="fig-note" x="30" y="122" text-anchor="middle">Yes</text>
  <text class="fig-note" x="30" y="148" text-anchor="middle">1</text>
  <rect class="fig-box" x="68" y="84" width="44" height="48" rx="8"/>
  <rect class="fiverows-no" x="86" y="96" width="8" height="8"/>
  <text class="fig-note" x="90" y="122" text-anchor="middle">No</text>
  <text class="fig-note" x="90" y="148" text-anchor="middle">2</text>
  <rect class="fig-box" x="128" y="84" width="44" height="48" rx="8"/>
  <path class="fiverows-yes" d="M150 95 l5 9 h-10 z"/>
  <text class="fig-note" x="150" y="122" text-anchor="middle">Yes</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">3</text>
  <rect class="fig-box" x="188" y="84" width="44" height="48" rx="8"/>
  <rect class="fiverows-no" x="206" y="96" width="8" height="8"/>
  <text class="fig-note" x="210" y="122" text-anchor="middle">No</text>
  <text class="fig-note" x="210" y="148" text-anchor="middle">4</text>
  <rect class="fig-box" x="248" y="84" width="44" height="48" rx="8"/>
  <rect class="fiverows-no" x="266" y="96" width="8" height="8"/>
  <text class="fig-note" x="270" y="122" text-anchor="middle">No</text>
  <text class="fig-note" x="270" y="148" text-anchor="middle">5</text>
  <text class="fig-note" x="150" y="164" text-anchor="middle">value of x1</text>
  <text class="fig-note" x="150" y="188" text-anchor="middle">every entropy is 0</text>
</svg>
```

```html figure=toscale
<svg viewBox="0 0 300 264" role="img" aria-label="The same twenty customers divided by three columns, drawn to scale. Gender: two groups of 10, split information 1. Car Type: groups of 4, 8 and 8, split information 1.522. Customer ID: twenty groups of one, split information 4.322.">
  <style>.toscale-yes { fill: var(--accent); stroke: var(--accent); } .toscale-no { fill: var(--bg); stroke: var(--fg); } .toscale-cell { fill: var(--surface); stroke: var(--muted); } .toscale-hot { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="10" y="18" text-anchor="start">Gender</text>
  <text class="fig-note" x="290" y="18" text-anchor="end">split information 1</text>
  <rect class="toscale-cell" x="18" y="28" width="130" height="26" rx="2"/>
  <path class="toscale-yes" d="M24.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M37.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M50.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M63.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M76.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M89.5 36 l5 9 h-10 z"/>
  <rect class="toscale-no" x="98.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="111.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="124.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="137.5" y="37" width="8" height="8"/>
  <text class="fig-note" x="83" y="70" text-anchor="middle">male</text>
  <rect class="toscale-cell" x="152" y="28" width="130" height="26" rx="2"/>
  <path class="toscale-yes" d="M158.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M171.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M184.5 36 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M197.5 36 l5 9 h-10 z"/>
  <rect class="toscale-no" x="206.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="219.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="232.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="245.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="258.5" y="37" width="8" height="8"/>
  <rect class="toscale-no" x="271.5" y="37" width="8" height="8"/>
  <text class="fig-note" x="217" y="70" text-anchor="middle">female</text>
  <text class="fig-text" x="10" y="98" text-anchor="start">Car Type</text>
  <text class="fig-note" x="290" y="98" text-anchor="end">split information 1.522</text>
  <rect class="toscale-cell" x="16" y="108" width="52" height="26" rx="2"/>
  <path class="toscale-yes" d="M22.5 116 l5 9 h-10 z"/>
  <rect class="toscale-no" x="31.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="44.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="57.5" y="117" width="8" height="8"/>
  <text class="fig-note" x="42" y="150" text-anchor="middle">family</text>
  <rect class="toscale-cell" x="72" y="108" width="104" height="26" rx="2"/>
  <path class="toscale-yes" d="M78.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M91.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M104.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M117.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M130.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M143.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M156.5 116 l5 9 h-10 z"/>
  <path class="toscale-yes" d="M169.5 116 l5 9 h-10 z"/>
  <text class="fig-note" x="124" y="150" text-anchor="middle">sports</text>
  <rect class="toscale-cell" x="180" y="108" width="104" height="26" rx="2"/>
  <path class="toscale-yes" d="M186.5 116 l5 9 h-10 z"/>
  <rect class="toscale-no" x="195.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="208.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="221.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="234.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="247.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="260.5" y="117" width="8" height="8"/>
  <rect class="toscale-no" x="273.5" y="117" width="8" height="8"/>
  <text class="fig-note" x="232" y="150" text-anchor="middle">luxury</text>
  <text class="fig-text" x="10" y="178" text-anchor="start">Customer ID</text>
  <text class="fig-note" x="290" y="178" text-anchor="end">split information 4.322</text>
  <rect class="toscale-hot" x="10" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M17 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="24" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M31 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="38" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M45 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="52" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M59 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="66" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M73 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="80" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M87 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="94" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M101 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="108" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M115 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="122" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M129 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="136" y="188" width="14" height="26" rx="2"/>
  <path class="toscale-yes" d="M143 196 l5 9 h-10 z"/>
  <rect class="toscale-hot" x="150" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="153" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="164" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="167" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="178" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="181" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="192" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="195" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="206" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="209" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="220" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="223" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="234" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="237" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="248" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="251" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="262" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="265" y="197" width="8" height="8"/>
  <rect class="toscale-hot" x="276" y="188" width="14" height="26" rx="2"/>
  <rect class="toscale-no" x="279" y="197" width="8" height="8"/>
  <text class="fig-note" x="150" y="230" text-anchor="middle">20 groups of one</text>
  <path class="toscale-yes" d="M94 246 l5 9 h-10 z"/>
  <text class="fig-note" x="104" y="255" text-anchor="start">C0</text>
  <rect class="toscale-no" x="166" y="247" width="8" height="8"/>
  <text class="fig-note" x="180" y="255" text-anchor="start">C1</text>
</svg>
```

```html figure=twopicks
<svg viewBox="0 0 300 248" role="img" aria-label="Two bar charts on one scale. Gain: Gender 0.029, Car Type 0.620, Customer ID 1, the highest. Gain ratio: Gender 0.029, Car Type 0.408, the highest, Customer ID 0.231.">
  <style>.twopicks-bar { fill: var(--muted); } .twopicks-top { fill: var(--accent); }</style>
  <text class="fig-text" x="10" y="18" text-anchor="start">gain</text>
  <text class="fig-note" x="90" y="44" text-anchor="end">Gender</text>
  <rect class="twopicks-bar" x="96" y="30" width="4.9" height="20" rx="0" data-value="0.0290" data-dim="w"/>
  <text class="fig-note" x="106.9" y="44" text-anchor="start">0.029</text>
  <text class="fig-note" x="90" y="72" text-anchor="end">Car Type</text>
  <rect class="twopicks-bar" x="96" y="58" width="105.5" height="20" rx="0" data-value="0.6203" data-dim="w"/>
  <text class="fig-note" x="207.5" y="72" text-anchor="start">0.620</text>
  <text class="fig-text" x="90" y="100" text-anchor="end">Customer ID</text>
  <rect class="twopicks-top" x="96" y="86" width="170" height="20" rx="0" data-value="1.0000" data-dim="w"/>
  <text class="fig-text" x="272" y="100" text-anchor="start">1</text>
  <line class="fig-line" x1="96" y1="26" x2="96" y2="110"/>
  <text class="fig-text" x="10" y="142" text-anchor="start">gain ratio</text>
  <text class="fig-note" x="90" y="168" text-anchor="end">Gender</text>
  <rect class="twopicks-bar" x="96" y="154" width="4.9" height="20" rx="0" data-value="0.0290" data-dim="w"/>
  <text class="fig-note" x="106.9" y="168" text-anchor="start">0.029</text>
  <text class="fig-text" x="90" y="196" text-anchor="end">Car Type</text>
  <rect class="twopicks-top" x="96" y="182" width="69.3" height="20" rx="0" data-value="0.4076" data-dim="w"/>
  <text class="fig-text" x="171.3" y="196" text-anchor="start">0.408</text>
  <text class="fig-note" x="90" y="224" text-anchor="end">Customer ID</text>
  <rect class="twopicks-bar" x="96" y="210" width="39.3" height="20" rx="0" data-value="0.2314" data-dim="w"/>
  <text class="fig-note" x="141.3" y="224" text-anchor="start">0.231</text>
  <line class="fig-line" x1="96" y1="150" x2="96" y2="234"/>
</svg>
```

```html figure=stillday
<svg viewBox="0 0 300 174" role="img" aria-label="Gain ratio of five columns on the fourteen tennis days. Day 0.247, Outlook 0.156, Humidity 0.152, Wind 0.049, Temperature 0.019. Day is still the highest.">
  <style>.stillday-bar { fill: var(--muted); } .stillday-top { fill: var(--accent); }</style>
  <text class="fig-text" x="10" y="18" text-anchor="start">gain ratio</text>
  <text class="fig-text" x="90" y="44" text-anchor="end">Day</text>
  <rect class="stillday-top" x="96" y="30" width="148.2" height="20" rx="0" data-value="0.2470" data-dim="w"/>
  <text class="fig-text" x="250.2" y="44" text-anchor="start">0.247</text>
  <text class="fig-note" x="90" y="72" text-anchor="end">Outlook</text>
  <rect class="stillday-bar" x="96" y="58" width="93.9" height="20" rx="0" data-value="0.1564" data-dim="w"/>
  <text class="fig-note" x="195.9" y="72" text-anchor="start">0.156</text>
  <text class="fig-note" x="90" y="100" text-anchor="end">Humidity</text>
  <rect class="stillday-bar" x="96" y="86" width="91.1" height="20" rx="0" data-value="0.1518" data-dim="w"/>
  <text class="fig-note" x="193.1" y="100" text-anchor="start">0.152</text>
  <text class="fig-note" x="90" y="128" text-anchor="end">Wind</text>
  <rect class="stillday-bar" x="96" y="114" width="29.3" height="20" rx="0" data-value="0.0488" data-dim="w"/>
  <text class="fig-note" x="131.3" y="128" text-anchor="start">0.049</text>
  <text class="fig-note" x="90" y="156" text-anchor="end">Temperature</text>
  <rect class="stillday-bar" x="96" y="142" width="11.3" height="20" rx="0" data-value="0.0188" data-dim="w"/>
  <text class="fig-note" x="113.3" y="156" text-anchor="start">0.019</text>
  <line class="fig-line" x1="96" y1="26" x2="96" y2="166"/>
</svg>
```
