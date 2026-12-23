# Facts for "The Gini index and CART"

Fragments on purpose: facts only, no wording to reuse. Counts written (Yes, No); for the loans Yes = defaulted. Gains from unrounded values. Main path short: the reader knows entropy, weighting and gain already. Only the measure and the two-way rule are new.

## Links (full addresses, use each once or more)
- the ten loans, groupings of Marital Status, trying every cut, only class-change cuts matter, `bestCut` in Java: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/
- a tree perfect on its training rows, limits on growth: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/
- pruning, cost complexity pruning: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/
- leaf, root, node, pure: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy, its curve: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- weighting groups by size, `weighted` in Java: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/
- information gain, ID3, C4.5, CART named, tennis table: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/
- ID3 below the root, only the node's own rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/

## Another measure of mixture
- need: a number for how mixed a group is. entropy does it with a log. a second measure does it with squares only
- **Gini index** of a group: 1 minus the sum of the squared class shares

$$
\text{Gini} = 1 - \sum_{i=1}^{k} p_i^2
$$

- $p_i$: share of class $i$ in the group; $k$: number of classes; group has at least one row
- meaning: pick a row at random, put it back, pick again. Gini = chance that the two rows have different classes
- why: chance that both are class $i$ is $p_i \times p_i$; add over classes: chance of same class; 1 minus that: different
- loans, (3, 7):

$$
\begin{aligned}
&1 - \left(\tfrac{3}{10}\right)^2 - \left(\tfrac{7}{10}\right)^2 \\
&= 1 - 0.09 - 0.49 = 0.42
\end{aligned}
$$

- check by the meaning: Yes then No 0.3 x 0.7 = 0.21, No then Yes 0.21, total 0.42
- two classes only, $p$ = share of one class: Gini $= 2p(1-p)$
- pure group: 0. even two-class group: 0.5, the most for two classes. $k$ equal classes: $1 - \frac{1}{k}$, the most for $k$ classes; three: 0.667. always below 1
- three classes, (3, 2, 1): $1 - \frac{9 + 4 + 1}{36} = 0.611$
- a measure of impurity: low is good, as with entropy
- other name in use: Gini ratio. same thing. not the gain ratio (later this week, no link yet)

## Beside entropy. Figure `twocurves`

| Share of Yes | Gini | Entropy |
| --- | --- | --- |
| 0.1 | 0.18 | 0.469 |
| 0.2 | 0.32 | 0.722 |
| 0.3 | 0.42 | 0.881 |
| 0.4 | 0.48 | 0.971 |
| 0.5 | 0.5 | 1 |

- share 0.7 same as 0.3, and so on: symmetric
- same shape: 0 at both ends, highest at an even mix. two-class heights differ: 0.5 against 1
- so a Gini value is never compared with an entropy value. compare splits under one measure
- usually both choose the same split, not always. deeper: an example
- no log: a little less computing, easier by hand

## Weighted Gini and gain
- same steps as with entropy; only the measure changes
  1. Gini of the parent
  2. for each candidate split, Gini of each of the two groups
  3. weighted Gini: each group's Gini times its share of the parent's rows, added
  4. gain = parent's Gini minus weighted Gini
  5. lowest weighted Gini = highest gain: that split wins (same parent for all)
- gain never negative. 0 when both groups have the parent's shares

$$
\begin{aligned}
\text{Gini}_{\text{split}} &= \tfrac{n_1}{n}\,\text{Gini}_1 \\
  &\quad + \tfrac{n_2}{n}\,\text{Gini}_2
\end{aligned}
$$

- $n$: rows at the node; $n_1$, $n_2$: rows in the two groups

## CART
- **CART**: classification and regression trees. an algorithm for growing a tree
- two rules: Gini index as measure (for classes), every split two-way
- two-way for every kind of column: two values: one split. categories: two groups, every grouping tried, $2^{k-1} - 1$ of them for $k$ categories (link). number: a cut, every cut tried (link)
- one candidate = one yes-or-no question. all candidates of all columns compete in one list; lowest weighted Gini wins
- never three branches at a node: ID3 would split Marital Status three ways, CART cannot
- Gini itself does not need two-way splits; the limit belongs to CART
- "regression" in the name: also predicts numbers; then a leaf gives the mean of its rows, and splits are chosen by the drop in squared error, not Gini
- reading a problem in this course: "CART" means Gini index and two-way splits. "ID3" means information gain. no measure named: information gain

