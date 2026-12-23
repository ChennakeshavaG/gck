---
title: "Overfitting in decision trees"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How a decision tree fits noise, what that does to its predictions, and four ways to stop it."
---

A decision tree grown by ID3 keeps splitting until every leaf is pure or no columns are left. That sounds thorough, but it means the tree memorizes every quirk of its training data, noise included. This post shows what that looks like, why it happens, and how to control it.

If you have not seen the general picture of overfitting, the [bias-variance post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) covers it for any model. Here the idea is the same, but complexity means the number of questions in the tree, or its depth.

## Two kinds of error

Training error is the share of training rows the tree predicts wrong. Error on new rows is the same share, measured on rows kept out of growing. In both cases, error = 1 minus accuracy.

Three situations can arise:

- **Underfitted.** The tree is too simple. Both errors are high and close together. The remedy is more complexity.
- **Overfitted.** Training error is low, but error on new rows is clearly higher. The tree has fitted the noise too. The remedy is less complexity.
- **About right.** Error on new rows is at its lowest. This sits somewhere between underfitting and overfitting.

## One noisy row

The [tennis tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) grown from the 14 days has a Sunny branch that asks Humidity. High leads to No (days D1, D2, D8). Normal leads to Yes (days D9, D11).

Now add a 15th day: D15 is Sunny, Hot, Normal, Strong, and class No. Suppose the class was recorded wrongly. This is [noise](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/): a random error in the data.

The old tree says Yes for D15, because the path is Sunny, then Normal. Before reading on, ask yourself: should the tree change to get this one day right?

### Way one: grow the leaf further

The Normal leaf now holds three days:

| Day | Temperature, wind | Played? |
| --- | --- | --- |
| D9 | Cool, Weak | Yes |
| D11 | Mild, Strong | Yes |
| D15 | Hot, Strong | No |

The leaf has counts (2 Yes, 1 No) and [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) 0.918. Two columns remain: Temperature and Wind.

**Temperature** splits into Cool (1, 0), Mild (1, 0), Hot (0, 1). Every branch is pure, so the weighted entropy is 0 and the [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) is 0.918.

**Wind** splits into Weak (1, 0) and Strong (1, 1). The Strong branch has entropy 1. The weighted entropy is $\tfrac{2}{3} \times 1 = 0.667$, so the gain is 0.252 (worked out before rounding).

Temperature wins. One leaf becomes three leaves of one day each. The tree now gets 15 of 15 training days right.

```figure
noisy
The Normal-humidity leaf holds D9, D11, and the new day D15. Split by Temperature, it becomes three single-day leaves.
```

Look at what the new Hot leaf claims: on a sunny day with normal humidity and hot temperature, the answer is No. The evidence is one day, and that day's class was wrong.

### Way two: rebuild the whole tree

What if [ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) runs again on all 15 days? At the root, Outlook still wins with gain 0.280 (Humidity 0.078, Wind 0.078, Temperature 0.064). The Overcast and Rain branches are unchanged. But the Sunny node now has 6 days, counts (2 Yes, 4 No), and entropy 0.918.

| Question | Groups | Gain |
| --- | --- | --- |
| Temperature | Hot (0, 3), Mild (1, 1), Cool (1, 0) | 0.585 |
| Humidity | High (0, 3), Normal (2, 1) | 0.459 |
| Wind | Weak (1, 2), Strong (1, 2) | 0 |

The Temperature gain comes from:

$$
\begin{aligned}
&\tfrac{3}{6} \times 0
  + \tfrac{2}{6} \times 1 \\
&\quad + \tfrac{1}{6} \times 0
  = 0.333 \\
&\text{gain } = 0.918 - 0.333 \\
&\quad = 0.585
\end{aligned}
$$

Each term in that sum is one branch's share of rows times its entropy. The $\tfrac{3}{6} \times 0$ is the Hot branch (3 rows, all No, entropy 0). The $\tfrac{2}{6} \times 1$ is the Mild branch (2 rows, one of each class, entropy 1). The Cool branch has one Yes row, entropy 0. Subtracting the weighted average from the parent entropy gives how much the split reduces uncertainty.

With the original 14 days at this node, Humidity gained 0.971 and Temperature 0.571. Humidity won easily. One row reversed the order.

The new Sunny branch now asks Temperature first. Hot leads to No (D1, D2, D15). Cool leads to Yes (D9). The Mild branch has D8 (No) and D11 (Yes), so it needs one more question. Humidity and Wind tie at gain 1; Humidity is taken, being first in the table. High gives No, Normal gives Yes.

```figure
redrawn
The Sunny branch with 14 days asks Humidity first. With 15 days it asks Temperature first, changing the whole structure below.
```

One row changed a question and everything under it. Predictions for other days change too. A day that is Sunny, Cool, High humidity, Weak wind: the old tree says No, the new tree says Yes. A day that is Sunny, Hot, Normal humidity, Weak wind: the old tree says Yes, the new tree says No.

The better tree here is the old one with D15 predicted wrong, scoring 14 of 15. But we only know that because we were told D15 is noise. In real data, nothing marks a noisy row. A tree grown without limits fits it and nobody notices. The remedy cannot be "delete the noisy rows." It has to be a limit on the tree. And even if D15 were a true day, it would still be just one day: weak evidence for a rule. The more rows agree, the stronger the evidence.

## Perfect on training, wrong on half the rest

The [shapes tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) grown by ID3 has root Shape. Round leads to Reject. Square leads to Size: Big is Allow, Small is Reject. Oval leads to Colour: Green is Reject, Brown is Allow, Black is Reject (no training row reached the Black branch, so ID3 uses the [majority](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) of the Oval rows, 1 Allow and 2 Reject).

On its nine training rows, the tree gets 9 of 9 right: error 0. Now test it on four rows held back:

