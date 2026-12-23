# Facts for "Gain ratio: when a column has too many values"

Fragments on purpose: facts only, no wording to reuse. Main path short: the reader knows entropy, weighting and gain. Only the divisor is new. Gains and ratios from unrounded values.

## Links (full addresses, use each once or more)
- pure, root, leaf: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy, `entropy` in Java: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- weighted entropy; ten loans, three-way Marital Status: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/
- information gain, tennis table and its four gains, the day's name as a column, ID3, C4.5, CART named, `gain` in Java: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/
- only the node's own rows count lower down: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/
- dividing a group further never raises weighted entropy; cuts on a number: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/
- shapes table: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/
- Gini index, CART: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/

## A column that wins and teaches nothing. Figure `fiverows`

| $x_1$ | Label |
| --- | --- |
| 1 | Yes |
| 2 | No |
| 3 | Yes |
| 4 | No |
| 5 | No |

- one branch per value: five branches, one row each, all pure, every entropy 0, weighted entropy 0
- parent $H(2, 3) = 0.971$. gain $0.971 - 0 = 0.971$: all of it, the most any column can have here
- ask the reader: is it a good split? no. a new row has $x_1 = 6$: no branch for it. nothing learned
- $x_1$ is a row number. same for a customer ID, a date, a name
- why gain is fooled: dividing a group further never raises weighted entropy (link), so more values can only help the gain. one row per value: always pure, so gain always equals $H(S)$; no other column can beat it, only tie
- needed: a price for splitting into many small groups

## Split information
- **split information**: entropy of the group sizes. classes play no part

$$
\begin{aligned}
&\text{SplitInfo}(S, A) \\
&= -\sum_{v} \frac{|S_v|}{|S|} \log_2 \frac{|S_v|}{|S|}
\end{aligned}
$$

- $S$: rows at the node; $A$: column; $S_v$: rows with value $v$; $|S|$: how many rows
- same entropy formula as before, fed with sizes, not class counts
- two equal groups: 1. $k$ equal groups: $\log_2 k$. $n$ rows, each alone: $\log_2 n$, the most for $n$ rows. one group only: 0
- more groups, and more even groups: higher

**Gain ratio**

$$
\text{GainRatio}(S, A) = \frac{\text{Gain}(S, A)}{\text{SplitInfo}(S, A)}
$$

- defined only when split information is above 0
- high is good. always between 0 and 1, since a gain never exceeds its split information
- used by **C4.5**, the successor of ID3

## Worked: twenty customers. Figures `toscale`, then `twopicks`
- 20 customers, 10 of class C0, 10 of class C1. columns Gender, Car Type, Customer ID (1 to 20, all different). counts written (C0, C1)

| Column | Groups |
| --- | --- |
| Gender | male (6,4), female (4,6) |
| Car Type | family (1,3), sports (8,0), luxury (1,7) |
| Customer ID | 20 groups: ten (1,0), ten (0,1) |

- parent $H(10, 10) = 1$

**Gender**
- $H(6, 4) = H(4, 6) = 0.971$, so weighted entropy 0.971 with no more work. gain $1 - 0.971 = 0.029$
- two halves: split information 1. ratio $0.029 / 1 = 0.029$

**Car Type**
- $H(1,3) = 0.811$, $H(8,0) = 0$, $H(1,7) = 0.544$

$$
\begin{aligned}
&\tfrac{4}{20} \times 0.811 + \tfrac{8}{20} \times 0 \\
&\quad + \tfrac{8}{20} \times 0.544 = 0.380
\end{aligned}
$$

- gain $1 - 0.380 = 0.620$
- split information, sizes 4, 8, 8:

$$
\begin{aligned}
&-\tfrac{4}{20}\log_2\tfrac{4}{20} - 2 \times \tfrac{8}{20}\log_2\tfrac{8}{20} \\
&= 0.464 + 2 \times 0.529 \\
&= 1.522
\end{aligned}
$$

- ratio $0.620 / 1.522 = 0.408$

**Customer ID**
- all pure: gain $1 - 0 = 1$
- split information: 20 equal terms, $-20 \times \frac{1}{20}\log_2\frac{1}{20} = \log_2 20 = 4.322$
- ratio $1 / 4.322 = 0.231$

(ask the reader to pick the root under each measure before the table)

