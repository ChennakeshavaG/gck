---
title: "Minimum description length"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Choosing between decision trees by counting the bits it takes to write down each tree and its mistakes."
---

A full decision tree usually makes no training errors, but it may have too many [questions](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) and [overfit](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/) the data. A pruned tree is smaller but gets some rows wrong. Between a full tree and a pruned version of it, training error alone always favours the full tree or ties, so it cannot settle the choice by itself.

One answer is [reduced error pruning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/), which holds back a prune set of rows that the tree never sees during growing. Here we look at another way, one that uses the training rows only: put size and errors in the same unit, so they can be added. The unit is [bits](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).

## Sending the labels

Imagine two people who both hold the same table: every column, every row, but no class labels. One of them knows the labels and must send them to the other in as few bits as possible. Both sides agree beforehand on the encoding.

The message has two parts:

1. **A tree.** The receiver runs every row down the tree and reads off the [leaf](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) it lands on.
2. **A list of wrong rows.** The receiver corrects the labels of those rows.

Every bit costs storage and time to send, so fewer are better. A bigger tree takes more bits to write down. More mistakes take more bits to list. The **minimum description length (MDL)** rule says: among the candidate trees, prefer the one whose total, tree bits plus error bits, is smallest.

## Counting by hand: the bus trees

Here are the ten bus mornings from the [pruning post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/).

| Row | Weather, time, colour | Bus |
| --- | --- | --- |
| 1 | Rain, Peak, Red | Late |
| 2 | Rain, Off, Red | Late |
| 3 | Rain, Off, Red | Late |
| 4 | Rain, Off, Red | Late |
| 5 | Rain, Peak, Blue | On time |
| 6 | Dry, Peak, Red | Late |
| 7 | Dry, Peak, Blue | Late |
| 8 | Dry, Off, Red | On time |
| 9 | Dry, Off, Red | On time |
| 10 | Dry, Off, Red | On time |

The **full tree** asks Weather first; under Rain it asks Colour (Red: Late, Blue: On time); under Dry it asks Time (Peak: Late, Off: On time). That is 3 questions, 4 leaves, 0 errors.

The **pruned tree** drops the Colour question: under Rain, the [majority class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) is Late. That gives 2 questions, 3 leaves, 1 error (row 5, which is actually On time).

### What each part costs

**A question** names one of the 3 columns. 1 bit can name only 2 things; 2 bits can name 4. So each question costs 2 bits. We [round up to a whole number of bits](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) because a code for one name must be a whole number of bits long: Weather 00, Time 01, Colour 10.

**A leaf** names one of the 2 classes. 1 bit is enough: Late 0, On time 1.

**An error entry** names one of the 10 rows. 3 bits can name only 8; 4 bits can name 16. So each error costs 4 bits. Row 5 would be written 0101. With only two classes, naming the wrong row is enough: the correct label is the other one.

### The pruned tree's message

The whole message for the pruned tree: 00 01 (Weather, Time), 0 0 1 (Late, Late, On time), 0101 (row 5). That is $4 + 3 + 4 = 11$ bits.

```figure
message
The pruned bus tree with the bit codes for each question and leaf, and the 11-bit message below it in three groups.
```

Before reading the table below, try it yourself: how many bits does the full tree need?

| Tree | Questions + leaves + errors | Total |
| --- | --- | --- |
| Full | $6 + 4 + 0$ | **10** |
| Pruned | $4 + 3 + 4$ | 11 |

The full tree is shorter by 1 bit, so MDL with these prices keeps the Colour question. The reason: Colour and its extra leaf cost $2 + 1 = 3$ bits, and they save one error that would cost 4 bits.

The prune set decided the other way: with 6 held-back rows, Colour was removed (5 of 6 correct without it, against 3 of 6 with it). The two methods can disagree. More on why under "The limits" below.

## The cost as a formula

$$
\begin{aligned}
\text{cost} ={}& \text{questions}
  \times \log_2 m \\
