---
title: "Information gain"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How much entropy a question removes, worked out on fourteen days of tennis."
---

In the [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/), we scored a question by its weighted entropy: the lower, the better. That worked on four days, where two columns scored 0, the best score possible. But a weighted entropy of 0.5 on its own means little. If the entropy before the question was 0.811, the question was a real help. If the entropy before was already 0.5, the question did nothing at all.

What is missing is the size of the drop. **Information gain** measures exactly that: how much entropy a question takes away. It is the usual score in textbooks, and libraries like scikit-learn offer it as one of their measures.

This post works it out in full on fourteen rows and four columns, where no column scores 0 and the differences are smaller. By the end you will know how the root of the [finished tennis tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) is chosen.

## The drop in entropy

Take the four days from the post before. The class counts are (3, 1), and the [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) of that group is 0.811. After asking Forecast, the [weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) fell to 0.5.

How much of the 0.811 did Forecast take away?

```figure
drop
Two bars on one scale, before and after a question. The missing piece is the information gain.
```

The answer is $0.811 - 0.5 = 0.311$. That missing piece is the gain.

### The formula

The gain of splitting a set $S$ on a column $A$ is:

$$
\begin{aligned}
&\text{Gain}(S, A) \\
&= H(S) - \sum_{v}
  \frac{|S_v|}{|S|} \, H(S_v)
\end{aligned}
$$

The first term, $H(S)$, is the [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) of the class column at this node, before any question is asked. The second term is the [weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) $H(S \mid A)$ we computed in the previous post. So the formula is simply:

$$
\text{Gain}(S, A) = H(S) - H(S \mid A)
$$

Here $S$ is the set of rows at the node, $A$ is the column (attribute) being asked about, $v$ is one of that column's values, $S_v$ is the subset of rows where the column has value $v$, and $|S|$ is how many rows are in $S$.

The node being split is called the **parent node**, and the groups it creates are the **child nodes**. In those terms: gain equals the parent's entropy minus the weighted average of the children's entropies.

It is often described as the expected reduction in entropy. "Expected" here means averaged over the rows: a single row may land in a child that is more mixed than the parent, but the weighted average across all children never rises above the parent's entropy.

The unit is bits (because we use log base 2).

This formula applies to a column of categories, with one group per value. A column of numbers needs a cut-off first, which is a topic for [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).

### High or low?

Is a high gain wanted, or a low one?

High. A gain is something won. Entropy measures how mixed a group is, so low entropy is good. Gain measures how much of that mixture went away, so high gain is good. It is easy to swap the two by mistake.

Does the gain fall when the weighted entropy is large? Yes. If the parent's entropy is 1 and the weighted entropy is 0.2, the gain is 0.8. If the weighted entropy is 0.9, the gain is only 0.1.

Notice that at a single node, $H(S)$ is the same number for every column. So the column with the highest gain is always the same as the column with the lowest weighted entropy (or the same tie). They are two ways to say one rule.

Then why bother with gain at all? Because it tells you how much the question actually helped, not only which column is best. A gain near 0 means the question is hardly worth asking.

One caution: compare gains only among columns at the same node. A gain of 0.3 at one node and 0.3 at another may start from different parent entropies, and then they do not mean the same thing.

### Limits of the gain

The gain is never below 0, because weighted entropy never exceeds the entropy before the split (as shown in the [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/)).

It is exactly 0 when every child has the same class shares as the parent. In the four days, Wind has only one value, so there is one child identical to the parent: $0.811 - 0.811 = 0$.

The gain is never above $H(S)$. It equals $H(S)$ exactly when every child is [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) (entropy 0). In the four days, Sky splits into pure groups: $0.811 - 0 = 0.811$.

So with two classes the gain is always between 0 and 1 (since entropy peaks at 1 for two classes). If you ever get a negative gain, or a gain above 1 on a two-class problem, there is a slip in the arithmetic.

## The data: fourteen days of tennis

The target column is whether tennis was played that day, Yes or No. There are four columns, all categories. The [finished tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) for these rows was shown earlier. Now we find out how its root is chosen.

| Day | Outlook, Temperature, Humidity, Wind | Played? |
| --- | --- | --- |
| D1 | Sunny, Hot, High, Weak | No |
| D2 | Sunny, Hot, High, Strong | No |
| D3 | Overcast, Hot, High, Weak | Yes |
| D4 | Rain, Mild, High, Weak | Yes |
| D5 | Rain, Cool, Normal, Weak | Yes |
| D6 | Rain, Cool, Normal, Strong | No |
| D7 | Overcast, Cool, Normal, Strong | Yes |
| D8 | Sunny, Mild, High, Weak | No |
| D9 | Sunny, Cool, Normal, Weak | Yes |
| D10 | Rain, Mild, Normal, Weak | Yes |
| D11 | Sunny, Mild, Normal, Strong | Yes |
| D12 | Overcast, Mild, High, Strong | Yes |
| D13 | Overcast, Hot, Normal, Weak | Yes |
| D14 | Rain, Mild, High, Strong | No |

