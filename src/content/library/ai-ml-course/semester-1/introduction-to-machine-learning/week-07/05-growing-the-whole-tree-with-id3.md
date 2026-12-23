---
title: "Growing the whole tree with ID3"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "After picking the root, ID3 repeats the same gain calculation inside each mixed branch until every leaf is pure or a stopping rule fires."
---

The [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) picked one question for the root of the tennis tree: Outlook, with [information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) 0.247, ahead of Humidity (0.152), Wind (0.048) and Temperature (0.029). One question splits the 14 days into groups, but most groups are still mixed. This post works out the rest of the tree: how each mixed group gets its own question, and when to stop.

## After the root

Here are all 14 days again, with the split that Outlook produces.

| Day | Outlook, temperature, humidity, wind | Played? |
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

Outlook has three values, so the [root](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) produces three [branches](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).

**Overcast:** days D3, D7, D12, D13. Counts (Yes, No) = (4, 0). [Entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) is 0: a [pure node](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/). It becomes a [leaf](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) that says Yes, whatever the other columns say. This branch is finished.

**Sunny:** days D1, D2, D8, D9, D11. Counts (2, 3), entropy 0.971. Mixed.

**Rain:** days D4, D5, D6, D10, D14. Counts (3, 2), entropy 0.971. Mixed.

```figure
branches
The 14 days sorted into three branches by Outlook. Filled triangle means Yes, empty square means No. Entropy printed under each branch.
```

The two mixed branches need more questions. The idea is worth stating carefully: the 14 rows at the root each travel down exactly one branch. At the Sunny branch, only 5 rows remain. Those 5 rows are now a small table of their own, with its own [entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/), its own counts, and its own gains. The other 9 rows play no part there. So the [weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/) uses weights out of 5, not out of 14. Using 14 here is the most common slip.

Outlook itself is no longer a candidate: all 5 Sunny rows have the same value for Outlook, so splitting on it would produce one group, with gain 0.

It does not matter which mixed branch you work on first. Sunny first or Rain first, you get the same tree.

## The Sunny branch

The 5 Sunny rows, with the Outlook column dropped:

| Day | Temperature, humidity, wind | Played? |
| --- | --- | --- |
| D1 | Hot, High, Weak | No |
| D2 | Hot, High, Strong | No |
| D8 | Mild, High, Weak | No |
| D9 | Cool, Normal, Weak | Yes |
| D11 | Mild, Normal, Strong | Yes |

Every node that asks a question follows the same four steps: (1) compute the entropy of the node, (2) build a table of counts for every value of every remaining column, (3) compute the entropy of each group, (4) compute the weighted entropy and then the gain.

**Step 1.** The entropy of this node, with 2 Yes and 3 No:

$$
\begin{aligned}
H(2, 3) &= -\tfrac{2}{5} \log_2 \tfrac{2}{5} \\
  &\quad - \tfrac{3}{5} \log_2 \tfrac{3}{5} \\
  &= 0.529 + 0.442 \\
  &= 0.971
\end{aligned}
$$

Before looking at the counts, read down the five rows yourself. Which column separates Yes from No perfectly?

It is Humidity. Every High day is No, every Normal day is Yes.

**Steps 2 and 3.** The counts and entropy of each group, for all three remaining columns:

| Group | Yes, No | Entropy |
|-------|---------|---------|
| Humidity: High | 0, 3 | 0 |
| Humidity: Normal | 2, 0 | 0 |
| Temp.: Hot | 0, 2 | 0 |
| Temp.: Mild | 1, 1 | 1 |
| Temp.: Cool | 1, 0 | 0 |
| Wind: Weak | 1, 2 | 0.918 |
| Wind: Strong | 1, 1 | 1 |

A quick check: the groups within any one column add back to (2, 3).

**Step 4.** The weighted entropy and gain for each column. Remember that the weights come from the 5 rows at this node, not the original 14.

Humidity:

$$
\begin{aligned}
&\tfrac{3}{5} \times 0
  + \tfrac{2}{5} \times 0 = 0 \\
&\text{gain } = 0.971 - 0 \\
&\phantom{\text{gain }}= 0.971
\end{aligned}
$$

Temperature:

$$
\begin{aligned}
&\tfrac{2}{5} \times 0
  + \tfrac{2}{5} \times 1
  + \tfrac{1}{5} \times 0 \\
&= 0.4 \\
&\text{gain } = 0.971 - 0.4 \\
&\phantom{\text{gain }}= 0.571
\end{aligned}
$$

Wind:

$$
\begin{aligned}
&\tfrac{3}{5} \times 0.918
  + \tfrac{2}{5} \times 1 \\
&= 0.951 \\
&\text{gain } = 0.971 - 0.951 \\
&\phantom{\text{gain }}= 0.020
\end{aligned}
$$

Humidity has the highest gain. In fact, 0.971 is the entire entropy of the node, meaning Humidity captured all the disorder. No other column could beat it; at most another column could tie.

The Sunny branch now asks Humidity. High holds D1, D2, D8, all No: a leaf that says No. Normal holds D9, D11, both Yes: a leaf that says Yes. This branch is finished.

Notice that Humidity gained only 0.152 when [measured over all 14 days](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/), but 0.971 inside the Sunny branch. A column's gain depends on which rows it is measured on.

## The Rain branch

Try this one yourself before reading the answer.

