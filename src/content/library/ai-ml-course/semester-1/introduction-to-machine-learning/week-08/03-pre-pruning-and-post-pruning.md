---
title: "Pre-pruning and post-pruning"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Two ways to make a decision tree smaller: stop early, or grow first and cut back."
---

A decision tree grown without limits keeps splitting until every [leaf](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) is pure or no columns remain. The result fits the training data well, often perfectly, but it also fits the noise: one-row leaves that memorize single examples. This is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/), and it shows up as poor accuracy on new rows.

Pruning is the fix. It means putting a leaf where a question (an inner node, and everything below it) would be or already was. The leaf predicts the [majority](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) class of the training rows that reach it. There are two moments to do this:

- **Pre-pruning** (early stopping): check a rule while the tree is growing. A node that fails the rule becomes a leaf and is never split further.
- **Post-pruning**: grow the full tree first, then walk through it and replace questions with leaves.

Both aim at the same thing: a less complex tree. In [bias-variance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) terms, pruning accepts a small rise in bias in exchange for a drop in variance. Cut too much and the tree underfits. And pruning never raises training accuracy: at best it stays the same, because a majority leaf can at best match the more specific leaves it replaces. The gain you want is on rows the tree has not seen.

## Pre-pruning: rules for stopping early

While [ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) grows the tree, each new node is checked against one or more limits. If a limit is met, the node becomes a leaf instead of a question. Common limits, used alone or together:

- **[Depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) limit.** The node is already at the largest depth allowed.
- **Row count.** Too few training rows reach the node, or some branch would get too few.
- **Gain threshold.** The best [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) at the node is not above a chosen number.

Two conditions always apply, with or without a limit: a node that is already pure stops, and so does a node with no columns left.

The threshold or limit must be chosen beforehand. The standard way is to try several values and compare the error on [validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/). A gain threshold, specifically, compares against the best gain at that node, computed from only the rows that reach it.

### Pre-pruning on the shapes

Take the [nine shapes rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) and apply the rule: below the root, split only if the best gain is above 0.85. Otherwise, stop and make a leaf.

At the root, Shape has the best gain of 0.324 (best of three columns). The root is exempt from the threshold here, for a reason that will become clear shortly.

The three branches of Shape, with counts written (Allow, Reject):

**Round** has rows (0, 2). It is already pure: leaf Reject.

**Square** has rows (3, 1). Its [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) is $H(3,1) = 0.811$. The best column is Size, which gives two pure groups, (3, 0) and (0, 1). Their weighted entropy is 0, so the gain is $0.811 - 0 = 0.811$. Colour gives a gain of only 0.311. The best gain, 0.811, is not above 0.85, so the rule says stop. The majority of the four rows is Allow (3 to 1), so the leaf says Allow. This leaf also gives a share: 3 out of 4, or 0.75, usable as an estimated probability, though it is rough from just four rows.

**Oval** has rows (1, 2). Its entropy is $H(1,2) = 0.918$. The best column is Colour, which gives two pure groups: Green (0, 2) and Brown (1, 0). The gain is 0.918. Size gives only 0.252. Since 0.918 is above 0.85, Oval splits on Colour. Green becomes Reject, Brown becomes Allow. Both are pure.

```figure
stopped
Shapes tree with the gain threshold applied. Square stops and becomes Allow. Oval splits on Colour.
```

A stopped node must still get a class label: the majority of its training rows.

The result: 8 of 9 training rows correct. Row 6 (Square, Brown, Small) is now wrong, because the Square leaf says Allow when this row's class is Reject. Before pruning, the full tree got 9 of 9. On the [four held-back rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/) the stopped tree gets 2 of 4, the same as the full tree. A smaller tree with no loss on the check set, though both sets are very small.

### Why the root was exempt

If the threshold covered the root too, its best gain of 0.324 would be below 0.85. The tree would stop at once: a single leaf predicting Reject (since 5 Reject vs. 4 Allow), getting only 5 of 9 right on training data.

This shows why a threshold must be chosen with care. It also shows why gains can be low at the root and high further down: smaller groups become pure more easily. In the shapes, the root gain was 0.324, but below it the gains were 0.811 and 0.918.

### Where pre-pruning fails: the XOR problem

Consider the [XOR lamp](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/): the lamp is on when exactly one of two switches, A and B, is 1. What tree would you get with a minimum gain of 0.1?

The gain of A alone is 0, and the gain of B alone is 0. Any positive threshold stops the tree at the root. The result is a single leaf, correct on only 2 of 4 rows. Yet if the tree asks A first and then asks B in each branch, it gets all 4 right. The second question is worth everything; the first looks worth nothing.

This is the core weakness of pre-pruning: it looks one step ahead. It stops when the current question appears poor, even though a question below it might be excellent. Post-pruning avoids this, because it sees the finished tree. With the lamp, the full tree is correct on validation rows covering all four switch settings. Removing a B question makes one of them wrong, so the question is kept.