| Row | Shape, colour, size | True; tree says |
| --- | --- | --- |
| 10 | Oval, Black, Small | Reject; Reject |
| 11 | Round, Brown, Big | Allow; Reject |
| 12 | Square, Brown, Big | Allow; Allow |
| 13 | Oval, Green, Small | Allow; Reject |

It gets 2 of 4 right: error 0.5. Rows 11 and 13 are wrong.

```figure
ticks
All nine training rows are right. Of the four held-back rows, 10 and 12 are right, 11 and 13 are wrong.
```

Error 0 on training versus 0.5 on new rows is a sign of overfitting. (Only a sign: with four rows, one answer moves the error by 0.25, so the number is noisy.)

Why not judge a tree by its training rows? Because a tree with no limits gets them all right whenever no two rows share the same features with different classes. This is true even when the classes are random. So 9 of 9 says nothing about new rows.

The choice made for the empty Black branch matters too. If every colour other than Green led to Allow, row 10 would also be wrong, and only 1 of 4 would be right. This post keeps ID3's rule.

Look at the leaf sizes. The Square-Small leaf holds one row (row 6). The Oval-Brown leaf holds one row (row 8). A rule based on a single training row is not reliable.

## A larger experiment

Nine rows and four rows are few. To see the pattern clearly, consider a larger experiment with made-up points and two number features, $x_1$ and $x_2$, each ranging from 0 to 20. All the results below are simulated: they come from running this experiment in Python.

**Class plus:** 5,200 points. Of these, 5,000 sit in a round cloud (Gaussian, bell-shaped in each direction) centred at (10, 10) with standard deviation $\sqrt{2} \approx 1.41$. The remaining 200 are spread evenly over the square. Those 200 are the noise.

**Class o:** 5,200 points spread evenly over the whole square.

That gives 10,400 points in all. 1,040 (10%) are used for training, and 9,360 for measuring error. The experiment was repeated 10 times with new random points, and the errors averaged. The tree uses [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) and makes one binary cut at a time, [the most useful cut first](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).

"Size" here means the number of questions (inner nodes). For a tree with binary splits, the number of leaves equals questions plus 1. Size and [depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) are related but different: depth is the longest path from the root to a leaf.

Before looking at the results, think about the shape of the data. The plus class sits in a round cloud inside a square of o points. How many questions does a tree need to draw a box around that cloud? Four: one for the left side, one for the right side, one for the bottom, one for the top. Each question is a [cut on a number column](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).

| Questions | Wrong, training | Wrong, new rows |
| --- | --- | --- |
| 1 | 32.4% | 34.2% |
| 2 | 17.1% | 18.7% |
| 4 | 8.5% | **9.4%** |
| 10 | 8.1% | 9.7% |
| 30 | 6.4% | 10.8% |
| 50 | 4.8% | 12.0% |
| 100 | 1.7% | 13.9% |
| no limit, about 129 | 0% | 14.6% |

With 1 to 3 questions, both errors are high and close together: the tree is underfitted. At 4 or 5 questions, error on new rows is at its lowest. (5 gives the same as 4 to the precision shown.) After that, training error goes on falling to 0, but error on new rows climbs: overfitted.

The 9.4% is not zero, because some o points lie inside the cloud and some plus points lie outside. No tree gets those right on new rows, except by luck.

```figure
regions
With 4 questions the tree draws one box around the cloud. With 50 questions the box is broken into thin strips reaching out to single points. Filled triangles are class plus, empty squares are class o, and the tinted area is what the tree calls plus. About 100 of the 1,040 training points are drawn.
```

In one of the ten runs, the 4-question tree draws a single box from $x_1 = 6.75$ to 13.24, $x_2 = 6.46$ to 13.32, with 9.3% wrong on new rows. The 50-question tree breaks that box into thin strips that run out to single training points, 12.1% wrong on new rows, but only 4.7% on training rows (versus 8.1% for the 4-question tree). Of that 50-question tree's 51 leaves, 12 hold a single training row and 20 hold three or fewer.

```figure
curves
Both error rates against the number of questions. The training curve only falls. The new-rows curve dips to its lowest, then climbs.
```

Which tree is better, 4 questions or 50? The 4-question tree. Simple is not the same as useless: it has captured the shape of the pattern.

### Choosing the size

Pick the number of questions that gives the lowest error on rows held back. Never choose from the training curve: it only falls, so it always points to the biggest tree. Even the flattening of the training curve does not mark the right place.

The rows used to choose the size are [validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/). A final score for the chosen tree needs rows that were not used for that choice either: test rows.

A textbook's run of the same recipe has the same shape: lowest error around 10% at 4 or 5 questions, climbing to about 17% at 150 questions, with training error reaching 0 at about 150.

The best size depends on the data. Four questions work here because the pattern is a box. A pattern with more parts would need more questions. And the 10% training share is unusual. A 70/30 or 80/20 split is more common, so the training rows represent the data well. The small share here makes overfitting easy to see.

Would more training rows cure the problem? With 80% for training (8,320 rows), a tree without limits asks about 1,000 questions and still gets 14.1% wrong on new rows. With 4 questions: 8.7%. More rows bring more noise to memorize. When the classes are noisy, a tree needs limits however many rows it is grown from.

## Why trees overfit easily

Nothing in the growing method stops it. ID3 keeps splitting until every leaf is pure or no columns remain. It can end with one row per leaf.

In [bias-variance terms](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/): a deep tree has low bias, because with enough questions it can take almost any shape. But it has high [variance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/): a few different training rows give a different tree. The 15th tennis day showed exactly that.

This can be measured in the experiment. Take two trees grown from two different training sets and count the share of the square where they disagree, averaged over all pairs of the ten runs.

| Questions | Disagreement |
| --- | --- |
| 4 | 2.8% |
| 50 | 8.5% |
| no limit | 13.1% |

Deeper means fewer rows per node, so chance decides more of the questions.

### Useless columns make it worse

Each node keeps the best of all columns. When there are many columns, some useless one often looks good by luck.