&+ \text{leaves}
  \times \lceil \log_2 k \rceil \\
&+ \text{errors}
  \times \log_2 n
\end{aligned}
$$

Here $m$ is the number of columns (attributes) a question can choose from, $k$ is the number of classes, and $n$ is the number of training rows.

The ceiling $\lceil\ \rceil$ rounds up to a whole number, because a code for one name must have a whole number of bits. Notice that $n$ appears in the error term, not $m$: each error entry says which *row* is wrong. The columns are already paid for in the question term, through $\log_2 m$.

When $m$ or $n$ is not a power of 2, a fixed-length code rounds up, as in the bus example. Many exercises leave $\log_2 n$ unrounded so that $n$ can stay a letter; when you do, say which convention you are using. For the bus trees without rounding, the totals are 8.755 and 9.492: same order.

One useful check on the counts: a tree whose questions each have two branches satisfies leaves = questions + 1.

## Worked example: which tree?

Suppose a table has 16 columns, each with two values, and 3 classes C1, C2, C3. Two trees are built from the same $n$ rows.

- **(a):** 2 questions, 3 leaves, 7 errors.
- **(b):** 4 questions, 5 leaves, 4 errors.

By errors alone, (b) looks better. By size alone, (a) is smaller. Which would you pick?

```figure
abtrees
Trees (a) and (b) side by side, with the number of bits in each question and each leaf.
```

A question costs $\log_2 16 = 4$ bits. A leaf costs $\lceil \log_2 3 \rceil = 2$ bits (C1 is 00, C2 is 01, C3 is 10, and 11 is unused). An error costs $\log_2 n$ bits.

$$
\begin{aligned}
\text{(a)}:\ & 2 \times 4 + 3 \times 2
  + 7\log_2 n \\
&= 14 + 7\log_2 n \\[4pt]
\text{(b)}:\ & 4 \times 4 + 5 \times 2
  + 4\log_2 n \\
&= 26 + 4\log_2 n
\end{aligned}
$$

The totals depend on $n$. Try a few values, with $\log_2 n$ left unrounded:

| $n$ | (a) | (b) |
| --- | --- | --- |
| 12 | **39.1** | 40.3 |
| 16 | 42 | 42 |
| 32 | 49 | **46** |

The shorter total is in bold. For example, at $n = 32$ an error costs $\log_2 32 = 5$ bits, so (a) needs $14 + 7 \times 5 = 49$ and (b) needs $26 + 4 \times 5 = 46$.

```figure
lines
Total bits for trees (a) and (b) against the number of training rows, meeting at 16 rows. The vertical axis starts at 20. Tree (a) needs at least 11 rows to have 7 errors, so to the left of that the lines show only the formula.
```

The two are equal when

$$
14 + 7\log_2 n = 26 + 4\log_2 n
$$

which gives $3\log_2 n = 12$, so $\log_2 n = 4$ and $n = 16$. Below 16 rows, (a) wins (in practice from 11 to 15 rows, because 3 leaves cannot make 7 errors on fewer). Above 16, (b) wins. At exactly 16 the rule does not choose; the smaller tree is a fair pick, since it is easier to read.

Why does the winner change? Tree (b) costs 12 more bits to write down, but it saves 3 errors. The 12 is fixed; each saved error is worth $\log_2 n$ bits, which grows with the table. In a larger table each error becomes more expensive to list, so the tree that makes fewer errors eventually wins.

This assumes the error counts (7 and 4) stay fixed while $n$ changes. In a real table errors usually grow with the rows too; if both counts grow in the same proportion, that favours the tree with fewer errors even more.

To answer a question like this in general: write both totals with $n$ in them, find the crossing point, then say which tree wins on each side. You need a specific $n$ to name one winner.

### Quick test for a single question

Adding one question with two branches adds one question and one leaf: a cost of $\log_2 m + \lceil \log_2 k \rceil$ bits. It saves $\log_2 n$ bits for every error it removes. Keep the question when the saving is larger.

