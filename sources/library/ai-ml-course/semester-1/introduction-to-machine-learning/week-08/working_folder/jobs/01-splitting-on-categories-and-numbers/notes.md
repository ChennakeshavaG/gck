# Facts for "Splitting on many categories and on numbers"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Log base 2 throughout. Gains from unrounded entropies.

## Links (full addresses, use each once or more)
- the ten loans, the four loan trees, cut-off 80K, boundary parallel to an axis, root, leaf, pure, overfitting by tiny leaves, the tennis tree: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy of one group, the Java `entropy` method: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- weighted entropy, the Java `weighted` method, Marital Status with three branches: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/
- information gain, parent node, pull towards columns with many values, ID3, C4.5 and CART: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/
- a column of categories asked at most once on a path, rows of the node only: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/
- nominal and ordinal, shirt sizes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- binning, equal width, equal depth: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- one feature and a threshold, every threshold tried, fewest mistakes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/

Named in words, no link: Gini index and CART, gain ratio (both later this week).

## What problem this solves
- so far: columns of categories with two or three values, one branch per value. ID3 as defined handles only that
- the ten loans, target: defaulted? 3 Yes, 7 No. counts always written (Yes, No)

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

- Home Owner: two values, binary, only one way to split
- Marital Status: three categories. three branches, or two? which go together?
- Annual Income: a number, ten different values in ten rows. one branch per value = ten leaves of one row, pure and useless for a new income such as 82K
- earlier loan tree: Single and Divorced shared one branch, income cut at 80K. both simply given then. here: where such choices come from
- parent entropy, needed everywhere below:

$$
\begin{aligned}
H(3, 7) &= -\tfrac{3}{10} \log_2 \tfrac{3}{10} \\
  &\quad - \tfrac{7}{10} \log_2 \tfrac{7}{10} \\
  &= 0.521 + 0.360 = 0.881
\end{aligned}
$$

## Many categories
- **multi-way split**: one branch per category. Single / Divorced / Married. every category kept apart, but more nodes and leaves, fewer rows in each
- **binary split**: two branches, so categories are put into two groups
- three categories: 3 groupings. {Married} against {Single, Divorced}; {Single} against {Married, Divorced}; {Divorced} against {Single, Married}
- $k$ categories: $2^{k-1} - 1$ groupings. reason: each category goes left or right, $2^k$ ways; swapping left and right gives the same split, so half; minus the one with an empty side
- $k = 3$: 3. $k = 4$: 7. $k = 10$: 511. grows fast
- groups chosen in two ways: by meaning (Single and Divorced: neither lives with a spouse; needs someone who knows the field, and a reason; another expert may group differently), or by measuring every grouping

### Categories with an order
- shirt sizes Small, Medium, Large, Extra Large: ordinal (link)
- groups should keep the order: a cut along the line of sizes. {Small, Medium} against {Large, Extra Large} fine. {Small} against {Medium, Large, Extra Large} fine
- {Small, Large} against {Medium, Extra Large}: not allowed when order is kept. Medium lies between Small and Large. "small or large but not medium" is seldom a sensible question
- four sizes in order: 3 cuts, instead of 7 groupings. $k$ ordered categories: $k - 1$ cuts
- Marital Status has no order (nominal), so all 3 groupings are candidates

## Marital Status measured. Figure `groupings`
- ask the reader first: Married (0, 3), Single (2, 3), Divorced (1, 1). which category should stand alone?
- {Married}: rows 2, 4, 9, (0, 3), entropy 0. {Single, Divorced}: rows 1, 3, 5, 6, 7, 8, 10, (3, 4), entropy 0.985

$$
\begin{aligned}
&\tfrac{3}{10} \times 0 + \tfrac{7}{10} \times 0.985 = 0.690 \\
&\text{gain } 0.881 - 0.690 = 0.192
\end{aligned}
$$

(0.192 from unrounded values; the rounded ones give 0.191)

- {Single}: (2, 3), 0.971. {Married, Divorced}: (1, 4), 0.722

$$
\tfrac{5}{10} \times 0.971 + \tfrac{5}{10} \times 0.722 = 0.846
$$

- {Divorced}: (1, 1), 1. {Single, Married}: (2, 6), 0.811

$$
\tfrac{2}{10} \times 1 + \tfrac{8}{10} \times 0.811 = 0.849
$$

| Alone in its group | Weighted entropy | Gain |
| --- | --- | --- |
| Married | 0.690 | 0.192 |
| Single | 0.846 | 0.035 |
| Divorced | 0.849 | 0.032 |