Take the [ten loans](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/) (3 Yes, 7 No). The best real cut is Income below 97.5, with [gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) 0.281. Add one column of random numbers. Its order against the classes has 120 equally likely arrangements, since $\binom{10}{3} = 120$ ("ten choose three" ways to place the 3 Yes rows among 10). In 48 of those 120 arrangements, the random column's best cut gains as much as Income or more. That is 40%.

With five such random columns, the chance that at least one of them gains as much as Income or more is:

$$
1 - 0.6^5 = 0.922
$$

That is because each column independently has probability 0.6 of gaining less than Income, so all five gain less with probability $0.6^5$. The complement is the chance at least one does.

This calculation assumes ten rows. With many rows, a random column seldom gains much. But deep nodes have few rows whatever the table's size, so the problem comes back in the deep nodes of a large tree.

In the experiment, adding 20 random columns raises the unlimited tree's error from 14.6% to 15.8%. The 4-question tree stays at 9.4%, because it never reaches the small nodes where random columns look useful.

## Outliers

An [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) is a value far from the rest. Noise is a random error. They are different problems.

When a decision tree chooses a cut, only the order of the values matters. Take the [ten incomes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/) with best cut at 97.5 and weighted entropy 0.600. Change the highest income, 220K, to 2,200K. The order stays the same, the counts on each side stay the same, so the best cut is still 97.5 with weighted entropy 0.600. The only cut that moves is the one above 125K: its threshold shifts from 172.5 to 1,162.5, and that cut still has weighted entropy 0.826.

This holds as long as the row keeps its place in the order. A new row added would change the counts, but it counts as one row, however far away it lies.

A tree is not immune, though. An odd row (a far value whose class differs from its neighbours) gets its own leaf in a tree grown without limits. The thin strips in the 50-question tree are exactly this. A minimum number of rows per leaf stops it.

### Three models, two troubles

Consider predicting whether a house price is high or low, from area and age.

| Model | Noise columns | Outliers |
| --- | --- | --- |
| Linear regression | affected | strongly affected |
| Logistic regression | affected | less affected |
| Decision tree | strongly affected | locally affected |

Noise columns here: two added columns of random numbers that say nothing about the price. Outliers here: area ten times the usual, age 0 or over 100.

**Noise columns.** For linear and logistic regression, the model learns small weights that fit chance in the noise columns. Training error falls, error on new rows rises. [Regularization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) helps by keeping weights small. For a tree, the effect is strongest when grown deep. A deep node can pick a noise column, and everything below it depends on that bad choice.

**Outliers (correctly labelled).** Linear regression uses squared error, so [one far row counts heavily](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/): the line turns towards it. In an earlier example, one far row at value 30 moved the cut from 5 to 6.16, and a row that was classified correctly became wrong. Logistic regression is more robust: a far row on its own correct side of the boundary costs almost nothing, since the sigmoid is already near 0 or 1, so it hardly pulls. (If the far row is on the wrong side, it does pull.) For a tree, the cuts hardly move, but odd small leaves may appear. The harm is small with limits and moderate to strong in a deep tree.

When noise columns do harm, the sign is the same in all three models: training score goes up, score on new rows goes down.

## What to do about it

The aim is a less complex tree. Four tools are available.

**Limit the depth.** Allow at most $d$ questions on any path from root to leaf. With binary splits, a tree of depth $d$ has at most $2^d$ leaves. Depth 4 means at most 16 leaves.

**Minimum training rows per leaf.** A split is allowed only if every branch it creates gets at least a chosen number of training rows.

**Minimum gain.** Split only if the information gain reaches a threshold. This has a weakness: an [XOR pattern](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/) gives gain 0 on the first split, so a gain threshold would stop the tree before it starts, even though the pattern is real.

**Pruning.** Grow the full tree first, then cut branches back. The limits above, applied while growing, are called pre-pruning. The [next post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/) covers both.

The right values for these limits are not known beforehand. Try several and keep the one that gives the lowest error on validation rows.

### The 15 days again, with at least 2 rows per branch

Go back to the Sunny node of the 15-day tree with its 6 days (2 Yes, 4 No). Temperature won the gain contest (0.585), but its Cool branch holds only D9. That is one row, so with a minimum of 2 rows per branch, Temperature is not allowed. Humidity splits into High (3 days) and Normal (3 days), both above the minimum, with gain 0.459. Humidity is chosen.

The Normal leaf now has counts (2, 1). Temperature would split it into single-day branches. Wind would put Weak (1 day) on its own. Neither split is allowed. The leaf stays, and its majority class is Yes, with one training row (D15) wrong.

The result is the old 14-day tree exactly. D15 is outvoted 2 to 1. The tree scores 14 of 15.

Note that limiting depth to 2 alone would not achieve the same thing. The Sunny node at depth 1 would still pick Temperature (gain 0.585). Different limits act differently.

### In scikit-learn

```python
from sklearn.tree import DecisionTreeClassifier

tree = DecisionTreeClassifier(
    criterion="entropy",
    max_depth=4,
    min_samples_leaf=25,
)
```

The parameter `max_depth` sets the depth limit. `min_samples_leaf` sets the minimum training rows per leaf. `min_impurity_decrease` sets the minimum gain, where the gain at a node is first multiplied by the share of all training rows that reach it. `max_leaf_nodes` limits the number of leaves. The defaults are no limit on depth and 1 row per leaf.

Here are the experiment's results with various limits, averaged over 10 runs:

| Limit | Wrong, training | Wrong, new rows |
| --- | --- | --- |
| none | 0% | 14.6% |
| depth 2 | 17.1% | 18.7% |
| depth 4 | 8.3% | 9.5% |
| depth 6 | 6.8% | 10.4% |
| 5 rows per leaf | 6.8% | 11.6% |
| 25 rows per leaf | 8.5% | 9.4% |
| depth 4, 25 rows | 8.5% | 9.4% |

Too tight a limit underfits: depth 2 gives 18.7% on new rows, worse than depth 4's 9.5%. And the value that works depends on the data: 25 rows per leaf fits 1,040 training rows, but on 15 rows it would allow no split at all.

