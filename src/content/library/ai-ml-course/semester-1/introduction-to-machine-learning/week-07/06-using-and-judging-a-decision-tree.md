---
title: "Using and judging a decision tree"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How to predict with a decision tree, score it on new rows, and know when a tree is the right choice."
---

The [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) grew a decision tree from a table of rows using ID3. That covered the building side. Three things were still missing: how to use the finished tree on a new row, how to tell whether the tree is any good, and when a tree is the right choice over other models.

## Predicting with a finished tree

Recall the tennis tree from the [first post this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/). At the [root](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) it asks Outlook. When Outlook is Sunny it asks Humidity: High leads to the [leaf](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) No, Normal leads to the leaf Yes. When Outlook is Overcast the answer is Yes immediately. When Outlook is Rain it asks Wind: Strong gives No, Weak gives Yes.

Suppose a new day arrives: Sunny, Hot, High, Weak. Before reading on, try to answer: what does the tree predict, and which of the four values does it actually look at?

The tree starts at Outlook, which is Sunny, so it takes the Sunny [branch](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) and asks Humidity. Humidity is High, so the answer is No. Two questions, and done. Temperature (Hot) and Wind (Weak) were never read.

```figure
path
A new day's four values on top, with the two that the tree reads highlighted, and the tree below showing the path taken and the branches skipped.
```

Is the Wind side of the tree ignored completely? Yes, for this row. Wind is only asked when Outlook is Rain. What rainy days said about Wind tells you nothing about a sunny day. A tree cannot weigh the two sides of a split together: it follows exactly one path.

The cost of a single prediction is at most as many questions as the [depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) of the tree. Here the depth is 2, so at most two questions, whether the tree was grown from 14 rows or 14 million, as long as the depth stays the same. It works like walking down a search tree: one child per step, the rest never visited.

### A column the tree never asks

Temperature appears nowhere in the tennis tree. Does a new row still need to supply it?

The tree does not need it. Its value changes no answer. However, the input format may still demand it. A method with a fixed list of parameters must be called with all of them. A library may check that a row has the same columns as the training data. In that case, send Temperature along: any valid value gives the same answer. Alternatively, grow the tree again without the column. You will get the same tree, since Temperature was never chosen by any split.

## Scoring on rows the tree has not seen

Consider the [four sport days](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) from the post on weighted entropy:

| Row | Features | Enjoyed? |
|-----|----------|----------|
| 1 | Sunny, Warm, Normal, Strong, Same | Yes |
| 2 | Sunny, Warm, High, Strong, Same | Yes |
| 3 | Rainy, Cold, High, Strong, Change | No |
| 4 | Sunny, Warm, High, Strong, Change | Yes |

[Two columns are equally good](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) as the root, so there are two one-question trees. The Sky tree asks Sky: Sunny gives Yes, Rainy gives No. The AirTemp tree asks AirTemp: Warm gives Yes, Cold gives No. Each one is right on all 4 training rows.

Now a fifth day arrives: Rainy, Warm, Normal, Breeze, Same. The true class is Yes. What does each tree say?

The Sky tree sees Rainy, so it says No. Wrong. The AirTemp tree sees Warm, so it says Yes. Right.

Same training score (4 of 4), different answers on a new row. The training score could not tell the two trees apart. One row does not settle which tree is better in general, but it does show why the training rows alone cannot judge a tree.

Notice that Breeze never appeared in the training data. No harm: neither tree asks Wind.

### Why the training score misleads

Judging a decision tree by its training data alone is harmful, and here is why. A tree grown with no limits gets every training row right, provided no two rows share the same features with different classes. This is true even when the class labels are random noise. So a perfect training score of 100 percent may only mean the tree has memorized every row, noise included. That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): the model fits the training data too closely and fails on anything new.

You saw one example above: the Sky tree scored 4 of 4, then got the first new row wrong. The shapes tree below will show the same pattern more sharply: 9 of 9 on training rows, then only 2 of 4 on new ones.

The harm is practical. If you pick models by their training score, the largest tree nearly always looks best, since it has the most room to memorize. The cure is to score on rows that were kept out of growing.

## Worked example: the shapes tree on four new rows