The same pattern appears in practice. If a customer is valuable when exactly one of two features is high, neither feature alone may show a gain worth splitting on, but together they classify perfectly.

## Post-pruning: reduced error pruning

Post-pruning grows the full tree, then works through it removing questions that do not help on held-out data. The version described here is called **reduced error pruning**.

It needs three things:

1. A finished tree, grown on the training rows only.
2. The training rows themselves (to decide the majority class at a new leaf).
3. A separate set of rows, the **prune set**, held out of growing. This is a validation set used for pruning.

The error rate is the share predicted wrong: $1 - \text{accuracy}$.

### The steps

1. Grow the full tree on the training rows.
2. Measure its error on the prune set.
3. Start at the bottom of the tree: find a question whose branches all end in leaves.
4. Replace it, as a trial, by a single leaf. The leaf's class is the majority of the training rows that reach it.
5. Measure the error of this trial tree on the whole prune set.
6. If the error went down or stayed the same: prune (keep the leaf). If it went up: put the question back.
7. Continue upwards with the tree as it now stands, until every question has been tried. The root is tried last.

Why does "same error" mean prune? A smaller tree that is equally good on these rows is simpler and has fewer one-row leaves.

Why bottom up? A question is judged only after everything below it is settled. And when two candidate questions sit in different branches, the order between them does not matter: each prune row goes down only one branch, so the changes in the count of wrong rows add up independently.

Candidates are questions only. A leaf has nothing to remove. The root is tried last; replacing it gives a single leaf for every row.

## Worked example: will the bus be late?

Here is a small made-up table. Ten mornings, three columns: Weather (Rain or Dry), Time (Peak or Off, meaning off-peak), and Colour of the bus (Red or Blue). The class is Late or On time.

| Row | Weather, time, colour | Bus |
|-----|-----------------------|-----|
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

### Growing the full tree with ID3

The root has counts (6, 4), meaning 6 Late and 4 On time. Its entropy is 0.971.

The three possible questions at the root:

| Question | Groups | Gain |
|----------|--------|------|
| Weather | Rain (4, 1), Dry (2, 3) | 0.125 |
| Time | Peak (3, 1), Off (3, 3) | 0.046 |
| Colour | Red (5, 3), Blue (1, 1) | 0.007 |

Weather wins. Here is how the gain of 0.125 is computed. The weighted entropy of the two groups is:

$$
\begin{aligned}
&\tfrac{5}{10} \times 0.722 \\
&+ \tfrac{5}{10} \times 0.971 = 0.846
\end{aligned}
$$

The gain is the [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) of the whole node minus this weighted entropy:

$$
0.971 - 0.846 = 0.125
$$

The purpose of the weighted entropy is to measure how mixed the groups still are after the split. The gain measures how much mixing the split removed.

**Rain branch** (rows 1 to 5), counts (4, 1), entropy 0.722. Try the remaining columns. Colour splits into Red (4, 0) and Blue (0, 1): both pure, weighted entropy 0, gain 0.722. Time splits into Peak (1, 1) and Off (3, 0): gain 0.322. Colour wins. Its leaves are Red: Late, Blue: On time.

**Dry branch** (rows 6 to 10), counts (2, 3), entropy 0.971. Time splits into Peak (2, 0) and Off (0, 3): both pure, gain 0.971. Colour splits into Red (1, 3) and Blue (1, 0): gain 0.322. Time wins. Its leaves are Peak: Late, Off: On time.

All leaves are pure. The full tree gets 10 of 10 training rows right.

```figure
busfull
The full bus tree. Beside each question: training counts (Late, On time). Under each leaf: its number of training rows.
```

Before moving on, look at the tree and ask yourself: which question looks doubtful, and why?

Colour, under Rain. Why should a bus's colour matter to whether it is late? And the Blue leaf rests on a single morning, row 5. That is the kind of leaf pruning is meant to remove.

### The prune set

Six other mornings, not used for growing:

| Row | Weather, time, colour | Bus |
|-----|-----------------------|-----|
| A | Rain, Off, Blue | Late |
| B | Rain, Peak, Blue | Late |
| C | Rain, Peak, Red | On time |
| D | Dry, Peak, Red | Late |
| E | Dry, Off, Red | On time |
| F | Dry, Off, Blue | On time |

What does the full tree predict for each?

| Row | Full tree says | Correct? |
|-----|---------------|----------|
| A | On time | wrong |
| B | On time | wrong |
| C | Late | wrong |
| D | Late | right |
| E | On time | right |
| F | On time | right |

Three of 6 right, error 0.5. Training error was 0.

Before looking at the figure below, guess: which question, removed alone, lowers the error?

```figure
trials
Prune rows under three versions of the tree: the full tree, Colour pruned alone, and Time pruned alone.
```

### First trial: remove Colour (under Rain)

Colour's branches both end in leaves, so it is a candidate. Replace it with a single leaf. The training rows that reached Colour are rows 1 to 5, counts (4, 1). The majority is Late.

