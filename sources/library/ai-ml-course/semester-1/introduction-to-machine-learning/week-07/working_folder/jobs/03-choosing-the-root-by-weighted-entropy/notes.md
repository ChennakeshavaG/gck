# Facts for "Choosing the first question by weighted entropy"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Log base 2 throughout.

## Links (full addresses, use each once or more)
- root, leaf, branch, depth, pure node, majority rule at a leaf, greedy growing, tree fitted too exactly (two posts before, same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy of one group, its formula, its curve, the Java `entropy` method (post before, same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- weighted average of rates, weights = group sizes, same idea: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- correlated: two quantities that change together: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/

Later, not on the site yet, so named in words with no link:
- information gain, the same comparison written as a drop in entropy: next post of this week
- a whole tree grown on 14 rows, and the full list of stopping rules: later post of this week
- number columns such as income, and columns with a different value in every row: week 8

## What problem this solves
- known so far: entropy scores one group of rows (link). 0 = pure, 1 = even mix of two classes. low is good
- a question makes several groups, so several entropies. needed: one number per question, so that questions can be compared
- that number: **weighted entropy**. question with the lowest one goes at the root
- done here in full, by hand, on four rows and five columns

## The data: four days
- target: did a person enjoy their sport that day, Yes or No. five columns, all categories

| Row | Sky, AirTemp, Humidity, Wind, Forecast | Enjoyed? |
| --- | --- | --- |
| 1 | Sunny, Warm, Normal, Strong, Same | Yes |
| 2 | Sunny, Warm, High, Strong, Same | Yes |
| 3 | Rainy, Cold, High, Strong, Change | No |
| 4 | Sunny, Warm, High, Strong, Change | Yes |

- Forecast: whether the weather is expected to stay the same or change
- counts written (Yes, No). all four rows: (3, 1). same thing as $[3+, 1-]$ in the post before. $H(3, 1)$ = entropy of that group

### Is a question needed at all?
- entropy of the class column, before any question:

$$
\begin{aligned}
H(3, 1) &= -\tfrac34 \log_2 \tfrac34 - \tfrac14 \log_2 \tfrac14 \\
        &= 0.311 + 0.5 \\
        &= 0.811
\end{aligned}
$$

- 0.811: far from 0, so the classes are mixed. answering Yes for every day would be wrong on row 3. so: look at the columns
- question: why work out this number first?
  - it tells whether a tree is needed. all rows Yes: entropy 0, one leaf, nothing to learn
  - it is the mark to measure against: a question is useful only if it brings the number below 0.811. next post builds on this

## Split and measure: Humidity. Figure `humidity`
- to **split** on a column: sort the rows into groups, one group per value of the column. each row lands in exactly one group
- ask the reader before the figure: sort the four rows by Humidity. how many Yes and No in each group?
- Normal: row 1. counts (1, 0). pure, $H = 0$
- High: rows 2, 3, 4. counts (2, 1). mixed:

$$
\begin{aligned}
H(2, 1) &= -\tfrac23 \log_2 \tfrac23 - \tfrac13 \log_2 \tfrac13 \\
        &= 0.390 + 0.528 \\
        &= 0.918
\end{aligned}
$$

- join them: each group's entropy times the group's share of the rows, then add:

$$
\begin{aligned}
&\tfrac14 \times H(1, 0) + \tfrac34 \times H(2, 1) \\
&= \tfrac14 \times 0 + \tfrac34 \times 0.918 \\
&= 0.689
\end{aligned}
$$

- figure `humidity`: the four rows sorted into two groups. number = row. filled triangle = enjoyed, empty square = did not. entropy and size under each group

### The rule

$$
H(S \mid A) = \sum_{v} \frac{|S_v|}{|S|} \, H(S_v)
$$

- $S$ = rows being split. $A$ = the column (attribute). $v$ = one of its values. $S_v$ = rows of $S$ with that value. $|S|$ = how many rows
- $\frac{|S_v|}{|S|}$ = share of the rows in that group. shares add to 1
- $H(S \mid A)$ said "the entropy of S given A". also called conditional entropy. some notes write H(Humidity) for it: not the entropy of the Humidity column itself, but of the class once Humidity is known
- steps: 1. sort rows by the column's values. 2. count the classes in each group. 3. entropy of each group. 4. multiply by the group's share. 5. add
- condition: a column of categories, one group per value. a number column needs a cut-off first: week 8
- shortcut: a pure group always adds 0, whatever its size. no calculation needed

### Why the weights. Figure `weights`
- a group may be pure, but pure on how many rows? one pure row out of four should count for little
- plain mean of the two entropies: $\frac{0 + 0.918}{2} = 0.459$. looks better than it is: treats 1 row and 3 rows alike
- weighted: 0.689. nearer to 0.918, because most rows are in the mixed group
- sharper case, 100 rows, (51, 49). question splits off one pure Yes row, leaves (50, 49). plain mean 0.500. weighted 0.990. the question did almost nothing, and only the weighted number says so
- same idea as a weighted average of rates (link)
- figure `weights`: each group a bar. width = share of the rows, height = its entropy. area = what it adds. dashed line = average height = weighted entropy. Normal has height 0, so only a thick line on the axis

## All five columns. Figure `scores`
- counts (Yes, No) in each group:

| Column | Groups | Weighted entropy |
| --- | --- | --- |
| Sky | Sunny (3, 0), Rainy (0, 1) | 0 |
| AirTemp | Warm (3, 0), Cold (0, 1) | 0 |
| Humidity | Normal (1, 0), High (2, 1) | 0.689 |
| Wind | Strong (3, 1) | 0.811 |
| Forecast | Same (2, 0), Change (1, 1) | 0.5 |

- Sky: both groups pure, $\frac34 \times 0 + \frac14 \times 0 = 0$. AirTemp the same counts, so also 0
- **homogeneous** split: every group pure. **heterogeneous** split: at least one group mixed. Sky homogeneous, Humidity heterogeneous
- question: what does a pure split mean in practice? once the value is known, the class is known with nothing left to work out: every warm day in the table was enjoyed
- Forecast: $\frac24 \times 0 + \frac24 \times 1 = 0.5$. Same: rows 1, 2, both Yes. Change: rows 3, 4, one each, so entropy 1
- Wind: Strong in all four rows, so one branch holding all of them: $\frac44 \times 0.811 = 0.811$. same as before the question. nothing learned
- ask before figure `scores`: which column is the worst first question, and why? Wind
- figure `scores`: five scores, lowest at the top. dashed line = 0.811, no question asked. only Wind reaches it
- question: is all this only to find the root? yes, for the root. then the same procedure in each branch finds the next question
- question: can the scores be put in ascending order and the smallest taken? yes, exactly the rule. 0 or closest to 0 goes first
- so root: Sky or AirTemp, both 0. two leaves: Sunny: Yes, Rainy: No. or Warm: Yes, Cold: No. depth 1. 4 of 4 rows right

### Limits of the number
- weighted entropy never goes above the entropy before the question. equal to it when every group has the same class shares as the whole, as with Wind. true for any column and any table
- 0 exactly when every group is pure
- two classes: between 0 and 1
- one single group can be more mixed than the whole: High has 0.918, the four rows had 0.811. only the weighted average cannot rise
- caution: a row number would also score 0 here, since each group holds one row. says nothing about a new day. low score on tiny groups is weak evidence. how this is handled: week 8

### In Java. Copy exactly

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

- uses the `entropy` method of the post before (link)
- one array per group, class counts inside. with `int[] normal = {1, 0};` and `int[] high = {2, 1};`, `weighted(normal, high)` returns 0.6887218755408672
- each group needs at least one row
- multiplies by size, divides once by the total at the end: same as multiplying by shares

## Two columns that say the same thing
- in these four rows Sunny always comes with Warm, Rainy always with Cold. same groups, so same score
- once one is known, the other adds nothing: a **redundant** attribute. one of the two can be dropped
- two equally good trees on these rows: Sky at the root, or AirTemp at the root. the rule cannot choose. either may be taken. a program takes, for example, the first it meets, or picks at random
- condition: redundant in these four rows only. a later day could be Rainy and Warm: then the two trees disagree. four rows are too few to be sure
- the two columns are correlated (link). strongly correlated is weaker than redundant: redundant here = one can be worked out exactly from the other
- use beyond prediction: a grown tree shows which columns it never asks. used in practice to choose columns and drop others (fewer columns = dimensionality reduction by feature selection)
- caution: never asked does not prove useless. with Sky at the root, AirTemp is never asked, though it is just as good

## When a branch stays mixed. Figure `branch`
- real tables seldom have a column that scores 0. to see what happens then: suppose Humidity were at the root (not the best choice here, only for practice)
- Normal: row 1, pure, leaf Yes. finished
- High: rows 2, 3, 4, counts (2, 1), entropy 0.918. mixed, so another question
- key step: from here on only these 3 rows count. row 1 went down the other branch. every count, share and entropy is worked out again on the 3 rows

| Row | Sky, AirTemp, Wind, Forecast | Enjoyed? |
| --- | --- | --- |
| 2 | Sunny, Warm, Strong, Same | Yes |
| 3 | Rainy, Cold, Strong, Change | No |
| 4 | Sunny, Warm, Strong, Change | Yes |

- ask the reader: which column now? work out Forecast before reading on
- Forecast: Same (1, 0), Change (1, 1): $\frac13 \times 0 + \frac23 \times 1 = 0.667$. was 0.5 on all four rows: scores change with the rows

| Column | Groups on the 3 rows | Weighted entropy |
| --- | --- | --- |
| Sky | Sunny (2, 0), Rainy (0, 1) | 0 |
| AirTemp | Warm (2, 0), Cold (0, 1) | 0 |
| Forecast | Same (1, 0), Change (1, 1) | 0.667 |
| Wind | Strong (2, 1) | 0.918 |

- Humidity not in the list: all 3 rows are High, so asking again gives one group and 0.918, no change
- compare with 0.918 now, the entropy of this node, not with 0.811
- Sky or AirTemp. with Sky: Sunny rows 2, 4, Yes. Rainy row 3, No. all leaves pure
- figure `branch`: rows moving down. 3 of the 4 reach the High branch, and Sky is asked of those 3 only
- result: also 4 of 4 rows right, but two questions deep and 3 leaves, against one question and 2 leaves with Sky first. why the lowest score goes first: tends to give smaller trees. not guaranteed, since the choice is greedy (link)
- if a group were still mixed: same again on its rows, and so on. this is how a tree grows

## When to stop
- short here. full list in a later post of this week
- a branch stops when:
  - its rows are all one class
  - or no column is left that separates its rows
  - or a limit set beforehand is reached, such as a depth of 2 or 4. from someone who knows the field, or a library setting
- stopped while still mixed: leaf takes the majority class of its rows (link: majority rule)
- growing until every leaf is pure is usually not wanted: the tree then follows the training rows too exactly and does badly on new ones, overfitting (links)

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $S$ | "S": the rows at the node being split |
| $A$ | "A": the column, or attribute, asked about |
| $v$ | "v": one value of that column |
| $S_v$ | "S v": the rows of $S$ whose value is $v$ |
| $\lvert S \rvert$ | "size of S": how many rows |
| $H(S_v)$ | "H of S v": entropy of that group |
| $H(S \mid A)$ | "H of S given A": weighted entropy after asking $A$ |
| $H(3, 1)$ | "H of three, one": entropy of a group with 3 Yes and 1 No |

## Remember
- split on a column, entropy of each group, times its share of the rows, add
- lowest weighted entropy = the question to ask. ties: either
- weights: a pure group of one row counts for little
- one value in all rows: no change, useless question
- mixed branch: same procedure again, on the rows of that branch only
- two columns that always make the same groups: one is redundant

## Test yourself (answers in the closed aside)
1. Ten rows, (7, 3), split into (4, 0) and (3, 3). weighted entropy? Answer: $0.4 \times 0 + 0.6 \times 1 = 0.6$
2. Ten loans, counts (default, no default) = (3, 7). Home owner: yes (0, 3), no (3, 4). Marital status, three branches: single (2, 3), divorced (1, 1), married (0, 3). which is the better first question? Answer: home owner $0.3 \times 0 + 0.7 \times 0.985 = 0.690$. marital: single adds $0.5 \times 0.971 = 0.485$, divorced $0.2 \times 1 = 0.2$, married 0, sum 0.685 (long formula: keep it in short pieces, too wide for a phone in one). marital status, by very little. both below $H(3, 7) = 0.881$
3. A column has the same value in every row of a node. its weighted entropy, without a calculation? Answer: the entropy of the node itself. one group, share 1
4. Ten rows, (5, 5). question A gives (5, 1) and (0, 4). question B gives (4, 1) and (1, 4). which one, and why? Answer: A: $0.6 \times 0.650 + 0.4 \times 0 = 0.390$. B: $0.722$. A, lower
5. Someone averages the entropies of the Humidity groups without weights and gets 0.459. what is wrong? Answer: 1 row and 3 rows counted alike. right value 0.689
6. From the post before: which is more mixed, (3, 1) or (2, 1)? and is it a contradiction that a branch of the Humidity split has a higher entropy than the root? Answer: (2, 1), 0.918 against 0.811. no: one group may rise, the weighted average, 0.689, does not
7. Draw from memory the split on Forecast: four rows, two groups, counts, entropies, shares, result. Answer: Same rows 1, 2, (2, 0), 0, share one half. Change rows 3, 4, (1, 1), 1, share one half. 0.5

## Figures, once each
- `humidity`: four rows sorted into two groups. caption should say the number is the row. `weights`: bars, width share, height entropy. `scores`: five columns, lowest first. `branch`: rows moving down a tree with Humidity first
