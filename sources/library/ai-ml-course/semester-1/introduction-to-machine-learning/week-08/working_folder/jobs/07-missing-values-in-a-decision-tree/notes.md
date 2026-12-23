# Facts for "Missing values in a decision tree"

Fragments on purpose: facts only, no wording to reuse. A short post. The reader knows entropy, gain, ID3, the finished tennis tree, and filling gaps before training. New here: one row shared out over several branches. Values from unrounded numbers.

## Links (full addresses, use each once or more)
- a tree stops at a question it cannot answer; an unasked column does not matter; `play` in Java: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- filling gaps before training (imputation), fill value from training rows only, a column marking what was filled: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- information gain, the tennis table: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/
- finished tennis tree, ID3, leaves with day names: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/
- threshold on a number: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/
- C4.5, split information, gain ratio: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/
- CART: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/

## The problem
- a gap can hurt at two moments: growing (which branch gets the row? how to score the column?) and predicting (which branch to follow?)
- a gap matters only if the tree asks that column on the row's path
- example for the post: the 14 tennis days, D12's Outlook lost. D12: Outlook ?, Mild, High, Strong, played Yes. (true value: Overcast)

## Fill it first
- simplest: fill the gap before growing, then ordinary ID3. (link: week 3 post) two usual choices for a category: most common value of the column; most common value among rows of the same class
- 13 known days: Sunny 5, Overcast 3, Rain 5. tie, Sunny and Rain. among the 8 known Yes days: Sunny 2, Overcast 3, Rain 3. tie again, Overcast and Rain
- so a single guess here is close to arbitrary, and it changes the score:

| D12 filled with | Gain of Outlook |
| --- | --- |
| Sunny | 0.165 |
| Overcast | 0.247 |
| Rain | 0.200 |

- Outlook is the root in all three cases (next best Humidity, 0.152); only the gain and the branch D12 joins change
- filling by class: possible for training rows only. a new row has no class yet

## Share the row out instead: C4.5's way. Figure `parts`
- C4.5 makes no guess. D12 goes down every branch, in parts. **fractional rows**: a row counted with a weight below 1 in each of several branches; its weights add to 1
- two steps at a node: score the column, then share the row

**Score the column**
- use only rows where the column is known: 13 days, 8 Yes, 5 No

| Outlook | Yes, No | Entropy |
| --- | --- | --- |
| Sunny | 2, 3 | 0.971 |
| Overcast | 3, 0 | 0 |
| Rain | 3, 2 | 0.971 |

- parent entropy on the same 13 rows: $H(8, 5) = 0.961$. not $H(9, 5) = 0.940$: a common slip
- weighted entropy, weights out of 13:

$$
\begin{aligned}
&\tfrac{5}{13} \times 0.971 + \tfrac{3}{13} \times 0 \\
&\quad + \tfrac{5}{13} \times 0.971 = 0.747
\end{aligned}
$$

- gain on known rows: $0.961 - 0.747 = 0.214$
- then multiply by the known share, known rows over all rows at the node:

$$
\tfrac{13}{14} \times 0.214 = 0.199
$$

- reason for the multiplication: a row with no value learns nothing from the question, so counts as gain 0. also stops a column known for few rows from winning by luck: a column known on only 2 of 14 days, one Yes and one No, separated perfectly: gain 1 on those two, times $\frac{2}{14}$, 0.143
- other columns have no gaps: known share 1, gains as before: Humidity 0.152, Wind 0.048, Temperature 0.029
- Outlook 0.199 is still highest: the root

**Share the row**
- shares = how the known rows went: Sunny $\frac{5}{13} = 0.385$, Overcast $\frac{3}{13} = 0.231$, Rain $\frac{5}{13} = 0.385$. they add to 1
- D12 is a Yes row, so its parts add to Yes counts:

| Branch | Yes, No | Weight |
| --- | --- | --- |
| Sunny | 2.385, 3 | 5.385 |
| Overcast | 3.231, 0 | 3.231 |
| Rain | 3.385, 2 | 5.385 |

- weights add to 14 (printed values add to 14.001, from rounding): no row lost, none counted twice
- below the root: the same entropy and gain formulas, with these counts, which need not be whole numbers

Then figure `guesses`: the three fills beside the parts.

## The branches below
- the part of D12 in Sunny still has Humidity High and Wind Strong; those are known
- Sunny: gains Humidity 0.67, Temperature 0.56, Wind 0.04. Humidity again
  - High: 0.385 Yes, 3 No. no longer pure. leaf by majority: No
  - Normal: 2 Yes, 0 No: Yes
- Overcast: all Yes, leaf Yes
- Rain: gains Wind 0.67, Temperature 0.03, Humidity 0.01. Wind again
  - Strong: 0.385 Yes, 2 No: No. Weak: 3 Yes: Yes
- same questions and same leaf answers as the tree from the complete table
- condition: the two mixed leaves are left as leaves. C4.5 does this by default: a split needs at least two branches with weight 2 or more, and no split of these two leaves has that. ID3 with no such limit would go on splitting them

## Predicting with a gap. Figure `vote`
- now the finished tree from the complete 14 days (link week 7 post 05), and a new day: Outlook unknown, Humidity High, Wind Weak
- (ask the reader: which class, and how sure?)
- at a question with no answer: go down every branch, each with the share of training rows that went that way. on this tree 5, 4 and 5 of 14 (all 14 known here, so fourteenths, not thirteenths)

| Branch | Then | Leaf | Weight |
| --- | --- | --- | --- |
| Sunny | Humidity High | No | $\frac{5}{14}$ |
| Overcast | | Yes | $\frac{4}{14}$ |
| Rain | Wind Weak | Yes | $\frac{5}{14}$ |