Now every Rain row in the prune set goes to this Late leaf. Row A (was On time, wrong) becomes Late: right. Row B (was On time, wrong) becomes Late: right. Row C (was Late, wrong) stays Late: still wrong. Rows D, E, F do not pass through Rain, so they are unchanged.

New score: 5 of 6 right, error $1/6 \approx 0.167$. Down from 0.5: prune. This is now the tree to beat.

### Second trial: remove Time (under Dry)

Time's branches also both end in leaves. Replace it with a leaf from rows 6 to 10, counts (2, 3). The majority is On time.

Row D (Dry, Peak) was Late: now On time, wrong. Rows E and F were already right and stay right. Rows A, B, C are unchanged (Colour is already pruned on the current tree, so they go to the Rain leaf).

With Colour already pruned, the score is 4 of 6, error 0.333. Up from 0.167: put Time back.

For completeness, what if Time were tried on the full tree instead, without Colour pruned? Then D becomes wrong (was right), and A, B, C remain wrong: 2 of 6, error 0.667, worse than 0.5. Same decision. This is because the two questions sit in separate branches, so their effects on the prune set are independent.

### Last trial: the root

Replace Weather with a single leaf from all ten rows, (6, 4). The majority is Late. This leaf is right on A, B, and D, wrong on C, E, and F: 3 of 6, error 0.5. Worse than 0.167: keep Weather.

### Summary of all options

| Tree | Right: training; prune set | Prune error |
|------|----------------------------|-------|
| Full | 10 of 10; 3 of 6 | 0.5 |
| Colour pruned | 9 of 10; 5 of 6 | **0.167** |
| Time pruned alone | 8 of 10; 2 of 6 | 0.667 |
| Both pruned | 7 of 10; 4 of 6 | 0.333 |
| Root only | 6 of 10; 3 of 6 | 0.5 |

The final tree asks Weather first. Rain goes straight to Late. Dry asks Time: Peak is Late, Off is On time.

```figure
pruned
The pruned bus tree. 1, 2 and 3 give the order in which the questions were tried. The numbers under the leaves count training rows.
```

Training accuracy fell from 10 of 10 to 9 of 10: row 5 (Rain, Peak, Blue, On time) is now wrong. That is fine. Row 5 was the single odd morning that the Colour question had memorized.

Both Time and Colour made pure leaves during training. The training rows alone could not tell the useful question from the useless one. The prune rows could.

Notice that row C (Rain, Peak, Red, On time) stays wrong in every tree that keeps Rain classified as Late. Pruning adds no knowledge: it can only take questions away.

The error of 0.167 was used to choose the tree, so it tends to look better than the true error on completely new data. The final score should come from [test rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/), used for neither growing nor pruning. And with only six prune rows, a single answer moves the error by 0.167. Real prune sets need many more rows.

### The same ten mornings with pre-pruning

How do limits while growing compare?

**Depth at most 1.** Only the root may ask a question, so both Colour and Time are gone. The result is 4 of 6 on the prune set. A depth limit cuts every branch alike: it cannot keep Time and remove Colour.

**Minimum gain 0.85 below the root.** Under Rain, the best gain is 0.722 (Colour): stop. Under Dry, it is 0.971 (Time): split. This gives the same tree as post-pruning. But change the threshold to 0.7 and Rain splits too, giving the full tree. Change it to 0.2 with the root included and the root gain of 0.125 stops it at once, giving a single leaf. The result swings sharply with the number chosen.

These are results for this small table. The point is that pre-pruning needs a well-chosen threshold, and post-pruning uses data to decide.

## The two approaches compared

| | Pre-pruning | Post-pruning |
|---|---|---|
| When | While growing | After growing |
| Needs | A limit, chosen beforehand | Rows kept apart |
| Work | Less: small tree only | More: full tree, then trials |
| Risk | Stops too early | Fewer rows to grow from; a small prune set misleads |

Pre-pruning can miss good questions hidden below a weak first split (the XOR problem). Post-pruning sees the finished tree, so each question is judged with everything below it already settled. Post-pruning often gives the better tree when there are enough rows, but it is not guaranteed.

Pre-pruning suits very large tables, where growing the full tree is slow. And pre-pruning also needs validation rows if the limit is to be chosen well, so neither approach is free of that cost.

In the bus example, 16 mornings were known and 6 were set aside for pruning, leaving only 10 to grow from. Few rows in all: that hurts both approaches.

Both can be used together: set loose [limits while growing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/) (a generous depth, a low row count), then prune.

When reading a problem: a pre-pruning problem must give the limit, such as a threshold on gain. A post-pruning problem must give the finished tree (or rows to grow it) and rows to prune with.

## Going deeper

<details class="answers">
<summary>Deeper: a tie, and the other rule for it</summary>

This post prunes on a tie. Some references prune only when the error falls, and keep the question on a tie. The choice can change the final tree, so say which rule you use. (Some worked examples also never try the root.)

The [full shapes tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) with the [four held-back rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/) as a prune set gets 2 of 4 right, error 0.5.