| Day | Temperature, humidity, wind | Played? |
| --- | --- | --- |
| D4 | Mild, High, Weak | Yes |
| D5 | Cool, Normal, Weak | Yes |
| D6 | Cool, Normal, Strong | No |
| D10 | Mild, Normal, Weak | Yes |
| D14 | Mild, High, Strong | No |

The entropy is $H(3, 2) = 0.971$, the same as $H(2, 3)$ because the formula is symmetric.

Counts and entropy of each group:

| Group | Yes, No | Entropy |
|-------|---------|---------|
| Wind: Weak | 3, 0 | 0 |
| Wind: Strong | 0, 2 | 0 |
| Temp.: Mild | 2, 1 | 0.918 |
| Temp.: Cool | 1, 1 | 1 |
| Humidity: High | 1, 1 | 1 |
| Humidity: Normal | 2, 1 | 0.918 |

No rainy day is Hot, so Temperature has only two groups here.

Weighted entropy and gain:

| Column | Wtd. entropy | Gain |
|--------|-------------|------|
| Wind | 0 | 0.971 |
| Temp. | 0.951 | 0.020 |
| Humidity | 0.951 | 0.020 |

For Temperature, the weighted entropy is $\tfrac{3}{5} \times 0.918 + \tfrac{2}{5} \times 1 = 0.951$. For Humidity, it is $\tfrac{2}{5} \times 1 + \tfrac{3}{5} \times 0.918 = 0.951$. Same total, different columns.

Wind wins. Strong holds D6 and D14, both No: leaf No. Weak holds D4, D5, D10, all Yes: leaf Yes. This branch is finished.

Some printed versions of this tree have the two Wind leaves swapped. You can check against the rows: D6 has Strong wind and the class is No.

Wind gained only 0.020 under Sunny, but 0.971 under Rain. Each branch must choose for itself.

```figure
second
Gains inside the Sunny and Rain branches shown on one scale. Different winner in each branch.
```

## The finished tree

```figure
finished
The complete tennis tree with the days listed in each leaf.
```

The tree has 5 leaves, all [pure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), and a [depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) of 2. It classifies all 14 training days correctly.

The days in each leaf: D1, D2, D8 (No); D9, D11 (Yes); D3, D7, D12, D13 (Yes); D6, D14 (No); D4, D5, D10 (Yes). That adds to 14.

Temperature is never asked. It never had the highest gain at any node.

A column of categories produces one branch per value. On any single path from root to leaf, a column can appear at most once: below that column, every remaining row has the same value for it, so its gain would be 0. Two different branches, though, may ask the same column, or different ones. (Number columns, and trees that always split in two, may ask the same column again further down; that is covered in [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).)

Choosing by gain is [greedy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/): each node picks the column that looks best right now. There is no promise that this produces the smallest possible tree.

## The ID3 algorithm

The procedure called **ID3**, which is [Hunt's scheme with information gain as the measure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/), can now be stated as steps. Its input is a set of rows and the columns not yet asked on the current path.

1. If all rows belong to one class, make a leaf with that class. Stop.
2. If no columns are left, make a leaf with the most common class of the rows. Stop.
3. Otherwise, compute the gain of every remaining column. The column with the highest gain becomes the question at this node.
4. Create one branch for each value the chosen column can have, holding the rows that have that value.
5. If a branch has no rows, it becomes a leaf with the most common class of the rows at this node (the parent).
6. If a branch has rows, run these same steps again on those rows, with one column fewer.

The algorithm is **recursive**: a procedure that calls itself on a smaller part of the job. It always terminates because each call has one column fewer. A branch is itself a tree, and the whole tree is built by attaching a smaller tree to each branch of the root.

### The three stops

Each stopping rule handles a real situation.

**One class (step 1).** The Overcast branch has counts (4, 0). Every row says Yes, so the leaf says Yes.

**No columns left (step 2).** Suppose two days have the same Outlook, Temperature, Humidity and Wind, but one is Yes and the other is No. No column can tell them apart. The leaf uses **[majority voting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/)**: it takes the most common class of its rows. Counts of (2, 1) give Yes. A tie like (1, 1) gives either class; say which rule breaks it, for example the parent's majority.

**No rows (step 5).** Suppose Temperature were asked in the Rain branch. Hot is a possible value, but none of the 5 rainy days is Hot. A new hot rainy day still needs an answer, so the leaf takes the majority of the 5 Rain rows, (3, 2), which is Yes.

When the tree is fully grown with no limits, it classifies 100 percent of the training rows correctly, provided no two rows have the same features and different classes.

### In Java

The [gain method from the previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) does the heavy lifting. The recursive structure fits in one short method.

```java
static void grow(
    List<Map<String, String>> rows,
    Map<String, List<String>> columns,
    String indent) {
  if (pure(rows) || columns.isEmpty()) {
    System.out.println(indent + common(rows));
    return;
  }
  String ask = best(rows, columns);
  var rest = new LinkedHashMap<>(columns);
  rest.remove(ask);
  for (String value : columns.get(ask)) {
    System.out.println(
        indent + ask + " = " + value);
    var part = where(rows, ask, value);
    if (part.isEmpty()) {
      System.out.println(
          indent + "  " + common(rows));
    } else {
      grow(part, rest, indent + "  ");
    }
  }
}
```

A row is a `Map` from column name to value. The `columns` parameter maps each column's name to all its possible values. The `indent` parameter holds the spaces at the start of the line, two more per level.

Four small helpers are not shown: `pure` (are all rows one class?), `common` (the most common class), `best` (the column with the highest gain, using the [gain method](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/) from the previous post), and `where` (the rows that have a given value for a given column).

The first `if` handles two of the three stops (one class, and no columns left). The `part.isEmpty()` check inside the loop is the third (no rows).

Run on the 14 tennis days, it prints:

```text
Outlook = Sunny
  Humidity = High
    No
  Humidity = Normal
    Yes
Outlook = Overcast
  Yes
Outlook = Rain
  Wind = Strong
    No
  Wind = Weak
    Yes
```

### When to stop in practice

Should you go on until every leaf is pure? In this small example, yes. On real data, it is often not possible, and when it is possible, it is usually not wanted. The tree follows individual rows, noise included, and does badly on new ones. This is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/), [the same problem you see](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) when a tree is fitted too exactly to its training data.

