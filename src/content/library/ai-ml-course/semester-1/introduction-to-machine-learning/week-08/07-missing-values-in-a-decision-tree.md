---
title: "Missing values in a decision tree"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Two ways a decision tree handles a missing value: fill it in, or send the row down every branch in parts."
---

A decision tree asks one column at a time, following a path from root to leaf. What happens when the value it needs is not there?

A missing value can hurt at two moments. During **growing**, the algorithm must decide which branch gets the row and how to score the column. During **predicting**, a finished tree must choose which branch to follow. When predicting, a gap only matters if the tree actually asks that column on the row's path. As covered in the post on [what a decision tree is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), a tree stops at a question it cannot answer, and an unasked column does not matter.

We will work through the [tennis table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) with one gap. Day D12 has Outlook unknown, Temperature Mild, Humidity High, Wind Strong, and the class is Yes. (Its true value is Overcast, but we pretend we do not know that.)

## Fill it first

The simplest approach is to [fill the gap before growing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/), then run ordinary [ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/). Two common choices for a category column are the most common value of that column, or the most common value among rows of the same class.

Among the 13 days with a known Outlook, the counts are Sunny 5, Overcast 3, Rain 5. Sunny and Rain are tied, so the overall most-common value is not clear cut. Among the 8 known-Outlook days where the class is Yes, the counts are Sunny 2, Overcast 3, Rain 3. That is also a tie, between Overcast and Rain. Either way we have to break a tie, so the choice is close to arbitrary, and it changes the score:

| D12 filled with | Gain of Outlook |
|---|---|
| Sunny | 0.165 |
| Overcast | 0.247 |
| Rain | 0.200 |

Outlook remains the root in all three cases (the next best column is Humidity at 0.152), but the gain and the branch D12 joins are different depending on the guess.

Filling by class only works for training rows. A new row has no class yet, because the class is exactly what we are trying to predict.

## Share the row out instead

[C4.5](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/) makes no guess. Instead, D12 goes down every branch, in parts. This idea is called **fractional rows**: a row is counted with a weight below 1 in each of several branches, and its weights add to 1.

There are two steps at any node where a row has a missing value: score the column, then share the row.

### Score the column

Use only rows where the column is known. For Outlook, that is 13 days: 8 Yes, 5 No.

| Outlook | Yes, No | Entropy |
|---|---|---|
| Sunny | 2, 3 | 0.971 |
| Overcast | 3, 0 | 0 |
| Rain | 3, 2 | 0.971 |

The parent entropy is computed on these same 13 rows: $H(8, 5) = 0.961$. A common slip is to use $H(9, 5) = 0.940$, which counts all 14 rows and treats the unknown Outlook as if it were known.

The [weighted child entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/), with weights out of 13, is:

$$
\begin{aligned}
&\tfrac{5}{13} \times 0.971
  + \tfrac{3}{13} \times 0 \\
&\quad + \tfrac{5}{13} \times 0.971
  = 0.747
\end{aligned}
$$

The [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) on the known rows is $0.961 - 0.747 = 0.214$.

Then multiply by the **known share**, which is the number of rows with a known value divided by the total number of rows at the node:

$$
\tfrac{13}{14} \times 0.214 = 0.199
$$

Why multiply? A row with no value learns nothing from the question, so it contributes zero gain. This scaling also stops a column known for very few rows from winning by luck. Imagine a column known on only 2 of 14 days, one Yes and one No, separated perfectly: its gain on those two is 1, but after scaling it is only $\frac{2}{14} \times 1 = 0.143$.

The other columns have no gaps, so their known share is 1 and their gains stay as before: Humidity 0.152, Wind 0.048, Temperature 0.029. Outlook at 0.199 is still the highest, so it becomes the root.

### Share the row

The shares are determined by how the known rows split: Sunny gets $\frac{5}{13} = 0.385$, Overcast gets $\frac{3}{13} = 0.231$, and Rain gets $\frac{5}{13} = 0.385$. They add to 1.

D12 is a Yes row, so each part adds to that branch's Yes count:

| Branch | Yes, No | Weight |
|---|---|---|
| Sunny | 2.385, 3 | 5.385 |
| Overcast | 3.231, 0 | 3.231 |
| Rain | 3.385, 2 | 5.385 |

The weights add to 14 (the printed values add to 14.001 because of rounding). No row is lost and none is counted twice.