The four prune rows:

| Row | Shape, Colour, Size | True |
|-----|---------------------|------|
| 10 | Oval, Black, Small | Reject |
| 11 | Round, Brown, Big | Allow |
| 12 | Square, Brown, Big | Allow |
| 13 | Oval, Green, Small | Allow |

The full tree and every pruned version of it below, except the single leaf, predict Reject, Reject, Allow, Reject: rows 10 and 12 right.

The full tree has an Oval, Black path with no training row, so by the [rule for an empty branch](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/) it uses the majority: Reject. Pruning Colour under Oval makes Oval a leaf saying Reject (from training counts (1, 2)). Pruning Size under Square makes Square a leaf saying Allow (from (3, 1)). All three trees get the same 2 of 4: a tie.

Under the rule "prune on a tie," both Colour and Size go. The tree becomes: Round Reject, Square Allow, Oval Reject. One question. Still 2 of 4. Replacing the root with Reject gives 1 of 4, worse, so the root stays.

Under the rule "only if the error falls," nothing is pruned.

Only one Square prune row exists, and it is predicted right both before and after Size is pruned. That looks perfect for Square, but nothing was gained: the error counts all prune rows, not those of one branch.

Some drawings of this tree send Black to Allow. Then the full tree gets only 1 of 4. Pruning Colour gives 2 of 4, better, so Colour goes under either rule. Pruning Size gives 1 of 4, a tie.

</details>

<details class="answers">
<summary>Deeper: a whole tree on the ten loans</summary>

As a full worked question, take the [ten loan rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/) with [income in three bins](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/) (up to 85K, above 85K to 200K, above 200K) and [Marital Status in two groups](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/) (Married; Single or Divorced). Grow with ID3, then post-prune with four given rows.

The root has counts (3, 7) for (Yes, No), entropy 0.881. Home Owner gives a gain of 0.192. Marital Status also gives 0.192: an exact tie, since both produce the same group counts, (0, 3) and (3, 4). Income gives only 0.071. Take Home Owner, which comes first in the table.

**Owner yes** (rows 1, 4, 7), counts (0, 3): pure. Leaf: No.

**Owner no** (rows 2, 3, 5, 6, 8, 9, 10), counts (3, 4), entropy 0.985. Marital Status gives a gain of 0.292. Income gives 0.128. Ask Marital Status.

**Married** (rows 2, 9), counts (0, 2): pure. Leaf: No.

**Single or Divorced** (rows 3, 5, 6, 8, 10), counts (3, 2), entropy 0.971. Only Income remains, gain 0.420.

- Up to 85K (rows 3, 6, 8), counts (1, 2): leaf No. Row 8 is wrong (it defaulted, but the majority says No).
- Above 85K to 200K (rows 5, 10), counts (2, 0): leaf Yes.
- Above 200K: no row here. By the [rule for an empty branch](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/), the majority of the parent node is used: Yes (from (3, 2)). The figure joins these last two into one "above" branch.

Training accuracy: 9 of 10. The columns are used up, so row 8 stays wrong.

```figure
loantree
The loan tree with row numbers under each leaf. The marked leaf has row 8 wrong.
```

Four prune rows:

| Row | Owner, status, income | Default? |
|-----|-----------------------|----------|
| 1 | no, Single, 85K | No |
| 2 | yes, Single, 100K | Yes |
| 3 | yes, Divorced, 70K | No |
| 4 | no, Married, 90K | Yes |

The full tree predicts: row 1 No (right), row 2 No (wrong), row 3 No (right), row 4 No (wrong). Score: 2 of 4, error 0.5.

**First, try removing Income** (under Single or Divorced). The new leaf comes from training rows 3, 5, 6, 8, 10 with counts (3, 2). Majority: Yes. Prune row 1 (Single, 85K) now goes to this Yes leaf: wrong (was right). Score: 1 of 4, error 0.75. Worse: keep Income.

**Second, try removing Marital Status** (which has Income below it, now settled). The new leaf comes from the seven Owner-no training rows, counts (3, 4). Majority: No. Prune rows 1 and 4 both reach this leaf and both become No. Row 1 was already No (right), row 4 was already No (wrong). Score: 2 of 4, error 0.5. A tie.

Under the rule "prune on a tie," Marital Status goes. Now both branches of Home Owner say No. Replace the root with a single leaf: No, from all ten rows (3, 7). Score: 2 of 4. A tie again, so it goes too. The final "tree" is a single leaf that always says No. Training accuracy: 7 of 10.

Under the rule "only if the error falls," nothing is pruned. The full tree stays.

What to learn from this: the tie says little. No prune row reaches the one leaf that says Yes, so the four rows cannot show what that leaf is worth. A tie is good evidence for the smaller tree only when enough prune rows reach the question, of both classes. Get more prune rows before trusting either outcome.

</details>

<details class="answers">
<summary>Deeper: other ways to post-prune</summary>

