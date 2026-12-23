---
title: "Choosing the first question by weighted entropy"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "One number per column, so the tree knows which question to ask first."
---

So far, [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) scores one group of rows. Zero means [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/): every row belongs to the same class. One, for two classes, means an even mix. Low is good.

But a question does not produce one group. It produces several, one per value of the column, each with its own entropy. To compare questions we need one number per question. That number is **weighted entropy**: the question with the lowest weighted entropy goes at the [root](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) of the tree.

This post works through the full calculation by hand, on four rows and five columns.

## The data: four days

The target column records whether a person enjoyed their sport that day.

| Row | Sky, AirTemp, Humidity, Wind, Forecast | Enjoyed? |
| --- | --- | --- |
| 1 | Sunny, Warm, Normal, Strong, Same | Yes |
| 2 | Sunny, Warm, High, Strong, Same | Yes |
| 3 | Rainy, Cold, High, Strong, Change | No |
| 4 | Sunny, Warm, High, Strong, Change | Yes |

Forecast records whether the weather is expected to stay the same or change. All five columns are categories.

The class counts across all four rows are (3 Yes, 1 No), which is the same as $[3+, 1-]$ in the [entropy post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/). We write $H(3, 1)$ for the entropy of this group.

## Entropy before any question

Before choosing a column, work out the entropy of the whole table:

$$
\begin{aligned}
H(3, 1)
&= -\tfrac{3}{4} \log_2 \tfrac{3}{4}
   - \tfrac{1}{4} \log_2 \tfrac{1}{4} \\
&= 0.311 + 0.5 \\
&= 0.811
\end{aligned}
$$

Why do this first? Two reasons. If all four rows were Yes, the entropy would be 0, the node would already be [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), and there would be nothing to learn: one [leaf](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), answer Yes, done. Here the entropy is 0.811, far from 0, so the classes are mixed. Answering Yes for every day would be wrong on row 3. We need to look at the columns.

The second reason: 0.811 is the mark to measure against. A question is useful only if it brings the number below 0.811. The [next post of this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) builds on this, writing the same comparison as a drop in entropy called information gain.

## Splitting on Humidity

To **split** on a column means sorting the rows into groups, one group per value of that column. Each row lands in exactly one group.

Before looking at the figure, try it yourself: sort the four rows by Humidity. How many Yes and how many No end up in each group?

```figure
humidity
Each number is the row number. A filled triangle means the person enjoyed the day, an empty square means they did not.
```

Normal contains only row 1. Its counts are (1 Yes, 0 No). That group is pure, so $H = 0$.

High contains rows 2, 3, and 4. Its counts are (2 Yes, 1 No). That group is mixed:

$$
\begin{aligned}
H(2, 1)
&= -\tfrac{2}{3} \log_2 \tfrac{2}{3}
   - \tfrac{1}{3} \log_2 \tfrac{1}{3} \\
&= 0.390 + 0.528 \\
&= 0.918
\end{aligned}
$$

Now join the two numbers into one. Multiply each group's entropy by the group's share of the rows, then add:

$$
\begin{aligned}
&\tfrac{1}{4} \times H(1, 0)
 + \tfrac{3}{4} \times H(2, 1) \\
&= \tfrac{1}{4} \times 0
 + \tfrac{3}{4} \times 0.918 \\
&= 0.689
\end{aligned}
$$

That is the weighted entropy of the Humidity split: 0.689.

## The formula

In general, for a set of rows $S$ split by a column $A$:

$$
H(S \mid A)
= \sum_{v}
  \frac{|S_v|}{|S|} \, H(S_v)
$$

where $v$ ranges over the values of $A$, and $S_v$ is the subset of rows whose value is $v$. $|S|$ means how many rows $S$ has.

The fraction $\frac{|S_v|}{|S|}$ is the share of the rows that land in group $v$. The shares add to 1.