| Column | Gain | Split info | Ratio |
| --- | --- | --- | --- |
| Gender | 0.029 | 1 | 0.029 |
| Car Type | 0.620 | 1.522 | **0.408** |
| Customer ID | **1** | 4.322 | 0.231 |

- gain picks Customer ID, gain ratio picks Car Type: the useful one. root, three branches
- a common slip: using $\log_2 20$ for every column. it belongs to Customer ID only; each column has its own split information

## A correction, not a guarantee. Figure `stillday`
- the 14 tennis days (link), with Day (D1 to D14) kept as a column
- Day: gain 0.940 (all of $H(9, 5)$), split information $\log_2 14 = 3.807$, ratio 0.247
- Outlook: gain 0.247, sizes 5, 4, 5, split information 1.577, ratio 0.156
- (0.247 appears twice by chance: gain of Outlook, ratio of Day)

| Column | Gain | Split info | Ratio |
| --- | --- | --- | --- |
| Day | 0.940 | 3.807 | **0.247** |
| Outlook | 0.247 | 1.577 | 0.156 |
| Humidity | 0.152 | 1 | 0.152 |
| Wind | 0.048 | 0.985 | 0.049 |
| Temperature | 0.029 | 1.557 | 0.019 |

- Day still first. lead smaller: 3.8 times Outlook by gain, 1.6 times by ratio
- without Day: Outlook first by both measures
- why it worked for the customers and not here: Car Type is a strong column (gain 0.620), Outlook a weak one (0.247), and $\log_2 n$ is small for a small table
- so: leave out identifier columns (row number, ID, name, date of the row) by hand, before growing the tree. under every measure
- a date turned into a month or a weekday can be a fair column: values come back in new rows

## When split information is near 0
- exactly 0: all rows have one value. gain also 0, so 0 divided by 0: no ratio. no split either; skip the column
- near 0: nearly all rows in one group. dividing by a tiny number makes a tiny gain look large
- example: 100 rows, (50, 50)

| Column | Groups | Gain | Split info | Ratio |
| --- | --- | --- | --- | --- |
| P | (1,0); (49,50) | 0.010 | 0.081 | **0.125** |
| Q | (35,15); (15,35) | **0.119** | 1 | 0.119 |

- P sets one row apart and leaves 99 as mixed as before. ratio alone picks P. Q is the useful split
- C4.5's rule: (1) gain of every candidate column; (2) average of those gains; (3) keep columns with at least the average; (4) among those, highest gain ratio
- here: average $(0.010 + 0.119)/2 = 0.064$. P is out, Q wins
- customers, three columns: average 0.550. Car Type and Customer ID stay, Car Type wins as before
- the rule guards against low gain, not against identifiers: with Day in the tennis table the average is 0.283 and only Day passes. without Day the average is 0.119, Outlook and Humidity pass, Outlook wins
- an exercise that says only "use gain ratio": highest ratio, no average step, unless it names C4.5's rule

## The measures side by side

| Measure | Good | Used by |
| --- | --- | --- |
| Entropy (weighted) | low | same choice as gain |
| Information gain | high | ID3 |
| Gini index (weighted) | low | CART |
| Gain ratio | high | C4.5 |

- formulas in words: entropy: minus the sum of $p \log_2 p$. gain: parent's entropy minus weighted entropy. Gini: 1 minus the sum of $p^2$. gain ratio: gain over split information
- values of different measures never compared with each other
- if only one could be kept, with one branch per value and columns of different numbers of values: gain ratio is a sensible pick, since only it charges for many groups. no measure is best on every table; compare the finished trees on held-back rows
- CART avoids most of the problem another way: only two groups per split. a column with many values still offers more cuts to try, so some pull stays

## In Java
```java
static double gainRatio(int[] parent,
                        int[]... groups) {
  int[] sizes = new int[groups.length];
  for (int i = 0; i < groups.length; i++)
    for (int n : groups[i]) sizes[i] += n;
  double split = entropy(sizes);
  if (split == 0) return 0;  // one group
  return gain(parent, groups) / split;
}
```
- uses `entropy` and `gain` from last week (links). `entropy(sizes)` is the split information: same method, other numbers
- parent `{10, 10}`, Car Type groups `{1, 3}`, `{8, 0}`, `{1, 7}`: returns 0.407587322891391
- returns 0 for a column with one value: never chosen over a real gain
- scikit-learn's `DecisionTreeClassifier` has no gain ratio option

## Deeper, each in a closed `details class="answers"` block, short