```figure
parts
D12, a Yes row with no Outlook, goes down all three branches. The bar shows how much of D12 each branch gets. Triangles are Yes rows, squares are No rows. The weights add to 14.
```

Below the root, the same entropy and gain formulas apply, using these fractional counts. The numbers no longer have to be whole.

```figure
guesses
D12 assigned entirely to one branch when filled with Sunny, Overcast or Rain, and split across all three when handled in parts. The gain of Outlook is shown for each case.
```

The branches below then grow in the same way. They end with the same questions and the same leaf answers as the tree from the complete table.

<details class="answers">
<summary>Deeper: the branches below the root</summary>

The part of D12 that went into Sunny still carries Humidity High and Wind Strong, both known.

Under **Sunny**, the gains are Humidity 0.67, Temperature 0.56, Wind 0.04. Humidity wins again. Under Humidity High we now have 0.385 Yes and 3 No, which is no longer pure. By majority the leaf is No. Under Humidity Normal: 2 Yes and 0 No, so the leaf is Yes.

Under **Overcast**, every row is Yes, so it is a leaf.

Under **Rain**, the gains are Wind 0.67, Temperature 0.03, Humidity 0.01. Wind wins. Under Wind Strong: 0.385 Yes and 2 No, leaf No. Under Wind Weak: 3 Yes, leaf Yes.

These are the same questions and the same leaf answers as the [tree grown from the complete table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/). The condition is that the two mixed leaves (Sunny/High and Rain/Strong) are left as leaves. C4.5 does this by default: a split requires at least two branches with weight 2 or more, and no further split of those leaves meets that threshold. ID3 without such a limit would keep splitting them.

</details>

## Predicting with a gap

Now take the [finished tennis tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) built from all 14 complete days. This is a different tree from the one above: D12's Outlook is known again, and it is Overcast. A new day arrives: Outlook unknown, Humidity High, Wind Weak. What class does the tree predict, and how confident is it?

At a question where the value is missing, the row goes down every branch. Each branch gets a weight equal to the share of training rows that went that way. In this tree, 5 of 14 training days went to Sunny, 4 to Overcast, and 5 to Rain. The shares are now fourteenths. They were thirteenths while growing, because there D12's Outlook was lost and only 13 days could show how the rows split.

| Branch | Leaf reached | Weight |
|---|---|---|
| Sunny | High: No | 5/14 |
| Overcast | Yes | 4/14 |
| Rain | Weak: Yes | 5/14 |

```figure
vote
A new day with Outlook unknown, Humidity High and Wind Weak goes down all three branches. The strip at the bottom shows the weights added by class.
```

Add the weights by class. No gets $\frac{5}{14} = 0.357$. Yes gets $\frac{4}{14} + \frac{5}{14} = \frac{9}{14} = 0.643$. The prediction is Yes, with confidence 0.643.

The share used is always from the node where the value is missing. For example, a new day with Outlook Rain and Wind unknown: of the 5 Rain training days, 3 went to Weak and 2 to Strong. The prediction for Yes is $\frac{3}{5} = 0.6$.

What if two values are missing on the same path? Multiply the shares. Consider Outlook unknown, Wind unknown, Humidity High. Following Sunny (weight $\frac{5}{14}$) leads to Humidity High, which is a No leaf. Following Overcast ($\frac{4}{14}$) is a Yes leaf. Following Rain ($\frac{5}{14}$), Wind is also unknown, so split again: Weak gets $\frac{3}{5}$ and Strong gets $\frac{2}{5}$ of the Rain days. The combined weights are:

$$
\begin{aligned}
\text{Rain, Weak: } &\tfrac{5}{14}
  \times \tfrac{3}{5} = \tfrac{3}{14} \\
\text{Rain, Strong: } &\tfrac{5}{14}
  \times \tfrac{2}{5} = \tfrac{2}{14}
\end{aligned}
$$

Rain/Weak is Yes, Rain/Strong is No. Total Yes: $\frac{4}{14} + \frac{3}{14} = \frac{7}{14}$. Total No: $\frac{5}{14} + \frac{2}{14} = \frac{7}{14}$. It is a tie.

One more detail: a mixed leaf gives its weight to the classes in proportion to its training rows, not all to its majority class.

## In Java

The [`play` method from the tree post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) throws a `NullPointerException` when the outlook is missing. This version returns the share of Yes and accepts `null` for any unknown value:

```java
static double yes(String outlook,
                  String humidity,
                  String wind) {
  if (outlook == null)
    return (5 * yes("Sunny", humidity, wind)
      + 4 * yes("Overcast", humidity, wind)
      + 5 * yes("Rain", humidity, wind)) / 14;
  if (outlook.equals("Sunny")) {
    if (humidity == null) return 2 / 5.0;
    return humidity.equals("Normal") ? 1 : 0;
  }
  if (outlook.equals("Overcast")) return 1;
  if (wind == null) return 3 / 5.0;
  return wind.equals("Weak") ? 1 : 0;
}
```

Calling `yes(null, "High", "Weak")` returns 0.6428571428571429, which matches $\frac{9}{14}$. Calling `yes("Rain", "High", null)` returns 0.6, which matches $\frac{3}{5}$. And `yes("Sunny", "High", null)` returns 0.0, because the tree never asks Wind under Sunny: the missing value does not matter.

## When to use which

**Filling** is simple and works with any model. Its weakness is that one guess is treated as fact, losing the uncertainty.

**Fractional rows** make no guess, and the uncertainty shows up in the answer as a share below 1 whenever the branches disagree. But they only work where the tree algorithm supports them, and they cost more, since one row can visit many leaves.

Both approaches assume that the unknown values are like the known ones. This assumption breaks when the gap has a reason. For example, people with a high income might leave the income field blank more often than others. In that case, "missing" can be made into a value of its own, with its own branch, because the gap itself may carry information. This requires training rows that also have gaps in that column.

When a column has only a few gaps, the choice between methods seldom changes the tree. When a column has many gaps, it is worth questioning whether the column should be used at all.

<details class="answers">
<summary>Deeper: gain ratio with a gap</summary>

C4.5 divides gain by [split information](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/) to get the gain ratio. When a row has an unknown value, it counts as one more group. The group sizes are 5, 3, 5, and 1, out of 14. The split information is 1.809. The gain ratio is $0.199 / 1.809 = 0.110$.

</details>

<details class="answers">
<summary>Deeper: what scikit-learn does</summary>

Its trees do not build fractional rows. `DecisionTreeClassifier` (checked in version 1.9.1) accepts gaps (NaN) in number columns. During growing, for each [threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/), it tries all rows with a gap on the left, then all on the right, and keeps the better split. It also tries the split that puts the rows with a gap on one side and all the others on the other side. During predicting, a gap goes the side learned during training. If that column had no gaps in training at that node, the gap goes to the side with more training rows. Text categories must be turned into numbers first, whether or not there are gaps.

</details>

<details class="answers">
<summary>Deeper: surrogate splits in CART</summary>

[CART](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/) as first published takes a different approach: each question keeps backup questions on other columns, called **surrogate splits**, chosen because they send rows the same way most often. When a value is missing, the tree uses the first backup that can be answered. This works well only when another column agrees closely with the missing one. scikit-learn does not implement surrogate splits.

</details>

## Symbols

| Symbol | How to say it |
|---|---|
| $H(8, 5)$ | "H of 8 and 5": entropy of 8 Yes rows and 5 No rows; the counts may be fractions |
| $\frac{13}{14}$ | "thirteen fourteenths": known share, rows with a known value over all rows at the node |

## What to remember