$H(S \mid A)$ is read "the entropy of $S$ given $A$." It is also called conditional entropy. Some references write $H(\text{Humidity})$ for it. That does not mean the entropy of the Humidity column itself; it means the entropy of the class column once Humidity is known.

The steps, in order:

1. Sort the rows by the column's values.
2. Count the classes in each group.
3. Work out the entropy of each group.
4. Multiply each entropy by the group's share.
5. Add.

This applies to a column of categories, where each value defines one group. A number column such as income needs a cut-off first; that is covered in [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).

One shortcut: a pure group always adds 0 to the sum, whatever its size. Its entropy is 0, so the product is 0. No calculation is needed for that group.

## Why the weights matter

A group may be pure, but pure on how many rows? One pure row out of four should count for little.

Take the plain (unweighted) mean of the two Humidity entropies: $(0 + 0.918) / 2 = 0.459$. That looks better than it is, because it treats 1 row and 3 rows alike.

The weighted value is 0.689, pulled much closer to 0.918, because most rows sit in the mixed group.

A sharper case makes this clearer. Suppose you have 100 rows, counts (51, 49). A question splits off one pure Yes row and leaves the other 99, counts (50, 49). The plain mean of the two entropies is about 0.500. The weighted value is 0.990. The question did almost nothing, and only the weighted number says so.

This is the same idea as a [weighted average of rates](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), where the weights are the group sizes.

```figure
weights
Each group is a bar. Width is the group's share of the rows, height is its entropy, and area is what it adds to the total. The dashed line marks the average height, which is the weighted entropy. Normal has height zero, so it appears as a thick line on the axis.
```

## All five columns

Before reading on, look back at the table and ask yourself: which column is the worst first question, and why?

Here are the counts and weighted entropies for every column.

Sky: Sunny holds rows 1, 2, 4, counts (3, 0). Rainy holds row 3, counts (0, 1). Both groups are pure, so the weighted entropy is $\frac{3}{4} \times 0 + \frac{1}{4} \times 0 = 0$.

AirTemp: Warm holds rows 1, 2, 4, counts (3, 0). Cold holds row 3, counts (0, 1). The same counts as Sky, so also 0.

Humidity: Normal (1, 0), High (2, 1). Worked out above: 0.689.

Wind: Strong in all four rows, so there is only one group holding all of them: $\frac{4}{4} \times 0.811 = 0.811$. The same as before the question. Nothing learned.

Forecast: Same holds rows 1 and 2, counts (2, 0), pure. Change holds rows 3 and 4, counts (1, 1), one of each class, so entropy 1.

$$
\begin{aligned}
&\tfrac{2}{4} \times 0
 + \tfrac{2}{4} \times 1 \\
&= 0.5
\end{aligned}
$$

A split where every group is pure is called **homogeneous**. A split where at least one group is mixed is **heterogeneous**. Sky is homogeneous; Humidity is heterogeneous.

What does a pure split mean in practice? Once the value is known, the class is known with nothing left to work out. Every warm day in the table was enjoyed, every rainy day was not.

```figure
scores
Weighted entropy of each column, lowest at the top. The dashed line marks 0.811, the entropy before any question is asked. Only Wind reaches it.
```

Wind is the worst. It has the same value in every row, so it produces one group that looks exactly like the original. Its weighted entropy equals 0.811, the entropy before the split. No information is gained.

To choose the root: put the scores in ascending order and take the smallest. Here the smallest is 0, shared by Sky and AirTemp. Either can go at the root. With Sky, the tree has two [leaves](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/): Sunny leads to Yes, Rainy leads to No. [Depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) 1. Four of four rows classified correctly.

Is all this only to find the root? For the root, yes. Then the same procedure runs in each [branch](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) to find the next question, and so on.

## Limits of the number

Weighted entropy never goes above the entropy before the question. It equals the entropy before the question when every group has the same class shares as the whole, as with Wind. This holds for any column and any table.