## Worked question: two trees

Before reading the answer, decide for yourself.

| Tree | Limits | Accuracy: training; test |
| --- | --- | --- |
| A | none, 1 row per leaf | 99%; 71% |
| B | depth at most 4, at least 25 rows per leaf | 86%; 83% |

Which tree overfits? Which would you use?

> **Answers.** Tree A overfits. Its gap is 28 percentage points (99% minus 71%), against 3 for B. Tree B does well on new rows because it is limited: at most 16 leaves (binary splits at depth 4), each backed by at least 25 rows. It cannot follow single rows, so it keeps to patterns that many rows share. The limits lower variance and raise bias a little: B's training accuracy is 13 points lower than A's. That trade-off is worth it here, since B's test accuracy is 12 points higher. Use B.

**Second question.** Two trees are grown on the same rows by the same method, but one has half the depth limit of the other. True or false: the shallower tree has less variance.

> **Answers.** True. Fewer questions mean more rows in each leaf, so a different set of training rows changes the tree less. But lower variance does not always mean lower error on new rows. If the tree is too shallow, it underfits (depth 2 in the table above).

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $x_1$, $x_2$ | "x one, x two": the two number features of the experiment |
| $d$ | "d": the largest depth allowed |
| $2^d$ | "two to the d": the most leaves at that depth, with binary splits |
| $\binom{10}{3}$ | "ten choose three": ways to pick 3 rows out of 10, which is 120 |

## What to remember

- A tree without limits gets its training rows right, noise included, unless two rows have the same features and different classes. Training score alone cannot judge it.
- One noisy row can change a question and everything below it.
- Training error only falls as the tree grows. Error on new rows usually falls, then climbs. Choose the size using held-back rows.
- Four controls: depth limit, minimum training rows per leaf, minimum gain, or pruning.
- Outliers that keep their place in the order move a cut very little. Useless columns and wrong class labels do the real harm.

## Test yourself

1. A tree has training error 0 and error 0.3 on new rows. Another has training error 0.12 and error 0.14. Which overfits, and which would you use?

2. Validation errors for depths 1 to 6: 0.31, 0.22, 0.15, 0.16, 0.19, 0.24. Training errors: 0.30, 0.20, 0.11, 0.06, 0.02, 0. Which depth do you choose? What would the training errors choose? Which depths are underfitted?

3. A leaf holds (4 Yes, 1 No). Wind splits it into (4, 0) and (0, 1). What is the gain? Is the split allowed if every branch must have at least 2 rows? What does the leaf predict then?

4. In the ten loans, the largest income, 220K, was typed as 22K by mistake. Its class is No. Does the best cut stay at 97.5?

5. Ten useless columns are added to a table of 30 rows. Logistic regression with regularization, or a tree without limits: which suffers more, and why?

6. From last week: in the shapes tree, what does the empty Black branch under Oval say, and why?

7. Draw the two error curves against number of questions from memory. Mark the underfitted side, the overfitted side, and the size you would choose.

> **Answers.**
> 1. The first tree overfits (gap of 30 points). Use the second (gap of 2 points, lower error on new rows).
> 2. Depth 3 (validation error 0.15, the lowest). Training errors would choose depth 6 (error 0). Depths 1 and 2 are underfitted: both errors high and close together.
> 3. The leaf's entropy is 0.722. Both branches are pure, so the weighted entropy after the split is 0 and the gain is 0.722. Not allowed: the (0, 1) branch holds only 1 row. The leaf stays and predicts Yes by majority, getting one training row wrong.
> 4. No. Typing 220 as 22 changes the order: 22 is now the smallest income. The counts on each side change. Below 97.5 becomes (3, 4) and above (0, 3), weighted entropy 0.690. Below 80 becomes (0, 4) and above (3, 3), weighted entropy 0.600. The best cut moves to 80. An error that changes the order does matter.
> 5. The tree suffers more. At small nodes, some useless column looks best by luck, and everything below that node depends on the bad choice. Logistic regression with regularization keeps the weights on useless columns small.
> 6. Reject. No training row reached that branch, so ID3 uses the majority of the Oval rows: 1 Allow and 2 Reject.
> 7. The training curve falls from high to 0. The new-rows curve falls, reaches a lowest point, then climbs. The left side is underfitted, the right side is overfitted, and you choose the size at the lowest point of the new-rows curve.

## Figures

```html figure=noisy
<svg viewBox="0 0 300 234" role="img" aria-label="The leaf holds D9 Yes, D11 Yes and the new day D15 No. Split by Temperature it becomes three leaves of one day each: Cool D9 Yes, Mild D11 Yes, Hot D15 No.">
  <style>.noisy-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">The leaf, with the new day in it</text>
  <rect class="fig-box" x="60" y="28" width="180" height="52" rx="3"/>
  <text class="fig-note" x="90" y="50" text-anchor="middle">D9</text>
  <text class="fig-text" x="90" y="66" text-anchor="middle">Yes</text>
  <text class="fig-note" x="150" y="50" text-anchor="middle">D11</text>
  <text class="fig-text" x="150" y="66" text-anchor="middle">Yes</text>
  <rect class="noisy-new" x="188" y="34" width="44" height="40" rx="3"/>
  <text class="fig-text" x="210" y="50" text-anchor="middle">D15</text>
  <text class="fig-text" x="210" y="66" text-anchor="middle">No</text>
  <text class="fig-note" x="8" y="112" text-anchor="start">Split by Temperature until pure</text>
  <line class="fig-line" x1="150" y1="146" x2="54" y2="184"/>
  <line class="fig-line" x1="150" y1="146" x2="150" y2="184"/>
  <line class="fig-line" x1="150" y1="146" x2="246" y2="184"/>
  <rect class="fig-box" x="105.7" y="122" width="88.6" height="24" rx="3"/>
  <text class="fig-text" x="150" y="138" text-anchor="middle">Temperature</text>
  <rect class="fig-box" x="28" y="184" width="52" height="24" rx="12"/>
  <text class="fig-text" x="54" y="200" text-anchor="middle">Yes</text>
  <text class="fig-note" x="54" y="224" text-anchor="middle">D9 only</text>
  <rect class="fig-box" x="124" y="184" width="52" height="24" rx="12"/>
  <text class="fig-text" x="150" y="200" text-anchor="middle">Yes</text>
  <text class="fig-note" x="150" y="224" text-anchor="middle">D11 only</text>
  <rect class="noisy-new" x="220" y="184" width="52" height="24" rx="12"/>
  <text class="fig-text" x="246" y="200" text-anchor="middle">No</text>
  <text class="fig-note" x="246" y="224" text-anchor="middle">D15 only</text>
  <text class="fig-note" x="82" y="164" text-anchor="end">Cool</text>
  <text class="fig-note" x="155" y="174" text-anchor="start">Mild</text>
  <text class="fig-note" x="218" y="164" text-anchor="start">Hot</text>
</svg>
```