The plan: first compute the entropy of the class column once. Then, for each of the four columns, count the groups, find each group's entropy, compute the weighted entropy, and subtract to get the gain. The column with the highest gain becomes the [root](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).

### Parent entropy

Writing counts as (Yes, No), the whole table has (9, 5).

$$
\begin{aligned}
H(9, 5)
  &= -\tfrac{9}{14} \log_2 \tfrac{9}{14} \\
  &\quad - \tfrac{5}{14} \log_2 \tfrac{5}{14} \\
  &= 0.410 + 0.531 \\
  &= 0.940
\end{aligned}
$$

Those two terms, 0.410 and 0.531, were already worked out in the [entropy post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).

Is 0.940 the entropy of the target column? Yes. It is the entropy of the class column alone, with no other column involved yet. It belongs to the node being split, so it is also called the parent entropy.

The value 0.940, close to 1, tells you the classes are fairly even: 9 Yes against 5 No.

## Wind

Weak days: D1, D3, D4, D5, D8, D9, D10, D13. That is 8 days, with counts (6, 2).

Strong days: D2, D6, D7, D11, D12, D14. That is 6 days, with counts (3, 3).

A quick check: 6 + 3 = 9 Yes, 2 + 3 = 5 No. The group counts must always add back to the parent's counts.

One of the two entropies needs no calculation. Which one?

$H(3, 3) = 1$, because it is an even mix: half and half always gives entropy 1. (A tempting wrong answer is 0, but 0 is for a [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) group, not an even one.)

For $H(6, 2)$: $\tfrac{6}{8} = \tfrac{3}{4}$, the same shares as (3, 1), which we already know is 0.811. That comes from the two terms $0.311 + 0.500$.

The weights are 8 of 14 days for Weak and 6 of 14 for Strong.

$$
\begin{aligned}
H(S \mid \text{Wind})
  &= \tfrac{8}{14} \times 0.811 \\
  &\quad + \tfrac{6}{14} \times 1 \\
  &= 0.464 + 0.429 \\
  &= 0.892
\end{aligned}
$$

(The rounded parts add to 0.893. The exact sum is 0.8922.)

$$
\begin{aligned}
\text{Gain}(S, \text{Wind})
  &= 0.940 - 0.892 \\
  &= 0.048
\end{aligned}
$$

Where does that 0.811 come from? It is the entropy of the Weak days alone, $H(6, 2)$. It is one group's entropy, not the answer yet. To get the answer you weight it, add the Strong part, and subtract the total from the parent entropy 0.940.

Very little was gained here: about 5 percent of 0.940. But only the other columns can say whether that is the lowest.

## Humidity

High days: D1, D2, D3, D4, D8, D12, D14. That is 7 days, with counts (3, 4).

Normal days: D5, D6, D7, D9, D10, D11, D13. That is 7 days, with counts (6, 1).

Before calculating, which group is nearly even, and which leans one way? Will Humidity beat Wind?

The group (3, 4) is almost even, so its entropy should be close to 1. The group (6, 1) is mostly Yes, so its entropy should be clearly lower. That second group, with 6 of 7 in one class, looks like it will pull the weighted entropy down and give Humidity a larger gain than Wind.

$$
\begin{aligned}
H(3, 4)
  &= -\tfrac{3}{7} \log_2 \tfrac{3}{7} \\
  &\quad - \tfrac{4}{7} \log_2 \tfrac{4}{7} \\
  &= 0.524 + 0.461 \\
  &= 0.985
\end{aligned}
$$

$$
\begin{aligned}
H(6, 1)
  &= -\tfrac{6}{7} \log_2 \tfrac{6}{7} \\
  &\quad - \tfrac{1}{7} \log_2 \tfrac{1}{7} \\
  &= 0.191 + 0.401 \\
  &= 0.592
\end{aligned}
$$

Notice that 0.592 is not close to 0, even though 6 of 7 rows are Yes. The [entropy curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) is steep near its ends, so one odd row out of seven still costs a lot of entropy.

$$
\begin{aligned}
H(S \mid \text{Humidity})
  &= \tfrac{7}{14} \times 0.985 \\
  &\quad + \tfrac{7}{14} \times 0.592 \\
  &= 0.788