- best: {Married} against {Single, Divorced}. the numbers agree with the grouping by meaning. reason: Married is the only pure category
- three branches: weighted entropy 0.685, gain 0.196, a little better than the best grouping. no surprise: dividing a group further never raises weighted entropy, on any table. so a multi-way split never has a lower gain than a grouping of the same categories. that is not proof that it is a better question: gain leans to columns with many values (link); gain ratio, later this week
- whether two-way or multi-way is used: depends on the algorithm. CART always two. ID3 and C4.5 one branch per category (link)
- figure `groupings`: three groupings, one mark per loan, counts and weighted entropy; best one shaded

## A number needs a threshold. Figure `tenniscuts`
- idea: turn the number into a yes-or-no column, then everything known still works. for a column $A$ and a **threshold** (cut) $c$:

$$
A_c = \begin{cases}
\text{true} & \text{if } A < c \\
\text{false} & \text{otherwise}
\end{cases}
$$

- Income with $c = 80$: true for 60, 70, 75; false for the seven others
- true and false may be swapped, or $\le$ used in place of $<$: same groups as long as no row lies exactly on the cut. a new income of exactly 80K: with $<$ it goes to the false side
- the threshold: also written $T$ or $\tau$ ("tau")
- threshold met before: one feature, tumour size (link). there: fewest mistakes. here: lowest weighted entropy
- figure `tenniscuts`: the tennis tree when humidity and wind are measured as numbers. humidity above 75% No, otherwise Yes. wind above 20 No, otherwise Yes. same shape as the tree with High / Normal and Strong / Weak. wind speed unit not stated
- where the cut comes from, three sources:
  1. a person who knows the field: "80K"
  2. bins made beforehand (link binning): income below 10K, 10K to 25K, 25K to 50K, 50K to 80K, above 80K; ages as infants, kids, teens, middle-aged, seniors. one branch per bin, a multi-way split. bins must not overlap: 11 to 15 then 16 to 20, never 11 to 15 then 15 to 20, or a 15 fits in two
  3. the rows themselves: the rest of the post
- question: does binning throw a value away, and bucketing keep it? no. binning, bucketing, discretizing: one thing, three names. each value replaced by its group. no row is removed; the detail inside a bin is lost

## Cut where the class changes. Figure `tempcuts`
- six days, temperature sorted, did they play?

| Temperature | Played? |
| --- | --- |
| 40 | No |
| 48 | No |
| 60 | Yes |
| 72 | Yes |
| 80 | Yes |
| 90 | No |

- ask the reader first: where would you cut?
- step 1: sort by the number. step 2: find neighbours with different classes. step 3: cut halfway between them
- $c_1 = (48 + 60)/2 = 54$. $c_2 = (80 + 90)/2 = 85$
- why halfway: any cut above 48 and up to 60 gives the same two groups of these rows. the middle is a fair guess for new rows, as far as possible from both
- parent (3, 3), entropy 1

**Both cuts at once, a three-way split:** below 54 (0, 2); 54 up to 85 (3, 0); 85 and above (0, 1). all pure. weighted entropy 0, gain 1

**One cut, a binary split:**
- 54: (0, 2) and (3, 1)

$$
\tfrac26 \times 0 + \tfrac46 \times 0.811 = 0.541
$$

gain 0.459
- 85: (3, 2) and (0, 1)

$$
\tfrac56 \times 0.971 + \tfrac16 \times 0 = 0.809
$$

gain 0.191
- as a single cut 54 wins. inside its right branch, 60, 72, 80, 90, the cut at 85 can then be asked: all pure, same result as the three-way split, two questions deep
- caution: on noisy data the class changes at almost every row. a branch at each change = many tiny groups. so algorithms usually make one binary cut at a time
- figure `tempcuts`: the same six days three times; dashed line = cut

## Try every threshold. Figure `sixtyfive`, then figure `scan`
- incomes sorted, thousands, with class:

| Incomes | Defaulted? |
| --- | --- |
| 60, 70, 75 | No |
| 85, 90, 95 | Yes |
| 100, 120, 125, 220 | No |

- candidates: halfway between each pair of neighbours. $(60 + 70)/2 = 65$, $(70 + 75)/2 = 72.5$, 80, 87.5, 92.5, 97.5, 110, 122.5, $(125 + 220)/2 = 172.5$. $n$ different values: $n - 1$ cuts. here 9
- some tables add one cut below the smallest (55) and one above the largest (230): everything on one side, weighted entropy 0.881, gain 0. they split nothing, may be left out
- sorting is needed to scan all cuts. for one given cut, counting is enough