Cost complexity pruning adds a price per leaf: the score for a subtree is its training error plus $\alpha$ times the number of leaves. Keep the subtree with the lowest total. When $\alpha = 0$ the full tree wins. As $\alpha$ grows, smaller trees win. The right $\alpha$ is chosen on validation rows. In [scikit-learn](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/) the parameter is `ccp_alpha`, which defaults to 0 (no pruning). Scikit-learn has no built-in reduced error pruning.

C4.5 takes a different approach: it uses no prune set by default. Instead, it makes the training error at each node worse on purpose, more so for small nodes, then compares the adjusted error of the question against the adjusted error of a leaf replacing it.

</details>

## Symbols

| Symbol | Meaning |
|--------|---------|
| $H(3,1)$ | "H of three, one": entropy of a node with 3 rows of one class, 1 of the other |
| $\alpha$ | "alpha": price per leaf in cost complexity pruning |

## What to remember

- Pre-pruning stops a node by a limit while growing. Post-pruning grows the full tree, then replaces questions with leaves.
- A new leaf takes the majority of the training rows there. The error is measured on the prune set, all of it.
- Work bottom up. If the error goes down or stays the same: prune. If it goes up: keep.
- Pre-pruning cannot see past a weak first question (the XOR problem).
- A small prune set gives ties and luck.

## Test yourself

1. Threshold rule: split only if the best gain is above 0.7. Node P has counts (5, 1) and its best question gives groups (5, 0) and (0, 1). Node Q has counts (2, 2) and its best gives (2, 0) and (0, 2). Classes are (Yes, No). What happens at each node?

2. A prune set has 20 rows. The full tree gets 14 right. Three questions sit in different branches. Removing each one alone: P gives 15 right, Q gives 13, R gives 14. Which questions are pruned, and what is the final error?

3. A rainy morning, peak time, blue bus. What does the full bus tree predict? What does the pruned bus tree predict?

4. Can pruning ever raise accuracy on the training rows? Why or why not?

5. The class depends on two columns together, but each column is useless alone (gain 0). Which would you choose: a minimum gain of 0.05 while growing, or full growth then pruning?

6. The pruned bus tree gets 5 of 6 on the prune set. May 0.167 be reported as its error on new mornings?

7. What is the entropy of (4, 1)? Why is the gain of Colour under Rain equal to it?

8. Draw the pruned bus tree from memory, with the training counts at each leaf.

> **Answers.**
>
> 1. Node P: both groups are pure, so the weighted entropy is 0 and the gain equals $H(5,1) = 0.650$. That is not above 0.7, so P stops and becomes a leaf: Yes (the majority). Node Q: both groups are pure, gain equals $H(2,2) = 1.0$. That is above 0.7, so Q splits.
>
> 2. P goes (15 right against 14, so the error falls). R goes (14 right against 14, a tie, so prune). Q stays (13 right against 14, so the error rises). Since the three questions are in separate branches, the changes add up. Final: $14 + 1 + 0 = 15$ of 20 right, error $5/20 = 0.25$.
>
> 3. Full tree: Rain, then Colour, Blue branch: On time. Pruned tree: Rain goes straight to the leaf Late.
>
> 4. No. The new leaf predicts one class for all its rows, the majority. The leaves below it were each at least as good on their own rows, because each one also predicted its majority (or was pure). Replacing them with a single majority can only lose rows, not gain them.
>
> 5. Full growth then pruning. With a minimum gain of 0.05, both columns have gain 0 at the root, so the tree stops immediately: a single leaf. Post-pruning grows the full tree, which captures the two-column pattern, and keeps it if the prune set confirms it.
>
> 6. No. Those six rows were used to choose the tree, so the score is optimistic. Report the error on [test rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/) that were used for neither growing nor pruning. And six rows are few.
>
> 7. $H(4,1) = 0.722$. Colour splits Rain into Red (4, 0) and Blue (0, 1), both pure. The weighted entropy is 0, so the gain is $0.722 - 0 = 0.722$, the same as the entropy of the node.
>
> 8. Weather at the root. Rain: leaf Late, training counts (4, 1). Dry: Time. Peak: leaf Late, training counts (2, 0). Off: leaf On time, training counts (0, 3).

## Figures