It is 0 exactly when every group is pure.

For two classes, it lies between 0 and 1.

One single group can be more mixed than the whole: the High group has entropy 0.918, while the four rows together had 0.811. Only the weighted average cannot rise.

One caution: a row number would also score 0 here, since each value appears in exactly one row, so each group holds one row and is trivially pure. That says nothing about a new day. A low score built on tiny groups is weak evidence. How this is handled is covered in [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/).

## When two columns say the same thing

In these four rows, Sunny always comes with Warm, and Rainy always comes with Cold. The two columns produce the same groups, so they get the same score.

Once one is known, the other adds nothing. It is a **redundant** attribute. One of the two can be dropped.

This gives two equally good trees: Sky at the root, or AirTemp at the root. The rule cannot choose between them. Either may be taken. A program takes, for example, the first it meets, or picks at random.

This redundancy holds in these four rows only. A later day could be Rainy and Warm, and then the two trees would disagree. Four rows are too few to be sure.

The two columns are [correlated](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/): they change together. But strongly correlated is weaker than redundant. Redundant here means one can be worked out exactly from the other.

A practical use beyond prediction: a grown tree shows which columns it never asks. This is used in practice to choose columns and drop others, a form of dimensionality reduction by feature selection.

One caution: never asked does not prove useless. With Sky at the root, AirTemp is never asked, even though it is just as good.

## When a branch stays mixed

Real tables seldom have a column that scores 0. To see what happens with a mixed branch, suppose Humidity were placed at the root (not the best choice here, but useful for practice).

Normal: row 1, pure. That becomes a leaf: Yes. Finished.

High: rows 2, 3, and 4, counts (2, 1), entropy 0.918. Mixed, so another question is needed.

The key step: from here on, only these three rows count. Row 1 went down the other branch. Every count, share, and entropy is worked out again on the three rows alone.

| Row | Sky, AirTemp, Wind, Forecast | Enjoyed? |
| --- | --- | --- |
| 2 | Sunny, Warm, Strong, Same | Yes |
| 3 | Rainy, Cold, Strong, Change | No |
| 4 | Sunny, Warm, Strong, Change | Yes |

Try working out the weighted entropy of Forecast on these three rows before reading on.

Forecast on these three rows: Same holds row 2, counts (1, 0), pure. Change holds rows 3 and 4, counts (1, 1), entropy 1.

$$
\begin{aligned}
&\tfrac{1}{3} \times 0
 + \tfrac{2}{3} \times 1 \\
&= 0.667
\end{aligned}
$$

Notice that Forecast scored 0.5 on all four rows but 0.667 on these three. Scores change with the rows.

Here are all the columns that still matter, scored on the three High rows:

| Column | Groups | Weighted entropy |
|-----------|----------------------|------------------|
| Sky | Sunny (2, 0), Rainy (0, 1) | 0 |
| AirTemp | Warm (2, 0), Cold (0, 1) | 0 |
| Forecast | Same (1, 0), Change (1, 1) | 0.667 |
| Wind | Strong (2, 1) | 0.918 |

Humidity is not in the list. All three rows have the value High, so asking Humidity again would produce one group with entropy 0.918. No change.

The scores are now compared with 0.918, the entropy of this node, not with 0.811.

Sky or AirTemp, both 0. With Sky: Sunny holds rows 2 and 4, both Yes. Rainy holds row 3, No. All leaves are pure.

```figure
branch
Rows moving down a tree with Humidity at the root. Three of the four rows reach the High branch, and Sky is asked of those three only.
```

The result: four of four rows classified correctly, but the tree is two questions deep with three leaves. Compare that with Sky at the root: one question, two leaves. The column with the lowest weighted entropy tends to give smaller trees. It is not guaranteed, because the choice is [greedy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/): each step picks the best column for that node without looking ahead.

If a group were still mixed after the second question, the same procedure would run again on its rows, and so on. This is how a tree grows.