For the bus trees: the price is $2 + 1 = 3$ bits, and an error is worth 4 bits. The Colour question removes 1 error (saves 4): it stays. The Time question under Dry removes 2 errors (saves 8): it stays too.

## Why the shortest message is the most probable tree

Let $h$ be a hypothesis (here, one tree) and $D$ the data (here, the training labels, with the columns known to both sides).

By [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/), the most probable tree given the data is the [MAP hypothesis](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/): the one with the largest product of [likelihood](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) $P(D \mid h)$ and [prior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) $P(h)$. The term $P(D)$ is the same for every tree, so it drops out.

Taking $\log_2$ does not change which tree wins, because $\log_2$ rises with its input. A minus sign turns the largest product into the smallest sum:

$$
\begin{aligned}
h_{MAP}
  &= \arg\max_h P(D \mid h)\,P(h) \\
  &= \arg\min_h \big[ \\
  &\quad -\log_2 P(D \mid h) \\
  &\quad -\log_2 P(h) \big]
\end{aligned}
$$

Now comes the link to bits. The best code assigns an event of probability $p$ about $-\log_2 p$ bits (its [surprise](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/)): likely events get short codes. "Best" means smallest average length; the length is exact when $-\log_2 p$ is a whole number.

So, with the best code, $-\log_2 P(h)$ is the length of the tree in bits, and $-\log_2 P(D \mid h)$ is the length of the error corrections. For whatever code is actually used, write the two lengths as $L(h)$ and $L(D \mid h)$. MDL picks the smallest sum:

$$
\begin{aligned}
&h_{MDL} = \\
&\arg\min_h \big[ L(h) + L(D \mid h) \big]
\end{aligned}
$$

$L(h)$ is the bits for the tree. $L(D \mid h)$ is the bits for the errors, which is 0 when the tree gets every training row right.

The MAP tree and the MDL tree are sure to be the same only when the code lengths match the probabilities: $L(h) = -\log_2 P(h)$ and $L(D \mid h) = -\log_2 P(D \mid h)$. Choosing a code is choosing a prior: a tree that takes $L$ bits is treated as having prior weight $2^{-L}$. Short trees are more probable because the code says so, not as a finding from the data.

For the bus trees: the full tree has weight $2^{-10} \times 1 = 2^{-10}$ (no errors, so the likelihood term contributes 0 bits). The pruned tree has $2^{-7} \times 2^{-4} = 2^{-11}$. The full tree has twice the weight, the same answer as 10 versus 11 bits.

## Occam's razor and overfitting

**Occam's razor** says: among hypotheses that explain the data about equally well, prefer the simplest. It is a guide for choosing, not a proof that the simple one is true.

MDL turns that guide into a count. Once the code is fixed, it says exactly how much simpler a tree must be to make up for how many errors. It can choose a short tree with a few errors over a long tree with none. That is its use against overfitting: a question that repairs one odd row must pay for itself in bits.

Because no rows are held back, every row can be used to grow the tree. That is especially useful when rows are few.

The shape is the same as [cost complexity pruning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/): errors plus a price for size. The difference is where the price comes from. In cost complexity pruning the price is chosen by trying values on held-back rows. Here it comes from the code. [Gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/) also charges a question in bits, but for how finely it splits the rows, and it does so while the tree is growing.

## The limits

### The winner depends on how the tree is written down

The bus message above leaves out something: the receiver does not know which boxes in the stream are questions and which are leaves. One fix is to add 1 more bit for every box: a 1 for a question, a 0 for a leaf, boxes read in an agreed order.

```figure
bars
Full and pruned bus trees, with tree bits and error bits under two ways of writing the tree down.
```

| Tree | Before | With shape |
| --- | --- | --- |
| Full, 7 boxes | **10** | 17 |
| Pruned, 5 boxes | 11 | **16** |