## Worked: the root for the ten loans
Table again (link to the post that has it), short form:

| Row | Owner, status, income | Defaulted? |
| --- | --- | --- |
| 1 | yes, Single, 125K | No |
| 2 | no, Married, 100K | No |
| 3 | no, Single, 70K | No |
| 4 | yes, Married, 120K | No |
| 5 | no, Divorced, 95K | Yes |
| 6 | no, Single, 60K | No |
| 7 | yes, Divorced, 220K | No |
| 8 | no, Single, 85K | Yes |
| 9 | no, Married, 75K | No |
| 10 | no, Single, 90K | Yes |

- parent (3, 7): 0.420, worked above

**Home Owner.** Figure `ownersplit`
- yes: rows 1, 4, 7, (0, 3): $1 - 0^2 - 1^2 = 0$, pure
- no: seven rows, (3, 4):

$$
\begin{aligned}
&1 - \left(\tfrac{3}{7}\right)^2 - \left(\tfrac{4}{7}\right)^2 \\
&= 1 - \tfrac{9}{49} - \tfrac{16}{49} \\
&= \tfrac{24}{49} = 0.490
\end{aligned}
$$

- weighted: $\frac{3}{10} \times 0 + \frac{7}{10} \times 0.490 = 0.343$
- gain: 0.420 - 0.343 = 0.077

**Marital Status**: three groupings, two groups each

| Alone | Counts: alone; rest | Weighted Gini |
| --- | --- | --- |
| Married | (0,3); (3,4) | 0.343 |
| Single | (2,3); (1,4) | 0.400 |
| Divorced | (1,1); (2,6) | 0.400 |

- Married: same counts as Home Owner, so same number, gain 0.077
- Single: Gini 0.48 and 0.32, weighted $0.5 \times 0.48 + 0.5 \times 0.32 = 0.400$, gain 0.020
- Divorced: 0.5 and 0.375, weighted $0.2 \times 0.5 + 0.8 \times 0.375 = 0.400$, gain 0.020
- best grouping: {Married} against {Single, Divorced}. entropy chose the same

**Income**: only cuts where the class changes can be best (link; holds for Gini too): 80 and 97.5
- 80: below (0, 3), above (3, 4): 0.343 again
- 97.5: below (3, 3), Gini 0.5; above (0, 4), Gini 0. weighted $\frac{6}{10} \times 0.5 + 0 = 0.300$. gain 0.120
- all nine cuts, for checking (reader may do the rest):

| Cut | Below; above | Wt. Gini |
| --- | --- | --- |
| 65 | (0,1); (3,6) | 0.400 |
| 72.5 | (0,2); (3,5) | 0.375 |
| 80 | (0,3); (3,4) | 0.343 |
| 87.5 | (1,3); (2,4) | 0.417 |
| 92.5 | (2,3); (1,4) | 0.400 |
| **97.5** | **(3,3); (0,4)** | **0.300** |
| 110 | (3,4); (0,3) | 0.343 |
| 122.5 | (3,5); (0,2) | 0.375 |
| 172.5 | (3,6); (0,1) | 0.400 |

- a cut below 60 or above 220 splits nothing: 0.420, gain 0

**Winner.** Figure `ranked` (ask the reader to pick the root before it)
- Income at 97.5: 0.300, lowest of all. root
- Home Owner and {Married} tie at 0.343. comparing only those two columns would give a tie at the root; Income must be measured too
- entropy also chose 97.5 (gain 0.281; link)

## Worked: the rest of the tree. Figure `band`
- 97.5 and above: rows 1, 2, 4, 7, (0, 4), pure: leaf No
- below 97.5: rows 3, 5, 6, 8, 9, 10, (3, 3), Gini 0.5. mixed, go on
- new small table: only these six rows. weights out of 6, not 10 (same rule as ID3; link)
- Home Owner: all six are not owners. cannot split here