## When to stop

A full list of stopping rules appears in a [later post of this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/). The short version: a branch stops when its rows are all one class, or when no column is left that separates its rows, or when a limit set beforehand is reached (such as a maximum depth of 2 or 4, from someone who knows the field, or from a library setting).

A branch that stops while still mixed becomes a leaf that predicts the [majority class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) of its rows.

Growing until every leaf is pure is usually not wanted. The tree then follows the training rows too exactly and tends to do badly on new ones. That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), the same problem as a model [fitted too exactly](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) to the training data.

## In Java

The method below computes weighted entropy. It uses the [`entropy` method from the previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).

```java
static double weighted(int[]... groups) {
  int all = 0;
  double sum = 0;
  for (int[] g : groups) {
    int size = 0;
    for (int n : g) size += n;
    all += size;
    sum += size * entropy(g);
  }
  return sum / all;
}
```

Each argument is an array of class counts for one group. With `int[] normal = {1, 0};` and `int[] high = {2, 1};`, calling `weighted(normal, high)` returns 0.6887218755408672.

Each group needs at least one row. The method multiplies each group's entropy by its size, then divides once by the total at the end. That gives the same result as multiplying by shares.

## Symbols

| Symbol | How to say it and what it means |
|--------|------|
| $S$ | "S": the rows at the node being split |
| $A$ | "A": the column (attribute) asked about |
| $v$ | "v": one value of that column |
| $S_v$ | "S v": the rows of $S$ whose value is $v$ |
| $\lvert S \rvert$ | "size of S": how many rows |
| $H(S_v)$ | "H of S v": entropy of that group |
| $H(S \mid A)$ | "H of S given A": weighted entropy after asking $A$ |
| $H(3, 1)$ | "H of three, one": entropy of a group with 3 Yes and 1 No |

## What to remember

Split on a column, take the entropy of each group, multiply by the group's share of the rows, and add. The column with the lowest weighted entropy is the question to ask. Ties go either way.

Weights matter because a pure group of one row should count for little. A column with one value in all rows changes nothing, so it is a useless question. When a branch is still mixed, the same procedure runs again on the rows of that branch only. Two columns that always produce the same groups are redundant: one can be dropped.

## Test yourself

1. Ten rows, counts (7, 3). A split gives two groups: (4, 0) and (3, 3). What is the weighted entropy?

2. Ten loans, counts (default, no default) = (3, 7). Home owner has two branches: yes (0, 3), no (3, 4). Marital status has three branches: single (2, 3), divorced (1, 1), married (0, 3). Which column is the better first question?

3. A column has the same value in every row of a node. What is its weighted entropy, without a calculation?

4. Ten rows, counts (5, 5). Question A gives (5, 1) and (0, 4). Question B gives (4, 1) and (1, 4). Which is better, and why?

5. Someone averages the entropies of the Humidity groups without weights and gets 0.459. What is wrong?

6. From the [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/): which is more mixed, (3, 1) or (2, 1)? And is it a contradiction that a branch of the Humidity split has a higher entropy than the root?

7. Draw from memory the split on Forecast: four rows, two groups, counts, entropies, shares, and the result.

> **Answers.**
>
> 1. $0.4 \times 0 + 0.6 \times 1 = 0.6$.
>
> 2. Home owner:
> $0.3 \times 0 + 0.7 \times 0.985 = 0.690$.
> Marital status: single adds
> $0.5 \times 0.971 = 0.485$,
> divorced adds $0.2 \times 1 = 0.2$,
> married adds 0, sum 0.685.
> Marital status is better, by very little.
> Both are below $H(3, 7) = 0.881$.
>
> 3. The entropy of the node itself. There is one group with share 1.
>
> 4. A:
> $0.6 \times 0.650 + 0.4 \times 0 = 0.390$.
> B: 0.722.
> A is better, because it is lower.
>
> 5. The 1-row group and the 3-row group were counted alike. The right value, weighted, is 0.689.
>
> 6. (2, 1) is more mixed: entropy 0.918 against 0.811. No contradiction: one group may have a higher entropy than the root, but the weighted average, 0.689, does not rise.
>
> 7. Same: rows 1 and 2, counts (2, 0), entropy 0, share one half. Change: rows 3 and 4, counts (1, 1), entropy 1, share one half. Weighted entropy: 0.5.