```html figure=stopped
<svg viewBox="0 0 300 196" role="img" aria-label="Shape at the root. Round is a pure leaf, Reject. Square stops at gain 0.811 and becomes the leaf Allow. Oval has gain 0.918 and is split by Colour: Green Reject, Brown Allow.">
  <style>.stopped-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="32" x2="46" y2="76"/>
  <line class="fig-line" x1="150" y1="32" x2="136" y2="76"/>
  <line class="fig-line" x1="150" y1="32" x2="238" y2="76"/>
  <line class="fig-line" x1="238" y1="100" x2="198" y2="164"/>
  <line class="fig-line" x1="238" y1="100" x2="264" y2="164"/>
  <rect class="fig-box" x="125.5" y="8" width="49" height="24" rx="3"/>
  <text class="fig-text" x="150" y="24" text-anchor="middle">Shape</text>
  <rect class="fig-box" x="18.2" y="76" width="55.6" height="24" rx="12"/>
  <text class="fig-text" x="46" y="92" text-anchor="middle">Reject</text>
  <rect class="stopped-new" x="111.5" y="76" width="49" height="24" rx="12"/>
  <text class="fig-text" x="136" y="92" text-anchor="middle">Allow</text>
  <rect class="fig-box" x="210.2" y="76" width="55.6" height="24" rx="3"/>
  <text class="fig-text" x="238" y="92" text-anchor="middle">Colour</text>
  <rect class="fig-box" x="170.2" y="164" width="55.6" height="24" rx="12"/>
  <text class="fig-text" x="198" y="180" text-anchor="middle">Reject</text>
  <rect class="fig-box" x="239.5" y="164" width="49" height="24" rx="12"/>
  <text class="fig-text" x="264" y="180" text-anchor="middle">Allow</text>
  <text class="fig-note" x="84" y="50" text-anchor="end">Round</text>
  <text class="fig-note" x="147" y="68" text-anchor="start">Square</text>
  <text class="fig-note" x="206" y="50" text-anchor="start">Oval</text>
  <text class="fig-note" x="46" y="116" text-anchor="middle">pure</text>
  <text class="fig-text" x="136" y="116" text-anchor="middle">gain 0.811</text>
  <text class="fig-text" x="136" y="132" text-anchor="middle">stop here</text>
  <text class="fig-note" x="284" y="116" text-anchor="end">0.918</text>
  <text class="fig-note" x="208" y="136" text-anchor="end">Green</text>
  <text class="fig-note" x="258" y="136" text-anchor="start">Brown</text>
</svg>
```

```html figure=busfull
<svg viewBox="0 0 300 226" role="img" aria-label="The full tree. Weather at the root. Rain asks Colour: Red is Late with 4 rows, Blue is On time with 1 row. Dry asks Time: Peak is Late with 2 rows, Off is On time with 3 rows.">
  <style>.busfull-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="32" x2="78" y2="80"/>
  <line class="fig-line" x1="150" y1="32" x2="222" y2="80"/>
  <line class="fig-line" x1="78" y1="104" x2="42" y2="156"/>
  <line class="fig-line" x1="78" y1="104" x2="114" y2="156"/>
  <line class="fig-line" x1="222" y1="104" x2="188" y2="156"/>
  <line class="fig-line" x1="222" y1="104" x2="256" y2="156"/>
  <rect class="fig-box" x="118.9" y="8" width="62.2" height="24" rx="3"/>
  <text class="fig-text" x="150" y="24" text-anchor="middle">Weather</text>
  <text class="fig-note" x="104" y="54" text-anchor="end">Rain</text>
  <text class="fig-note" x="196" y="54" text-anchor="start">Dry</text>
  <rect class="fig-box" x="50.2" y="80" width="55.6" height="24" rx="3"/>
  <text class="fig-text" x="78" y="96" text-anchor="middle">Colour</text>
  <rect class="fig-box" x="200.8" y="80" width="42.4" height="24" rx="3"/>
  <text class="fig-text" x="222" y="96" text-anchor="middle">Time</text>
  <rect class="fig-box" x="20.8" y="156" width="42.4" height="24" rx="12"/>
  <text class="fig-text" x="42" y="172" text-anchor="middle">Late</text>
  <rect class="busfull-new" x="82.9" y="156" width="62.2" height="24" rx="12"/>
  <text class="fig-text" x="114" y="172" text-anchor="middle">On time</text>
  <text class="fig-note" x="54" y="132" text-anchor="end">Red</text>
  <text class="fig-note" x="104" y="132" text-anchor="start">Blue</text>
  <text class="fig-note" x="42" y="196" text-anchor="middle">4</text>
  <text class="fig-text" x="114" y="196" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="216" text-anchor="middle">training rows in each leaf</text>
  <rect class="fig-box" x="164" y="156" width="48" height="24" rx="12"/>
  <text class="fig-text" x="188" y="172" text-anchor="middle">Late</text>
  <rect class="fig-box" x="224.9" y="156" width="62.2" height="24" rx="12"/>
  <text class="fig-text" x="256" y="172" text-anchor="middle">On time</text>
  <text class="fig-note" x="200" y="132" text-anchor="end">Peak</text>
  <text class="fig-note" x="246" y="132" text-anchor="start">Off</text>
  <text class="fig-note" x="188" y="196" text-anchor="middle">2</text>
  <text class="fig-note" x="256" y="196" text-anchor="middle">3</text>
  <text class="fig-note" x="38" y="96" text-anchor="end">4, 1</text>
  <text class="fig-note" x="258" y="96" text-anchor="start">2, 3</text>
  <text class="fig-note" x="192" y="24" text-anchor="start">6, 4</text>
</svg>
```

