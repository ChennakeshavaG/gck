# Facts for "Growing the whole tree with ID3"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Log base 2 throughout.

## Links (full addresses, use each once or more)
- root, leaf, branch, depth, pure node, majority rule at a leaf, greedy growing, tree fitted too exactly, the tennis tree shown finished (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy of one group, more than two classes, the Java `entropy` method (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- weighted entropy, measuring again on the rows of one branch only (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/
- information gain, Hunt's algorithm and ID3, the root of the tennis tree worked out, the Java `gain` method (post before, same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/
- gradient descent stopped by a threshold: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/

Named in words, no link:
- judging a tree on new rows; two columns that only help together: next post of this week
- number columns, limits chosen in practice, cutting back a grown tree: week 8

## What problem this solves
- known so far: gain picks one question, the root (post before). 14 days of tennis: Outlook, gain 0.247. then Humidity 0.152, Wind 0.048, Temperature 0.029
- missing: one question leaves two groups mixed. how the rest of the tree is found, and when to stop
- answer: the same calculation again, in each mixed branch, on that branch's rows only
- also here: a table with three classes, and the working for a single branch

## After the root. Figure `branches`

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

- counts written (Yes, No)
- Overcast: D3, D7, D12, D13. (4, 0), entropy 0, pure. leaf Yes. whatever the other columns say. finished
- Sunny: D1, D2, D8, D9, D11. (2, 3), 0.971. mixed
- Rain: D4, D5, D6, D10, D14. (3, 2), 0.971. mixed
- figure `branches`: 14 days sorted into the three branches. filled triangle = Yes, empty square = No. entropy under each
- question: can the subset idea be said again? 14 rows at the root. each row goes down one branch. at the Sunny branch only 5 rows are left. they are now a small table of their own: its own entropy, its own counts, its own gains. the other 9 rows play no part there
- so weights are out of 5, not out of 14. using 14 here = the most common slip
- Outlook is not a candidate any more: all 5 rows say Sunny, one group, gain 0
- order of the branches does not matter: Sunny first or Rain first, same tree

## The Sunny rows. Figure `second` (both branches in one figure, placed after the Rain part, or after asking the reader)

| Day | Temperature, Humidity, Wind | Played? |
| --- | --- | --- |
| D1 | Hot, High, Weak | No |
| D2 | Hot, High, Strong | No |
| D8 | Mild, High, Weak | No |
| D9 | Cool, Normal, Weak | Yes |
| D11 | Mild, Normal, Strong | Yes |

- working in four steps, same at every node: 1. entropy of the node. 2. table of counts. 3. entropy of each group. 4. weighted entropy, then gain

Step 1:

$$
\begin{aligned}
H(2, 3) &= -\tfrac25 \log_2 \tfrac25 - \tfrac35 \log_2 \tfrac35 \\
        &= 0.529 + 0.442 = 0.971
\end{aligned}
$$

- ask the reader before the counts: read down the five rows. which column separates Yes from No? (Humidity)

Steps 2 and 3:

| Column: value | Yes, No | Entropy |
| --- | --- | --- |
| Humidity: High | (0, 3) | 0 |
| Humidity: Normal | (2, 0) | 0 |
| Temperature: Hot | (0, 2) | 0 |
| Temperature: Mild | (1, 1) | 1 |
| Temperature: Cool | (1, 0) | 0 |
| Wind: Weak | (1, 2) | 0.918 |
| Wind: Strong | (1, 1) | 1 |

- check: the groups of one column add back to (2, 3)

Step 4:

$$
\begin{aligned}
\text{Humidity: } & \tfrac35 \times 0 + \tfrac25 \times 0 = 0 \\
\text{gain } & 0.971 - 0 = 0.971
\end{aligned}
$$

$$
\begin{aligned}
\text{Temperature: } & \tfrac25 \times 0 + \tfrac25 \times 1 + \tfrac15 \times 0 \\
  &= 0.4 \\
\text{gain } & 0.971 - 0.4 = 0.571
\end{aligned}
$$

$$
\begin{aligned}
\text{Wind: } & \tfrac35 \times 0.918 + \tfrac25 \times 1 \\
  &= 0.951 \\
\text{gain } & 0.971 - 0.951 = 0.020
\end{aligned}
$$

- Humidity highest. 0.971 is the whole entropy of the node, the most any column could gain here, so nothing can beat it (another column could at most tie)
- High: D1, D2, D8, all No, leaf No. Normal: D9, D11, both Yes, leaf Yes. branch finished
- Humidity gained only 0.152 over all 14 days, 0.971 inside Sunny: a column's gain depends on which rows it is measured on

## The Rain rows. Reader does it first, then checks

| Day | Temperature, Humidity, Wind | Played? |
| --- | --- | --- |
| D4 | Mild, High, Weak | Yes |
| D5 | Cool, Normal, Weak | Yes |
| D6 | Cool, Normal, Strong | No |
| D10 | Mild, Normal, Weak | Yes |
| D14 | Mild, High, Strong | No |

- $H(3, 2) = 0.971$, same as (2, 3)

| Column: value | Yes, No | Entropy |
| --- | --- | --- |
| Wind: Weak | (3, 0) | 0 |
| Wind: Strong | (0, 2) | 0 |
| Temperature: Mild | (2, 1) | 0.918 |
| Temperature: Cool | (1, 1) | 1 |
| Humidity: High | (1, 1) | 1 |
| Humidity: Normal | (2, 1) | 0.918 |

| Column | Weighted entropy | Gain |
| --- | --- | --- |
| Wind | 0 | 0.971 |
| Temperature | $\tfrac35 \times 0.918 + \tfrac25 \times 1 = 0.951$ | 0.020 |
| Humidity | $\tfrac25 \times 1 + \tfrac35 \times 0.918 = 0.951$ | 0.020 |

(table cells too wide for a phone if the sums stay in: give the sums in the text, only results in the table)

- Wind. Strong: D6, D14, both No. Weak: D4, D5, D10, all Yes. finished
- some printed trees of this example have the two Wind leaves swapped. check against the rows: D6 has Strong wind and is No
- Wind: gain 0.020 under Sunny, 0.971 under Rain. so each branch must choose for itself
- no rainy day is Hot: Temperature has only two groups here
- figure `second`: gains inside the two branches, one scale. different winner in each

## The finished tree. Figure `finished`
- 5 leaves, depth 2, all pure, 14 of 14 training days right
- Temperature never asked. it never had the highest gain at any node
- days in each leaf: D1, D2, D8 No. D9, D11 Yes. D3, D7, D12, D13 Yes. D6, D14 No. D4, D5, D10 Yes. adds to 14
- a column of categories, one branch per value: at most once on one path, since below it all rows have the same value and its gain is 0. two different branches may ask the same column, or different ones
- condition: number columns, and trees that always split in two, may ask the same column again further down (week 8)
- gain is greedy (link): no promise that this is the smallest tree

## The algorithm
- **ID3** as steps. input: rows, columns not yet asked on this path
  1. all rows of one class: leaf with that class. stop
  2. no columns left: leaf with the most common class of the rows. stop
  3. otherwise: gain of every column left. highest gain = the question at this node
  4. one branch for each value the column can have, with the rows that have it
  5. a branch with no rows: leaf with the most common class of the rows at this node (the parent)
  6. a branch with rows: same steps again, with those rows and one column fewer
- **recursive**: a procedure that calls itself on a smaller part of the job. always ends: each call has one column fewer
- a new tree for the root, a smaller tree for each branch: a branch is itself a tree

### The three stops, each with a case
- one class: Overcast, (4, 0)
- no columns left: two days with the same Outlook, Temperature, Humidity and Wind, one Yes and one No. nothing left to tell them apart. **majority voting**: the leaf takes the most common class of its rows. (2, 1) gives Yes. a tie, (1, 1), gives either: say which rule breaks it, for example the parent's majority
- no rows: suppose Temperature were asked in the Rain branch. Hot is a possible value, but none of the 5 rainy days is hot. a new hot rainy day still needs an answer: majority of the 5 Rain rows, (3, 2), so Yes
- fully grown, no limits: 100 percent of training rows right, provided no two rows have the same features and different classes

### In Java. Copy exactly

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

- a row: a map from column name to value. `columns`: each column's name, with all its possible values. `indent`: spaces at the start of the line, two more per level
- four small helpers, not shown: `pure` (all rows one class?), `common` (most common class), `best` (column with the highest gain, from the `gain` method of the post before), `where` (rows with that value)
- the first `if` holds two of the stops. `part.isEmpty()` is the third
- run on the 14 days it prints (plain text block):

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
- question: go on until every leaf is pure? in this small example yes. on real data often not possible, and when possible usually not wanted: the tree follows single rows, noise included, and does badly on new ones: overfitting (link)
- question: is a limit set on the number of levels? yes, usual. limits set before growing:
  - largest depth, for example 2 or 4, from a person who knows the field or from trying several on rows kept aside
  - fewest rows in a leaf
  - smallest gain worth a question
- question: a leaf that is still mixed must still name a class? yes: majority voting. libraries do it by themselves
- same idea as gradient descent (link): stop when a step improves by less than a chosen threshold
- caution on the smallest gain: a column can gain almost nothing now and matter a lot after one more question (next post)
- how to choose limits, and cutting a tree back after growing: week 8

## Three classes. Figure `students`
- 15 students. target: performance, Excellent, Good or Poor. three columns, all categories. which column is the root?

| Row | Preparation, attendance, extracurricular | Performance |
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

- preparation = time spent preparing. extracurricular = takes part in activities outside lessons
- same method, one more term in each entropy. log base stays 2
- step 1, the node: (5, 5, 5). three equal shares, so $H = \log_2 3 = 1.585$. above 1 is right with three classes (link entropy post)
- counts written (Excellent, Good, Poor). ask the reader to fill the Preparation rows first

| Column: value | Counts | Entropy |
| --- | --- | --- |
| Preparation: Low | (1, 0, 5) | 0.650 |
| Preparation: Medium | (0, 5, 0) | 0 |
| Preparation: High | (4, 0, 0) | 0 |
| Attendance: High | (4, 2, 0) | 0.918 |
| Attendance: Medium | (1, 3, 2) | 1.459 |
| Attendance: Low | (0, 0, 3) | 0 |
| Extracurricular: Yes | (4, 3, 2) | 1.530 |
| Extracurricular: No | (1, 2, 3) | 1.459 |

- a class with count 0 adds nothing to the sum
- one worked in full:

$$
\begin{aligned}
H(1, 3, 2) &= -\tfrac16 \log_2 \tfrac16 - \tfrac36 \log_2 \tfrac36 \\
  &\quad - \tfrac26 \log_2 \tfrac26 \\
  &= 0.431 + 0.5 + 0.528 = 1.459
\end{aligned}
$$

- $H(1, 0, 5) = 0.431 + 0.219 = 0.650$

$$
\begin{aligned}
\text{Preparation: } & \tfrac{6}{15} \times 0.650 = 0.260 \\
\text{Attendance: } & \tfrac{6}{15} \times 0.918 + \tfrac{6}{15} \times 1.459 \\
  &= 0.951 \\
\text{Extracurricular: } & \tfrac{9}{15} \times 1.530 + \tfrac{6}{15} \times 1.459 \\
  &= 1.502
\end{aligned}
$$

(pure groups left out of the sums: each adds 0)

| Column | Weighted entropy | Gain |
| --- | --- | --- |
| Preparation | 0.260 | 1.325 |
| Attendance | 0.951 | 0.634 |
| Extracurricular | 1.502 | 0.083 |

- root: preparation time. gain above 1 is possible here: with three classes the limit is 1.585
- tree stopped at depth 1: a leaf in each branch, by majority. Low: Poor (5 of 6). Medium: Good (5 of 5). High: Excellent (4 of 4). 14 of 15 right, wrong on row 1
- grown further: only Low is mixed. Attendance on its 6 rows: High (1, 0, 0), Medium (0, 0, 2), Low (0, 0, 3), all pure, gain 0.650. then 15 of 15
- figure `students`: tree of depth 1, the 15 students under their leaves. filled triangle Excellent, empty square Good, grey diamond Poor
- rounding: keep one more decimal while working than the answer needs. to four decimals here: 1.5850, 0.6500, 0.2600, 1.3250

## Working on one branch only. Figure `young`
- 8 customers. did they buy?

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

- counts (Yes, No)
- question 1: entropy of the class over the whole table?

$$
\begin{aligned}
H(5, 3) &= -\tfrac58 \log_2 \tfrac58 - \tfrac38 \log_2 \tfrac38 \\
        &= 0.424 + 0.531 = 0.954
\end{aligned}
$$

(exact 0.9544; the rounded parts add to 0.955)

- question 2: suppose age group is the root. entropy of the Young branch? pure? which column next, for pure leaves?
  - Young: rows 1, 3, 5, 8. (3, 1). $H = 0.311 + 0.5 = 0.811$. not 0, so not pure. slip: missing the last row, 8
  - Income on these 4 rows: Low row 1 No. Medium rows 3, 8 Yes. High row 5 Yes. every group pure
  - Occupation: Student rows 1, 3, one No one Yes, entropy 1. Professional rows 5, 8 Yes
  - so Income. gain 0.811, all of it. Occupation gains 0.311
  - Medium and High both say Yes, so they may be joined into one branch: Low No, otherwise Yes. not needed for purity
- figure `young`: the four Young rows split by Income and by Occupation. number = row
- question 3: over the whole table, without working out gains, does Income or Occupation separate the classes better? argue from the groups
  - Income: Low rows 1, 4, 6 all No. Medium rows 3, 7, 8 all Yes. High rows 2, 5 all Yes. all pure
  - Occupation: Student (1, 1), Professional (3, 1), Retired (1, 1). all mixed
  - so Income. reason enough: pure groups have entropy 0, so the weighted entropy is 0, the lowest there is
  - for checking: gain of Income 0.954, of Occupation 0.049. age group also 0.049
  - so gain would have put Income at the root, a tree of one question, 8 of 8 right. age group at the root was a choice made by the question, not by ID3
- question 4: new customer, Young, Low, Professional. class by majority vote of the Young rows only?
  - Young (3, 1): Yes, 3 votes to 1
  - the tree grown further, with Income below Young, says No: income is Low
  - two methods, two answers. use the one that is named: a vote in the Young group uses nothing but age

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $H(2, 3)$ | "H of two, three": entropy of a group with 2 Yes and 3 No |
| $H(1, 3, 2)$ | "H of one, three, two": entropy of a group with three classes, counts in a fixed order |
| $\log_2 3$ | "log base two of three": 1.585, entropy of three equal classes |

## Remember
- after the root: each mixed branch is a small table of its own. new entropy, new counts, new gains
- weights are out of the rows at that node
- stop: one class, no columns left (majority), no rows (parent's majority). in practice also a limit on depth, rows or gain
- tennis: Outlook, then Humidity under Sunny, Wind under Rain. Temperature never
- three classes: same steps, entropy up to 1.585

## Test yourself (answers in the closed aside)
1. Nine objects, target Allow or Reject. grow the whole tree with ID3. (table goes with the question)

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

   Answer: counts (Allow, Reject), $H(4, 5) = 0.991$. gains: Shape 0.324 (Round (0, 2), Square (3, 1), Oval (1, 2), weighted 0.667), Size 0.229 (Small (1, 4), Big (3, 1), weighted 0.762), Colour 0.186 (Green (1, 3), Black (1, 0), Brown (2, 2), weighted 0.805). root Shape. Round: Reject. Square, entropy 0.811: Size gains 0.811, Colour 0.311, so Size: Big Allow, Small Reject. Oval, entropy 0.918: Colour gains 0.918, Size 0.252, so Colour: Green Reject, Brown Allow
2. In that tree, no Oval row is Black. what does ID3 put in the Black branch under Oval? Answer: no rows, so the majority of the Oval rows, (1, 2): Reject
3. Nine rows, (4, 5). column a1: T (3, 1), F (1, 4). column a2: T (2, 3), F (2, 2). entropy, both gains, the better column? Answer: 0.991. a1: weighted 0.762, gain 0.229. a2: weighted 0.984, gain 0.007. a1
4. Someone working on the Sunny rows writes the weights of Wind as 3/14 and 2/14. what is wrong? Answer: only 5 rows reach this node, so 3/5 and 2/5
5. All columns used on a path, leaf holds 4 Yes and 2 No. what does the leaf say, and how many training rows does it get wrong? Answer: Yes, majority. 2 wrong
6. From the entropy post: highest entropy possible with two classes, and with three? Answer: 1, and 1.585
7. Draw the finished tennis tree from memory, with the days in each leaf. Answer: Sunny, Humidity: High No (D1, D2, D8), Normal Yes (D9, D11). Overcast Yes (D3, D7, D12, D13). Rain, Wind: Strong No (D6, D14), Weak Yes (D4, D5, D10)

## Figures, once each
- `branches`: 14 days in three branches, entropy under each. `second`: gains in the Sunny and the Rain branch, one scale. `finished`: whole tree with the days in each leaf. `students`: tree of depth 1, three classes; caption should say which mark is which class is written under the tree. `young`: four Young rows, split by Income and by Occupation