### Threshold 65 in full
- below 65: one row, income 60, No. (0, 1)
- above: nine rows. all 3 Yes are there. $9 - 3 = 6$ No. (3, 6)
- check: (0, 1) + (3, 6) = (3, 7)
- question: why is $H(0, 1)$ zero? the group is all one class, nothing mixed. by the formula: $1 \times \log_2 1 = 0$, and a class with no rows adds nothing. an even mix would be 1, a coin toss
- $H(3, 6)$, same shares as (1, 2): $0.528 + 0.390 = 0.918$

$$
\begin{aligned}
&\tfrac{1}{10} \times H(0, 1) + \tfrac{9}{10} \times H(3, 6) \\
&= \tfrac{1}{10} \times 0 + \tfrac{9}{10} \times 0.918 \\
&= 0.826
\end{aligned}
$$

- gain 0.055. the pure group has one row, so it counts for one tenth
- figure `sixtyfive`: the ten rows, the question, one row left, nine right

### Threshold 72.5, reader does it first
- below: 60, 70. (0, 2), entropy 0. above: (3, 5), $H = 0.954$

$$
\tfrac{2}{10} \times 0 + \tfrac{8}{10} \times 0.954 = 0.764
$$

- gain 0.118. better than 65

### All of them

| Cut | Counts below; above | Weighted entropy |
| --- | --- | --- |
| 65 | (0, 1); (3, 6) | 0.826 |
| 72.5 | (0, 2); (3, 5) | 0.764 |
| 80 | (0, 3); (3, 4) | 0.690 |
| 87.5 | (1, 3); (2, 4) | 0.875 |
| 92.5 | (2, 3); (1, 4) | 0.846 |
| **97.5** | (3, 3); (0, 4) | **0.600** |
| 110 | (3, 4); (0, 3) | 0.690 |
| 122.5 | (3, 5); (0, 2) | 0.764 |
| 172.5 | (3, 6); (0, 1) | 0.826 |

- lowest 0.600 at 97.5:

$$
\begin{aligned}
&\tfrac{6}{10} \times 1 + \tfrac{4}{10} \times 0 = 0.600 \\
&\text{gain } 0.881 - 0.600 = 0.281
\end{aligned}
$$

- question: is 72.5 the best, since it was worked out? no, only an exercise. 97.5
- why 97.5 beats 80: both leave one pure group. 97.5 has 4 rows in it, 80 has 3
- 97.5 found from the rows alone, no expert. an expert's 80 has gain 0.192 at this node
- figure `scan`: weighted entropy at each cut. filled dots = the two cuts where the class changes, 80 and 97.5. leftmost and rightmost dots = the two cuts that split nothing. incomes drawn evenly spaced: only their order matters to a cut

### A shortcut
- the lowest weighted entropy always lies at a cut where the class changes between neighbours. here only 80 and 97.5 need measuring, not 9. true for entropy with any number of classes
- condition: rows with the same value stay together. if one value holds both classes, no cut can separate them, and the cuts on both sides of that value count as class changes too
- the reverse is not true: a cut at a class change can be poor, even gain 0 (test yourself has one)

### In Java. Copy exactly

```java
static double bestCut(double[] x, boolean[] yes) {
  int[] below = {0, 0};
  int[] above = {0, 0};
  for (boolean y : yes) above[y ? 0 : 1]++;
  double lowest = entropy(above);
  double best = Double.NaN;
  for (int i = 0; i + 1 < x.length; i++) {
    int k = yes[i] ? 0 : 1;
    below[k]++;
    above[k]--;
    if (x[i] == x[i + 1]) continue;
    double w = weighted(below, above);
    if (w < lowest) {
      lowest = w;
      best = (x[i] + x[i + 1]) / 2;
    }
  }
  return best;
}
```

- uses `entropy` and `weighted` from last week (links). `x` sorted, smallest first; `yes[i]` = class of row i
- one row moves from above to below at each step, so counts are updated, never counted again. one pass after the sort
- equal neighbours: no cut between them
- `NaN` when no cut lowers the entropy
- the ten incomes: returns 97.5. the six temperatures: 54.0

## Where this fits in the tree
- the best cut stands for the whole column. its gain is compared with the gains of the other columns at that node
- root of the loans: Income below 97.5 0.281, Marital Status 0.196 with three branches or 0.192 with two, Home Owner 0.192. Income first
- before, with income cut-offs not scored, only category columns could be compared