**How large must a table be before an ID loses?**
- every row its own value: ratio exactly $H(S) / \log_2 n$. falls slowly as $n$ grows
- even two-class table, $H(S) = 1$:

| Rows | ID's ratio |
| --- | --- |
| 10 | 0.301 |
| 20 | 0.231 |
| 100 | 0.151 |
| 1000 | 0.100 |

- the ID loses once some column has a higher ratio than that. even at 1000 rows a weak set of columns can lose to it
- nodes lower in the tree have fewer rows, so the ID gets stronger there

**C4.5's minimum group size**
- by default C4.5 also wants at least two branches with 2 rows or more. a column with every value different fails this, so it is not used
- a column with a few rows per value (a household number) can pass. still leave it out by hand

**The shapes table with an Object ID**
- 9 rows, (4 Allow, 5 Reject), $H = 0.991$

| Column | Gain | Split info | Ratio |
| --- | --- | --- | --- |
| Object ID | 0.991 | 3.170 | 0.313 |
| Shape | 0.324 | 1.530 | 0.212 |
| Size | 0.229 | 0.991 | 0.231 |
| Colour | 0.186 | 1.392 | 0.134 |

- Object ID first by both. not a usable column
- ID removed: gain picks Shape, plain gain ratio picks Size, C4.5's rule picks Shape (average gain 0.247, only Shape passes)
- so the measures can give different roots even with no ID column

## Remember
- gain favours columns with many values; one row per value: gain is the whole of $H(S)$
- split information = entropy of group sizes. gain ratio = gain over split information. high is good
- customers: gain picks Customer ID (1), ratio picks Car Type (0.408 against 0.231)
- not a guarantee: Day still wins on the tennis table, 0.247 against 0.156. remove identifiers by hand
- split information near 0 inflates the ratio; C4.5 compares ratios only among columns with at least average gain

## Test yourself (answers in the closed aside)
1. Split information of 16 rows in four groups of 4? Of 16 rows, each alone? Of 16 rows in one group? Answer: 2; 4; 0
2. The same 20 customers have Shirt Size: small (3,2), medium (3,4), large (2,2), extra large (2,2). Gain, split information, gain ratio? Answer: entropies 0.971, 0.985, 1, 1; weighted 0.988; gain 0.012; sizes 5, 7, 4, 4, split information 1.959; ratio 0.006
3. Give one weakness of information gain, with an example, and a fix. Answer: favours columns with many different values, such as an ID: every group pure, highest gain, no use for new rows. fix: gain ratio, gain divided by split information; and leave ID columns out
4. Ten loans, (3, 7), entropy 0.881. Home Owner: groups of 3 and 7, gain 0.192. Marital Status, three branches: groups of 5, 3 and 2, gain 0.196. Root by gain? by gain ratio? (only these two columns) Answer: gain: Marital Status, just. split information 0.881 and 1.485; ratios 0.217 and 0.132: Home Owner. (Home Owner's split information equals the parent's entropy only because the sizes are also 3 and 7)
5. A column puts 999 of 1000 rows in one group and has the highest gain ratio. Why be careful, and what does C4.5 do? Answer: split information near 0 (0.011), so a tiny gain looks large; C4.5 takes only columns with at least the average gain
6. From the post before: does CART give Customer ID, treated as a category, 20 branches? Answer: no, always two groups
7. Draw from memory the twenty customers divided by Gender, Car Type and Customer ID, with the split information beside each. Answer: two groups of 10, 1; groups of 4, 8, 8, 1.522; twenty single rows, 4.322

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $S$, $A$ | "S", "A": rows at the node; the column asked about |
| $S_v$ | "S v": rows of $S$ whose value is $v$ |
| $\lvert S \rvert$ | "size of S": how many rows |
| $H(S)$ | "H of S": entropy of the class at the node |
| $\text{SplitInfo}(S, A)$ | "split info of S and A": entropy of the group sizes |
| $\log_2 n$ | "log base two of n": split information of $n$ single rows |

## Figures, once each
- `fiverows`: five rows split by $x_1$, one per branch, each pure. triangle = Yes, square = No. with the first section
- `toscale`: the twenty customers under three columns, group widths to scale, split information beside each. triangle = C0, square = C1. before the worked columns
- `twopicks`: gain above, gain ratio below, same scale; winner filled strongly in each: Customer ID, then Car Type. after the results table
- `stillday`: gain ratio of five columns on the tennis days, Day longest. with that section
- captions must not name colours