Same rows, same trees, different winner. The Colour question now costs $2 + 1 + 2 = 5$ bits (its question, its extra leaf, two more boxes) but saves only 4 bits for the one error. The Time question costs 5 and saves 8, so it still stays.

This second code now agrees with the prune set, but on one small table that is no proof that one code is better.

Here is another change: suppose the table had 16 columns instead of 3, with the simple prices (no shape bits). A question then costs 4 bits. The full tree: $3 \times 4 + 4 = 16$ bits. The pruned tree: $2 \times 4 + 3 + 4 = 15$ bits. The pruned tree wins.

The lesson: a difference of a bit or two means little. A large difference is safer. If an exercise gives the prices, use those, and use the same prices for every tree you compare.

This is the honest limit of the method, and it is why data scientists rarely choose a tree by counting bits by hand. They usually compare trees on rows held back from growing, where no code has to be chosen.

### Other things the simple formula leaves out

With 3 or more classes, the receiver also needs the correct class of a wrong row, not just its row number. With 3 classes, 2 are left after ruling out the tree's prediction, so each error costs 1 more bit. Applied to the worked example, the totals become $21 + 7\log_2 n$ and $30 + 4\log_2 n$. They are equal at $n = 2^3 = 8$, not 16. Tree (a) needs at least 11 rows, so at these prices (b) is shorter for every table that could give these two trees.

A question on a numerical attribute must also send its cut point: about $\log_2$ of the number of possible cut values.

The formula also does not encode how many errors are listed. A fuller message would include that count.

### It compares, it does not judge

MDL finds the smallest total among the trees you tried. It says nothing about trees you did not try. A small total is not an estimate of accuracy on new rows; test rows are still needed for that.

A good sanity check: compare with no tree at all. Ten bus labels sent directly cost 1 bit each, 10 bits. The full tree also needs 10 bits, so nothing is saved. Ten rows are too few for a tree to pay for itself. A tree shows a real pattern, in this sense, only when its total is clearly below the plain labels.

## In Java

```java
static int bits(int choices) {
  int b = 0;
  while ((1 << b) < choices) b++;
  return b;
}

static int cost(
    int questions, int leaves,
    int errors, int m, int k, int n) {
  return questions * bits(m)
       + leaves * bits(k)
       + errors * bits(n);
}
```

The `bits` method is $\lceil \log_2 \rceil$ using whole numbers only: `bits(3)` returns 2, `bits(10)` returns 4, `bits(16)` returns 4. It works for table sizes up to $2^{30}$.

`cost(3, 4, 0, 3, 2, 10)` returns 10 (the full bus tree). `cost(2, 3, 1, 3, 2, 10)` returns 11 (the pruned bus tree).

Because `bits` rounds up all three terms, the result equals the formula with unrounded $\log_2 n$ for every tree only when $m$ and $n$ are powers of 2. The leaf price is rounded up in both.

<details class="answers">
<summary>Deeper: why tree (a) needs at least 11 rows</summary>

A leaf that names its majority class gets at least one row right, if any rows reach it, and with 3 classes it gets at least a third of them right. On 8 rows, three leaves get at least 3 right, so at most 5 can be wrong, never 7. The fewest rows that allow 7 errors is 11: for example, leaves of 6, 3 and 2 rows with 4, 2 and 1 wrong.

Exercises sometimes put $n = 8$ into the formulas anyway. The totals are then $14 + 21 = 35$ and $26 + 12 = 38$, so (a) is shorter. The arithmetic is right, even though no such tree (a) exists.

</details>

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $m$ | "m": columns a question can choose from |
| $k$ | "k": classes |
| $n$ | "n": training rows |
| $\lceil x \rceil$ | "ceiling of x": $x$ rounded up to a whole number |
| $h$ | "h": a hypothesis, here one tree |
| $D$ | "D": the data, here the training labels |
| $L(h)$ | "L of h": bits to write the tree |
| $L(D \mid h)$ | "L of D given h": bits to correct its errors |
| $\arg\min_h$ | "arg min over h": the $h$ that gives the smallest value |