## Figures

```html figure=humidity
<svg viewBox="0 0 300 264" role="img" aria-label="Four rows, three enjoyed and one not, entropy 0.811. Humidity sorts them into Normal, row 1, entropy 0, and High, rows 2, 3 and 4, entropy 0.918. The weighted entropy is 0.689.">
  <style>.humidity-yes { fill: var(--accent); stroke: var(--accent); } .humidity-no { fill: var(--bg); stroke: var(--fg); }</style>
  <path class="humidity-yes" d="M84 9 L89 18 L79 18 z"/>
  <text class="fig-note" x="94" y="18" text-anchor="start">enjoyed</text>
  <rect class="humidity-no" x="166" y="10" width="8" height="8"/>
  <text class="fig-note" x="180" y="18" text-anchor="start">did not</text>
  <line class="fig-line" x1="150" y1="72" x2="150" y2="88"/>
  <line class="fig-line" x1="150" y1="112" x2="70" y2="152"/>
  <line class="fig-line" x1="150" y1="112" x2="210" y2="152"/>
  <rect class="fig-box" x="96" y="30" width="108" height="42" rx="3"/>
  <text class="fig-note" x="111" y="45" text-anchor="middle">1</text>
  <path class="humidity-yes" d="M111 54 L116 63 L106 63 z"/>
  <text class="fig-note" x="137" y="45" text-anchor="middle">2</text>
  <path class="humidity-yes" d="M137 54 L142 63 L132 63 z"/>
  <text class="fig-note" x="163" y="45" text-anchor="middle">3</text>
  <rect class="humidity-no" x="159" y="55" width="8" height="8"/>
  <text class="fig-note" x="189" y="45" text-anchor="middle">4</text>
  <path class="humidity-yes" d="M189 54 L194 63 L184 63 z"/>
  <text class="fig-text" x="214" y="55" text-anchor="start">H = 0.811</text>
  <rect class="fig-box" x="112" y="88" width="76" height="24" rx="3"/>
  <text class="fig-text" x="150" y="104" text-anchor="middle">Humidity?</text>
  <text class="fig-note" x="100" y="132" text-anchor="end">Normal</text>
  <text class="fig-note" x="192" y="132" text-anchor="start">High</text>
  <rect class="fig-box" x="55" y="152" width="30" height="42" rx="3"/>
  <text class="fig-note" x="70" y="167" text-anchor="middle">1</text>
  <path class="humidity-yes" d="M70 176 L75 185 L65 185 z"/>
  <rect class="fig-box" x="169" y="152" width="82" height="42" rx="3"/>
  <text class="fig-note" x="184" y="167" text-anchor="middle">2</text>
  <path class="humidity-yes" d="M184 176 L189 185 L179 185 z"/>
  <text class="fig-note" x="210" y="167" text-anchor="middle">3</text>
  <rect class="humidity-no" x="206" y="177" width="8" height="8"/>
  <text class="fig-note" x="236" y="167" text-anchor="middle">4</text>
  <path class="humidity-yes" d="M236 176 L241 185 L231 185 z"/>
  <text class="fig-text" x="70" y="212" text-anchor="middle">H = 0</text>
  <text class="fig-text" x="210" y="212" text-anchor="middle">H = 0.918</text>
  <text class="fig-note" x="70" y="228" text-anchor="middle">1 of 4 rows</text>
  <text class="fig-note" x="210" y="228" text-anchor="middle">3 of 4 rows</text>
  <text class="fig-text" x="150" y="254" text-anchor="middle">weighted entropy 0.689</text>
</svg>
```