Should a limit be set on the number of levels? Yes, that is the usual approach. Limits set before growing include:

- **Largest depth**, for example 2 or 4, chosen by someone who knows the domain or found by trying several values on rows kept aside.
- **Fewest rows in a leaf.**
- **Smallest gain worth a question.**

A leaf that is still mixed must still name a class. It uses majority voting. Libraries do this by themselves.

The smallest-gain limit is the same idea as stopping [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) when a step improves by less than a [chosen threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/). But be cautious: a column can gain almost nothing now and matter a lot after one more question ([next post of this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/)).

How to choose these limits, and cutting a tree back after growing it, are covered in [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/).

## Three classes

ID3 works the same way with more than two classes. The [entropy formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/) just has [one more term for each extra class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).

Here are 15 students. The target is Performance, which can be Excellent, Good or Poor. There are three columns, all categories: Preparation (time spent preparing), Attendance, and Extracurricular (takes part in activities outside lessons).

| Row | Preparation, attendance, extra. | Perf. |
| --- | --- | --- |
| 1 | Low, High, Yes | Excellent |
| 2 | Medium, Medium, No | Good |
| 3 | Low, Low, Yes | Poor |
| 4 | High, Medium, Yes | Excellent |
| 5 | Medium, High, No | Good |
| 6 | Low, Medium, Yes | Poor |
| 7 | High, High, Yes | Excellent |
| 8 | Medium, Medium, Yes | Good |
| 9 | Low, Low, No | Poor |
| 10 | High, High, No | Excellent |
| 11 | Medium, High, Yes | Good |
| 12 | Low, Medium, No | Poor |
| 13 | High, High, Yes | Excellent |
| 14 | Medium, Medium, Yes | Good |
| 15 | Low, Low, No | Poor |

Which column should be the root?

**Step 1.** The counts are (Excellent, Good, Poor) = (5, 5, 5). Three equal shares, so the entropy is $H = \log_2 3 = 1.585$. An entropy above 1 is possible when there are [more than two classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).

Before looking at the full table, try filling in the counts for Preparation yourself.

**Steps 2 and 3.** Counts written in order (Excellent, Good, Poor). A class with count 0 adds nothing to the entropy sum.

| Group | Counts | Entropy |
|-------|--------|---------|
| Prep.: Low | 1, 0, 5 | 0.650 |
| Prep.: Medium | 0, 5, 0 | 0 |
| Prep.: High | 4, 0, 0 | 0 |
| Attend.: High | 4, 2, 0 | 0.918 |
| Attend.: Medium | 1, 3, 2 | 1.459 |
| Attend.: Low | 0, 0, 3 | 0 |
| Extra.: Yes | 4, 3, 2 | 1.530 |
| Extra.: No | 1, 2, 3 | 1.459 |

One of these worked in full, so you can check the rest:

$$
\begin{aligned}
&H(1, 3, 2) \\
  &= -\tfrac{1}{6} \log_2 \tfrac{1}{6} \\
  &\quad - \tfrac{3}{6} \log_2 \tfrac{3}{6} \\
  &\quad - \tfrac{2}{6} \log_2 \tfrac{2}{6} \\
  &= 0.431 + 0.500 + 0.528 \\
  &= 1.459
\end{aligned}
$$

And $H(1, 0, 5) = 0.431 + 0.219 = 0.650$.

**Step 4.** Pure groups are left out of the sums because each adds 0.

$$
\begin{aligned}
\text{Prep.: }
  &\tfrac{6}{15} \times 0.650 \\
  &= 0.260
\end{aligned}
$$

$$
\begin{aligned}
\text{Attend.: }
  &\tfrac{6}{15} \times 0.918 \\
  &+ \tfrac{6}{15} \times 1.459 \\
  &= 0.951
\end{aligned}
$$

$$
\begin{aligned}
\text{Extra.: }
  &\tfrac{9}{15} \times 1.530 \\
  &+ \tfrac{6}{15} \times 1.459 \\
  &= 1.502
\end{aligned}
$$

| Column | Wtd. entropy | Gain |
|--------|-------------|------|
| Preparation | 0.260 | 1.325 |
| Attendance | 0.951 | 0.634 |
| Extra. | 1.502 | 0.083 |

The root is Preparation. A gain above 1 is possible here because with three classes the maximum entropy is 1.585.

If the tree is stopped at depth 1, each branch becomes a leaf by majority. Low: Poor (5 of 6). Medium: Good (5 of 5). High: Excellent (4 of 4). That gets 14 of 15 right, wrong only on row 1.