\end{aligned}
$$

$$
\begin{aligned}
&\text{Gain}(S, \text{Humidity}) \\
  &= 0.940 - 0.788 \\
  &= 0.152
\end{aligned}
$$

A common slip: forgetting the weights $\tfrac{7}{14}$. If you wrote $0.940 - 0.985 - 0.592$, you would get a negative number, which is impossible for a gain. That is how the slip shows itself.

```figure
splits
The same 14 days split by Humidity and by Wind. The number under each group is its entropy.
```

Why does Humidity win, even though its High group (entropy 0.985) is almost as mixed as Wind's Strong group (entropy 1)? Because its Normal group is 6 to 1 and holds half the days. That low-entropy half pulls the weighted average down, giving Humidity about three times the gain of Wind.

## Outlook and Temperature

Try working out Outlook yourself before reading on. There are three groups now, but the steps are the same.

| Value | Yes, No | Entropy |
| --- | --- | --- |
| Sunny | (2, 3) | 0.971 |
| Overcast | (4, 0) | 0 |
| Rain | (3, 2) | 0.971 |

A few shortcuts: (2, 3) and (3, 2) have the same entropy, because swapping the two classes does not change how mixed the group is. (4, 0) is [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), so its entropy is 0. The only new calculation is $H(2, 3)$: $0.529 + 0.442 = 0.971$.

Sunny has 5 days, Overcast 4, Rain 5.

$$
\begin{aligned}
H(S \mid \text{Outlook})
  &= \tfrac{5}{14} \times 0.971 \\
  &\quad + \tfrac{4}{14} \times 0 \\
  &\quad + \tfrac{5}{14} \times 0.971 \\
  &= 0.694
\end{aligned}
$$

$$
\begin{aligned}
&\text{Gain}(S, \text{Outlook}) \\
  &= 0.940 - 0.694 \\
  &= 0.247
\end{aligned}
$$

Now Temperature.

| Value | Yes, No | Entropy |
| --- | --- | --- |
| Hot | (2, 2) | 1 |
| Mild | (4, 2) | 0.918 |
| Cool | (3, 1) | 0.811 |

Again, shortcuts help: (2, 2) is an even split, so entropy 1. (4, 2) has the same shares as (2, 1), giving 0.918. (3, 1) is the familiar 0.811.

Hot has 4 days, Mild 6, Cool 4.

$$
\begin{aligned}
H(S \mid \text{Temp})
  &= \tfrac{4}{14} \times 1 \\
  &\quad + \tfrac{6}{14} \times 0.918 \\
  &\quad + \tfrac{4}{14} \times 0.811 \\
  &= 0.911
\end{aligned}
$$

$$
\begin{aligned}
&\text{Gain}(S, \text{Temp}) \\
  &= 0.940 - 0.911 \\
  &= 0.029
\end{aligned}
$$

A note on rounding: $0.940 - 0.694$ gives 0.246, but the unrounded entropies give 0.2467, which rounds to 0.247. Some books print 0.246 for Outlook and 0.151 for Humidity for the same reason. The column ordering is the same either way.

## Choosing the root

Which column is the root?

| Column | Weighted | Gain |
| --- | --- | --- |
| Outlook | 0.694 | 0.247 |
| Humidity | 0.788 | 0.152 |
| Wind | 0.892 | 0.048 |
| Temperature | 0.911 | 0.029 |

```figure
gains
Four bars of the same length, one per column, each cut into weighted entropy and gain. The longest gain piece is at the same time the shortest remaining piece.
```

The figure makes it clear why the two rules agree: the bar with the longest gain piece is the one with the shortest "still mixed" piece. Highest gain and lowest weighted entropy always pick the same column.

**Outlook is the root.** Its main advantage is the Overcast group: 4 days, all Yes, [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) and immediately a [leaf](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).

Even the best question takes away only about a quarter of the entropy (0.247 of 0.940). The Sunny and Rain groups are still mixed, with 5 days each, and need more questions. How those [branches](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) are grown is the topic of the [next post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/).

Remember that tree-building is [greedy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/): gain looks only one question ahead. A column with a small gain at the root can be the best choice inside a branch later.

### In Java

```java
static double gain(int[] parent, int[]... groups) {
  return entropy(parent) - weighted(groups);
}
```

This uses the [`entropy`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) and [`weighted`](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) methods from the two previous posts. With `int[] all = {9, 5}`, `int[] weak = {6, 2}`, and `int[] strong = {3, 3}`, the call `gain(all, weak, strong)` returns 0.04812703040826949.