- **Filling**: one guess, made before the tree grows. **C4.5**: every branch, in parts.
- **Growing**: gain computed from known rows only, then multiplied by the known share: $\frac{13}{14} \times 0.214 = 0.199$. The row is shared in proportion to the known split: 5/13, 3/13, 5/13 (13 days, because D12's Outlook is lost).
- **Predicting**: down every branch, weights added by class: Yes $\frac{9}{14} = 0.643$ (14 days, because this tree was grown from the complete table).
- Both methods assume that the unknown values are like the known ones.

## Test yourself

1. A node asks "age above 30?" ([threshold split](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/)). Of 100 rows, 85 have a known age; 60 of those are above 30. How does C4.5 send a row with no age?

2. In question 1, the gain on the 85 known rows is 0.200. What gain is compared with the other columns?

3. Using the [finished tennis tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/): Outlook unknown, Humidity Normal, Wind Strong. What is the predicted class and its share?

4. Same tree. Outlook and Wind both unknown, Humidity Normal. What are the class shares?

5. Same tree. Temperature unknown, all other values known. What changes?

6. Why can a new row not be filled with the most common value of its class?

7. From the post on [gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/): why divide the gain by split information?

8. From memory, write D12's part in each branch and the new Yes/No counts.

> **Answers.**
>
> 1. Down both branches: $60/85 = 0.706$ to "above 30" and $25/85 = 0.294$ to the other.
>
> 2. $0.85 \times 0.200 = 0.170$.
>
> 3. Sunny, Humidity Normal: Yes (weight 5/14). Overcast: Yes (weight 4/14). Rain, Wind Strong: No (weight 5/14). Class is Yes, share $\frac{9}{14} = 0.643$.
>
> 4. Sunny: Yes (5/14). Overcast: Yes (4/14). Rain, Wind unknown: Weak gets $\frac{3}{5}$ of $\frac{5}{14}$, so Yes $\frac{3}{14}$; Strong gets $\frac{2}{5}$ of $\frac{5}{14}$, so No $\frac{2}{14}$. Yes $= \frac{5}{14} + \frac{4}{14} + \frac{3}{14} = \frac{12}{14} = 0.857$. No $= \frac{2}{14}$.
>
> 5. Nothing. The tree never asks Temperature.
>
> 6. Its class is what we are trying to predict. We do not know it yet.
>
> 7. Gain favours columns with many values. Split information charges for many small groups, so the ratio corrects the bias.
>
> 8. Shares: 5/13, 3/13, 5/13. Counts: Sunny (2.385 Yes, 3 No), Overcast (3.231 Yes, 0 No), Rain (3.385 Yes, 2 No).

## Figures

```html figure=parts
<svg viewBox="0 0 300 232" role="img" aria-label="D12, a Yes row with no Outlook, goes down all three branches in parts. Sunny gets 5/13 of it, so 2.385 Yes and 3 No, weight 5.385. Overcast gets 3/13, so 3.231 Yes and 0 No, weight 3.231. Rain gets 5/13, so 3.385 Yes and 2 No, weight 5.385. The weights add to 14.">
  <style>.parts-yes { fill: var(--accent); stroke: var(--accent); } .parts-no { fill: var(--bg); stroke: var(--fg); } .parts-frame { fill: none; stroke: var(--muted); } .parts-part { fill: var(--accent); }</style>
  <g transform="translate(0 -20)">
  <line class="fig-line" x1="150" y1="56" x2="52" y2="104"/>
  <line class="fig-line" x1="150" y1="56" x2="150" y2="104"/>
  <line class="fig-line" x1="150" y1="56" x2="248" y2="104"/>
  <rect class="fig-box" x="117.9" y="32" width="64.2" height="24" rx="3"/>
  <text class="fig-text" x="150" y="48" text-anchor="middle">Outlook</text>
  <text class="fig-text" x="294" y="48" text-anchor="end">D12: value ?</text>
  <text class="fig-note" x="86" y="78" text-anchor="end">Sunny</text>
  <text class="fig-note" x="156" y="98" text-anchor="start">Overcast</text>
  <text class="fig-note" x="220" y="78" text-anchor="start">Rain</text>
  <rect class="fig-box" x="8" y="104" width="88" height="84" rx="3"/>
  <path class="parts-yes" d="M22 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M37 117 l5 9 h-10 z"/>
  <rect class="parts-no" x="48" y="118" width="8" height="8"/>
  <rect class="parts-no" x="63" y="118" width="8" height="8"/>
  <rect class="parts-no" x="78" y="118" width="8" height="8"/>
  <rect class="parts-frame" x="20" y="138" width="64" height="12"/>
  <rect class="parts-part" x="20" y="138" width="24.6" height="12" rx="0" data-value="0.3846" data-dim="w"/>
  <text class="fig-text" x="52" y="170" text-anchor="middle">5/13 of D12</text>
  <text class="fig-note" x="52" y="206" text-anchor="middle">2.385 Yes</text>
  <text class="fig-note" x="52" y="222" text-anchor="middle">3 No</text>
  <text class="fig-note" x="52" y="242" text-anchor="middle">5.385</text>
  <rect class="fig-box" x="106" y="104" width="88" height="84" rx="3"/>
  <path class="parts-yes" d="M135 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M150 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M165 117 l5 9 h-10 z"/>
  <rect class="parts-frame" x="118" y="138" width="64" height="12"/>
  <rect class="parts-part" x="118" y="138" width="14.8" height="12" rx="0" data-value="0.2308" data-dim="w"/>
  <text class="fig-text" x="150" y="170" text-anchor="middle">3/13 of D12</text>
  <text class="fig-note" x="150" y="206" text-anchor="middle">3.231 Yes</text>
  <text class="fig-note" x="150" y="222" text-anchor="middle">0 No</text>
  <text class="fig-note" x="150" y="242" text-anchor="middle">3.231</text>
  <rect class="fig-box" x="204" y="104" width="88" height="84" rx="3"/>
  <path class="parts-yes" d="M218 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M233 117 l5 9 h-10 z"/>
  <path class="parts-yes" d="M248 117 l5 9 h-10 z"/>
  <rect class="parts-no" x="259" y="118" width="8" height="8"/>
  <rect class="parts-no" x="274" y="118" width="8" height="8"/>
  <rect class="parts-frame" x="216" y="138" width="64" height="12"/>
  <rect class="parts-part" x="216" y="138" width="24.6" height="12" rx="0" data-value="0.3846" data-dim="w"/>
  <text class="fig-text" x="248" y="170" text-anchor="middle">5/13 of D12</text>
  <text class="fig-note" x="248" y="206" text-anchor="middle">3.385 Yes</text>
  <text class="fig-note" x="248" y="222" text-anchor="middle">2 No</text>
  <text class="fig-note" x="248" y="242" text-anchor="middle">5.385</text>
  </g>
</svg>
```

```html figure=guesses
<svg viewBox="0 0 300 200" role="img" aria-label="How much of D12 each branch receives, and the gain of Outlook. Filled with Sunny: all in Sunny, gain 0.165. Filled with Overcast: all in Overcast, 0.247. Filled with Rain: all in Rain, 0.200. In parts: 0.385, 0.231 and 0.385, gain 0.199.">
  <style>.guesses-frame { fill: none; stroke: var(--muted); } .guesses-part { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">D12 filled</text>
  <text class="fig-note" x="104" y="18" text-anchor="middle">Sunny</text>
  <text class="fig-note" x="162" y="18" text-anchor="middle">Overcast</text>
  <text class="fig-note" x="220" y="18" text-anchor="middle">Rain</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">gain</text>
  <text class="fig-note" x="8" y="51" text-anchor="start">Sunny</text>
  <rect class="guesses-frame" x="79" y="50" width="50" height="10"/>
  <text class="fig-note" x="104" y="44" text-anchor="middle">1</text>
  <rect class="guesses-part" x="79" y="50" width="50" height="10" rx="0" data-value="1.0000" data-dim="w"/>
  <rect class="guesses-frame" x="137" y="50" width="50" height="10"/>
  <text class="fig-note" x="162" y="44" text-anchor="middle">0</text>
  <rect class="guesses-frame" x="195" y="50" width="50" height="10"/>
  <text class="fig-note" x="220" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="292" y="51" text-anchor="end">0.165</text>
  <text class="fig-note" x="8" y="93" text-anchor="start">Overcast</text>
  <rect class="guesses-frame" x="79" y="92" width="50" height="10"/>
  <text class="fig-note" x="104" y="86" text-anchor="middle">0</text>
  <rect class="guesses-frame" x="137" y="92" width="50" height="10"/>
  <text class="fig-note" x="162" y="86" text-anchor="middle">1</text>
  <rect class="guesses-part" x="137" y="92" width="50" height="10" rx="0" data-value="1.0000" data-dim="w"/>
  <rect class="guesses-frame" x="195" y="92" width="50" height="10"/>
  <text class="fig-note" x="220" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="292" y="93" text-anchor="end">0.247</text>
  <text class="fig-note" x="8" y="135" text-anchor="start">Rain</text>
  <rect class="guesses-frame" x="79" y="134" width="50" height="10"/>
  <text class="fig-note" x="104" y="128" text-anchor="middle">0</text>
  <rect class="guesses-frame" x="137" y="134" width="50" height="10"/>
  <text class="fig-note" x="162" y="128" text-anchor="middle">0</text>
  <rect class="guesses-frame" x="195" y="134" width="50" height="10"/>
  <text class="fig-note" x="220" y="128" text-anchor="middle">1</text>
  <rect class="guesses-part" x="195" y="134" width="50" height="10" rx="0" data-value="1.0000" data-dim="w"/>
  <text class="fig-note" x="292" y="135" text-anchor="end">0.200</text>
  <text class="fig-text" x="8" y="177" text-anchor="start">in parts</text>
  <rect class="guesses-frame" x="79" y="176" width="50" height="10"/>
  <text class="fig-text" x="104" y="170" text-anchor="middle">0.385</text>
  <rect class="guesses-part" x="79" y="176" width="19.2" height="10" rx="0" data-value="0.3846" data-dim="w"/>
  <rect class="guesses-frame" x="137" y="176" width="50" height="10"/>
  <text class="fig-text" x="162" y="170" text-anchor="middle">0.231</text>
  <rect class="guesses-part" x="137" y="176" width="11.5" height="10" rx="0" data-value="0.2308" data-dim="w"/>
  <rect class="guesses-frame" x="195" y="176" width="50" height="10"/>
  <text class="fig-text" x="220" y="170" text-anchor="middle">0.385</text>
  <rect class="guesses-part" x="195" y="176" width="19.2" height="10" rx="0" data-value="0.3846" data-dim="w"/>
  <text class="fig-text" x="292" y="177" text-anchor="end">0.199</text>
</svg>
```

```html figure=vote
<svg viewBox="0 0 300 244" role="img" aria-label="A row with Outlook unknown, Humidity High, Wind Weak goes down all three branches. Sunny, weight 5/14, then High: No. Overcast, weight 4/14: Yes. Rain, weight 5/14, then Weak: Yes. No gets 5/14; Yes gets 9/14, which is 0.643.">
  <style>.vote-leaf { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .vote-frame { fill: none; stroke: var(--muted); } .vote-path { stroke: var(--fg); stroke-width: 2; }</style>
  <line class="vote-path" x1="150" y1="36" x2="64" y2="78"/>
  <line class="vote-path" x1="150" y1="36" x2="150" y2="78"/>
  <line class="vote-path" x1="150" y1="36" x2="236" y2="78"/>
  <line class="vote-path" x1="64" y1="102" x2="64" y2="146"/>
  <line class="vote-path" x1="236" y1="102" x2="236" y2="146"/>
  <rect class="fig-box" x="111.3" y="12" width="77.4" height="24" rx="3"/>
  <text class="fig-text" x="150" y="28" text-anchor="middle">Outlook ?</text>
  <rect class="fig-box" x="8.8" y="78" width="110.4" height="24" rx="3"/>
  <text class="fig-text" x="64" y="94" text-anchor="middle">Humidity: High</text>
  <rect class="fig-box" x="194" y="78" width="84" height="24" rx="3"/>
  <text class="fig-text" x="236" y="94" text-anchor="middle">Wind: Weak</text>
  <rect class="vote-leaf" x="130" y="78" width="40" height="24" rx="12"/>
  <text class="fig-text" x="150" y="94" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="44" y="146" width="40" height="24" rx="12"/>
  <text class="fig-text" x="64" y="162" text-anchor="middle">No</text>
  <rect class="vote-leaf" x="216" y="146" width="40" height="24" rx="12"/>
  <text class="fig-text" x="236" y="162" text-anchor="middle">Yes</text>
  <text class="fig-note" x="92" y="50" text-anchor="end">Sunny 5/14</text>
  <text class="fig-note" x="150" y="118" text-anchor="middle">Overcast 4/14</text>
  <text class="fig-note" x="208" y="50" text-anchor="start">Rain 5/14</text>
  <text class="fig-text" x="10" y="200" text-anchor="start">No 5/14</text>
  <text class="fig-text" x="290" y="200" text-anchor="end">Yes 9/14 = 0.643</text>
  <rect class="vote-frame" x="10" y="208" width="100" height="24" rx="0" data-value="5" data-dim="w"/>
  <text class="fig-text" x="60" y="224" text-anchor="middle">Sunny</text>
  <rect class="vote-leaf" x="110" y="208" width="80" height="24" rx="0" data-value="4" data-dim="w"/>
  <text class="fig-text" x="150" y="224" text-anchor="middle">Overcast</text>
  <rect class="vote-leaf" x="190" y="208" width="100" height="24" rx="0" data-value="5" data-dim="w"/>
  <text class="fig-text" x="240" y="224" text-anchor="middle">Rain</text>
</svg>
```