```html figure=trials
<svg viewBox="0 0 300 250" role="img" aria-label="Validation rows A to F under three trees. Full tree: A, B and C wrong, 3 of 6 right. Colour pruned: only C wrong, 5 of 6. Time pruned: A, B, C and D wrong, 2 of 6.">
  <style>.trials-wrong { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="65" y="18" text-anchor="middle">Rain</text>
  <text class="fig-note" x="187" y="18" text-anchor="middle">Dry</text>
  <text class="fig-text" x="8" y="44" text-anchor="start">Full tree</text>
  <rect class="trials-wrong" x="8" y="52" width="34" height="42" rx="3"/>
  <text class="fig-text" x="25" y="67" text-anchor="middle">A</text>
  <path class="fig-line fig-focus" d="M 20 76 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="46" y="52" width="34" height="42" rx="3"/>
  <text class="fig-text" x="63" y="67" text-anchor="middle">B</text>
  <path class="fig-line fig-focus" d="M 58 76 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="84" y="52" width="34" height="42" rx="3"/>
  <text class="fig-text" x="101" y="67" text-anchor="middle">C</text>
  <path class="fig-line fig-focus" d="M 96 76 l 10 10 m 0 -10 l -10 10"/>
  <rect class="fig-box" x="132" y="52" width="34" height="42" rx="3"/>
  <text class="fig-note" x="149" y="67" text-anchor="middle">D</text>
  <path class="fig-line" d="M 144 81 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="170" y="52" width="34" height="42" rx="3"/>
  <text class="fig-note" x="187" y="67" text-anchor="middle">E</text>
  <path class="fig-line" d="M 182 81 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="208" y="52" width="34" height="42" rx="3"/>
  <text class="fig-note" x="225" y="67" text-anchor="middle">F</text>
  <path class="fig-line" d="M 220 81 l 4 5 l 7 -10"/>
  <text class="fig-text" x="294" y="77" text-anchor="end">3 of 6</text>
  <text class="fig-text" x="8" y="118" text-anchor="start">Colour pruned</text>
  <rect class="fig-box" x="8" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="25" y="141" text-anchor="middle">A</text>
  <path class="fig-line" d="M 20 155 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="46" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="63" y="141" text-anchor="middle">B</text>
  <path class="fig-line" d="M 58 155 l 4 5 l 7 -10"/>
  <rect class="trials-wrong" x="84" y="126" width="34" height="42" rx="3"/>
  <text class="fig-text" x="101" y="141" text-anchor="middle">C</text>
  <path class="fig-line fig-focus" d="M 96 150 l 10 10 m 0 -10 l -10 10"/>
  <rect class="fig-box" x="132" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="149" y="141" text-anchor="middle">D</text>
  <path class="fig-line" d="M 144 155 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="170" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="187" y="141" text-anchor="middle">E</text>
  <path class="fig-line" d="M 182 155 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="208" y="126" width="34" height="42" rx="3"/>
  <text class="fig-note" x="225" y="141" text-anchor="middle">F</text>
  <path class="fig-line" d="M 220 155 l 4 5 l 7 -10"/>
  <text class="fig-text" x="294" y="151" text-anchor="end">5 of 6</text>
  <text class="fig-text" x="8" y="192" text-anchor="start">Time pruned</text>
  <rect class="trials-wrong" x="8" y="200" width="34" height="42" rx="3"/>
  <text class="fig-text" x="25" y="215" text-anchor="middle">A</text>
  <path class="fig-line fig-focus" d="M 20 224 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="46" y="200" width="34" height="42" rx="3"/>
  <text class="fig-text" x="63" y="215" text-anchor="middle">B</text>
  <path class="fig-line fig-focus" d="M 58 224 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="84" y="200" width="34" height="42" rx="3"/>
  <text class="fig-text" x="101" y="215" text-anchor="middle">C</text>
  <path class="fig-line fig-focus" d="M 96 224 l 10 10 m 0 -10 l -10 10"/>
  <rect class="trials-wrong" x="132" y="200" width="34" height="42" rx="3"/>
  <text class="fig-text" x="149" y="215" text-anchor="middle">D</text>
  <path class="fig-line fig-focus" d="M 144 224 l 10 10 m 0 -10 l -10 10"/>
  <rect class="fig-box" x="170" y="200" width="34" height="42" rx="3"/>
  <text class="fig-note" x="187" y="215" text-anchor="middle">E</text>
  <path class="fig-line" d="M 182 229 l 4 5 l 7 -10"/>
  <rect class="fig-box" x="208" y="200" width="34" height="42" rx="3"/>
  <text class="fig-note" x="225" y="215" text-anchor="middle">F</text>
  <path class="fig-line" d="M 220 229 l 4 5 l 7 -10"/>
  <text class="fig-text" x="294" y="225" text-anchor="end">2 of 6</text>
</svg>
```