One condition: the groups' counts must add up to the parent's counts, class by class. The method does not check this.

## Working from counts alone

You do not need a full table to compute the gain. The class counts of the parent and the children are enough.

**Example 1.** A node has 20 rows: 12 of class A, 8 of class B. A question splits it into (9, 1) and (3, 7). How good is the split?

First, check that the counts add up: 9 + 3 = 12 and 1 + 7 = 8. Good.

Parent entropy:

$$
\begin{aligned}
H(12, 8)
  &= 0.442 + 0.529 \\
  &= 0.971
\end{aligned}
$$

Children:

$$
\begin{aligned}
H(9, 1) &= 0.137 + 0.332 = 0.469 \\
H(3, 7) &= 0.521 + 0.360 = 0.881
\end{aligned}
$$

Each child has 10 of the 20 rows, so both weights are $\tfrac{10}{20}$.

$$
\begin{aligned}
&\tfrac{10}{20} \times 0.469
  + \tfrac{10}{20} \times 0.881 \\
&= 0.675 \\
&0.971 - 0.675 = 0.296
\end{aligned}
$$

```figure
twenty
Twenty rows split into two groups of ten. The parent has entropy 0.971, the children 0.469 and 0.881, giving a gain of 0.296.
```

This is a useful split. About 30 percent of the parent's entropy is gone. One child is nearly pure (9 to 1), and the two children lean to different classes.

**Example 2.** Try this one first. Fourteen loans: 9 repaid, 5 defaulted. Split by income: High (6, 2), Low (3, 3). Is it a good split?

The parent is $H(9, 5) = 0.940$. High is 0.811. Low is 1. The weighted entropy is 0.892. The gain is 0.048.

These are exactly the same counts as Wind above, so the numbers come out the same. Only the counts matter, not what the column represents.

This is a poor split. About 5 percent of the entropy is gone. The Low-income group is an even mix, telling you nothing about whether the loan will be repaid.

A second way to see the quality of a split: name the most common class in each group and count how many rows you get right.

For the 20 rows: before the split, you would guess class A for everyone and get 12 right. After the split, you guess A in the (9, 1) group and B in the (3, 7) group: 9 + 7 = 16 right. A clear improvement.

For the 14 loans: before the split, guess "repaid" for everyone and get 9 right. After the split, guess "repaid" in the High group and "defaulted" in the Low group: 6 + 3 = 9 right. No improvement at all.

There is no fixed line between "good" and "poor." Compare a gain with the entropy it started from, and with the gains of the other columns at that same node.

### One weakness of gain

Consider using the day's name (D1 to D14) as a column. It has 14 values, so it creates 14 groups of one row each. Every group is [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/): its weighted entropy is 0, and the gain is 0.940, the highest possible. But a rule based on day names is useless for a new day you have never seen.

Gain favours columns with many different values. So leave out row numbers and names before you start. A corrected measure called the **gain ratio**, covered in [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/), weakens this pull towards columns with many values, but does not always remove it.

## The names behind the algorithm

Several named algorithms use this same idea of splitting rows at a node. They differ in which measure picks the question and how many branches a split can have.

**Hunt's algorithm** is the general scheme. If the rows at a node all belong to one class, make it a [leaf](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/). Otherwise, choose a question, split, and repeat in each [branch](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/). It does not fix which measure chooses the question.

**ID3** (Iterative Dichotomiser 3) is that scheme with information gain as the measure, applied to columns of categories with one branch per value.

Some references use "Hunt's algorithm" for the version that picks the lowest weighted entropy and "ID3" for the version that picks the highest gain. Because both choose the same column (as long as ties are broken the same way), they [grow the same tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).

**C4.5** follows ID3. It uses the gain ratio instead of raw gain, and also handles number columns and missing values.

**CART** (Classification and Regression Trees) usually uses the Gini index for classification, another measure of how mixed a group is. Every split has exactly two branches.

| Name | Measure | Branches |
| --- | --- | --- |
| Hunt's | not fixed | not fixed |
| ID3 | info gain | one per value |
| C4.5 | gain ratio | one per value |
| CART | Gini index | always two |

For number columns in C4.5, splits produce two branches. The [gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/) and the [Gini index](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/) are topics for week 8.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $S$ | "S": the rows at the node being split |
| $A$ | "A": the column (attribute) asked about |
| $v$ | "v": one value of that column |
| $S_v$ | "S v": the rows of $S$ whose value is $v$ |
| $\lvert S \rvert$ | "size of S": how many rows |
| $H(S)$ | "H of S": entropy of the class at the node |
| $H(S \mid A)$ | "H of S given A": weighted entropy after asking $A$ |
| $\text{Gain}(S, A)$ | "gain of S and A": the drop in entropy |
| $H(9, 5)$ | "H of nine, five": entropy of a group with 9 Yes and 5 No |