## What to remember

- Total = tree bits + error bits. The smallest total wins.
- A question costs $\log_2 m$ bits, a leaf $\lceil \log_2 k \rceil$, an error $\log_2 n$, where $n$ is the number of training rows.
- With the error counts fixed, few rows favour the small tree; more rows make each error dearer.
- No held-back rows are needed to choose, but the winner depends on the code.

## Test yourself

1. 8 columns, 4 classes. T1 has 3 questions, 4 leaves, 5 errors. T2 has 5 questions, 6 leaves, 2 errors. Write the totals with $n$ in them. Which wins at $n = 32$? Where does the winner change?

2. Someone uses $\log_2 m$ as the price of an error entry. What is wrong with that?

3. 16 columns, 3 classes, 64 rows. A question with two branches removes one error. Does it pay? What about two errors?

4. Does a tree with no training errors always have the smallest total? Give a case from this post.

5. You have 40 rows, none to spare. Or you have 100,000 rows. Which situation suits a prune set, and which suits description length?

6. Sketch the totals of (a) and (b) against $n$, with $n$ doubling from 4 to 64. Mark the crossing point.

> **Answers.**
>
> 1. A question is $\log_2 8 = 3$ bits and a leaf is $\lceil \log_2 4 \rceil = 2$ bits. The tree of T1 takes $3 \times 3 + 4 \times 2 = 17$ bits, so its total is $17 + 5\log_2 n$. The tree of T2 takes $5 \times 3 + 6 \times 2 = 27$ bits, so its total is $27 + 2\log_2 n$. At $n = 32$: T1 is $17 + 25 = 42$, T2 is $27 + 10 = 37$, so T2 wins. Equal when $3\log_2 n = 10$, giving $n = 2^{10/3} \approx 10.08$. T1 wins up to 10 rows, T2 from 11 onward.
>
> 2. An error entry must say which training row is wrong: one name out of $n$ rows, costing $\log_2 n$ bits. The value $m$ counts columns, which are already paid for in the question terms.
>
> 3. A question costs $\log_2 16 = 4$ bits and a leaf $\lceil \log_2 3 \rceil = 2$, so the price is 6 bits. An error is worth $\log_2 64 = 6$ bits. Removing one error saves 6 and costs 6: a tie, so the rule does not choose. Removing two errors saves 12, which is more than 6: it pays.
>
> 4. No. With the shape bits, the full bus tree costs 17 bits (no errors), while the pruned tree costs 16 (one error). Also, with 16 columns and simple prices, the full tree costs 16 and the pruned tree costs 15.
>
> 5. 40 rows: description length, since all rows can grow the tree (though a close result depends on the code). 100,000 rows: a prune set, which gives a direct check on rows not used for growing.
>
> 6. Two straight lines (on a log-scaled horizontal axis). Tree (a) starts lower at $n = 4$ and rises more steeply ($+7$ bits per doubling of $n$, against $+4$ for tree (b)). They meet at $n = 16$, both at 42 bits. To the left of 16, (a) is shorter. To the right, (b) is shorter.

## Figures