```html figure=redrawn
<svg viewBox="0 0 300 350" role="img" aria-label="With 14 days the Sunny branch asks Humidity: High No, Normal Yes. With the noisy day added it asks Temperature first: Hot No, Cool Yes, and Mild asks Humidity.">
  <style>.redrawn-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">Sunny branch, 14 days</text>
  <line class="fig-line" x1="150" y1="54" x2="90" y2="86"/>
  <line class="fig-line" x1="150" y1="54" x2="210" y2="86"/>
  <rect class="fig-box" x="115.6" y="30" width="68.8" height="24" rx="3"/>
  <text class="fig-text" x="150" y="46" text-anchor="middle">Humidity</text>
  <rect class="fig-box" x="64" y="86" width="52" height="24" rx="12"/>
  <text class="fig-text" x="90" y="102" text-anchor="middle">No</text>
  <rect class="fig-box" x="184" y="86" width="52" height="24" rx="12"/>
  <text class="fig-text" x="210" y="102" text-anchor="middle">Yes</text>
  <text class="fig-note" x="108" y="74" text-anchor="end">High</text>
  <text class="fig-note" x="192" y="74" text-anchor="start">Normal</text>
  <text class="fig-note" x="90" y="126" text-anchor="middle">D1 D2 D8</text>
  <text class="fig-note" x="210" y="126" text-anchor="middle">D9 D11</text>
  <line class="fig-line" x1="8" y1="142" x2="292" y2="142"/>
  <text class="fig-note" x="8" y="164" text-anchor="start">Sunny branch, 15 days</text>
  <line class="fig-line" x1="150" y1="200" x2="48" y2="238"/>
  <line class="fig-line" x1="150" y1="200" x2="150" y2="238"/>
  <line class="fig-line" x1="150" y1="200" x2="252" y2="238"/>
  <line class="fig-line" x1="150" y1="262" x2="100" y2="300"/>
  <line class="fig-line" x1="150" y1="262" x2="200" y2="300"/>
  <rect class="redrawn-new" x="105.7" y="176" width="88.6" height="24" rx="3"/>
  <text class="fig-text" x="150" y="192" text-anchor="middle">Temperature</text>
  <rect class="fig-box" x="22" y="238" width="52" height="24" rx="12"/>
  <text class="fig-text" x="48" y="254" text-anchor="middle">No</text>
  <rect class="fig-box" x="115.6" y="238" width="68.8" height="24" rx="3"/>
  <text class="fig-text" x="150" y="254" text-anchor="middle">Humidity</text>
  <rect class="fig-box" x="226" y="238" width="52" height="24" rx="12"/>
  <text class="fig-text" x="252" y="254" text-anchor="middle">Yes</text>
  <rect class="fig-box" x="74" y="300" width="52" height="24" rx="12"/>
  <text class="fig-text" x="100" y="316" text-anchor="middle">No</text>
  <rect class="fig-box" x="174" y="300" width="52" height="24" rx="12"/>
  <text class="fig-text" x="200" y="316" text-anchor="middle">Yes</text>
  <text class="fig-note" x="80" y="220" text-anchor="end">Hot</text>
  <text class="fig-note" x="155" y="226" text-anchor="start">Mild</text>
  <text class="fig-note" x="222" y="220" text-anchor="start">Cool</text>
  <text class="fig-note" x="116" y="284" text-anchor="end">High</text>
  <text class="fig-note" x="184" y="284" text-anchor="start">Normal</text>
  <text class="fig-note" x="48" y="278" text-anchor="middle">D1 D2 D15</text>
  <text class="fig-note" x="252" y="278" text-anchor="middle">D9</text>
  <text class="fig-note" x="100" y="340" text-anchor="middle">D8</text>
  <text class="fig-note" x="200" y="340" text-anchor="middle">D11</text>
</svg>
```