```figure
students
Tree of depth 1 for the 15 students. Filled triangle is Excellent, empty square is Good, grey diamond is Poor.
```

Grown further, only the Low branch is mixed. Computing Attendance on its 6 rows: High (1, 0, 0), Medium (0, 0, 2), Low (0, 0, 3). All pure, gain 0.650. The tree now gets 15 of 15.

A note on rounding: keep one more decimal while working than the answer needs. To four decimal places here: 1.5850, 0.6500, 0.2600, 1.3250.

## Working on one branch only

This example focuses on a single branch after the root has been chosen.

Eight customers. Did they buy?

| Row | Age group, income, occupation | Bought? |
| --- | --- | --- |
| 1 | Young, Low, Student | No |
| 2 | Middle-aged, High, Professional | Yes |
| 3 | Young, Medium, Student | Yes |
| 4 | Old, Low, Retired | No |
| 5 | Young, High, Professional | Yes |
| 6 | Middle-aged, Low, Professional | No |
| 7 | Old, Medium, Retired | Yes |
| 8 | Young, Medium, Professional | Yes |

What is the entropy of the class over the whole table?

$$
\begin{aligned}
H(5, 3) &= -\tfrac{5}{8} \log_2 \tfrac{5}{8} \\
  &\quad - \tfrac{3}{8} \log_2 \tfrac{3}{8} \\
  &= 0.424 + 0.531 \\
  &= 0.954
\end{aligned}
$$

(The exact value is 0.9544; the rounded parts add to 0.955.)

Now suppose Age group is chosen as the root. What is the entropy of the Young branch? Is it pure? Which column would you pick next to get pure leaves?

The Young rows are 1, 3, 5, 8. Counts (3, 1). Be careful not to miss row 8, a common slip. The entropy is $H = 0.311 + 0.500 = 0.811$. Not 0, so not pure.

Income on these 4 rows: Low is row 1 (No), Medium is rows 3 and 8 (Yes), High is row 5 (Yes). Every group is pure, so Income gains all 0.811. Occupation: Student holds rows 1 and 3, one No and one Yes, entropy 1. Professional holds rows 5 and 8, both Yes. Occupation gains only 0.311. So Income is the better second question.

Medium and High both say Yes, so they could be joined into one branch: "Low means No, otherwise Yes." But that is not needed for purity.

```figure
young
The four Young rows split by Income and by Occupation. Numbers are row numbers.
```

Without working out any gains, can you tell whether Income or Occupation separates the classes better over the whole table?

Income over all 8 rows: Low (rows 1, 4, 6) all No. Medium (rows 3, 7, 8) all Yes. High (rows 2, 5) all Yes. All groups are pure. Pure groups have entropy 0, so the weighted entropy is 0, the lowest there is. No column can do better.

Occupation: Student (1, 1), Professional (3, 1), Retired (1, 1). All mixed.

So Income wins. For checking: the gain of Income is 0.954, Occupation 0.049, and Age group also 0.049. ID3 would have put Income at the root, giving a tree of one question that gets 8 of 8 right. Age group at the root was a choice made by the question here, not by ID3.

One more question: a new customer is Young, Low, Professional. If you use majority voting on the Young rows only, the class is Yes (3 votes to 1). But the tree grown further, with Income below Young, says No, because the customer's income is Low. Two methods, two answers. Use the one that is named: a vote in the Young group uses nothing but age.

Judging a tree on new rows, and two columns that only help together, are covered in the [next post of this week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/).

## Symbols

| Symbol | How to say it |
|--------|--------------|
| $H(2, 3)$ | "H of two, three": entropy of a group with 2 Yes and 3 No |
| $H(1, 3, 2)$ | "H of one, three, two": entropy of a group with three classes, counts in a fixed order |
| $\log_2 3$ | "log base two of three": 1.585, the entropy of three equal classes |

## What to remember