## What to remember

- Gain = entropy before minus weighted entropy after.
- Entropy: low is good. Gain: high is good.
- At one node, highest gain and lowest weighted entropy always choose the same column.
- Gain is between 0 and the entropy of the node.
- Tennis data: Outlook 0.247 (the root), Humidity 0.152, Wind 0.048, Temperature 0.029.
- ID3 is Hunt's scheme with information gain as the measure.

## Test yourself

1. Ten rows, (6, 4), split into (4, 0) and (2, 4). What is the gain?

2. Without a calculation: 16 rows, (8, 8), split into (4, 4) and (4, 4). What is the gain?

3. Someone gets a gain of 1.2 on a table with two classes. Another person gets $-0.05$. What can you say?

4. Two people score the same columns at the same node. One picks the lowest weighted entropy, the other the highest gain. Can they choose different columns?

5. From the [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/): ten loans, (3, 7), entropy 0.881. Home owner: weighted entropy 0.690. Marital status: weighted entropy 0.685. What are the gains, and which column comes first?

6. A library always splits a node in two and uses the Gini index. Is it ID3, C4.5, or CART?

7. Draw from memory two bars of length 0.940, one for Outlook and one for Wind, each cut into what is left and the gain.

> **Answers.**
>
> 1. Parent $H(6, 4) = 0.971$. Weighted entropy: $0.4 \times 0 + 0.6 \times 0.918 = 0.551$. Gain: $0.971 - 0.551 = 0.420$.
>
> 2. Zero. Both children have the same class shares as the parent, (4, 4) is still half and half.
>
> 3. Both are wrong. Gain is never below 0 and never above the parent's entropy, which is at most 1 for two classes.
>
> 4. No, except when two columns tie. The parent's entropy is the same number for every column, so the column with the lowest weighted entropy automatically has the highest gain.
>
> 5. Home owner: $0.881 - 0.690 = 0.192$ (from unrounded values). Marital status: $0.881 - 0.685 = 0.196$. Marital status first, by very little.
>
> 6. CART.
>
> 7. Outlook: 0.694 still mixed, 0.247 gain. Wind: 0.892 still mixed, 0.048 gain.

## Figures

```html figure=drop
<svg viewBox="0 0 300 156" role="img" aria-label="Two bars on one scale. Entropy before the question is 0.811. Weighted entropy after asking Forecast is 0.5. The missing piece, 0.311, is the information gain.">
  <style>.drop-bar { fill: var(--surface); stroke: var(--muted); } .drop-gap { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-dasharray: 4 3; } .drop-tick { stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="24" y="20" text-anchor="start">before the question</text>
  <rect class="drop-bar" x="24" y="28" width="202.8" height="26" data-value="0.8113" data-dim="w"/>
  <text class="fig-text" x="32" y="45" text-anchor="start">0.811</text>
  <text class="fig-note" x="24" y="80" text-anchor="start">after asking Forecast</text>
  <rect class="drop-bar" x="24" y="88" width="125" height="26" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="32" y="105" text-anchor="start">0.5</text>
  <rect class="drop-gap" x="149" y="88" width="77.8" height="26" data-value="0.3113" data-dim="w"/>
  <line class="drop-tick" x1="149" y1="124" x2="226.8" y2="124"/>
  <line class="drop-tick" x1="149" y1="119" x2="149" y2="129"/>
  <line class="drop-tick" x1="226.8" y1="119" x2="226.8" y2="129"/>
  <text class="fig-text" x="187.9" y="146" text-anchor="middle">gain 0.311</text>
</svg>
```