```html figure=ticks
<svg viewBox="0 0 300 164" role="img" aria-label="All nine training rows are predicted right. Of the held-back rows 10 to 13, rows 10 and 12 are right and rows 11 and 13 are wrong.">
  <style>.ticks-wrong { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">9 training rows: 9 right</text>
  <rect class="fig-box" x="8" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="22" y="44" text-anchor="middle">1</text>
  <path class="fig-line" d="M 17 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="40" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="54" y="44" text-anchor="middle">2</text>
  <path class="fig-line" d="M 49 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="72" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="86" y="44" text-anchor="middle">3</text>
  <path class="fig-line" d="M 81 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="104" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="118" y="44" text-anchor="middle">4</text>
  <path class="fig-line" d="M 113 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="136" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="150" y="44" text-anchor="middle">5</text>
  <path class="fig-line" d="M 145 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="168" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="182" y="44" text-anchor="middle">6</text>
  <path class="fig-line" d="M 177 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="200" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="214" y="44" text-anchor="middle">7</text>
  <path class="fig-line" d="M 209 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="232" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="246" y="44" text-anchor="middle">8</text>
  <path class="fig-line" d="M 241 59 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="264" y="28" width="28" height="44" rx="3"/>
  <text class="fig-note" x="278" y="44" text-anchor="middle">9</text>
  <path class="fig-line" d="M 273 59 l 4 5 l 7 -10"/>
  <text class="fig-note" x="8" y="102" text-anchor="start">4 held-back rows: 2 right</text>
  <rect class="fig-box" x="8" y="112" width="28" height="44" rx="3"/>
  <text class="fig-note" x="22" y="128" text-anchor="middle">10</text>
  <path class="fig-line" d="M 17 143 l 4 5 l 7 -10"/>
  <rect class="ticks-wrong" x="40" y="112" width="28" height="44" rx="3"/>
  <text class="fig-text" x="54" y="128" text-anchor="middle">11</text>
  <path class="fig-line fig-focus" d="M 49 138 l 10 10 m 0 -10 l -10 10"/>
  <rect class="fig-box" x="72" y="112" width="28" height="44" rx="3"/>
  <text class="fig-note" x="86" y="128" text-anchor="middle">12</text>
  <path class="fig-line" d="M 81 143 l 4 5 l 7 -10"/>
  <rect class="ticks-wrong" x="104" y="112" width="28" height="44" rx="3"/>
  <text class="fig-text" x="118" y="128" text-anchor="middle">13</text>
  <path class="fig-line fig-focus" d="M 113 138 l 10 10 m 0 -10 l -10 10"/>
</svg>
```

