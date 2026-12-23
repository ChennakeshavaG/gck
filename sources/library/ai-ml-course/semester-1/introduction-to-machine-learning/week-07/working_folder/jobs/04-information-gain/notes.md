# Facts for "Information gain"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Log base 2 throughout.

## Links (full addresses, use each once or more)
- root, leaf, branch, pure node, greedy growing, the finished tennis tree (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy of one group, its formula, its curve, the Java `entropy` method (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- weighted entropy $H(S \mid A)$, splitting, the four days, the Java `weighted` method (post before, same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/

Later, not on the site yet, so named in words with no link:
- the rest of the tennis tree, grown branch by branch: next post of this week
- gain ratio, Gini index, number columns, missing values, columns with a different value in every row: week 8

## What problem this solves
- known so far: weighted entropy scores a question, lowest wins (link). worked on four days, where two columns scored 0
- missing: how much did the question help? 0.5 after a question means little until compared with the entropy before it. from 0.811 a real help, from 0.5 no help at all
- **information gain**: the drop in entropy a question brings. the usual score in books and libraries
- done here in full on 14 rows and four columns, where no column scores 0

## The drop in entropy. Figure `drop`
- the four days: (3, 1), entropy 0.811. after asking Forecast: weighted entropy 0.5 (post before)
- ask the reader before the figure: how much of the 0.811 did Forecast take away?
- $0.811 - 0.5 = 0.311$. that is the gain
- figure `drop`: two bars on one scale, before 0.811, after 0.5, the missing piece 0.311 marked as gain

### The rule

$$
\begin{aligned}
&\text{Gain}(S, A) \\
&= H(S) - \sum_{v} \frac{|S_v|}{|S|} \, H(S_v)
\end{aligned}
$$

- first term: entropy of the class at this node, before the question. second term: the weighted entropy $H(S \mid A)$ of the post before. so $\text{Gain}(S, A) = H(S) - H(S \mid A)$
- $S$ = rows at the node. $A$ = the column (attribute) asked about. $v$ = one of its values. $S_v$ = rows of $S$ with that value. $|S|$ = how many rows
- node being split: **parent node**. groups it makes: **child nodes**. so gain = parent's entropy minus the weighted average of the children's entropies
- described as the expected reduction in entropy. "expected" = average over the rows: one row may land in a child that is more mixed than the parent, the average still does not rise
- unit: bits
- condition: a column of categories, one group per value. a number column needs a cut-off first: week 8

### High or low?
- question: is a high gain wanted, or a low one? high. a gain is something won
- entropy measures how mixed: low is good. gain measures how much of it went away: high is good. easy to swap by mistake
- question: does the gain fall when the weighted entropy is large? yes. parent entropy 1: weighted 0.2 leaves gain 0.8. weighted 0.9 leaves gain only 0.1
- at one node $H(S)$ is the same for every column. so highest gain and lowest weighted entropy always choose the same column (or the same tie). two ways to say one rule
- then why bother with gain: it says how much the question helped, not only which is best. a gain near 0 = hardly worth asking
- caution: compare gains of columns at the same node. a gain of 0.3 at one node and 0.3 at another start from different entropies

### Limits of the gain
- never below 0, since weighted entropy never goes above the entropy before (post before)
- 0 exactly when every child has the same class shares as the parent. Wind in the four days: one value everywhere, $0.811 - 0.811 = 0$
- never above $H(S)$. equal to it exactly when every child is pure. Sky in the four days: $0.811 - 0 = 0.811$
- so with two classes always between 0 and 1. a negative gain, or a two-class gain above 1, means a slip in the arithmetic

## The data: fourteen days of tennis
- target: was tennis played that day, Yes or No. four columns, all categories. the finished tree for these rows was shown earlier (link). now: how its root is found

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

- plan: 1. entropy of the class once. 2. for each column: count, entropy of each group, weighted entropy, gain. 3. highest gain is the root
- counts written (Yes, No). whole table: (9, 5)

$$
\begin{aligned}
H(9, 5) &= -\tfrac{9}{14} \log_2 \tfrac{9}{14} - \tfrac{5}{14} \log_2 \tfrac{5}{14} \\
        &= 0.940
\end{aligned}
$$

- 0.410 and 0.531 are its two terms, already worked in the entropy post
- question: is 0.940 the entropy of the target column? yes, of the class column alone. no other column used yet. it belongs to the node being split, so also called the parent entropy
- it also shows the balance of the classes: near 1, so fairly even

## Wind
- Weak: D1, D3, D4, D5, D8, D9, D10, D13. 8 days, (6, 2)
- Strong: D2, D6, D7, D11, D12, D14. 6 days, (3, 3)
- check: 6 + 3 = 9 Yes, 2 + 3 = 5 No. group counts must always add back to the parent's counts
- ask the reader: one of the two entropies needs no calculation. which? $H(3, 3) = 1$, an even mix. (tempting wrong answer: 0. 0 is for a pure group)
- $H(6, 2)$: $\tfrac68 = \tfrac34$, so the same shares as (3, 1): 0.311 + 0.5 = 0.811
- weights: 8 of 14 days are Weak, 6 of 14 Strong

$$
\begin{aligned}
H(S \mid \text{Wind}) &= \tfrac{8}{14} \times 0.811 + \tfrac{6}{14} \times 1 \\
  &= 0.464 + 0.429 \\
  &= 0.892
\end{aligned}
$$

(the rounded parts add to 0.893. exact sum 0.8922)

$$
\text{Gain}(S, \text{Wind}) = 0.940 - 0.892 = 0.048
$$

- question: where does 0.811 come from? entropy of the Weak days only, $H(6, 2)$. it is one group's entropy, not the answer yet: weight it, add the Strong part, subtract from 0.940
- very little gained: about 5 percent of 0.940. but only the other columns can say whether it is the lowest

## Humidity. Figure `splits`
- High: D1, D2, D3, D4, D8, D12, D14. 7 days, (3, 4)
- Normal: D5, D6, D7, D9, D10, D11, D13. 7 days, (6, 1)
- ask the reader before calculating and before the figure: which group is nearly even, which leans one way? will Humidity beat Wind?
- guess: (3, 4) almost even, so close to 1. (6, 1) mostly Yes, so clearly lower

$$
\begin{aligned}
H(3, 4) &= -\tfrac37 \log_2 \tfrac37 - \tfrac47 \log_2 \tfrac47 \\
        &= 0.524 + 0.461 = 0.985
\end{aligned}
$$

$$
\begin{aligned}
H(6, 1) &= -\tfrac67 \log_2 \tfrac67 - \tfrac17 \log_2 \tfrac17 \\
        &= 0.191 + 0.401 = 0.592
\end{aligned}
$$

- 0.592 is not close to 0, although 6 of 7 are Yes: the entropy curve is steep near its ends, one odd row costs a lot (link)

$$
\begin{aligned}
H(S \mid \text{Humidity}) &= \tfrac{7}{14} \times 0.985 \\
  &\quad + \tfrac{7}{14} \times 0.592 \\
  &= 0.788
\end{aligned}
$$

$$
\text{Gain}(S, \text{Humidity}) = 0.940 - 0.788 = 0.152
$$

- common slip: forgetting the weights $\tfrac{7}{14}$. $0.940 - 0.985 - 0.592$ is negative, impossible for a gain, so the slip shows itself
- figure `splits`: the same 14 days split by Humidity and by Wind, side by side. filled triangle = Yes, empty square = No. number under each group = its entropy. Humidity gains about three times as much
- why Humidity wins although its High group is almost as mixed as Wind's Strong group: its Normal group is 6 to 1 and holds half the days

## Outlook and Temperature. Figure `gains`
- ask the reader to work out Outlook before reading on. three groups now, same steps

| Value | Yes, No | Entropy |
| --- | --- | --- |
| Outlook: Sunny | (2, 3) | 0.971 |
| Outlook: Overcast | (4, 0) | 0 |
| Outlook: Rain | (3, 2) | 0.971 |
| Temperature: Hot | (2, 2) | 1 |
| Temperature: Mild | (4, 2) | 0.918 |
| Temperature: Cool | (3, 1) | 0.811 |

- shortcuts: (2, 3) and (3, 2) have the same entropy, which class is which does not matter. (4, 0) pure, 0. (2, 2) even, 1. (4, 2) same shares as (2, 1), 0.918. (3, 1) known, 0.811. only $H(2, 3)$ is new: $0.529 + 0.442 = 0.971$

$$
\begin{aligned}
H(S \mid \text{Outlook}) &= \tfrac{5}{14} \times 0.971 \\
  &\quad + \tfrac{4}{14} \times 0 \\
  &\quad + \tfrac{5}{14} \times 0.971 \\
  &= 0.694
\end{aligned}
$$

- gain of Outlook: 0.247
- Temperature, weights 4, 6 and 4 of 14:

$$
\begin{aligned}
H(S \mid \text{Temp}) &= \tfrac{4}{14} \times 1 \\
  &\quad + \tfrac{6}{14} \times 0.918 \\
  &\quad + \tfrac{4}{14} \times 0.811 \\
  &= 0.911
\end{aligned}
$$

- gain of Temperature: 0.029
- last digit: $0.940 - 0.694$ gives 0.246, but unrounded entropies give 0.2467, so 0.247. some books print 0.246 and 0.151 for Outlook and Humidity: rounding on the way. the order is the same
- ask before figure `gains`: which column is the root?

| Column | Weighted entropy | Gain |
| --- | --- | --- |
| Outlook | 0.694 | 0.247 |
| Humidity | 0.788 | 0.152 |
| Wind | 0.892 | 0.048 |
| Temperature | 0.911 | 0.029 |

- figure `gains`: every bar is 0.940 long, cut into what is still mixed and the gain. longest gain is at the same time shortest rest: why the two rules agree
- **Outlook is the root**: highest gain. main reason: Overcast is pure, 4 days, all Yes, a leaf at once
- even the best question takes away only about a quarter of the entropy (0.247 of 0.940). Sunny and Rain are still mixed, 5 days each, and need more questions: next post
- greedy (link): gain looks one question ahead only. a column with a small gain now can be the best one inside a branch later

### In Java. Copy exactly

```java
static double gain(int[] parent, int[]... groups) {
  return entropy(parent) - weighted(groups);
}
```

- uses `entropy` and `weighted` of the two posts before (links)
- with `int[] all = {9, 5};`, `int[] weak = {6, 2};` and `int[] strong = {3, 3};`, `gain(all, weak, strong)` returns 0.04812703040826949
- condition: the groups' counts must add up to the parent's counts, class by class. the method does not check it

## From counts alone. Figure `twenty`
- no table needed: class counts of the parent and the children are enough
- example 1: node with 20 rows, 12 of class A, 8 of class B. a question splits it into (9, 1) and (3, 7). how good is it?
- check first: 9 + 3 = 12, 1 + 7 = 8
- parent: $H(12, 8) = 0.442 + 0.529 = 0.971$
- children: $H(9, 1) = 0.137 + 0.332 = 0.469$. $H(3, 7) = 0.521 + 0.360 = 0.881$

$$
\begin{aligned}
\tfrac{10}{20} \times 0.469 + \tfrac{10}{20} \times 0.881 &= 0.675 \\
0.971 - 0.675 &= 0.296
\end{aligned}
$$

- judgement: a useful split. about 30 percent of the parent's entropy gone. one child nearly pure, and the two children lean to different classes
- figure `twenty`: these 20 rows and the two groups of ten
- example 2, ask the reader to do it first: 14 loans, 9 repaid, 5 defaulted. split by income: High (6, 2), Low (3, 3). good split?
- parent $H(9, 5) = 0.940$. High 0.811. Low 1. weighted 0.892. gain 0.048. same counts as Wind, so same numbers: only counts matter, not what the column means
- judgement: a poor split. about 5 percent gone. Low income is an even mix, tells nothing about repaying
- a second way to see it: name the common class in each group and count rows right
  - 20 rows: before, all A, 12 right. after, A in one, B in the other: 9 + 7 = 16 right
  - 14 loans: before, all repaid, 9 right. after: 6 + 3 = 9 right. nothing better
- no fixed line between good and poor. compare with the entropy it started from, and with the gains of the other columns at that node

### One weakness
- the day's name (D1 to D14) as a column: 14 groups of one row, all pure, weighted entropy 0, gain 0.940, the highest possible. useless for a new day
- so gain favours columns with many different values. leave out row numbers and names. a repair, the **gain ratio**: week 8

## The names: Hunt's algorithm, ID3, C4.5, CART
- **Hunt's algorithm**: the general scheme. rows at a node all of one class: make a leaf. otherwise choose a question, split, and do the same in each branch. does not fix which measure chooses the question
- **ID3** (Iterative Dichotomiser 3): that scheme with information gain as the measure. columns of categories, one branch per value
- some notes use Hunt's algorithm for the version with weighted entropy and ID3 for the version with gain. both choose the same columns, so they grow the same tree (ties broken the same way)
- **C4.5**: follows ID3. uses the gain ratio. also takes number columns and missing values
- **CART** (Classification and Regression Trees): for classes usually the Gini index, another measure of how mixed a group is. every split has exactly two branches
- table:

| Name | Measure | Branches |
| --- | --- | --- |
| Hunt's | not fixed | not fixed |
| ID3 | information gain | one per value |
| C4.5 | gain ratio | one per value; two for a number |
| CART | Gini index | always two |

- gain ratio and Gini index: week 8

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $S$ | "S": the rows at the node being split |
| $A$ | "A": the column, or attribute, asked about |
| $v$ | "v": one value of that column |
| $S_v$ | "S v": the rows of $S$ whose value is $v$ |
| $\lvert S \rvert$ | "size of S": how many rows |
| $H(S)$ | "H of S": entropy of the class at the node |
| $H(S \mid A)$ | "H of S given A": weighted entropy after asking $A$ |
| $\text{Gain}(S, A)$ | "gain of S and A": the drop in entropy |
| $H(9, 5)$ | "H of nine, five": entropy of a group with 9 Yes and 5 No |

## Remember
- gain = entropy before minus weighted entropy after
- entropy: low is good. gain: high is good
- at one node, highest gain = lowest weighted entropy, always the same column
- gain is between 0 and the entropy of the node
- tennis: Outlook 0.247, the root. then Humidity 0.152, Wind 0.048, Temperature 0.029
- ID3 = Hunt's scheme with information gain

## Test yourself (answers in the closed aside)
1. Ten rows, (6, 4), split into (4, 0) and (2, 4). gain? Answer: parent 0.971. weighted $0.4 \times 0 + 0.6 \times 0.918 = 0.551$. gain 0.420
2. Without a calculation: 16 rows, (8, 8), split into (4, 4) and (4, 4). gain? Answer: 0. both children have the same shares as the parent
3. Someone gets a gain of 1.2 on a table with two classes, another gets $-0.05$. what can be said? Answer: both wrong. gain is never below 0 and never above the parent's entropy, which is at most 1 for two classes
4. Two people score the same columns at the same node. one takes the lowest weighted entropy, the other the highest gain. can they choose different columns? Answer: no, except when two columns tie. the parent's entropy is the same number for all
5. From the post before: ten loans, (3, 7), entropy 0.881. home owner: weighted 0.690. marital status: weighted 0.685. gains, and which first? Answer (from unrounded values): home owner 0.192, marital status 0.196. marital status, by very little
6. A library always splits a node in two and uses the Gini index. ID3, C4.5 or CART? Answer: CART
7. Draw from memory two bars of length 0.940, for Outlook and for Wind, each cut into what is left and the gain. Answer: Outlook 0.694 and 0.247. Wind 0.892 and 0.048

## Figures, once each
- `drop`: before, after, and the missing piece. `splits`: Humidity and Wind on the same 14 days; caption should say the number under each group is its entropy. `gains`: four bars of equal length, cut in two. `twenty`: 20 rows into two groups of ten