```html figure=splits
<svg viewBox="0 0 300 270" role="img" aria-label="The same 14 days, 9 Yes and 5 No, entropy 0.940, split two ways. Humidity: High 3 Yes 4 No, entropy 0.985, Normal 6 Yes 1 No, entropy 0.592, gain 0.152. Wind: Weak 6 Yes 2 No, entropy 0.811, Strong 3 Yes 3 No, entropy 1, gain 0.048.">
  <style>.splits-yes { fill: var(--accent); stroke: var(--accent); } .splits-no { fill: var(--bg); stroke: var(--fg); } .splits-hot { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <path class="splits-yes" d="M100 9 L105 18 L95 18 z"/>
  <text class="fig-note" x="110" y="18" text-anchor="start">Yes</text>
  <rect class="splits-no" x="162" y="10" width="8" height="8"/>
  <text class="fig-note" x="176" y="18" text-anchor="start">No</text>
  <rect class="fig-box" x="97" y="30" width="106" height="38" rx="3"/>
  <g data-count="14">
    <path class="splits-yes" d="M108 37 L113 46 L103 46 z" data-item=""/>
    <path class="splits-yes" d="M122 37 L127 46 L117 46 z" data-item=""/>
    <path class="splits-yes" d="M136 37 L141 46 L131 46 z" data-item=""/>
    <path class="splits-yes" d="M150 37 L155 46 L145 46 z" data-item=""/>
    <path class="splits-yes" d="M164 37 L169 46 L159 46 z" data-item=""/>
    <path class="splits-yes" d="M178 37 L183 46 L173 46 z" data-item=""/>
    <path class="splits-yes" d="M192 37 L197 46 L187 46 z" data-item=""/>
    <path class="splits-yes" d="M108 51 L113 60 L103 60 z" data-item=""/>
    <path class="splits-yes" d="M122 51 L127 60 L117 60 z" data-item=""/>
    <rect class="splits-no" x="132" y="52" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="146" y="52" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="160" y="52" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="174" y="52" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="188" y="52" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="211" y="53" text-anchor="start">H = 0.940</text>
  <line class="fig-line" x1="150" y1="68" x2="76" y2="92"/>
  <rect class="fig-box" x="38.3" y="92" width="75.4" height="24" rx="3"/>
  <text class="fig-text" x="76" y="108" text-anchor="middle">Humidity?</text>
  <line class="fig-line" x1="76" y1="116" x2="40" y2="152"/>
  <rect class="fig-box" x="8" y="152" width="64" height="38" rx="3"/>
  <g data-count="7">
    <path class="splits-yes" d="M19 159 L24 168 L14 168 z" data-item=""/>
    <path class="splits-yes" d="M33 159 L38 168 L28 168 z" data-item=""/>
    <path class="splits-yes" d="M47 159 L52 168 L42 168 z" data-item=""/>
    <rect class="splits-no" x="57" y="160" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="15" y="174" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="29" y="174" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="43" y="174" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="40" y="206" text-anchor="middle">High</text>
  <text class="fig-text" x="40" y="222" text-anchor="middle">0.985</text>
  <line class="fig-line" x1="76" y1="116" x2="112" y2="152"/>
  <rect class="fig-box" x="80" y="152" width="64" height="38" rx="3"/>
  <g data-count="7">
    <path class="splits-yes" d="M91 159 L96 168 L86 168 z" data-item=""/>
    <path class="splits-yes" d="M105 159 L110 168 L100 168 z" data-item=""/>
    <path class="splits-yes" d="M119 159 L124 168 L114 168 z" data-item=""/>
    <path class="splits-yes" d="M133 159 L138 168 L128 168 z" data-item=""/>
    <path class="splits-yes" d="M91 173 L96 182 L86 182 z" data-item=""/>
    <path class="splits-yes" d="M105 173 L110 182 L100 182 z" data-item=""/>
    <rect class="splits-no" x="115" y="174" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="112" y="206" text-anchor="middle">Normal</text>
  <text class="fig-text" x="112" y="222" text-anchor="middle">0.592</text>
  <rect class="splits-hot" x="34" y="236" width="84" height="24" rx="3"/>
  <text class="fig-text" x="76" y="252" text-anchor="middle">gain 0.152</text>
  <line class="fig-line" x1="150" y1="68" x2="224" y2="92"/>
  <rect class="fig-box" x="199.5" y="92" width="49" height="24" rx="3"/>
  <text class="fig-text" x="224" y="108" text-anchor="middle">Wind?</text>
  <line class="fig-line" x1="224" y1="116" x2="188" y2="152"/>
  <rect class="fig-box" x="156" y="152" width="64" height="38" rx="3"/>
  <g data-count="8">
    <path class="splits-yes" d="M167 159 L172 168 L162 168 z" data-item=""/>
    <path class="splits-yes" d="M181 159 L186 168 L176 168 z" data-item=""/>
    <path class="splits-yes" d="M195 159 L200 168 L190 168 z" data-item=""/>
    <path class="splits-yes" d="M209 159 L214 168 L204 168 z" data-item=""/>
    <path class="splits-yes" d="M167 173 L172 182 L162 182 z" data-item=""/>
    <path class="splits-yes" d="M181 173 L186 182 L176 182 z" data-item=""/>
    <rect class="splits-no" x="191" y="174" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="205" y="174" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="188" y="206" text-anchor="middle">Weak</text>
  <text class="fig-text" x="188" y="222" text-anchor="middle">0.811</text>
  <line class="fig-line" x1="224" y1="116" x2="260" y2="152"/>
  <rect class="fig-box" x="228" y="152" width="64" height="38" rx="3"/>
  <g data-count="6">
    <path class="splits-yes" d="M239 159 L244 168 L234 168 z" data-item=""/>
    <path class="splits-yes" d="M253 159 L258 168 L248 168 z" data-item=""/>
    <path class="splits-yes" d="M267 159 L272 168 L262 168 z" data-item=""/>
    <rect class="splits-no" x="277" y="160" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="235" y="174" width="8" height="8" data-item=""/>
    <rect class="splits-no" x="249" y="174" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="260" y="206" text-anchor="middle">Strong</text>
  <text class="fig-text" x="260" y="222" text-anchor="middle">1</text>
  <rect class="fig-box" x="182" y="236" width="84" height="24" rx="3"/>
  <text class="fig-text" x="224" y="252" text-anchor="middle">gain 0.048</text>
</svg>
```