```html figure=pruned
<svg viewBox="0 0 300 208" role="img" aria-label="The pruned tree. Weather at the root. Rain is the leaf Late, where Colour was pruned first. Dry still asks Time, checked second and kept. The root was checked third and kept.">
  <style>.pruned-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="32" x2="78" y2="80"/>
  <line class="fig-line" x1="150" y1="32" x2="222" y2="80"/>
  <line class="fig-line" x1="222" y1="104" x2="188" y2="156"/>
  <line class="fig-line" x1="222" y1="104" x2="256" y2="156"/>
  <rect class="fig-box" x="118.9" y="8" width="62.2" height="24" rx="3"/>
  <text class="fig-text" x="150" y="24" text-anchor="middle">Weather</text>
  <text class="fig-note" x="104" y="54" text-anchor="end">Rain</text>
  <text class="fig-note" x="196" y="54" text-anchor="start">Dry</text>
  <rect class="pruned-new" x="56.8" y="80" width="42.4" height="24" rx="12"/>
  <text class="fig-text" x="78" y="96" text-anchor="middle">Late</text>
  <rect class="fig-box" x="200.8" y="80" width="42.4" height="24" rx="3"/>
  <text class="fig-text" x="222" y="96" text-anchor="middle">Time</text>
  <rect class="fig-box" x="164" y="156" width="48" height="24" rx="12"/>
  <text class="fig-text" x="188" y="172" text-anchor="middle">Late</text>
  <rect class="fig-box" x="224.9" y="156" width="62.2" height="24" rx="12"/>
  <text class="fig-text" x="256" y="172" text-anchor="middle">On time</text>
  <text class="fig-note" x="200" y="132" text-anchor="end">Peak</text>
  <text class="fig-note" x="246" y="132" text-anchor="start">Off</text>
  <text class="fig-note" x="188" y="196" text-anchor="middle">2</text>
  <text class="fig-note" x="256" y="196" text-anchor="middle">3</text>
  <text class="fig-text" x="78" y="122" text-anchor="middle">1: Colour pruned</text>
  <text class="fig-note" x="194" y="96" text-anchor="end">2: kept</text>
  <text class="fig-note" x="192" y="24" text-anchor="start">3: kept</text>
</svg>
```

```html figure=loantree
<svg viewBox="4 0 268 256" role="img" aria-label="The loan tree. Owners: No, rows 1, 4, 7. Others by Marital Status. Married: No, rows 2, 9. Single or Divorced by Income: up to 85K No, rows 3, 6, 8, with row 8 wrong; above, Yes, rows 5, 10.">
  <style>.loantree-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="110" y1="32" x2="32" y2="72"/>
  <line class="fig-line" x1="110" y1="32" x2="164" y2="72"/>
  <line class="fig-line" x1="164" y1="96" x2="98" y2="136"/>
  <line class="fig-line" x1="164" y1="96" x2="214" y2="136"/>
  <line class="fig-line" x1="214" y1="160" x2="150" y2="204"/>
  <line class="fig-line" x1="214" y1="160" x2="242" y2="204"/>
  <rect class="fig-box" x="69" y="8" width="82" height="24" rx="3"/>
  <text class="fig-text" x="110" y="24" text-anchor="middle">Home Owner</text>
  <rect class="fig-box" x="8" y="72" width="48" height="24" rx="12"/>
  <text class="fig-text" x="32" y="88" text-anchor="middle">No</text>
  <rect class="fig-box" x="109.8" y="72" width="108.4" height="24" rx="3"/>
  <text class="fig-text" x="164" y="88" text-anchor="middle">Marital Status</text>
  <rect class="fig-box" x="74" y="136" width="48" height="24" rx="12"/>
  <text class="fig-text" x="98" y="152" text-anchor="middle">No</text>
  <rect class="fig-box" x="186.2" y="136" width="55.6" height="24" rx="3"/>
  <text class="fig-text" x="214" y="152" text-anchor="middle">Income</text>
  <rect class="loantree-new" x="126" y="204" width="48" height="24" rx="12"/>
  <text class="fig-text" x="150" y="220" text-anchor="middle">No</text>
  <rect class="fig-box" x="218" y="204" width="48" height="24" rx="12"/>
  <text class="fig-text" x="242" y="220" text-anchor="middle">Yes</text>
  <text class="fig-note" x="62" y="50" text-anchor="end">yes</text>
  <text class="fig-note" x="148" y="52" text-anchor="start">no</text>
  <text class="fig-note" x="111" y="124" text-anchor="end">Married</text>
  <text class="fig-note" x="208" y="112" text-anchor="start">Single,</text>
  <text class="fig-note" x="208" y="126" text-anchor="start">Divorced</text>
  <text class="fig-note" x="172" y="184" text-anchor="end">to 85K</text>
  <text class="fig-note" x="235" y="184" text-anchor="start">above</text>
  <text class="fig-note" x="32" y="112" text-anchor="middle">1, 4, 7</text>
  <text class="fig-note" x="98" y="176" text-anchor="middle">2, 9</text>
  <text class="fig-text" x="150" y="244" text-anchor="middle">3, 6, 8</text>
  <text class="fig-note" x="242" y="244" text-anchor="middle">5, 10</text>
</svg>
```