The [shapes table and ID3 tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) from the previous post had nine training rows. The tree it produced works like this. At the root it asks Shape. Round goes straight to Reject. Square leads to a Size question: Big gives Allow, Small gives Reject. Oval leads to a Colour question: Green gives Reject, Brown gives Allow. For Black there was no training row, so [ID3's rule for an empty branch](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) applies: take the [majority](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) of the Oval rows. Among them, 1 is Allow and 2 are Reject, so the Black branch says Reject.

Four rows were kept back:

| Row | Features | True action |
|-----|----------|-------------|
| 10 | Oval, Black, Small | Reject |
| 11 | Round, Brown, Big | Allow |
| 12 | Square, Brown, Big | Allow |
| 13 | Oval, Green, Small | Allow |

Try walking each row through the tree before reading on.

Row 10: Shape is Oval, Colour is Black. The tree says Reject. The true class is Reject. Right.

Row 11: Shape is Round. The tree says Reject immediately. The true class is Allow. Wrong. Both Round training rows were Reject, so the tree never asks anything more about a round object.

Row 12: Shape is Square, Size is Big. The tree says Allow. The true class is Allow. Right.

Row 13: Shape is Oval, Colour is Green. The tree says Reject. The true class is Allow. Wrong. Row 9 of the training data has the very same features (Oval, Green, Small) and says Reject, so no tree can get both rows right.

```figure
held
The shapes tree with the four new rows written under the leaves they reach, and the two wrong predictions highlighted.
```

### The confusion matrix

Take Allow as the positive class. Among the four predictions:

- **TP** (true positive): 1 (row 12, truly Allow, tree says Allow).
- **FN** (false negative): 2 (rows 11 and 13, truly Allow, tree says Reject).
- **FP** (false positive): 0 (no row was truly Reject with the tree saying Allow).
- **TN** (true negative): 1 (row 10, truly Reject, tree says Reject).

That adds up to 4 rows.

```figure
matrix
Each new row with its true class and the tree's prediction on the left, and the confusion matrix on the right, where each matrix row is the true class and each column is what the tree says.
```

[Accuracy, precision, recall and F1](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) each tell a different part of the story. Accuracy is the fraction of all predictions that were right. Precision is the fraction of positive predictions that were right. Recall is the fraction of truly positive rows that the tree found. $F_1$ combines precision and recall into a single number.

$$
\begin{aligned}
\text{accuracy}
  &= \tfrac{TP + TN}{4} \\
  &= \tfrac{2}{4} = 0.5
\end{aligned}
$$

$$
\begin{aligned}
\text{precision}
  &= \tfrac{TP}{TP + FP} \\
  &= \tfrac{1}{1} = 1
\end{aligned}
$$

$$
\begin{aligned}
\text{recall}
  &= \tfrac{TP}{TP + FN} \\
  &= \tfrac{1}{3} = 0.333
\end{aligned}
$$

$$
\begin{aligned}
F_1 &= \frac{2 \times 1 \times 0.333}
           {1 + 0.333} \\
    &= 0.5
\end{aligned}
$$

Reading these numbers: every time the tree said Allow it was right (precision 1), but it found only 1 of the 3 objects that should be allowed (recall 0.333).

The training accuracy was 9 of 9, which is 1.0. On new rows it is 0.5. That wide gap is a sign of overfitting. With only four test rows a single answer moves accuracy by 0.25, so it is only a rough sign.

One aside on the Oval branch. ID3's rule sent Black to Reject. The other way to draw that branch would be "Brown or any other colour: Allow", which sends Black to Allow instead. Row 10, an Oval Black object that truly is Reject, would then be wrong too (a false positive), and the held-out score would drop to 1 of 4 (accuracy 0.25, precision 0.5, recall 0.333, $F_1$ 0.4). This post keeps ID3's rule.

The cure for a tree that has grown too large is to keep it small or to cut it back after growing. That is the subject of [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/).

## Comparing models

Suppose you have trained a logistic regression and two decision trees. Should you compare them on training scores, validation scores, or test scores?

Three sets of rows serve three jobs:

| Rows | Used for |
|------|----------|
| Training | Growing or fitting one model |
| Validation | Choosing its settings (depth, etc.) |
| Test | Comparing the finished models |

The answer is test scores, all models on the same test rows, with the same measure.

The training score shows how closely a model fits the data, which mostly follows how complex the model is. It says little about how well the model will do on new data. The [gap between training error and validation error](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) as a model grows makes this visible.

The validation score is used to pick settings, so the setting that was chosen tends to look a little better there than it really is.

Test rows are used once, when each model is finished. Going back to change a model after seeing the test score turns the test rows into validation rows. Even at the final step, picking the best of many models by their test scores tends to make the winner's score slightly optimistic.

Which measure to use depends on the problem. Accuracy or error rate works when the classes are balanced and both kinds of mistake cost the same. Precision, recall or $F_1$ works when they do not. The ROC curve plots recall (also called the true positive rate) against the false positive rate, $FP / (FP + TN)$, at every classification threshold; that is covered in [the ROC curve and the area under it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/).

## Same preparation for new rows

Whatever was done to the training rows before growing the tree (filling gaps, scaling, encoding) must be done to every new row, using [the same numbers that were learned from training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/).

Take three salaries in the training data: 2,000, 20,000 and 200,000. [Min-max scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) maps them to the range 0 to 1:

$$
x' = \frac{x - 2{,}000}
          {200{,}000 - 2{,}000}
$$

That gives 0, 0.091 and 1.

A new salary of 50,000 is scaled using the learned minimum and maximum:

$$
48{,}000 \;/\; 198{,}000 = 0.242
$$

Two common slips:

1. **No scaling at all.** The model receives 50,000 where it was trained on values between 0 and 1.
2. **Scaling the new rows by their own minimum and maximum.** If the new salaries are 50,000 and 100,000, they become 0 and 1. The right values are 0.242 and 0.495.

A new salary of 300,000 gives $298{,}000 / 198{,}000 = 1.505$. It is above 1, and that is correct: the salary is larger than any in the training data.

Should scaling be done before splitting the data into training and test rows? No. Split first, then learn the minimum and maximum from the training rows, then apply those numbers to both sets. If you learn them before the split, the test rows' values leak into training: data leakage.

In code, store the fitted scaling numbers with the model and ship them together.

A tree on its own needs no scaling. A split asks only which rows fall below a threshold, and scaling preserves the order ([feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). But a tree grown on already-scaled values does need new rows scaled the same way, because its cut-offs are in scaled units.

## What trees are good at

**Cheap to grow.** At each node the algorithm counts classes for each value of each remaining column. On category columns, each level of the tree reads each row at most once per column.

**Fast to use.** A single prediction takes at most as many steps as the depth.

**Readable when small.** The path from root to leaf is the reason for the prediction. A tree with hundreds of leaves, though, is not readable.

**Unused columns fall away.** Temperature was never chosen in the tennis tree. A duplicate of a column gains 0 in [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) once the original has been asked. One caveat: on a small number of rows a useless column can still gain a little by chance and get picked.

**Nonlinear boundaries without adding features.** A tree draws [axis-parallel cuts](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), and by combining enough of them it can separate classes that no single straight line could.

**Extreme values do little harm.** For number columns ([week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/)), only the order of the values counts for a cut, so one very large value changes little. Wrong class labels still do harm.

### Categories need no number coding

Changing categories into numbers can be skipped for a decision tree, unless the library or format demands it. [Information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) works from counts only. For Outlook on the 14 tennis days, the split gives: Sunny (2 Yes, 3 No), Overcast (4 Yes, 0 No), Rain (3 Yes, 2 No), and the [gain is 0.247](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/). The words Sunny, Overcast and Rain are never used in arithmetic.

A logistic regression, by contrast, multiplies: $w \times \text{Outlook}$. A weight times "Sunny" means nothing. Numbers are required. And numbers can harm: Sunny 0, Overcast 1, Rain 2 claims an ordering that weather does not have.

The exception is scikit-learn, whose tree implementation accepts only numbers. That is a limit of the library, not of the method. The workaround is to create one 0-or-1 column per value, known as [one-hot encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/).

## What trees are bad at

### Greedy search

A decision tree is built by a [greedy algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/): it picks the best question at each node and never goes back to revise an earlier choice. There is no guarantee that the result is the smallest or best tree. Trying every possible tree is out of reach, because the number of trees grows far too fast with the number of columns.

### One column per question

Each split is [parallel to one axis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/). If the true boundary between classes is a slanted line, the tree can only approximate it with a staircase.

Picture a square with sides of length 1 and two number features spread evenly across it. The true boundary is the falling diagonal. How much of the square does a single cut across the middle put on the wrong side? The cut creates two rectangles. In each one, the diagonal cuts off a triangle of area $\frac{1}{8}$ that lies on the wrong side, so the total wrong area is $\frac{1}{4}$, or 25%.

```figure
stairs
A slanted true boundary (dashed) and three trees that approximate it, with 2, 4 and 8 leaves, showing the area on the wrong side shrinking but never reaching zero.
```

| Leaves | Wrong area |
|--------|------------|
| 2 | 25% |
| 4 | 12.5% |
| 8 | 6.25% |

In this staircase, doubling the number of leaves halves the error, but the error never reaches zero. A logistic regression, meanwhile, would need just one line.

### A small change can flip the answer

Consider a cut at an income of 80K, as in the [loan tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/). An income of 79.9K gives "no default" while 80K gives "default", for a divorced applicant with no home. There is nothing in between. A logistic regression's score changes smoothly, though its final class also flips at the threshold. Beyond that, a few changed training rows can change a question near the root, and then everything below it can change too.

### Large trees overfit

Without limits on growth, a tree keeps splitting until every leaf is pure or there is no column left to ask. That can go as far as leaves that hold a single row, which is overfitting. How to prevent that is the subject of [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/).

### Two columns that only work together

An **interaction** between two columns means that what one column says about the class depends on the value of the other.

Think of a staircase lamp with two switches, A and B, each 0 or 1. The lamp is on when exactly one of them is 1. This is [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/): [no single straight line can divide it](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).

| A | B | Lamp |
|---|---|------|
| 0 | 0 | off |
| 0 | 1 | on |
| 1 | 0 | on |
| 1 | 1 | off |

Before the first question there are 2 on and 2 off. The [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) is 1. What is the gain of asking A alone? And the gain of asking B alone?

When A = 0 the group is (1 on, 1 off), entropy 1. When A = 1 the group is (1 on, 1 off), entropy 1. The [weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) is 1, and the gain is $1 - 1 = 0$. By symmetry, B also gains 0. Neither column, looked at alone, tells you anything about the lamp.

But ask A anyway, and then ask B within each group. After the second question there are four pure groups, each with entropy 0. The full gain of the second question is 1. The tree gets all 4 rows right.

```figure
xor
The four rows before any question, after asking A (two groups, each still mixed), and after asking B (four pure groups). Filled triangles are on, empty squares are off. A runs left to right, B runs bottom to top.
```

A tree can capture an interaction, but [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/), which looks at one column at a time, cannot see it coming. This has two consequences. First, a rule that says "stop when the gain is too small" would stop at the root with gain 0, leaving a single leaf that gets only 2 of 4 rows right. Second, a useless column that gains a little by chance (0.05, say) would be asked before A and B, wasting a level of the tree.

A full XOR is the extreme case. When the counts are uneven, A or B usually gains a little on its own.

## Imbalanced classes

**Class imbalance** means one class is far more common than the other. A tree can be grown on imbalanced data, runs without trouble, and makes a fair **baseline**: a simple model that any more elaborate one must beat. But it is not immune to the problem, despite a common claim to the contrary.

Two reasons it leans toward the common class:

1. **Majority at the leaf.** Suppose 1,000 rows, 20 of them rare. A leaf might hold 30 common and 10 rare. That leaf contains half of all rare rows, and rare rows are 25% of that leaf versus 2% overall. Yet the [majority rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) still says "common", and all 10 rare rows are missed.
2. **Entropy is already small.** $H(980, 20) = 0.141$. No question can gain more than 0.141, so a limit on minimum gain can stop the tree early.

The remedy is to change the mix of training rows, or give rare rows more weight ([sampling and imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/)). Judge by [recall and precision](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) of the rare class. A model that always answers "common" achieves 98% accuracy here, but its recall on the rare class is 0.

## Where trees are used

A decision tree fits when the data is a table of rows with named columns, the target is a class, the rules are of the "this and this, or that" kind, and the people involved want to see the reasons.

- **Biomedical:** disease or not, from test results. A doctor can follow the path.
- **Manufacturing:** which machine settings lead to a faulty part.
- **Banking:** loan approval, where a refusal needs a reason.
- **Make or buy:** whether to produce a part in-house or buy it, learned from past cases.

## Symbols

| Symbol | How to say it, and what it means |
|--------|----------------------------------|
| $TP$, $TN$ | "true positives", "true negatives": right answers for each class |
| $FP$ | "false positives": the tree said Allow, the truth was Reject |
| $FN$ | "false negatives": the tree said Reject, the truth was Allow |
| $F_1$ | "F one": precision and recall combined |
| $x'$ | "x dash": the scaled value of $x$ |
| $H(980, 20)$ | "H of 980, 20": entropy of a group with those class counts |

## What to remember

- **Prediction** follows one path and takes at most as many questions as the depth. Columns off the path do not matter.
- **Training score cannot judge a tree.** The shapes tree scored 9 of 9 on training rows and only 2 of 4 on new ones.
- **Compare finished models** on the same test rows, with the same measure.
- **New rows get the preparation learned from the training rows**, not their own.
- **Good:** cheap, fast, readable when small, categories as they are. **Bad:** greedy, one column at a time, overfits when large.
- **Interaction:** XOR gains 0 at the first question and everything at the second.

## Test yourself

1. Tennis tree. The day is Overcast, Cool, High, Strong. What is the prediction, and how many values were read?

2. Ten new rows, positive class = default. TP 3, FN 1, FP 2, TN 4. What are accuracy, precision, recall and $F_1$?

3. Three models with made-up scores. Tree A: training 1.00, test 0.78. Tree B: training 0.88, test 0.85. Logistic regression: training 0.84, test 0.83. All on the same test rows. Which model do you pick, and what is wrong with A?

4. The minimum learned in training is 10 and the maximum is 60. Scale the new values 35 and 70.

5. Two number features, with classes divided by a slanted straight line: small tree or logistic regression? A table of categories, and reasons must be given for each prediction: which model?

6. A lamp is on only when both switches are 1 (not XOR this time). What is the gain of asking A alone? How does it compare with the XOR case?

7. Draw from memory the shapes tree with the four new rows written at their leaves, and mark which predictions are wrong.

> **Answers.**
>
> 1. Yes. One value was read: Outlook. Overcast goes straight to the Yes leaf.
>
> 2. Accuracy: $7 / 10 = 0.7$. Precision: $3 / 5 = 0.6$. Recall: $3 / 4 = 0.75$. For $F_1$, twice the product is $2 \times 0.6 \times 0.75 = 0.9$ and the sum is $1.35$, so $F_1 = 0.9 / 1.35 = 0.667$.
>
> 3. Tree B, because it has the highest test score. Tree A has overfitted: perfect on training, noticeably worse on the test rows.
>
> 4. $x' = (x - 10) / (60 - 10)$. For 35: $(35 - 10) / 50 = 0.5$. For 70: $(70 - 10) / 50 = 1.2$. Do not learn the minimum and maximum from the new values again.
>
> 5. Logistic regression for the slanted boundary: a tree would need a staircase of many leaves to approximate it, while logistic regression needs one line. A small decision tree for the table of categories with reasons: the path from root to leaf serves as the explanation.
>
> 6. The truth table is (0,0) off, (0,1) off, (1,0) off, (1,1) on: 1 on and 3 off. Entropy before: $H(1, 3) = 0.811$. A = 0 gives (0 on, 2 off), entropy 0. A = 1 gives (1 on, 1 off), entropy 1. Weighted: $0.5 \times 0 + 0.5 \times 1$, which is 0.5. Gain: $0.811 - 0.5 = 0.311$. Unlike XOR, A alone already says something: when A = 0 the lamp is always off.
>
> 7. Root: Shape. Square branch: ask Size; Big leads to Allow (row 12, right), Small leads to Reject. Round branch: Reject (row 11, wrong). Oval branch: ask Colour; Green leads to Reject (row 13, wrong), Black leads to Reject (row 10, right), Brown leads to Allow.

## Figures

```html figure=path
<svg viewBox="0 0 300 238" role="img" aria-label="A day that is Sunny, Hot, High, Weak. Outlook Sunny leads to Humidity, and Humidity High leads to the leaf No. The branches Overcast, Rain and Normal are skipped. Temperature and Wind are not read.">
  <style>.path-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .path-lit { stroke: var(--accent); stroke-width: 2.5; } .path-off { stroke: var(--muted); stroke-dasharray: 3 3; } .path-skip { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <rect class="path-on" x="10" y="10" width="58" height="40" rx="3"/>
  <text class="fig-text" x="39" y="26" text-anchor="middle">Outlook</text>
  <text class="fig-text" x="39" y="42" text-anchor="middle">Sunny</text>
  <rect class="fig-box" x="76" y="10" width="86" height="40" rx="3"/>
  <text class="fig-note" x="119" y="26" text-anchor="middle">Temperature</text>
  <text class="fig-note" x="119" y="42" text-anchor="middle">Hot</text>
  <rect class="path-on" x="170" y="10" width="66" height="40" rx="3"/>
  <text class="fig-text" x="203" y="26" text-anchor="middle">Humidity</text>
  <text class="fig-text" x="203" y="42" text-anchor="middle">High</text>
  <rect class="fig-box" x="244" y="10" width="46" height="40" rx="3"/>
  <text class="fig-note" x="267" y="26" text-anchor="middle">Wind</text>
  <text class="fig-note" x="267" y="42" text-anchor="middle">Weak</text>
  <line class="path-lit" x1="150" y1="94" x2="58" y2="136"/>
  <line class="path-off" x1="150" y1="94" x2="150" y2="136"/>
  <line class="path-off" x1="150" y1="94" x2="258" y2="136"/>
  <line class="path-lit" x1="58" y1="160" x2="30" y2="204"/>
  <line class="path-off" x1="58" y1="160" x2="102" y2="204"/>
  <rect class="path-on" x="114" y="70" width="72" height="24" rx="3"/>
  <text class="fig-text" x="150" y="86" text-anchor="middle">Outlook</text>
  <rect class="path-on" x="22" y="136" width="72" height="24" rx="3"/>
  <text class="fig-text" x="58" y="152" text-anchor="middle">Humidity</text>
  <rect class="path-on" x="10" y="204" width="40" height="24" rx="12"/>
  <text class="fig-text" x="30" y="220" text-anchor="middle">No</text>
  <rect class="path-skip" x="119" y="136" width="62" height="24" rx="3"/>
  <text class="fig-note" x="150" y="152" text-anchor="middle">skipped</text>
  <rect class="path-skip" x="227" y="136" width="62" height="24" rx="3"/>
  <text class="fig-note" x="258" y="152" text-anchor="middle">skipped</text>
  <rect class="path-skip" x="71" y="204" width="62" height="24" rx="3"/>
  <text class="fig-note" x="102" y="220" text-anchor="middle">skipped</text>
  <text class="fig-text" x="92" y="112" text-anchor="end">Sunny</text>
  <text class="fig-note" x="153" y="131" text-anchor="start">Overcast</text>
  <text class="fig-note" x="220" y="112" text-anchor="start">Rain</text>
  <text class="fig-text" x="36" y="184" text-anchor="end">High</text>
  <text class="fig-note" x="88" y="184" text-anchor="start">Normal</text>
</svg>
```

```html figure=held
<svg viewBox="0 0 300 246" role="img" aria-label="The shapes tree with four new rows. Row 12, Square and Big, reaches Allow: right. Row 11, Round, reaches Reject: wrong. Row 13, Oval and Green, reaches Reject: wrong. Row 10, Oval and Black, reaches Reject: right.">
  <style>.held-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="136" y1="34" x2="63" y2="76"/>
  <line class="fig-line" x1="136" y1="34" x2="136" y2="76"/>
  <line class="fig-line" x1="136" y1="34" x2="208" y2="76"/>
  <line class="fig-line" x1="63" y1="100" x2="34" y2="176"/>
  <line class="fig-line" x1="63" y1="100" x2="92" y2="176"/>
  <line class="fig-line" x1="208" y1="100" x2="150" y2="176"/>
  <line class="fig-line" x1="208" y1="100" x2="208" y2="176"/>
  <line class="fig-line" x1="208" y1="100" x2="266" y2="176"/>
  <rect class="fig-box" x="108" y="10" width="56" height="24" rx="3"/>
  <text class="fig-text" x="136" y="26" text-anchor="middle">Shape</text>
  <rect class="fig-box" x="41" y="76" width="44" height="24" rx="3"/>
  <text class="fig-text" x="63" y="92" text-anchor="middle">Size</text>
  <rect class="fig-box" x="180" y="76" width="56" height="24" rx="3"/>
  <text class="fig-text" x="208" y="92" text-anchor="middle">Colour</text>
  <rect class="fig-box" x="110" y="76" width="52" height="24" rx="12"/>
  <text class="fig-text" x="136" y="92" text-anchor="middle">Reject</text>
  <text class="fig-text" x="136" y="116" text-anchor="middle">row 11</text>
  <rect class="held-on" x="114" y="121" width="44" height="17" rx="3"/>
  <text class="fig-text" x="136" y="133" text-anchor="middle">wrong</text>
  <rect class="fig-box" x="8" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="34" y="192" text-anchor="middle">Allow</text>
  <text class="fig-text" x="34" y="216" text-anchor="middle">row 12</text>
  <text class="fig-note" x="34" y="233" text-anchor="middle">right</text>
  <rect class="fig-box" x="66" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="92" y="192" text-anchor="middle">Reject</text>
  <rect class="fig-box" x="124" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="150" y="192" text-anchor="middle">Reject</text>
  <text class="fig-text" x="150" y="216" text-anchor="middle">row 13</text>
  <rect class="held-on" x="128" y="221" width="44" height="17" rx="3"/>
  <text class="fig-text" x="150" y="233" text-anchor="middle">wrong</text>
  <rect class="fig-box" x="182" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="208" y="192" text-anchor="middle">Reject</text>
  <text class="fig-text" x="208" y="216" text-anchor="middle">row 10</text>
  <text class="fig-note" x="208" y="233" text-anchor="middle">right</text>
  <rect class="fig-box" x="240" y="176" width="52" height="24" rx="12"/>
  <text class="fig-text" x="266" y="192" text-anchor="middle">Allow</text>
  <text class="fig-note" x="92" y="54" text-anchor="end">Square</text>
  <text class="fig-note" x="140" y="66" text-anchor="start">Round</text>
  <text class="fig-note" x="180" y="54" text-anchor="start">Oval</text>
  <text class="fig-note" x="42" y="140" text-anchor="end">Big</text>
  <text class="fig-note" x="87" y="150" text-anchor="start">Small</text>
  <text class="fig-note" x="151" y="168" text-anchor="end">Green</text>
  <text class="fig-note" x="212" y="168" text-anchor="start">Black</text>
  <text class="fig-note" x="244" y="140" text-anchor="start">Brown</text>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 144" role="img" aria-label="Four new rows and their confusion matrix, Allow as positive. Row 10: true Reject, tree Reject. Row 11: true Allow, tree Reject. Row 12: true Allow, tree Allow. Row 13: true Allow, tree Reject. TP 1, FN 2, FP 0, TN 1.">
  <style>.matrix-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="18" y="38" text-anchor="middle">row</text>
  <text class="fig-note" x="58" y="38" text-anchor="middle">true</text>
  <text class="fig-note" x="108" y="38" text-anchor="middle">tree</text>
  <text class="fig-text" x="18" y="62" text-anchor="middle">10</text>
  <text class="fig-text" x="58" y="62" text-anchor="middle">Reject</text>
  <text class="fig-text" x="108" y="62" text-anchor="middle">Reject</text>
  <rect class="matrix-on" x="4" y="70" width="132" height="20" rx="3"/>
  <text class="fig-text" x="18" y="84" text-anchor="middle">11</text>
  <text class="fig-text" x="58" y="84" text-anchor="middle">Allow</text>
  <text class="fig-text" x="108" y="84" text-anchor="middle">Reject</text>
  <text class="fig-text" x="18" y="106" text-anchor="middle">12</text>
  <text class="fig-text" x="58" y="106" text-anchor="middle">Allow</text>
  <text class="fig-text" x="108" y="106" text-anchor="middle">Allow</text>
  <rect class="matrix-on" x="4" y="114" width="132" height="20" rx="3"/>
  <text class="fig-text" x="18" y="128" text-anchor="middle">13</text>
  <text class="fig-text" x="58" y="128" text-anchor="middle">Allow</text>
  <text class="fig-text" x="108" y="128" text-anchor="middle">Reject</text>
  <text class="fig-note" x="242" y="18" text-anchor="middle">tree says</text>
  <text class="fig-note" x="216" y="38" text-anchor="middle">Allow</text>
  <text class="fig-note" x="268" y="38" text-anchor="middle">Reject</text>
  <text class="fig-note" x="186" y="72" text-anchor="end">Allow</text>
  <text class="fig-note" x="186" y="118" text-anchor="end">Reject</text>
  <rect class="fig-box" x="192" y="46" width="48" height="42" rx="3"/>
  <text class="fig-text" x="216" y="64" text-anchor="middle">TP 1</text>
  <text class="fig-note" x="216" y="80" text-anchor="middle">row 12</text>
  <rect class="matrix-on" x="244" y="46" width="48" height="42" rx="3"/>
  <text class="fig-text" x="268" y="64" text-anchor="middle">FN 2</text>
  <text class="fig-text" x="268" y="80" text-anchor="middle">11, 13</text>
  <rect class="fig-box" x="192" y="92" width="48" height="42" rx="3"/>
  <text class="fig-text" x="216" y="110" text-anchor="middle">FP 0</text>
  <text class="fig-note" x="216" y="126" text-anchor="middle">none</text>
  <rect class="fig-box" x="244" y="92" width="48" height="42" rx="3"/>
  <text class="fig-text" x="268" y="110" text-anchor="middle">TN 1</text>
  <text class="fig-note" x="268" y="126" text-anchor="middle">row 10</text>
</svg>
```

```html figure=stairs
<svg viewBox="0 0 300 144" role="img" aria-label="One slanted boundary, three trees. A tree of 2 leaves puts 25 percent of the square on the wrong side, 4 leaves 12.5 percent, 8 leaves 6.25 percent.">
  <style>.stairs-bad { fill: var(--accent); fill-opacity: 0.35; } .stairs-true { stroke: var(--fg); stroke-dasharray: 3 3; } .stairs-edge { fill: none; stroke: var(--accent); stroke-width: 2; } .stairs-mark { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="52" y="18" text-anchor="middle">2 leaves</text>
  <rect class="fig-box" x="8" y="30" width="88" height="88" rx="0"/>
  <path class="stairs-bad" d="M8 30 L8 74 L52 74 z M52 74 L96 74 L96 118 z"/>
  <line class="stairs-true" x1="8" y1="30" x2="96" y2="118"/>
  <path class="stairs-edge" d="M8 74 H96"/>
  <path class="stairs-mark" d="M22.1 100.7 L27.1 109.7 L17.1 109.7 z"/>
  <rect class="stairs-mark" x="77.9" y="38.3" width="8" height="8"/>
  <text class="fig-note" x="52" y="134" text-anchor="middle">25% wrong</text>
  <text class="fig-text" x="150" y="18" text-anchor="middle">4 leaves</text>
  <rect class="fig-box" x="106" y="30" width="88" height="88" rx="0"/>
  <path class="stairs-bad" d="M106 30 L106 52 L128 52 z M128 52 L150 52 L150 74 z"/>
  <path class="stairs-bad" d="M150 74 L150 96 L172 96 z M172 96 L194 96 L194 118 z"/>
  <line class="stairs-true" x1="106" y1="30" x2="194" y2="118"/>
  <path class="stairs-edge" d="M106 52 H150 V96 H194"/>
  <path class="stairs-mark" d="M120.1 100.7 L125.1 109.7 L115.1 109.7 z"/>
  <rect class="stairs-mark" x="175.9" y="38.3" width="8" height="8"/>
  <text class="fig-note" x="150" y="134" text-anchor="middle">12.5% wrong</text>
  <text class="fig-text" x="248" y="18" text-anchor="middle">8 leaves</text>
  <rect class="fig-box" x="204" y="30" width="88" height="88" rx="0"/>
  <path class="stairs-bad" d="M204 30 L204 41 L215 41 z M215 41 L226 41 L226 52 z"/>
  <path class="stairs-bad" d="M226 52 L226 63 L237 63 z M237 63 L248 63 L248 74 z"/>
  <path class="stairs-bad" d="M248 74 L248 85 L259 85 z M259 85 L270 85 L270 96 z"/>
  <path class="stairs-bad" d="M270 96 L270 107 L281 107 z M281 107 L292 107 L292 118 z"/>
  <line class="stairs-true" x1="204" y1="30" x2="292" y2="118"/>
  <path class="stairs-edge" d="M204 41 H226 V63 H248 V85 H270 V107 H292"/>
  <path class="stairs-mark" d="M218.1 100.7 L223.1 109.7 L213.1 109.7 z"/>
  <rect class="stairs-mark" x="273.9" y="38.3" width="8" height="8"/>
  <text class="fig-note" x="248" y="134" text-anchor="middle">6.25% wrong</text>
</svg>
```

```html figure=xor
<svg viewBox="0 0 300 150" role="img" aria-label="Four rows of two switches, A and B; the lamp is on when they differ. Asking A alone leaves one on and one off in each group, entropy 1. Asking B next leaves four pure groups, entropy 0.">
  <style>.xor-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); } .xor-yes { fill: var(--accent); stroke: var(--accent); } .xor-no { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="51" y="18" text-anchor="middle">4 rows</text>
  <rect class="fig-box" x="14" y="30" width="74" height="74" rx="3"/>
  <rect class="xor-no" x="27" y="83" width="8" height="8"/>
  <path class="xor-yes" d="M31 42 L36 51 L26 51 z"/>
  <path class="xor-yes" d="M71 82 L76 91 L66 91 z"/>
  <rect class="xor-no" x="67" y="43" width="8" height="8"/>
  <text class="fig-note" x="31" y="120" text-anchor="middle">A=0</text>
  <text class="fig-note" x="71" y="120" text-anchor="middle">A=1</text>
  <text class="fig-text" x="51" y="140" text-anchor="middle">H = 1</text>
  <text class="fig-text" x="150" y="18" text-anchor="middle">ask A</text>
  <rect class="fig-box" x="112" y="30" width="35" height="74" rx="3"/>
  <rect class="fig-box" x="153" y="30" width="35" height="74" rx="3"/>
  <rect class="xor-no" x="126" y="83" width="8" height="8"/>
  <path class="xor-yes" d="M130 42 L135 51 L125 51 z"/>
  <path class="xor-yes" d="M170 82 L175 91 L165 91 z"/>
  <rect class="xor-no" x="166" y="43" width="8" height="8"/>
  <text class="fig-note" x="130" y="120" text-anchor="middle">A=0</text>
  <text class="fig-note" x="170" y="120" text-anchor="middle">A=1</text>
  <text class="fig-text" x="150" y="140" text-anchor="middle">H = 1 in each</text>
  <text class="fig-text" x="249" y="18" text-anchor="middle">then ask B</text>
  <rect class="fig-box" x="212" y="70" width="34" height="34" rx="3"/>
  <rect class="xor-no" x="225" y="83" width="8" height="8"/>
  <rect class="xor-on" x="212" y="30" width="34" height="34" rx="3"/>
  <path class="xor-yes" d="M229 42 L234 51 L224 51 z"/>
  <rect class="xor-on" x="252" y="70" width="34" height="34" rx="3"/>
  <path class="xor-yes" d="M269 82 L274 91 L264 91 z"/>
  <rect class="fig-box" x="252" y="30" width="34" height="34" rx="3"/>
  <rect class="xor-no" x="265" y="43" width="8" height="8"/>
  <text class="fig-note" x="229" y="120" text-anchor="middle">A=0</text>
  <text class="fig-note" x="269" y="120" text-anchor="middle">A=1</text>
  <text class="fig-text" x="249" y="140" text-anchor="middle">H = 0 in each</text>
</svg>
```