```html figure=weights
<svg viewBox="0 0 300 184" role="img" aria-label="Two groups as bars. Normal is a quarter of the width and has height 0. High is three quarters of the width and 0.918 high. A dashed line at 0.689 marks the average height, the weighted entropy.">
  <style>.weights-bar { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .weights-zero { stroke: var(--fg); stroke-width: 3; } .weights-line { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; }</style>
  <text class="fig-note" x="12" y="18" text-anchor="start">entropy of the group</text>
  <text class="fig-note" x="40" y="144" text-anchor="end">0</text>
  <text class="fig-note" x="40" y="94" text-anchor="end">0.5</text>
  <text class="fig-note" x="40" y="44" text-anchor="end">1</text>
  <rect class="weights-bar" x="103" y="48.2" width="165" height="91.8"/>
  <line class="fig-line" x1="48" y1="36" x2="48" y2="140"/>
  <line class="fig-line" x1="48" y1="140" x2="268" y2="140"/>
  <line class="weights-zero" x1="48" y1="140" x2="103" y2="140"/>
  <line class="weights-line" x1="44" y1="71.1" x2="272" y2="71.1"/>
  <text class="fig-note" x="185.5" y="42.2" text-anchor="middle">0.918</text>
  <text class="fig-text" x="185.5" y="89.1" text-anchor="middle">average 0.689</text>
  <text class="fig-note" x="75.5" y="132" text-anchor="middle">0</text>
  <text class="fig-text" x="75.5" y="158" text-anchor="middle">Normal</text>
  <text class="fig-text" x="185.5" y="158" text-anchor="middle">High</text>
  <text class="fig-note" x="75.5" y="173" text-anchor="middle">1 of 4</text>
  <text class="fig-note" x="185.5" y="173" text-anchor="middle">3 of 4</text>
</svg>
```

```html figure=scores
<svg viewBox="0 0 300 196" role="img" aria-label="Weighted entropy of the five columns, lowest first: Sky 0, AirTemp 0, Forecast 0.5, Humidity 0.689, Wind 0.811. A dashed line marks 0.811, the entropy before any question. Only Wind reaches it.">
  <style>.scores-bar { fill: var(--surface); stroke: var(--muted); } .scores-zero { fill: var(--accent); } .scores-line { stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="292" y="18" text-anchor="end">no question: 0.811</text>
  <line class="scores-line" x1="246.3" y1="26" x2="246.3" y2="188"/>
  <line class="fig-line" x1="84" y1="30" x2="84" y2="188"/>
  <text class="fig-text" x="76" y="52" text-anchor="end">Sky</text>
  <circle class="scores-zero" cx="84" cy="48" r="5"/>
  <text class="fig-text" x="96" y="52" text-anchor="start">0, the lowest</text>
  <text class="fig-text" x="76" y="82" text-anchor="end">AirTemp</text>
  <circle class="scores-zero" cx="84" cy="78" r="5"/>
  <text class="fig-text" x="96" y="82" text-anchor="start">0, the lowest</text>
  <text class="fig-text" x="76" y="112" text-anchor="end">Forecast</text>
  <rect class="scores-bar" x="84" y="98" width="100" height="20" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="176" y="112" text-anchor="end">0.5</text>
  <text class="fig-text" x="76" y="142" text-anchor="end">Humidity</text>
  <rect class="scores-bar" x="84" y="128" width="137.7" height="20" data-value="0.6887" data-dim="w"/>
  <text class="fig-text" x="213.7" y="142" text-anchor="end">0.689</text>
  <text class="fig-text" x="76" y="172" text-anchor="end">Wind</text>
  <rect class="scores-bar" x="84" y="158" width="162.3" height="20" data-value="0.8113" data-dim="w"/>
  <text class="fig-text" x="238.3" y="172" text-anchor="end">0.811</text>
</svg>
```