```html figure=regions
<svg viewBox="0 0 300 188" role="img" aria-label="Two trees on the same square of points. With 4 questions, one box round the middle cloud is called plus. With 50 questions, the box is broken up and thin strips run out to single points.">
  <style>.regions-yes { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); stroke-width: 0.6; } .regions-sq { fill: none; stroke: var(--muted); stroke-width: 0.6; } .regions-tri { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="18" text-anchor="start">4 questions</text>
  <rect class="fig-box" x="8" y="26" width="134" height="134"/>
  <rect class="regions-yes" x="53.2" y="70.8" width="43.5" height="45.9"/>
  <path class="regions-sq" d="M82.7 58.9h2.8v2.8h-2.8zM135.1 130.7h2.8v2.8h-2.8zM51.5 78.5h2.8v2.8h-2.8zM70.4 116h2.8v2.8h-2.8zM125.1 30.3h2.8v2.8h-2.8zM103.9 77.8h2.8v2.8h-2.8zM33.9 125.5h2.8v2.8h-2.8zM127.3 107.4h2.8v2.8h-2.8zM114.2 99.5h2.8v2.8h-2.8zM72 75h2.8v2.8h-2.8zM10.9 83.2h2.8v2.8h-2.8zM69.7 107h2.8v2.8h-2.8zM49.1 150h2.8v2.8h-2.8zM48 95.4h2.8v2.8h-2.8zM43.8 41.2h2.8v2.8h-2.8zM127.1 123.7h2.8v2.8h-2.8zM82.8 75h2.8v2.8h-2.8zM136.3 51.6h2.8v2.8h-2.8zM76.4 84.2h2.8v2.8h-2.8zM105.7 73.5h2.8v2.8h-2.8zM45 148.4h2.8v2.8h-2.8zM104.5 154h2.8v2.8h-2.8zM76.6 28.2h2.8v2.8h-2.8zM10.4 70.7h2.8v2.8h-2.8zM77.3 120.6h2.8v2.8h-2.8zM67.1 146.9h2.8v2.8h-2.8zM128.3 93.5h2.8v2.8h-2.8zM54.9 43.3h2.8v2.8h-2.8zM108.2 86.9h2.8v2.8h-2.8zM93.7 117.5h2.8v2.8h-2.8zM31.7 100.8h2.8v2.8h-2.8zM73 98.2h2.8v2.8h-2.8zM14.9 153.6h2.8v2.8h-2.8zM108.3 50.7h2.8v2.8h-2.8zM94.3 144.2h2.8v2.8h-2.8zM107.1 135.9h2.8v2.8h-2.8z"/>
  <path class="regions-tri" d="M104.8 61.6l2 3.6h-4zM69.4 113.2l2 3.6h-4zM90 88.6l2 3.6h-4zM48.4 110.6l2 3.6h-4zM100.5 88.7l2 3.6h-4zM67.8 106.6l2 3.6h-4zM85.1 82.9l2 3.6h-4zM52 78.1l2 3.6h-4zM60.6 77.6l2 3.6h-4zM81.3 88.9l2 3.6h-4zM69.6 70.3l2 3.6h-4zM96.1 63.8l2 3.6h-4zM93.6 95.5l2 3.6h-4zM66.9 99.3l2 3.6h-4zM110 73.5l2 3.6h-4zM65.4 45.3l2 3.6h-4zM134.9 122.7l2 3.6h-4zM77.6 81.6l2 3.6h-4zM77.2 89.6l2 3.6h-4zM101.1 145.8l2 3.6h-4zM75.2 90.6l2 3.6h-4zM75.8 95.8l2 3.6h-4zM67.3 87.3l2 3.6h-4zM84.5 80.1l2 3.6h-4zM66.1 88.5l2 3.6h-4zM94.9 81.9l2 3.6h-4zM19 157.4l2 3.6h-4zM138.9 98.7l2 3.6h-4zM84.4 74.8l2 3.6h-4zM105.4 73.4l2 3.6h-4zM76.7 71.5l2 3.6h-4zM38.9 157.6l2 3.6h-4zM12.1 75.8l2 3.6h-4zM78.3 83.8l2 3.6h-4zM90.6 89l2 3.6h-4zM73.7 97.3l2 3.6h-4zM133.7 93.1l2 3.6h-4zM23.6 130.8l2 3.6h-4zM100.5 111l2 3.6h-4zM66.6 90l2 3.6h-4zM82.5 137.9l2 3.6h-4zM76.3 92.6l2 3.6h-4zM61.4 139.1l2 3.6h-4zM138.8 50.1l2 3.6h-4zM64 88.2l2 3.6h-4zM67.8 71.1l2 3.6h-4zM38.7 92.2l2 3.6h-4zM48.7 87.3l2 3.6h-4zM65.8 95.2l2 3.6h-4zM65 76l2 3.6h-4zM91.5 117.7l2 3.6h-4zM8.2 96.3l2 3.6h-4zM83.1 95.8l2 3.6h-4zM133.3 30.1l2 3.6h-4zM65.4 101.2l2 3.6h-4zM120.2 28.4l2 3.6h-4zM71.8 74.9l2 3.6h-4zM76.4 79.7l2 3.6h-4zM97.2 70.9l2 3.6h-4zM77.1 80.6l2 3.6h-4zM134.3 84.3l2 3.6h-4zM57.6 109.3l2 3.6h-4zM83.1 88.7l2 3.6h-4zM67.9 89.3l2 3.6h-4z"/>
  <text class="fig-note" x="8" y="178" text-anchor="start">new rows: 9.3% wrong</text>
  <text class="fig-text" x="158" y="18" text-anchor="start">50 questions</text>
  <rect class="fig-box" x="158" y="26" width="134" height="134"/>
  <rect class="regions-yes" x="158" y="159.4" width="45.2" height="0.6"/>
  <rect class="regions-yes" x="158" y="132.2" width="45.2" height="0.6"/>
  <rect class="regions-yes" x="198.2" y="77.8" width="0.6" height="54.4"/>
  <rect class="regions-yes" x="158" y="77.4" width="45.2" height="0.5"/>
  <rect class="regions-yes" x="203.2" y="141" width="43.5" height="0.7"/>
  <rect class="regions-yes" x="231" y="135.4" width="15.7" height="5.6"/>
  <rect class="regions-yes" x="205.9" y="105.4" width="8.2" height="11.3"/>
  <rect class="regions-yes" x="216.4" y="111.9" width="30.3" height="4.8"/>
  <rect class="regions-yes" x="218.3" y="105.4" width="28.4" height="4.7"/>
  <rect class="regions-yes" x="203.2" y="80.7" width="4.3" height="24.7"/>
  <rect class="regions-yes" x="207.5" y="80.7" width="0.8" height="4.3"/>
  <rect class="regions-yes" x="208.4" y="80.7" width="6.6" height="24.7"/>
  <rect class="regions-yes" x="215.1" y="82.5" width="8.2" height="22.8"/>
  <rect class="regions-yes" x="223.4" y="82.5" width="10.4" height="22.8"/>
  <rect class="regions-yes" x="217.6" y="80.7" width="16.2" height="1.7"/>
  <rect class="regions-yes" x="233.9" y="80.7" width="2.9" height="24.7"/>
  <rect class="regions-yes" x="237.1" y="80.7" width="0.5" height="24.7"/>
  <rect class="regions-yes" x="237.6" y="97.8" width="7.9" height="7.6"/>
  <rect class="regions-yes" x="237.6" y="80.7" width="9.1" height="17.1"/>
  <rect class="regions-yes" x="212.2" y="77.9" width="27.7" height="2.8"/>
  <rect class="regions-yes" x="212.2" y="70.8" width="18.9" height="7.1"/>
  <rect class="regions-yes" x="245.2" y="26" width="1.5" height="44.8"/>
  <rect class="regions-yes" x="246.7" y="100.6" width="45.3" height="0.5"/>
  <path class="regions-sq" d="M232.7 58.9h2.8v2.8h-2.8zM285.1 130.7h2.8v2.8h-2.8zM201.5 78.5h2.8v2.8h-2.8zM220.4 116h2.8v2.8h-2.8zM275.1 30.3h2.8v2.8h-2.8zM253.9 77.8h2.8v2.8h-2.8zM183.9 125.5h2.8v2.8h-2.8zM277.3 107.4h2.8v2.8h-2.8zM264.2 99.5h2.8v2.8h-2.8zM222 75h2.8v2.8h-2.8zM160.9 83.2h2.8v2.8h-2.8zM219.7 107h2.8v2.8h-2.8zM199.1 150h2.8v2.8h-2.8zM198 95.4h2.8v2.8h-2.8zM193.8 41.2h2.8v2.8h-2.8zM277.1 123.7h2.8v2.8h-2.8zM232.8 75h2.8v2.8h-2.8zM286.3 51.6h2.8v2.8h-2.8zM226.4 84.2h2.8v2.8h-2.8zM255.7 73.5h2.8v2.8h-2.8zM195 148.4h2.8v2.8h-2.8zM254.5 154h2.8v2.8h-2.8zM226.6 28.2h2.8v2.8h-2.8zM160.4 70.7h2.8v2.8h-2.8zM227.3 120.6h2.8v2.8h-2.8zM217.1 146.9h2.8v2.8h-2.8zM278.3 93.5h2.8v2.8h-2.8zM204.9 43.3h2.8v2.8h-2.8zM258.2 86.9h2.8v2.8h-2.8zM243.7 117.5h2.8v2.8h-2.8zM181.7 100.8h2.8v2.8h-2.8zM223 98.2h2.8v2.8h-2.8zM164.9 153.6h2.8v2.8h-2.8zM258.3 50.7h2.8v2.8h-2.8zM244.3 144.2h2.8v2.8h-2.8zM257.1 135.9h2.8v2.8h-2.8z"/>
  <path class="regions-tri" d="M254.8 61.6l2 3.6h-4zM219.4 113.2l2 3.6h-4zM240 88.6l2 3.6h-4zM198.4 110.6l2 3.6h-4zM250.5 88.7l2 3.6h-4zM217.8 106.6l2 3.6h-4zM235.1 82.9l2 3.6h-4zM202 78.1l2 3.6h-4zM210.6 77.6l2 3.6h-4zM231.3 88.9l2 3.6h-4zM219.6 70.3l2 3.6h-4zM246.1 63.8l2 3.6h-4zM243.6 95.5l2 3.6h-4zM216.9 99.3l2 3.6h-4zM260 73.5l2 3.6h-4zM215.4 45.3l2 3.6h-4zM284.9 122.7l2 3.6h-4zM227.6 81.6l2 3.6h-4zM227.2 89.6l2 3.6h-4zM251.1 145.8l2 3.6h-4zM225.2 90.6l2 3.6h-4zM225.8 95.8l2 3.6h-4zM217.3 87.3l2 3.6h-4zM234.5 80.1l2 3.6h-4zM216.1 88.5l2 3.6h-4zM244.9 81.9l2 3.6h-4zM169 157.4l2 3.6h-4zM288.9 98.7l2 3.6h-4zM234.4 74.8l2 3.6h-4zM255.4 73.4l2 3.6h-4zM226.7 71.5l2 3.6h-4zM188.9 157.6l2 3.6h-4zM162.1 75.8l2 3.6h-4zM228.3 83.8l2 3.6h-4zM240.6 89l2 3.6h-4zM223.7 97.3l2 3.6h-4zM283.7 93.1l2 3.6h-4zM173.6 130.8l2 3.6h-4zM250.5 111l2 3.6h-4zM216.6 90l2 3.6h-4zM232.5 137.9l2 3.6h-4zM226.3 92.6l2 3.6h-4zM211.4 139.1l2 3.6h-4zM288.8 50.1l2 3.6h-4zM214 88.2l2 3.6h-4zM217.8 71.1l2 3.6h-4zM188.7 92.2l2 3.6h-4zM198.7 87.3l2 3.6h-4zM215.8 95.2l2 3.6h-4zM215 76l2 3.6h-4zM241.5 117.7l2 3.6h-4zM158.2 96.3l2 3.6h-4zM233.1 95.8l2 3.6h-4zM283.3 30.1l2 3.6h-4zM215.4 101.2l2 3.6h-4zM270.2 28.4l2 3.6h-4zM221.8 74.9l2 3.6h-4zM226.4 79.7l2 3.6h-4zM247.2 70.9l2 3.6h-4zM227.1 80.6l2 3.6h-4zM284.3 84.3l2 3.6h-4zM207.6 109.3l2 3.6h-4zM233.1 88.7l2 3.6h-4zM217.9 89.3l2 3.6h-4z"/>
  <text class="fig-note" x="158" y="178" text-anchor="start">new rows: 12.1%</text>
</svg>
```