```html figure=gains
<svg viewBox="0 0 300 188" role="img" aria-label="Four bars of the same length, 0.940. Each is cut into weighted entropy and gain. Outlook 0.694 and 0.247, Humidity 0.788 and 0.152, Wind 0.892 and 0.048, Temperature 0.911 and 0.029.">
  <style>.gains-rest { fill: var(--surface); } .gains-edge { fill: none; stroke: var(--muted); } .gains-part { fill: var(--muted); } .gains-top { fill: var(--accent); }</style>
  <text class="fig-note" x="86" y="18" text-anchor="start">still mixed</text>
  <text class="fig-text" x="254" y="18" text-anchor="end">gain</text>
  <text class="fig-text" x="78" y="45" text-anchor="end">Outlook</text>
  <rect class="gains-rest" x="86" y="30" width="123.9" height="22" data-value="0.6935" data-dim="w"/>
  <rect class="gains-top" x="209.9" y="30" width="44.1" height="22" data-value="0.2467" data-dim="w"/>
  <rect class="gains-edge" x="86" y="30" width="168" height="22"/>
  <text class="fig-note" x="94" y="45" text-anchor="start">0.694</text>
  <text class="fig-text" x="260" y="45" text-anchor="start">0.247</text>
  <text class="fig-text" x="78" y="77" text-anchor="end">Humidity</text>
  <rect class="gains-rest" x="86" y="62" width="140.9" height="22" data-value="0.7885" data-dim="w"/>
  <rect class="gains-part" x="226.9" y="62" width="27.1" height="22" data-value="0.1518" data-dim="w"/>
  <rect class="gains-edge" x="86" y="62" width="168" height="22"/>
  <text class="fig-note" x="94" y="77" text-anchor="start">0.788</text>
  <text class="fig-text" x="260" y="77" text-anchor="start">0.152</text>
  <text class="fig-text" x="78" y="109" text-anchor="end">Wind</text>
  <rect class="gains-rest" x="86" y="94" width="159.4" height="22" data-value="0.8922" data-dim="w"/>
  <rect class="gains-part" x="245.4" y="94" width="8.6" height="22" data-value="0.0481" data-dim="w"/>
  <rect class="gains-edge" x="86" y="94" width="168" height="22"/>
  <text class="fig-note" x="94" y="109" text-anchor="start">0.892</text>
  <text class="fig-text" x="260" y="109" text-anchor="start">0.048</text>
  <text class="fig-text" x="78" y="141" text-anchor="end">Temperature</text>
  <rect class="gains-rest" x="86" y="126" width="162.8" height="22" data-value="0.9111" data-dim="w"/>
  <rect class="gains-part" x="248.8" y="126" width="5.2" height="22" data-value="0.0292" data-dim="w"/>
  <rect class="gains-edge" x="86" y="126" width="168" height="22"/>
  <text class="fig-note" x="94" y="141" text-anchor="start">0.911</text>
  <text class="fig-text" x="260" y="141" text-anchor="start">0.029</text>
  <line class="fig-line" x1="86" y1="160" x2="254" y2="160"/>
  <line class="fig-line" x1="86" y1="155" x2="86" y2="165"/>
  <line class="fig-line" x1="254" y1="155" x2="254" y2="165"/>
  <text class="fig-note" x="170" y="178" text-anchor="middle">0.940 for every column</text>
</svg>
```