```html figure=message
<svg viewBox="0 0 300 264" role="img" aria-label="The bus tree without the Colour question, with its bits. Weather 00, Time 01, leaves 0, 0 and 1. The message is 0001 for the questions, 001 for the leaves and 0101 for row 5, the one wrong row: 11 bits.">
  <style>.message-err { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="130" y1="32" x2="60" y2="80"/>
  <line class="fig-line" x1="130" y1="32" x2="200" y2="80"/>
  <line class="fig-line" x1="200" y1="104" x2="150" y2="152"/>
  <line class="fig-line" x1="200" y1="104" x2="250" y2="152"/>
  <rect class="fig-box" x="98.9" y="8" width="62.2" height="24" rx="3"/>
  <text class="fig-text" x="130" y="24" text-anchor="middle">Weather</text>
  <rect class="fig-box" x="38.8" y="80" width="42.4" height="24" rx="12"/>
  <text class="fig-text" x="60" y="96" text-anchor="middle">Late</text>
  <rect class="fig-box" x="178.8" y="80" width="42.4" height="24" rx="3"/>
  <text class="fig-text" x="200" y="96" text-anchor="middle">Time</text>
  <rect class="fig-box" x="128.8" y="152" width="42.4" height="24" rx="12"/>
  <text class="fig-text" x="150" y="168" text-anchor="middle">Late</text>
  <rect class="fig-box" x="218.9" y="152" width="62.2" height="24" rx="12"/>
  <text class="fig-text" x="250" y="168" text-anchor="middle">On time</text>
  <text class="fig-note" x="84" y="54" text-anchor="end">Rain</text>
  <text class="fig-note" x="176" y="54" text-anchor="start">Dry</text>
  <text class="fig-note" x="166" y="126" text-anchor="end">Peak</text>
  <text class="fig-note" x="234" y="126" text-anchor="start">Off</text>
  <text class="fig-text" x="168" y="24" text-anchor="start">00</text>
  <text class="fig-text" x="230" y="96" text-anchor="start">01</text>
  <text class="fig-text" x="60" y="120" text-anchor="middle">0</text>
  <text class="fig-text" x="150" y="192" text-anchor="middle">0</text>
  <text class="fig-text" x="250" y="192" text-anchor="middle">1</text>
  <rect class="fig-box" x="21" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="32" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="43" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="54" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="65" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="76" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="87" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="98" y="230" text-anchor="middle">1</text>
  <text class="fig-note" x="65" y="254" text-anchor="middle">questions</text>
  <rect class="fig-box" x="117" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="128" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="139" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="150" y="230" text-anchor="middle">0</text>
  <rect class="fig-box" x="161" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="172" y="230" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="254" text-anchor="middle">leaves</text>
  <rect class="message-err" x="191" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="202" y="230" text-anchor="middle">0</text>
  <rect class="message-err" x="213" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="224" y="230" text-anchor="middle">1</text>
  <rect class="message-err" x="235" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="246" y="230" text-anchor="middle">0</text>
  <rect class="message-err" x="257" y="214" width="22" height="24" rx="0"/>
  <text class="fig-text" x="268" y="230" text-anchor="middle">1</text>
  <text class="fig-note" x="235" y="254" text-anchor="middle">row 5 wrong</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 270" role="img" aria-label="Bits for two bus trees written in two ways. Names and wrong rows only: full tree 10, Colour pruned 7 for the tree and 4 for one error, 11 in all. With one more bit for every box: full tree 17, Colour pruned 12 and 4, 16 in all.">
  <style>.bars-err { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="10" y="18" text-anchor="start">names and wrong rows only</text>
  <text class="fig-text" x="10" y="40" text-anchor="start">Full tree: 10 bits</text>
  <rect class="fig-box" x="10" y="48" width="155" height="24" rx="0" data-value="10" data-dim="w"/>
  <text class="fig-note" x="87.5" y="64" text-anchor="middle">tree 10</text>
  <text class="fig-text" x="10" y="92" text-anchor="start">Colour pruned: 11 bits</text>
  <rect class="fig-box" x="10" y="100" width="108.5" height="24" rx="0" data-value="7" data-dim="w"/>
  <text class="fig-note" x="64.2" y="116" text-anchor="middle">tree 7</text>
  <rect class="bars-err" x="118.5" y="100" width="62" height="24" rx="0" data-value="4" data-dim="w"/>
  <text class="fig-text" x="149.5" y="116" text-anchor="middle">error 4</text>
  <text class="fig-note" x="10" y="154" text-anchor="start">one more bit for every box</text>
  <text class="fig-text" x="10" y="176" text-anchor="start">Full tree: 17 bits</text>
  <rect class="fig-box" x="10" y="184" width="263.5" height="24" rx="0" data-value="17" data-dim="w"/>
  <text class="fig-note" x="141.8" y="200" text-anchor="middle">tree 17</text>
  <text class="fig-text" x="10" y="228" text-anchor="start">Colour pruned: 16 bits</text>
  <rect class="fig-box" x="10" y="236" width="186" height="24" rx="0" data-value="12" data-dim="w"/>
  <text class="fig-note" x="103" y="252" text-anchor="middle">tree 12</text>
  <rect class="bars-err" x="196" y="236" width="62" height="24" rx="0" data-value="4" data-dim="w"/>
  <text class="fig-text" x="227" y="252" text-anchor="middle">error 4</text>
</svg>
```