- After the root, each mixed branch becomes a small table of its own: new entropy, new counts, new gains. Weights are out of the rows at that node.
- Three stops: one class (leaf), no columns left (majority vote), no rows (parent's majority). In practice, also a limit on depth, minimum rows, or minimum gain.
- The tennis tree: Outlook at the root, then Humidity under Sunny, Wind under Rain. Temperature is never asked.
- Three classes: same steps, with entropy up to $\log_2 3 = 1.585$.

## Test yourself

1. Nine objects, target Allow or Reject. Grow the whole tree with ID3.

| Row | Shape, colour, size | Action |
| --- | --- | --- |
| 1 | Round, Green, Small | Reject |
| 2 | Square, Black, Big | Allow |
| 3 | Square, Brown, Big | Allow |
| 4 | Round, Brown, Small | Reject |
| 5 | Square, Green, Big | Allow |
| 6 | Square, Brown, Small | Reject |
| 7 | Oval, Green, Big | Reject |
| 8 | Oval, Brown, Small | Allow |
| 9 | Oval, Green, Small | Reject |

2. In that tree, no Oval row is Black. What does ID3 put in the Black branch under Oval?

3. Nine rows, counts (4, 5). Column a1 splits into T (3, 1) and F (1, 4). Column a2 splits into T (2, 3) and F (2, 2). What is the entropy? Both gains? Which column is better?

4. Someone working on the Sunny rows writes the weights of Wind as 3/14 and 2/14. What is wrong?

5. All columns have been used on a path. The leaf holds 4 Yes and 2 No. What does the leaf say, and how many training rows does it get wrong?

6. From the [entropy post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/): what is the highest entropy possible with two classes, and with three?

7. Draw the finished tennis tree from memory, with the days in each leaf.

> **Answers.**
>
> 1. Counts (Allow, Reject) = (4, 5), $H(4, 5) = 0.991$. Gains: Shape 0.324 (Round (0, 2), Square (3, 1), Oval (1, 2), weighted entropy 0.667), Size 0.229 (Small (1, 4), Big (3, 1), weighted 0.762), Colour 0.186 (Green (1, 3), Black (1, 0), Brown (2, 2), weighted 0.805). Root: Shape. Round is pure Reject. Square has entropy 0.811: Size gains 0.811, Colour 0.311, so Size. Big is Allow, Small is Reject. Oval has entropy 0.918: Colour gains 0.918, Size 0.252, so Colour. Green is Reject, Brown is Allow.
>
> 2. No rows reach the Black branch under Oval, so the leaf takes the majority of the Oval rows. Counts (1, 2): Reject. Some drawings of this tree label the other branch "Brown or any other colour", which would give Allow for Black, but that is not ID3's rule for an empty branch.
>
> 3. $H(4, 5) = 0.991$. a1: weighted entropy $\tfrac{4}{9} \times 0.811 + \tfrac{5}{9} \times 0.722 = 0.762$, gain 0.229. a2: weighted entropy $\tfrac{5}{9} \times 0.971 + \tfrac{4}{9} \times 1 = 0.984$, gain 0.007. a1 is better.
>
> 4. Only 5 rows reach the Sunny node. The weights should be 3/5 and 2/5.
>
> 5. The leaf says Yes (majority). It gets 2 training rows wrong.
>
> 6. Two classes: 1. Three classes: 1.585.
>
> 7. Outlook at the root. Sunny, then Humidity: High is No (D1, D2, D8), Normal is Yes (D9, D11). Overcast is Yes (D3, D7, D12, D13). Rain, then Wind: Strong is No (D6, D14), Weak is Yes (D4, D5, D10).

## Figures

```html figure=branches
<svg viewBox="0 0 300 234" role="img" aria-label="The 14 days split by Outlook. Sunny: D1, D2, D8 No and D9, D11 Yes, entropy 0.971, ask again. Overcast: D3, D7, D12, D13, all Yes, entropy 0, a leaf. Rain: D4, D5, D10 Yes and D6, D14 No, entropy 0.971, ask again.">
  <style>.branches-yes { fill: var(--accent); stroke: var(--accent); } .branches-no { fill: var(--bg); stroke: var(--fg); } .branches-done { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <path class="branches-yes" d="M104 9 L109 18 L99 18 z"/>
  <text class="fig-note" x="114" y="18" text-anchor="start">Yes</text>
  <rect class="branches-no" x="162" y="10" width="8" height="8"/>
  <text class="fig-note" x="176" y="18" text-anchor="start">No</text>
  <line class="fig-line" x1="150" y1="54" x2="52" y2="94"/>
  <line class="fig-line" x1="150" y1="54" x2="150" y2="94"/>
  <line class="fig-line" x1="150" y1="54" x2="248" y2="94"/>
  <rect class="fig-box" x="110" y="30" width="80" height="24" rx="3"/>
  <text class="fig-text" x="150" y="46" text-anchor="middle">Outlook</text>
  <rect class="fig-box" x="12" y="94" width="80" height="96" rx="3"/>
  <g data-count="5">
    <rect class="branches-no" x="34" y="104" width="8" height="8" data-item=""/>
    <rect class="branches-no" x="34" y="121" width="8" height="8" data-item=""/>
    <rect class="branches-no" x="34" y="138" width="8" height="8" data-item=""/>
    <path class="branches-yes" d="M38 154 L43 163 L33 163 z" data-item=""/>
    <path class="branches-yes" d="M38 171 L43 180 L33 180 z" data-item=""/>
  </g>
  <text class="fig-note" x="48" y="112" text-anchor="start">D1</text>
  <text class="fig-note" x="48" y="129" text-anchor="start">D2</text>
  <text class="fig-note" x="48" y="146" text-anchor="start">D8</text>
  <text class="fig-note" x="48" y="163" text-anchor="start">D9</text>
  <text class="fig-note" x="48" y="180" text-anchor="start">D11</text>
  <text class="fig-text" x="52" y="208" text-anchor="middle">H = 0.971</text>
  <text class="fig-note" x="52" y="224" text-anchor="middle">ask again</text>
  <rect class="branches-done" x="110" y="94" width="80" height="96" rx="3"/>
  <g data-count="4">
    <path class="branches-yes" d="M136 103 L141 112 L131 112 z" data-item=""/>
    <path class="branches-yes" d="M136 120 L141 129 L131 129 z" data-item=""/>
    <path class="branches-yes" d="M136 137 L141 146 L131 146 z" data-item=""/>
    <path class="branches-yes" d="M136 154 L141 163 L131 163 z" data-item=""/>
  </g>
  <text class="fig-text" x="146" y="112" text-anchor="start">D3</text>
  <text class="fig-text" x="146" y="129" text-anchor="start">D7</text>
  <text class="fig-text" x="146" y="146" text-anchor="start">D12</text>
  <text class="fig-text" x="146" y="163" text-anchor="start">D13</text>
  <text class="fig-text" x="150" y="208" text-anchor="middle">H = 0</text>
  <text class="fig-text" x="150" y="224" text-anchor="middle">leaf: Yes</text>
  <rect class="fig-box" x="208" y="94" width="80" height="96" rx="3"/>
  <g data-count="5">
    <path class="branches-yes" d="M234 103 L239 112 L229 112 z" data-item=""/>
    <path class="branches-yes" d="M234 120 L239 129 L229 129 z" data-item=""/>
    <rect class="branches-no" x="230" y="138" width="8" height="8" data-item=""/>
    <path class="branches-yes" d="M234 154 L239 163 L229 163 z" data-item=""/>
    <rect class="branches-no" x="230" y="172" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="244" y="112" text-anchor="start">D4</text>
  <text class="fig-note" x="244" y="129" text-anchor="start">D5</text>
  <text class="fig-note" x="244" y="146" text-anchor="start">D6</text>
  <text class="fig-note" x="244" y="163" text-anchor="start">D10</text>
  <text class="fig-note" x="244" y="180" text-anchor="start">D14</text>
  <text class="fig-text" x="248" y="208" text-anchor="middle">H = 0.971</text>
  <text class="fig-note" x="248" y="224" text-anchor="middle">ask again</text>
  <text class="fig-note" x="88" y="72" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="90" text-anchor="start">Overcast</text>
  <text class="fig-note" x="216" y="68" text-anchor="start">Rain</text>
</svg>
```

```html figure=second
<svg viewBox="0 0 300 236" role="img" aria-label="Gains inside two branches, on one scale. Sunny rows: Humidity 0.971, Temperature 0.571, Wind 0.020. Rain rows: Wind 0.971, Temperature 0.020, Humidity 0.020.">
  <style>.second-top { fill: var(--accent); } .second-part { fill: var(--muted); }</style>
  <text class="fig-text" x="10" y="18" text-anchor="start">Sunny rows: gain</text>
  <text class="fig-text" x="88" y="44" text-anchor="end">Humidity</text>
  <rect class="second-top" x="96" y="30" width="150" height="20" data-value="0.9710" data-dim="w"/>
  <text class="fig-text" x="254" y="44" text-anchor="start">0.971</text>
  <text class="fig-note" x="88" y="72" text-anchor="end">Temperature</text>
  <rect class="second-part" x="96" y="58" width="88.2" height="20" data-value="0.5710" data-dim="w"/>
  <text class="fig-note" x="192.2" y="72" text-anchor="start">0.571</text>
  <text class="fig-note" x="88" y="100" text-anchor="end">Wind</text>
  <rect class="second-part" x="96" y="86" width="3.1" height="20" data-value="0.0200" data-dim="w"/>
  <text class="fig-note" x="107.1" y="100" text-anchor="start">0.020</text>
  <line class="fig-line" x1="96" y1="26" x2="96" y2="110"/>
  <text class="fig-text" x="10" y="134" text-anchor="start">Rain rows: gain</text>
  <text class="fig-text" x="88" y="160" text-anchor="end">Wind</text>
  <rect class="second-top" x="96" y="146" width="150" height="20" data-value="0.9710" data-dim="w"/>
  <text class="fig-text" x="254" y="160" text-anchor="start">0.971</text>
  <text class="fig-note" x="88" y="188" text-anchor="end">Temperature</text>
  <rect class="second-part" x="96" y="174" width="3.1" height="20" data-value="0.0200" data-dim="w"/>
  <text class="fig-note" x="107.1" y="188" text-anchor="start">0.020</text>
  <text class="fig-note" x="88" y="216" text-anchor="end">Humidity</text>
  <rect class="second-part" x="96" y="202" width="3.1" height="20" data-value="0.0200" data-dim="w"/>
  <text class="fig-note" x="107.1" y="216" text-anchor="start">0.020</text>
  <line class="fig-line" x1="96" y1="142" x2="96" y2="226"/>
</svg>
```

```html figure=finished
<svg viewBox="0 0 300 230" role="img" aria-label="The finished tennis tree. Sunny, then Humidity: High is No, days D1, D2, D8; Normal is Yes, D9, D11. Overcast is Yes, D3, D7, D12, D13. Rain, then Wind: Strong is No, D6, D14; Weak is Yes, D4, D5, D10.">
  <style>.finished-leaf { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="34" x2="64" y2="76"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="76"/>
  <line class="fig-line" x1="150" y1="34" x2="236" y2="76"/>
  <line class="fig-line" x1="64" y1="100" x2="36" y2="150"/>
  <line class="fig-line" x1="64" y1="100" x2="93" y2="150"/>
  <line class="fig-line" x1="236" y1="100" x2="207" y2="150"/>
  <line class="fig-line" x1="236" y1="100" x2="264" y2="150"/>
  <rect class="fig-box" x="114" y="10" width="72" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">Outlook</text>
  <rect class="fig-box" x="28" y="76" width="72" height="24" rx="3"/>
  <text class="fig-text" x="64" y="92" text-anchor="middle">Humidity</text>
  <rect class="fig-box" x="211" y="76" width="50" height="24" rx="3"/>
  <text class="fig-text" x="236" y="92" text-anchor="middle">Wind</text>
  <rect class="finished-leaf" x="130" y="76" width="40" height="24" rx="12"/>
  <text class="fig-text" x="150" y="92" text-anchor="middle">Yes</text>
  <text class="fig-note" x="150" y="116" text-anchor="middle">D3</text>
  <text class="fig-note" x="150" y="131" text-anchor="middle">D7</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">D12</text>
  <text class="fig-note" x="150" y="161" text-anchor="middle">D13</text>
  <rect class="fig-box" x="16" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="36" y="166" text-anchor="middle">No</text>
  <text class="fig-note" x="36" y="190" text-anchor="middle">D1</text>
  <text class="fig-note" x="36" y="205" text-anchor="middle">D2</text>
  <text class="fig-note" x="36" y="220" text-anchor="middle">D8</text>
  <rect class="finished-leaf" x="73" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="93" y="166" text-anchor="middle">Yes</text>
  <text class="fig-note" x="93" y="190" text-anchor="middle">D9</text>
  <text class="fig-note" x="93" y="205" text-anchor="middle">D11</text>
  <rect class="fig-box" x="187" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="207" y="166" text-anchor="middle">No</text>
  <text class="fig-note" x="207" y="190" text-anchor="middle">D6</text>
  <text class="fig-note" x="207" y="205" text-anchor="middle">D14</text>
  <rect class="finished-leaf" x="244" y="150" width="40" height="24" rx="12"/>
  <text class="fig-text" x="264" y="166" text-anchor="middle">Yes</text>
  <text class="fig-note" x="264" y="190" text-anchor="middle">D4</text>
  <text class="fig-note" x="264" y="205" text-anchor="middle">D5</text>
  <text class="fig-note" x="264" y="220" text-anchor="middle">D10</text>
  <text class="fig-note" x="96" y="56" text-anchor="end">Sunny</text>
  <text class="fig-note" x="154" y="73" text-anchor="start">Overcast</text>
  <text class="fig-note" x="204" y="56" text-anchor="start">Rain</text>
  <text class="fig-note" x="42" y="128" text-anchor="end">High</text>
  <text class="fig-note" x="84" y="122" text-anchor="start">Normal</text>
  <text class="fig-note" x="214" y="128" text-anchor="end">Strong</text>
  <text class="fig-note" x="256" y="128" text-anchor="start">Weak</text>
</svg>
```

```html figure=students
<svg viewBox="0 0 300 190" role="img" aria-label="Tree of depth 1 for 15 students. Preparation time Low: 1 Excellent and 5 Poor, leaf Poor, entropy 0.650. Medium: 5 Good, leaf Good. High: 4 Excellent, leaf Excellent.">
  <style>.students-yes { fill: var(--accent); stroke: var(--accent); } .students-no { fill: var(--bg); stroke: var(--fg); } .students-dia { fill: var(--muted); stroke: var(--muted); } .students-leaf { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <line class="fig-line" x1="150" y1="34" x2="56" y2="78"/>
  <line class="fig-line" x1="150" y1="34" x2="150" y2="78"/>
  <line class="fig-line" x1="150" y1="34" x2="244" y2="78"/>
  <rect class="fig-box" x="86" y="10" width="128" height="24" rx="3"/>
  <text class="fig-text" x="150" y="26" text-anchor="middle">Preparation time</text>
  <rect class="students-leaf" x="16" y="78" width="80" height="24" rx="12"/>
  <text class="fig-text" x="56" y="94" text-anchor="middle">Poor</text>
  <g data-count="6">
    <path class="students-yes" d="M42 113 L47 122 L37 122 z" data-item=""/>
    <path class="students-dia" d="M56 112.5 L61.5 118 L56 123.5 L50.5 118 z" data-item=""/>
    <path class="students-dia" d="M70 112.5 L75.5 118 L70 123.5 L64.5 118 z" data-item=""/>
    <path class="students-dia" d="M42 127.5 L47.5 133 L42 138.5 L36.5 133 z" data-item=""/>
    <path class="students-dia" d="M56 127.5 L61.5 133 L56 138.5 L50.5 133 z" data-item=""/>
    <path class="students-dia" d="M70 127.5 L75.5 133 L70 138.5 L64.5 133 z" data-item=""/>
  </g>
  <text class="fig-note" x="56" y="156" text-anchor="middle">H = 0.650</text>
  <rect class="students-leaf" x="110" y="78" width="80" height="24" rx="12"/>
  <text class="fig-text" x="150" y="94" text-anchor="middle">Good</text>
  <g data-count="5">
    <rect class="students-no" x="132" y="114" width="8" height="8" data-item=""/>
    <rect class="students-no" x="146" y="114" width="8" height="8" data-item=""/>
    <rect class="students-no" x="160" y="114" width="8" height="8" data-item=""/>
    <rect class="students-no" x="132" y="129" width="8" height="8" data-item=""/>
    <rect class="students-no" x="146" y="129" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-note" x="150" y="156" text-anchor="middle">H = 0</text>
  <rect class="students-leaf" x="204" y="78" width="80" height="24" rx="12"/>
  <text class="fig-text" x="244" y="94" text-anchor="middle">Excellent</text>
  <g data-count="4">
    <path class="students-yes" d="M230 113 L235 122 L225 122 z" data-item=""/>
    <path class="students-yes" d="M244 113 L249 122 L239 122 z" data-item=""/>
    <path class="students-yes" d="M258 113 L263 122 L253 122 z" data-item=""/>
    <path class="students-yes" d="M230 128 L235 137 L225 137 z" data-item=""/>
  </g>
  <text class="fig-note" x="244" y="156" text-anchor="middle">H = 0</text>
  <text class="fig-note" x="92" y="58" text-anchor="end">Low</text>
  <text class="fig-note" x="154" y="72" text-anchor="start">Medium</text>
  <text class="fig-note" x="210" y="58" text-anchor="start">High</text>
  <path class="students-yes" d="M22 171 L27 180 L17 180 z"/>
  <text class="fig-note" x="32" y="180" text-anchor="start">Excellent</text>
  <rect class="students-no" x="122" y="172" width="8" height="8"/>
  <text class="fig-note" x="136" y="180" text-anchor="start">Good</text>
  <path class="students-dia" d="M206 170.5 L211.5 176 L206 181.5 L200.5 176 z"/>
  <text class="fig-note" x="216" y="180" text-anchor="start">Poor</text>
</svg>
```

```html figure=young
<svg viewBox="0 0 300 182" role="img" aria-label="The four Young rows split two ways. Income: Low is row 1, did not buy; Medium is rows 3 and 8, bought; High is row 5, bought. All pure. Occupation: Student is row 1, did not buy, and row 3, bought, entropy 1; Professional is rows 5 and 8, bought.">
  <style>.young-yes { fill: var(--accent); stroke: var(--accent); } .young-no { fill: var(--bg); stroke: var(--fg); } .young-pure { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <path class="young-yes" d="M96 9 L101 18 L91 18 z"/>
  <text class="fig-note" x="106" y="18" text-anchor="start">bought</text>
  <rect class="young-no" x="166" y="10" width="8" height="8"/>
  <text class="fig-note" x="180" y="18" text-anchor="start">did not</text>
  <line class="fig-line" x1="76" y1="58" x2="28" y2="92"/>
  <line class="fig-line" x1="76" y1="58" x2="76" y2="92"/>
  <line class="fig-line" x1="76" y1="58" x2="124" y2="92"/>
  <rect class="fig-box" x="44.9" y="34" width="62.2" height="24" rx="3"/>
  <text class="fig-text" x="76" y="50" text-anchor="middle">Income?</text>
  <text class="fig-note" x="28" y="106" text-anchor="middle">Low</text>
  <rect class="young-pure" x="8" y="114" width="40" height="40" rx="3"/>
  <g data-count="1">
    <rect class="young-no" x="17" y="130" width="8" height="8" data-item=""/>
  </g>
  <text class="fig-text" x="31" y="138" text-anchor="start">1</text>
  <text class="fig-text" x="28" y="172" text-anchor="middle">H = 0</text>
  <text class="fig-note" x="76" y="106" text-anchor="middle">Medium</text>
  <rect class="young-pure" x="56" y="114" width="40" height="40" rx="3"/>
  <g data-count="2">
    <path class="young-yes" d="M69 121 L74 130 L64 130 z" data-item=""/>
    <path class="young-yes" d="M69 138 L74 147 L64 147 z" data-item=""/>
  </g>
  <text class="fig-text" x="79" y="130" text-anchor="start">3</text>
  <text class="fig-text" x="79" y="147" text-anchor="start">8</text>
  <text class="fig-text" x="76" y="172" text-anchor="middle">H = 0</text>
  <text class="fig-note" x="124" y="106" text-anchor="middle">High</text>
  <rect class="young-pure" x="104" y="114" width="40" height="40" rx="3"/>
  <g data-count="1">
    <path class="young-yes" d="M117 129 L122 138 L112 138 z" data-item=""/>
  </g>
  <text class="fig-text" x="127" y="138" text-anchor="start">5</text>
  <text class="fig-text" x="124" y="172" text-anchor="middle">H = 0</text>
  <line class="fig-line" x1="217" y1="58" x2="180" y2="92"/>
  <line class="fig-line" x1="217" y1="58" x2="253" y2="92"/>
  <rect class="fig-box" x="172.7" y="34" width="88.6" height="24" rx="3"/>
  <text class="fig-text" x="217" y="50" text-anchor="middle">Occupation?</text>
  <text class="fig-note" x="180" y="106" text-anchor="middle">Student</text>
  <rect class="fig-box" x="160" y="114" width="40" height="40" rx="3"/>
  <g data-count="2">
    <rect class="young-no" x="169" y="122" width="8" height="8" data-item=""/>
    <path class="young-yes" d="M173 138 L178 147 L168 147 z" data-item=""/>
  </g>
  <text class="fig-text" x="183" y="130" text-anchor="start">1</text>
  <text class="fig-text" x="183" y="147" text-anchor="start">3</text>
  <text class="fig-text" x="180" y="172" text-anchor="middle">H = 1</text>
  <text class="fig-note" x="253" y="106" text-anchor="middle">Professional</text>
  <rect class="young-pure" x="233" y="114" width="40" height="40" rx="3"/>
  <g data-count="2">
    <path class="young-yes" d="M246 121 L251 130 L241 130 z" data-item=""/>
    <path class="young-yes" d="M246 138 L251 147 L241 147 z" data-item=""/>
  </g>
  <text class="fig-text" x="256" y="130" text-anchor="start">5</text>
  <text class="fig-text" x="256" y="147" text-anchor="start">8</text>
  <text class="fig-text" x="253" y="172" text-anchor="middle">H = 0</text>
</svg>
```