| Question | Counts | Wt. Gini |
| --- | --- | --- |
| Income below 80 | (0,3); (3,0) | 0 |
| Married | (0,1); (3,2) | 0.400 |
| Divorced | (1,0); (2,3) | 0.400 |
| Single | (2,2); (1,1) | 0.500 |

- Married: $\frac{1}{6} \times 0 + \frac{5}{6} \times 0.48 = 0.400$
- Income below 80: both groups pure, gain 0.5, the whole of the parent's Gini. done
- below 80: No (rows 3, 6, 9). from 80 up to 97.5: Yes (rows 5, 8, 10)
- tree: two questions, three leaves, 10 of 10 training rows
- Income asked twice on one path, different cuts. allowed: rows below 97.5 still differ in income
- same for a column of three or more categories split in groups: a group can be divided again lower down. a two-valued column cannot be used again on the same path
- reading: default only between 80K and 97.5K. two cuts make a band; one cut never can
- 10 of 10 on ten rows says nothing about new loans (link to overfitting). CART as published grows a large tree, then prunes it (link)

## Faster by hand, two classes only
- one group with $a$ Yes, $b$ No, $n = a + b$: Gini $= \frac{2ab}{n^2}$
- so for a split of $N$ rows:

$$
\text{Gini}_{\text{split}} = \tfrac{2}{N}\left(\tfrac{a_1 b_1}{n_1} + \tfrac{a_2 b_2}{n_2}\right)
$$

- Home Owner: $\frac{2}{10}\left(0 + \frac{12}{7}\right) = 0.343$. Income 97.5: $\frac{2}{10}\left(\frac{9}{6} + 0\right) = 0.300$
- a pure group contributes 0. only for two classes

## In Java
```java
static double gini(int... counts) {
  int total = 0;
  for (int n : counts) total += n;
  double sum = 0;
  for (int n : counts) {
    double p = (double) n / total;
    sum += p * p;
  }
  return 1 - sum;
}
```
- `gini(3, 7)` returns 0.42000000000000004, `gini(3, 3)` 0.5, `gini(0, 3)` 0.0
- no guard for a zero count, unlike entropy: no log. needs at least one row
- in `weighted` and `bestCut` from the earlier posts, call `gini` in place of `entropy`: `bestCut` again gives 97.5 on the incomes
- scikit-learn's `DecisionTreeClassifier`: Gini by default, always two-way, like CART. takes numbers only, so categories must be turned into number columns first. on these loans it gives the same tree, cuts 97.5 and 80

## Deeper, each in a closed `details class="answers"` block, short

**When the two measures disagree**
- node (5, 3), two candidate splits

| Split | Wt. Gini | Wt. entropy |
| --- | --- | --- |
| (1,2); (4,1) | **0.367** | 0.796 |
| (2,0); (3,3) | 0.375 | **0.750** |

- Gini takes the first, entropy the second, which has a pure group. entropy rises faster near purity
- small differences; neither is right or wrong. name the measure and keep to it

**The tennis days under CART** (14 days, link; Yes = played)
- parent (9, 5): Gini $1 - \frac{81 + 25}{196} = 0.459$

| Question | Counts | Wt. Gini |
| --- | --- | --- |
| Overcast? | (4,0); (5,5) | 0.357 |
| Humidity High? | (3,4); (6,1) | 0.367 |
| Sunny? | (2,3); (7,2) | 0.394 |
| Wind Strong? | (3,3); (6,2) | 0.429 |
| Hot? | (2,2); (7,3) | 0.443 |
| Cool? | (3,1); (6,4) | 0.450 |
| Rain? | (3,2); (6,3) | 0.457 |
| Mild? | (4,2); (5,3) | 0.458 |

- Overcast? wins, gain 0.102. ID3 also starts with Outlook but gives three branches; CART puts Sunny and Rain together
- next, the ten days not Overcast, (5, 5), Gini 0.5: Humidity High? gives (1, 4) and (4, 1), weighted 0.320, best there
- Outlook can come back lower down, to part Sunny from Rain