```html figure=abtrees
<svg viewBox="0 0 300 320" role="img" aria-label="Two trees with the bits of each part. Tree (a): 2 questions of 4 bits and 3 leaves of 2 bits, 14 bits, 7 errors. Tree (b): 4 questions and 5 leaves, 26 bits, 4 errors.">
  <text class="fig-text" x="58" y="18" text-anchor="middle">tree (a)</text>
  <text class="fig-text" x="212" y="18" text-anchor="middle">tree (b)</text>
  <line class="fig-line" x1="58" y1="54" x2="24" y2="94"/>
  <line class="fig-line" x1="58" y1="54" x2="82" y2="94"/>
  <line class="fig-line" x1="82" y1="118" x2="62" y2="158"/>
  <line class="fig-line" x1="82" y1="118" x2="104" y2="158"/>
  <rect class="fig-box" x="45" y="30" width="26" height="24" rx="3"/>
  <text class="fig-text" x="58" y="46" text-anchor="middle">4</text>
  <rect class="fig-box" x="10" y="94" width="28" height="24" rx="12"/>
  <text class="fig-note" x="24" y="110" text-anchor="middle">C1</text>
  <text class="fig-text" x="24" y="134" text-anchor="middle">2</text>
  <rect class="fig-box" x="69" y="94" width="26" height="24" rx="3"/>
  <text class="fig-text" x="82" y="110" text-anchor="middle">4</text>
  <rect class="fig-box" x="48" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="62" y="174" text-anchor="middle">C2</text>
  <text class="fig-text" x="62" y="198" text-anchor="middle">2</text>
  <rect class="fig-box" x="90" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="104" y="174" text-anchor="middle">C3</text>
  <text class="fig-text" x="104" y="198" text-anchor="middle">2</text>
  <line class="fig-line" x1="212" y1="54" x2="170" y2="94"/>
  <line class="fig-line" x1="212" y1="54" x2="254" y2="94"/>
  <line class="fig-line" x1="170" y1="118" x2="146" y2="158"/>
  <line class="fig-line" x1="170" y1="118" x2="190" y2="158"/>
  <line class="fig-line" x1="254" y1="118" x2="236" y2="158"/>
  <line class="fig-line" x1="254" y1="118" x2="274" y2="158"/>
  <line class="fig-line" x1="190" y1="182" x2="170" y2="222"/>
  <line class="fig-line" x1="190" y1="182" x2="210" y2="222"/>
  <rect class="fig-box" x="199" y="30" width="26" height="24" rx="3"/>
  <text class="fig-text" x="212" y="46" text-anchor="middle">4</text>
  <rect class="fig-box" x="157" y="94" width="26" height="24" rx="3"/>
  <text class="fig-text" x="170" y="110" text-anchor="middle">4</text>
  <rect class="fig-box" x="241" y="94" width="26" height="24" rx="3"/>
  <text class="fig-text" x="254" y="110" text-anchor="middle">4</text>
  <rect class="fig-box" x="132" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="146" y="174" text-anchor="middle">C1</text>
  <text class="fig-text" x="146" y="198" text-anchor="middle">2</text>
  <rect class="fig-box" x="177" y="158" width="26" height="24" rx="3"/>
  <text class="fig-text" x="190" y="174" text-anchor="middle">4</text>
  <rect class="fig-box" x="222" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="236" y="174" text-anchor="middle">C2</text>
  <text class="fig-text" x="236" y="198" text-anchor="middle">2</text>
  <rect class="fig-box" x="260" y="158" width="28" height="24" rx="12"/>
  <text class="fig-note" x="274" y="174" text-anchor="middle">C3</text>
  <text class="fig-text" x="274" y="198" text-anchor="middle">2</text>
  <rect class="fig-box" x="156" y="222" width="28" height="24" rx="12"/>
  <text class="fig-note" x="170" y="238" text-anchor="middle">C1</text>
  <text class="fig-text" x="170" y="262" text-anchor="middle">2</text>
  <rect class="fig-box" x="196" y="222" width="28" height="24" rx="12"/>
  <text class="fig-note" x="210" y="238" text-anchor="middle">C2</text>
  <text class="fig-text" x="210" y="262" text-anchor="middle">2</text>
  <text class="fig-note" x="58" y="290" text-anchor="middle">14 bits</text>
  <text class="fig-note" x="212" y="290" text-anchor="middle">26 bits</text>
  <text class="fig-text" x="58" y="308" text-anchor="middle">7 errors</text>
  <text class="fig-text" x="212" y="308" text-anchor="middle">4 errors</text>
</svg>
```