```html figure=curves
<svg viewBox="0 0 300 234" role="img" aria-label="Error against number of questions. Training error falls from 32 percent at 1 question to 0 at about 130. Error on new rows falls to 9.4 percent at 4 questions, then climbs to 14.6 percent.">
  <style>.curves-grid { stroke: var(--line); } .curves-low { fill: var(--accent); }</style>
  <line class="curves-grid" x1="40" y1="190" x2="290" y2="190"/>
  <text class="fig-note" x="34" y="194" text-anchor="end">0%</text>
  <line class="curves-grid" x1="40" y1="144" x2="290" y2="144"/>
  <text class="fig-note" x="34" y="148" text-anchor="end">10%</text>
  <line class="curves-grid" x1="40" y1="98" x2="290" y2="98"/>
  <text class="fig-note" x="34" y="102" text-anchor="end">20%</text>
  <line class="curves-grid" x1="40" y1="52" x2="290" y2="52"/>
  <text class="fig-note" x="34" y="56" text-anchor="end">30%</text>
  <line class="fig-line" x1="47.7" y1="190" x2="47.7" y2="194"/>
  <text class="fig-note" x="47.7" y="208" text-anchor="middle">4</text>
  <line class="fig-line" x1="136.2" y1="190" x2="136.2" y2="194"/>
  <text class="fig-note" x="136.2" y="208" text-anchor="middle">50</text>
  <line class="fig-line" x1="232.3" y1="190" x2="232.3" y2="194"/>
  <text class="fig-note" x="232.3" y="208" text-anchor="middle">100</text>
  <line class="fig-line" x1="290" y1="190" x2="290" y2="194"/>
  <text class="fig-note" x="292" y="208" text-anchor="end">130</text>
  <text class="fig-note" x="165" y="226" text-anchor="middle">number of questions in the tree</text>
  <polyline class="fig-line" stroke-dasharray="4 3" points="41.9,40.7 43.8,111.2 45.8,133 47.7,150.8 49.6,150.8 51.5,151.4 53.5,151.4 55.4,151.7 57.3,152.3 59.2,152.7 63.1,153.8 68.8,155.5 78.5,157.2 88.1,159 97.7,160.7 116.9,164.4 136.2,168 155.4,171 174.6,174.2 193.8,177 213.1,179.4 232.3,182 251.5,184.6 270.8,187.1 290,189.3"/>
  <polyline class="fig-line fig-focus" points="41.9,32.5 43.8,104.2 45.8,125.7 47.7,146.9 49.6,146.9 51.5,146.3 53.5,146.3 55.4,146.2 57.3,146.1 59.2,145.4 63.1,144.2 68.8,143.7 78.5,142.1 88.1,141 97.7,140.2 116.9,136.8 136.2,135 155.4,133.4 174.6,131.6 193.8,130.1 213.1,128 232.3,126 251.5,124.6 270.8,123.7 290,122.8"/>
  <circle class="curves-low" cx="47.7" cy="146.9" r="4"/>
  <text class="fig-text" x="203.5" y="116.4" text-anchor="middle">new rows</text>
  <text class="fig-note" x="95.8" y="183.6" text-anchor="middle">training rows</text>
  <line class="fig-line" x1="51.6" y1="142.9" x2="72" y2="96"/>
  <text class="fig-text" x="76" y="92" text-anchor="start">lowest: 4 or 5</text>
</svg>
```