## Bins compared
- two ready-made binnings of income. which is the better one, by entropy?
- three bins: up to 85K (1, 3), 0.811; above 85K up to 200K (2, 3), 0.971; above 200K (0, 1), 0

$$
\begin{aligned}
&\tfrac{4}{10} \times 0.811 + \tfrac{5}{10} \times 0.971 \\
&\quad + \tfrac{1}{10} \times 0 = 0.810
\end{aligned}
$$

gain 0.071
- two bins: up to 90K (2, 3), 0.971; above 90K (1, 4), 0.722

$$
\tfrac{5}{10} \times 0.971 + \tfrac{5}{10} \times 0.722 = 0.846
$$

gain 0.035
- three bins win of these two. neither near 97.5 with 0.281
- reason: their edges, 85 and 90, fall in or beside the run of defaults and break it up. 85K itself is a default and lands in the low bin
- bins fixed beforehand do not look at the class. a scan does

## A number can be asked again
- a category column with one branch per value: at most once on a path (link). a number column: again lower down with another cut, since its group still holds different values
- example: below 97.5 six rows are left: 60, 70, 75 No; 85, 90, 95 Yes. (3, 3), entropy 1. cut at 80: (0, 3) and (3, 0), gain 1. two income questions, ten of ten training rows right. defaults only between 80K and 97.5K
- the cuts are worked out again at every node, on that node's rows only. in the earlier loan tree the income question came after Home Owner and Marital Status: rows 60, 70 No, 85, 90, 95 Yes. halfway there is 77.5, not 80 (75K is a married row, not in that branch). 80 divides those five rows the same way
- same for categories in groups: {Single, Divorced} can be divided later
- ten rows are few: a perfect fit here says nothing about new loans

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $A_c$ | "A sub c": the yes-or-no column made from a number column $A$ |
| $c$ | "c": the threshold, or cut |
| $k$ | "k": number of categories in a column |
| $2^{k-1} - 1$ | "two to the k minus one, minus one": ways to put $k$ categories in two groups |
| $H(3, 7)$ | "H of three, seven": entropy of a group with 3 Yes and 7 No |

(the Java code uses `k` for the class's place in the counts: a different k)

## Remember
- many categories: one branch each, or two groups. measure the groupings; keep the order if there is one
- a number: sort, cut halfway between neighbours, measure, keep the lowest weighted entropy
- best cut always at a class change
- loans: Married against the rest 0.192. Income at 97.5 0.281, the best first question
- a number column may be asked again on the same path

## Test yourself (answers in the closed aside)
1. Test scores 55, 60, 75, 80, 85, 95 with classes No, No, Yes, Yes, No, Yes. parent entropy, candidate cuts at class changes, gain of each, best? Answer: (3, 3), entropy 1. cuts 67.5, 82.5, 90. 67.5: (0, 2), (3, 1), weighted 0.541, gain 0.459. 82.5: (2, 2), (1, 1), weighted 1, gain 0. 90: (2, 3), (1, 0), weighted 0.809, gain 0.191. best 67.5. 82.5 shows a class change can be a useless cut
2. In your own words: how does a tree that handles only yes-or-no questions use a column of numbers? Answer: sort, halfway points where the class changes, each gives a column "below c?", gain of each, best one stands for the column against the others
3. A column has 5 categories with no order. how many ways to split in two? and if they have an order? Answer: $2^4 - 1 = 15$; 4
4. Is {Small, Extra Large} against {Medium, Large} a good candidate for shirt size? Answer: no, it breaks the order
5. The largest income, 220K, was typed wrong and is really 2,200K. does the best cut move? Answer: no. order unchanged, best cut still 97.5, same 0.600. only the cut between 125 and the last value moves
6. From last week: a row number as a column has the highest gain. why is a number column cut in two not the same trouble? Answer: a row number with one branch per value makes groups of one row. one cut makes only two groups, usually of many rows. (many cuts one after another can still end in tiny leaves)
7. Draw the line of six temperatures with both cuts from memory, with the counts in each part. Answer: cuts 54 and 85; (0, 2), (3, 0), (0, 1)

## Figures, once each
- `groupings`, `tenniscuts`, `tempcuts`, `sixtyfive`, `scan`, as described where they are named. filled triangle = Yes (default, or played), empty square = No
- captions must not say "blue" or name colours