```html figure=lines
<svg viewBox="0 0 300 256" role="img" aria-label="Total bits against the number of training rows, 4 to 64, each step a doubling. Tree (a) rises from 28 to 56, tree (b) from 34 to 50. They meet at 16 rows, both 42 bits. Tree (a) is lower to the left, tree (b) to the right.">
  <style>.lines-dot { fill: var(--bg); stroke: var(--accent); } .lines-drop { stroke: var(--muted); stroke-dasharray: 3 4; }</style>
  <line class="fig-line" x1="44" y1="30" x2="44" y2="210"/>
  <line class="fig-line" x1="44" y1="210" x2="276" y2="210"/>
  <text class="fig-note" x="36" y="214" text-anchor="end">20</text>
  <text class="fig-note" x="36" y="169" text-anchor="end">30</text>
  <text class="fig-note" x="36" y="124" text-anchor="end">40</text>
  <text class="fig-note" x="36" y="79" text-anchor="end">50</text>
  <text class="fig-note" x="36" y="34" text-anchor="end">60</text>
  <line class="fig-line" x1="44" y1="210" x2="44" y2="214"/>
  <text class="fig-note" x="44" y="228" text-anchor="middle">4</text>
  <line class="fig-line" x1="100" y1="210" x2="100" y2="214"/>
  <text class="fig-note" x="100" y="228" text-anchor="middle">8</text>
  <line class="fig-line" x1="156" y1="210" x2="156" y2="214"/>
  <text class="fig-note" x="156" y="228" text-anchor="middle">16</text>
  <line class="fig-line" x1="212" y1="210" x2="212" y2="214"/>
  <text class="fig-note" x="212" y="228" text-anchor="middle">32</text>
  <line class="fig-line" x1="268" y1="210" x2="268" y2="214"/>
  <text class="fig-note" x="268" y="228" text-anchor="middle">64</text>
  <line class="fig-line fig-focus" x1="44" y1="174" x2="268" y2="48"/>
  <line class="fig-line" x1="44" y1="147" x2="268" y2="75"/>
  <line class="lines-drop" x1="156" y1="117" x2="156" y2="210"/>
  <circle class="lines-dot" cx="156" cy="111" r="5"/>
  <text class="fig-text" x="152" y="97" text-anchor="end">both 42</text>
  <text class="fig-text" x="254" y="47" text-anchor="end">tree (a)</text>
  <text class="fig-note" x="272" y="109" text-anchor="end">tree (b)</text>
  <text class="fig-note" x="10" y="18" text-anchor="start">total bits</text>
  <text class="fig-note" x="160" y="246" text-anchor="middle">training rows n, doubling</text>
</svg>
```