```html figure=twenty
<svg viewBox="0 0 300 212" role="img" aria-label="Twenty rows, 12 of class A and 8 of class B, entropy 0.971, split into two groups of ten: 9 and 1, entropy 0.469, and 3 and 7, entropy 0.881. Weighted entropy 0.675, gain 0.296.">
  <style>.twenty-yes { fill: var(--accent); stroke: var(--accent); } .twenty-no { fill: var(--bg); stroke: var(--fg); }</style>
  <path class="twenty-yes" d="M86 9 L91 18 L81 18 z"/>
  <text class="fig-note" x="96" y="18" text-anchor="start">class A</text>
  <rect class="twenty-no" x="162" y="10" width="8" height="8"/>
  <text class="fig-note" x="176" y="18" text-anchor="start">class B</text>
  <line class="fig-line" x1="130" y1="68" x2="76" y2="104"/>
  <line class="fig-line" x1="130" y1="68" x2="204" y2="104"/>
  <rect class="fig-box" x="56" y="30" width="148" height="38" rx="3"/>
  <g data-count="20">
    <path class="twenty-yes" d="M67 37 L72 46 L62 46 z" data-item=""/>
    <path class="twenty-yes" d="M81 37 L86 46 L76 46 z" data-item=""/>
    <path class="twenty-yes" d="M95 37 L100 46 L90 46 z" data-item=""/>
    <path class="twenty-yes" d="M109 37 L114 46 L104 46 z" data-item=""/>
    <path class="twenty-yes" d="M123 37 L128 46 L118 46 z" data-item=""/>
    <path class="twenty-yes" d="M137 37 L142 46 L132 46 z" data-item=""/>
    <path class="twenty-yes" d="M151 37 L156 46 L146 46 z" data-item=""/>
    <path class="twenty-yes" d="M165 37 L170 46 L160 46 z" data-item=""/>
    <path class="twenty-yes" d="M179 37 L184 46 L174 46 z" data-item=""/>
    <path class="twenty-yes" d="M193 37 L198 46 L188 46 z" data-item=""/>
    <path class="twenty-yes" d="M67 51 L72 60 L62 60 z" data-item=""/>
    <path class="twenty-yes" d="M81 51 L86 60 L76 60 z" data-item=""/>
    <rect class="twenty-no" x="91" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="105" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="119" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="133" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="147" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="161" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="175" y="52" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="189" y="52" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="212" y="53" text-anchor="start">H = 0.971</text>
  <rect class="fig-box" x="37" y="104" width="78" height="38" rx="3"/>
  <g data-count="10">
    <path class="twenty-yes" d="M48 111 L53 120 L43 120 z" data-item=""/>
    <path class="twenty-yes" d="M62 111 L67 120 L57 120 z" data-item=""/>
    <path class="twenty-yes" d="M76 111 L81 120 L71 120 z" data-item=""/>
    <path class="twenty-yes" d="M90 111 L95 120 L85 120 z" data-item=""/>
    <path class="twenty-yes" d="M104 111 L109 120 L99 120 z" data-item=""/>
    <path class="twenty-yes" d="M48 125 L53 134 L43 134 z" data-item=""/>
    <path class="twenty-yes" d="M62 125 L67 134 L57 134 z" data-item=""/>
    <path class="twenty-yes" d="M76 125 L81 134 L71 134 z" data-item=""/>
    <path class="twenty-yes" d="M90 125 L95 134 L85 134 z" data-item=""/>
    <rect class="twenty-no" x="100" y="126" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="76" y="160" text-anchor="middle">H = 0.469</text>
  <text class="fig-note" x="76" y="176" text-anchor="middle">10 of 20 rows</text>
  <rect class="fig-box" x="165" y="104" width="78" height="38" rx="3"/>
  <g data-count="10">
    <path class="twenty-yes" d="M176 111 L181 120 L171 120 z" data-item=""/>
    <path class="twenty-yes" d="M190 111 L195 120 L185 120 z" data-item=""/>
    <path class="twenty-yes" d="M204 111 L209 120 L199 120 z" data-item=""/>
    <rect class="twenty-no" x="214" y="112" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="228" y="112" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="172" y="126" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="186" y="126" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="200" y="126" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="214" y="126" width="8" height="8" data-item=""/>
    <rect class="twenty-no" x="228" y="126" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="204" y="160" text-anchor="middle">H = 0.881</text>
  <text class="fig-note" x="204" y="176" text-anchor="middle">10 of 20 rows</text>
  <text class="fig-text" x="140" y="202" text-anchor="middle">weighted 0.675, gain 0.296</text>
</svg>
```