```html figure=branch
<svg viewBox="0 0 300 298" role="img" aria-label="A tree with Humidity at the root. Row 1 goes to Normal, pure, Yes. Rows 2, 3 and 4 go to High, entropy 0.918, and are asked about Sky. Sunny holds rows 2 and 4, pure, Yes. Rainy holds row 3, pure, No.">
  <style>.branch-yes { fill: var(--accent); stroke: var(--accent); } .branch-no { fill: var(--bg); stroke: var(--fg); } .branch-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="branch-yes" d="M84 9 L89 18 L79 18 z"/>
  <text class="fig-note" x="94" y="18" text-anchor="start">enjoyed</text>
  <rect class="branch-no" x="166" y="10" width="8" height="8"/>
  <text class="fig-note" x="180" y="18" text-anchor="start">did not</text>
  <line class="fig-line" x1="120" y1="54" x2="58" y2="94"/>
  <line class="fig-line" x1="120" y1="54" x2="190" y2="94"/>
  <line class="fig-line" x1="190" y1="136" x2="190" y2="166"/>
  <line class="fig-line" x1="190" y1="190" x2="130" y2="230"/>
  <line class="fig-line" x1="190" y1="190" x2="250" y2="230"/>
  <rect class="fig-box" x="82" y="30" width="76" height="24" rx="3"/>
  <text class="fig-text" x="120" y="46" text-anchor="middle">Humidity?</text>
  <text class="fig-note" x="80" y="74" text-anchor="end">Normal</text>
  <text class="fig-note" x="166" y="74" text-anchor="start">High</text>
  <rect class="fig-box" x="43" y="94" width="30" height="42" rx="3"/>
  <text class="fig-note" x="58" y="109" text-anchor="middle">1</text>
  <path class="branch-yes" d="M58 118 L63 127 L53 127 z"/>
  <rect class="branch-on" x="149" y="94" width="82" height="42" rx="3"/>
  <text class="fig-text" x="164" y="109" text-anchor="middle">2</text>
  <path class="branch-yes" d="M164 118 L169 127 L159 127 z"/>
  <text class="fig-text" x="190" y="109" text-anchor="middle">3</text>
  <rect class="branch-no" x="186" y="119" width="8" height="8"/>
  <text class="fig-text" x="216" y="109" text-anchor="middle">4</text>
  <path class="branch-yes" d="M216 118 L221 127 L211 127 z"/>
  <text class="fig-text" x="58" y="152" text-anchor="middle">pure: Yes</text>
  <text class="fig-text" x="182" y="154" text-anchor="end">H = 0.918</text>
  <rect class="fig-box" x="165" y="166" width="50" height="24" rx="3"/>
  <text class="fig-text" x="190" y="182" text-anchor="middle">Sky?</text>
  <text class="fig-note" x="152" y="210" text-anchor="end">Sunny</text>
  <text class="fig-note" x="230" y="210" text-anchor="start">Rainy</text>
  <rect class="fig-box" x="102" y="230" width="56" height="42" rx="3"/>
  <text class="fig-note" x="117" y="245" text-anchor="middle">2</text>
  <path class="branch-yes" d="M117 254 L122 263 L112 263 z"/>
  <text class="fig-note" x="143" y="245" text-anchor="middle">4</text>
  <path class="branch-yes" d="M143 254 L148 263 L138 263 z"/>
  <rect class="fig-box" x="235" y="230" width="30" height="42" rx="3"/>
  <text class="fig-note" x="250" y="245" text-anchor="middle">3</text>
  <rect class="branch-no" x="246" y="255" width="8" height="8"/>
  <text class="fig-text" x="130" y="288" text-anchor="middle">pure: Yes</text>
  <text class="fig-text" x="250" y="288" text-anchor="middle">pure: No</text>
</svg>
```