- add weights by class: No $\frac{5}{14} = 0.357$; Yes $\frac{4}{14} + \frac{5}{14} = \frac{9}{14} = 0.643$. answer: Yes, with 0.643
- the share used is that of the node where the value is missing. new day Rain, Wind unknown: of 5 Rain days, 3 Weak, 2 Strong: Yes $\frac{3}{5} = 0.6$
- two gaps on one path: multiply. Outlook and Wind unknown, Humidity High: Sunny No $\frac{5}{14}$; Overcast Yes $\frac{4}{14}$; Rain $\frac{5}{14} \times \frac{3}{5} = \frac{3}{14}$ Yes and $\frac{5}{14} \times \frac{2}{5} = \frac{2}{14}$ No. total Yes $\frac{7}{14}$, No $\frac{7}{14}$: a tie
- a mixed leaf gives its weight to the classes in the proportion of its training rows, not all to its majority

## In Java
- `play` from week 7 (link) throws a `NullPointerException` for a missing outlook. this one returns the share of Yes and takes `null` for unknown:

```java
static double yes(String outlook,
                  String humidity,
                  String wind) {
  if (outlook == null)
    return (5 * yes("Sunny", humidity, wind)
      + 4 * yes("Overcast", humidity, wind)
      + 5 * yes("Rain", humidity, wind)) / 14;
  if (outlook.equals("Sunny")) {
    if (humidity == null) return 2 / 5.0;
    return humidity.equals("Normal") ? 1 : 0;
  }
  if (outlook.equals("Overcast")) return 1;
  if (wind == null) return 3 / 5.0;
  return wind.equals("Weak") ? 1 : 0;
}
```
- `yes(null, "High", "Weak")` returns 0.6428571428571429
- `yes("Rain", "High", null)` returns 0.6
- `yes("Sunny", "High", null)` returns 0.0: Wind is never asked under Sunny

## When to use which
- filling: simple, works with any model; one guess treated as a fact
- fractional rows: no guess, uncertainty shows in the answer; only where the tree algorithm supports it; more work, since one row can visit many leaves
- both assume the unknown values are spread like the known ones. false when the gap has a reason: people with a high income leaving income blank. then "missing" can be made a value of its own, with its own branch: the gap itself may tell something. needs training rows with gaps in that column
- few gaps: the choice seldom changes the tree. many gaps in a column: question the column

## Deeper, each in a closed `details class="answers"` block, short

**Gain ratio with a gap**
- C4.5 divides by split information. rows with unknown value count there as one more group: sizes 5, 3, 5, 1 of 14: 1.809. ratio $0.199 / 1.809 = 0.110$

**What scikit-learn does**
- its trees build no fractional rows. `DecisionTreeClassifier` (checked in version 1.9.1) accepts gaps (NaN) in number columns
- growing: for each threshold, tries all rows with a gap on the left, then all on the right, keeps the better
- predicting: a gap goes the side learned in training. if that column had no gaps in training at that node, the side with more training rows
- text categories must be turned into numbers first, gap or no gap

**Surrogate splits in CART**
- CART as first published: each question keeps backup questions on other columns that send rows the same way most often. value missing: use the first backup that can be answered
- works well only when another column agrees closely with the one that is missing. scikit-learn does not have it

## Remember
- filling: one guess, before the tree. C4.5: every branch, in parts
- growing: gain from known rows only, times the known share: $\frac{13}{14} \times 0.214 = 0.199$; row shared 5/13, 3/13, 5/13
- predicting: down every branch, weights added by class: Yes $\frac{9}{14} = 0.643$
- assumes unknown values are spread like known ones

## Test yourself (answers in the closed aside)
1. A node asks "age above 30?". Of 100 rows, 85 have a known age; 60 of those are above 30. How does C4.5 send a row with no age? Answer: down both: $60/85 = 0.706$ to above 30, $25/85 = 0.294$ to the other
2. In question 1, the gain on the 85 known rows is 0.200. What gain is compared with the other columns? Answer: $0.85 \times 0.200 = 0.170$
3. Finished tennis tree. Outlook unknown, Humidity Normal, Wind Strong. Class and share? Answer: Sunny, Normal: Yes 5/14. Overcast: Yes 4/14. Rain, Strong: No 5/14. Yes, 9/14 = 0.643
4. Same tree. Outlook and Wind unknown, Humidity Normal? Answer: Yes $\frac{5}{14} + \frac{4}{14} + \frac{3}{14} = \frac{12}{14} = 0.857$; No $\frac{2}{14}$
5. Same tree. Temperature unknown, all else known. What changes? Answer: nothing; the tree never asks Temperature
6. Why can a new row not be filled with the most common value of its class? Answer: its class is what is being predicted
7. From the post on gain ratio: why divide the gain by split information? Answer: gain favours columns with many values; split information charges for many small groups
8. Draw from memory D12 going down the three branches, with its part and the new counts in each. Answer: 5/13, 3/13, 5/13; (2.385, 3), (3.231, 0), (3.385, 2)

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $H(8, 5)$ | "H of 8 and 5": entropy of 8 Yes rows and 5 No rows; the counts may be fractions |
| $\frac{13}{14}$ | "thirteen fourteenths": known share, rows with a known value over all rows at the node |

## Figures, once each
- `parts`: D12 divided over the three branches; bar = its part, then new Yes and No counts, then branch weight. triangle = Yes, square = No (say this in the caption; the figure has no key). weights add to 14. with "Share the row"
- `guesses`: D12's weight in each branch when filled with Sunny, Overcast or Rain, and in parts; gain of Outlook at the right. after `parts`
- `vote`: the new day going down all three branches, weight on each, strip below with the weights added by class. with the prediction
- captions must not name colours