**Fewer groupings to try, two classes only**
- order the categories by share of Yes; the best grouping is always a cut in that order. $k - 1$ cuts, not $2^{k-1} - 1$ groupings
- Marital Status: Married 0, Single 0.4, Divorced 0.5. two cuts: {Married} alone, {Divorced} alone
- not true in general for three or more classes

## Remember
- Gini = 1 minus the sum of squared shares. chance that two rows picked with replacement differ
- pure 0, even two-class mix 0.5. low is good
- weigh by size, subtract from the parent: gain, high is good
- CART: Gini, two-way splits always, each grouping and each cut a candidate
- loans: Income 97.5, then 80. a number column may be asked again
- lower node: only its own rows

## Test yourself (answers in the closed aside)
1. Gini of (6, 2), (5, 5), (0, 4), and of three classes (2, 2, 2)? Answer: 0.375, 0.5, 0, 0.667
2. Node (12, 8) split into (9, 1) and (3, 7). Weighted Gini and gain? Answer: parent 0.48; groups 0.18 and 0.42; weighted 0.30; gain 0.18
3. Build the whole CART tree by hand. Yes = parcel came late

| Carrier | Fragile, km | Late? |
| --- | --- | --- |
| B | no, 3 | No |
| A | yes, 4 | No |
| C | yes, 7 | Yes |
| C | no, 10 | Yes |
| B | no, 11 | No |
| A | yes, 13 | No |
| A | yes, 14 | Yes |
| C | no, 15 | Yes |

Answer:
- parent (4, 4), 0.5. candidates: 3 groupings of Carrier, 1 split of Fragile, km cuts where the class changes: 5.5, 10.5, 13.5

| Question | Counts | Wt. Gini |
| --- | --- | --- |
| Carrier C? | (3,0); (1,4) | **0.200** |
| Carrier B? | (0,2); (4,2) | 0.333 |
| Carrier A? | (1,2); (3,2) | 0.467 |
| Fragile? | (2,2); (2,2) | 0.500 |
| km below 5.5 | (0,2); (4,2) | 0.333 |
| km below 10.5 | (2,2); (2,2) | 0.500 |
| km below 13.5 | (2,4); (2,0) | 0.333 |

- root: Carrier C? gain 0.3. C: leaf Late, 3 rows. A or B: 5 rows, (1, 4), Gini 0.32
- those five, by km: 3 No, 4 No, 11 No, 13 No, 14 Yes. cut at 13.5: both pure, weighted 0. gain 0.32
- tree: C: late. else km below 13.5: not late; above: late. 8 of 8. last leaf rests on one row: weak evidence
4. Column with 4 categories. Branches under ID3? Candidate splits under CART? Answer: 4; 7
5. A question says only "find the best root" and names no measure. Which one? And if it says CART? Answer: information gain; Gini index with two-way splits
6. One split has weighted Gini 0.35, another weighted entropy 0.60. Which is better? Answer: cannot tell; different scales, use one measure for both
7. From last week: entropy of (3, 3), and its Gini? Answer: 1; 0.5. both the highest for two classes
8. Draw the loan tree and the income line with its band from memory. Answer: below 97.5? no: No (4 rows). yes: below 80? yes: No (3), no: Yes (3). band 80 to 97.5

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $p_i$ | "p i": share of class $i$ in a group |
| $\sum$ | "sum": add over all classes |
| $k$ | "k": number of classes in the Gini formula; number of categories in $2^{k-1} - 1$ |
| $n$, $n_1$, $n_2$ | "n, n one, n two": rows at the node, and in its two groups ($N$ for the node in the short form by hand) |
| $a$, $b$ | "a, b": Yes rows and No rows in one group |

## Figures, once each
- `twocurves`: Gini (solid) and entropy (dashed) against the share of Yes; both read at 0.3: 0.42 and 0.881. beside the table of values
- `ownersplit`: ten rows split by Home Owner; Gini, weight of each group, weighted 0.343. with that worked split. triangle = default, square = no default
- `ranked`: best income cut, Home Owner, and one category alone (Married, Single, Divorced); each bar 0.420 long, cut into weighted Gini and gain. after the reader has picked a root
- `band`: finished tree above the ten incomes in order, evenly spaced (not to scale); shaded band 80 to 97.5 = the Yes leaf. after the second split
- captions must not name colours
