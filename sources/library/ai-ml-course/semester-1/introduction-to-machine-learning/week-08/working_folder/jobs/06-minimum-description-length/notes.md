# Facts for "Minimum description length"

Fragments on purpose: facts only, no wording to reuse. A short post: one count by hand on the bus trees, one worked question with two trees, where the rule comes from, its limits. The reader knows leaf, question, majority class, overfitting, pruning, surprise in bits.

## Links (full addresses, use each once or more)
- question, leaf, majority class: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- bits, surprise $-\log_2 p$, codes of equal length and rounding up: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- overfitting in trees: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/
- ten bus mornings, full and pruned bus tree, prune set, reduced error pruning, cost complexity pruning: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/
- gain ratio: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/
- Bayes' theorem: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/
- prior, likelihood, posterior, MAP hypothesis: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/

## The problem
- full tree: no training errors, more questions. pruned tree: smaller, some training errors. training error alone always favours the big tree or ties
- pruning settled it with a prune set, rows held out of growing. here: another way, from the training rows only
- needed: size and errors in one unit, so that they can be added. the unit: bits

## Sending the labels
- two people hold the same table, all columns, no class labels. one knows the labels, must send them in few bits
- message: a tree, then the list of rows the tree gets wrong. receiver runs every row down the tree, then corrects the listed rows
- bigger tree: more bits for the tree. more mistakes: more bits for the list
- **minimum description length (MDL)**: among the candidate trees, prefer the one with the smallest total, tree bits + error bits
- both sides agree beforehand on the way of writing (the code)

## The bus trees, counted. Figure `message`
- the ten mornings of the pruning post (link). show the table again:

| Row | Weather, time, colour | Bus |
| --- | --- | --- |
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

- full tree: Weather; under Rain, Colour (Red Late, Blue On time); under Dry, Time (Peak Late, Off On time). 3 questions, 4 leaves, 0 errors
- pruned tree: Weather; Rain is Late; under Dry, Time as before. 2 questions, 3 leaves, 1 error: row 5

Price of each part:
- a question names a column. 3 columns: 1 bit gives only 2 names, 2 bits give 4, so 2 bits. Weather 00, Time 01, Colour 10
- a leaf names a class. 2 classes: 1 bit. Late 0, On time 1
- an error names a row. 10 rows: 3 bits give 8 names, 4 bits give 16, so 4 bits. row 5 is 0101
- two classes only: naming the wrong row is enough, the right label is the other one

- pruned tree, whole message: 00 01 (Weather, Time), 0 0 1 (Late, Late, On time), 0101 (row 5). 11 bits

(ask the reader for the full tree's count first)

| Tree | Questions | Leaves | Errors | Total |
| --- | --- | --- | --- | --- |
| Full | $3 \times 2$ | $4 \times 1$ | $0$ | **10** |
| Colour pruned | $2 \times 2$ | $3 \times 1$ | $1 \times 4$ | 11 |

- full tree shorter by 1 bit. MDL with these prices keeps Colour
- reason: Colour and its extra leaf cost $2 + 1 = 3$ bits, and save one error of 4 bits
- the prune set decided the other way: Colour removed, 5 of 6 right against 3 of 6. the two methods can disagree. more under the limits

## The cost as a formula

$$
\begin{aligned}
\text{cost} ={}& \text{questions} \times \log_2 m \\
&+ \text{leaves} \times \lceil \log_2 k \rceil \\
&+ \text{errors} \times \log_2 n
\end{aligned}
$$

- $m$: columns (attributes) a question can choose from. $k$: classes. $n$: training rows
- $\lceil\ \rceil$: round up to a whole number. a code for one name has a whole number of bits
- $n$ is the number of training rows, not of columns: the error part says which row is wrong. columns are already paid for in $\log_2 m$
- rounding: when $m$ or $n$ is not a power of 2, a fixed code rounds up, as in the bus count. many exercises leave $\log_2 n$ unrounded, so that $n$ can stay a letter. state which one is used
- bus without rounding: 8.755 and 9.492. same order here
- questions with two branches each: leaves = questions + 1. a check on the counts

## Worked: which tree, (a) or (b)? Figure `abtrees`, then `lines`
- 16 columns, each with two values. 3 classes C1, C2, C3. both trees from the same $n$ rows
- (a): 2 questions, 3 leaves, 7 errors. (b): 4 questions, 5 leaves, 4 errors
- (ask the reader: which would you take?) by errors alone: (b). by size alone: (a). the total decides
- question: $\log_2 16 = 4$ bits. leaf: $\lceil \log_2 3 \rceil = 2$ bits, C1 00, C2 01, C3 10, and 11 unused. error: $\log_2 n$

$$
\begin{aligned}
\text{(a)}: \ & 2 \times 4 + 3 \times 2 + 7\log_2 n \\
&= 14 + 7\log_2 n \\
\text{(b)}: \ & 4 \times 4 + 5 \times 2 + 4\log_2 n \\
&= 26 + 4\log_2 n
\end{aligned}
$$

| $n$ | (a) | (b) | Shorter |
| --- | --- | --- | --- |
| 8 | $14 + 21 = 35$ | $26 + 12 = 38$ | (a) |
| 16 | $14 + 28 = 42$ | $26 + 16 = 42$ | equal |
| 32 | $14 + 35 = 49$ | $26 + 20 = 46$ | (b) |

- equal when $14 + 7\log_2 n = 26 + 4\log_2 n$, so $3\log_2 n = 12$, $\log_2 n = 4$, $n = 16$
- below 16 rows: (a). above 16: (b). at 16: the rule does not choose; the smaller tree is a fair pick, easier to read
- why: (b) costs 12 more bits as a tree and saves 3 errors. the 12 is fixed; each saved error is worth $\log_2 n$, more in a longer table
- condition: error counts 7 and 4 held fixed while $n$ changes. in a real table errors usually grow with the rows too; if both counts grow in the same proportion, that favours the tree with fewer errors even more
- answer to such a question: both totals with $n$ in them, the crossing point, then which tree on each side. a number for $n$ is needed for one winner

Quick test for one question with two branches:
- it adds one question and one leaf: $\log_2 m + \lceil \log_2 k \rceil$ bits. it saves $\log_2 n$ per error removed
- keep it when the saving is larger
- bus: price 3, an error 4. Colour removes 1 error, saves 4: stays. Time removes 2 errors, saves 8: stays

## Why the shortest: the most probable tree
- $h$: a hypothesis, here one tree. $D$: the data, here the training labels, with the columns known to both sides
- by Bayes' theorem (link), the most probable tree given the data, the MAP hypothesis (link), has the largest $P(D \mid h)P(h)$. $P(D)$ is the same for every tree, so left out
- $\log_2$ rises with its input: same winner. minus sign: largest becomes smallest

$$
\begin{aligned}
h_{MAP} &= \arg\max_h P(D \mid h)\,P(h) \\
&= \arg\min_h \big[ -\log_2 P(D \mid h) \\
&\qquad\qquad - \log_2 P(h) \big]
\end{aligned}
$$

- the best code gives an event of probability $p$ about $-\log_2 p$ bits (its surprise, link): likely things get short codes. best: smallest average length; exact when $-\log_2 p$ is a whole number
- so $-\log_2 P(h)$ is the length of the tree, $-\log_2 P(D \mid h)$ the length of the labels once the tree is known

$$
h_{MDL} = \arg\min_h \big[ L(h) + L(D \mid h) \big]
$$

- $L(h)$: bits for the tree. $L(D \mid h)$: bits for the errors, 0 when the tree gets every training row right
- the two are the same tree only when the code lengths match the probabilities: $L(h) = -\log_2 P(h)$ and $L(D \mid h) = -\log_2 P(D \mid h)$
- choosing a code is choosing a prior: a tree of $L$ bits is treated as having prior weight $2^{-L}$. short trees are more probable because the code says so, not as a finding from the data
- bus: full tree $2^{-10} \times 1$; pruned $2^{-7} \times 2^{-4} = 2^{-11}$. full tree twice the weight. same answer as 10 against 11 bits

## Occam's razor and overfitting
- **Occam's razor**: among hypotheses that explain the data about equally well, prefer the simplest. a guide for choosing, not a proof that the simple one is true
- MDL turns it into a count: says how much simpler makes up for how many errors
- it can choose a short tree with a few errors over a long tree with none. that is its use against overfitting: a question that repairs one odd row must pay for itself
- no rows held back: all rows can grow the tree. useful when rows are few
- same shape as cost complexity pruning (link): errors plus a price for size. there the price is chosen by trying values on held-back rows; here it comes from the code

## The limits. Figure `bars`
**The winner depends on how the tree is written down**
- the bus message above leaves out something: the receiver does not know which boxes are questions and which are leaves
- one fix: 1 more bit for every box, 1 for a question, 0 for a leaf, boxes read in an agreed order

| Tree | Boxes | Before | With shape |
| --- | --- | --- | --- |
| Full | 7 | **10** | 17 |
| Colour pruned | 5 | 11 | **16** |

- same rows, same trees, other winner. Colour now costs $3 + 2 = 5$ bits (its question, its extra leaf, two more boxes) and saves 4. Time costs 5, saves 8, stays
- this now agrees with the prune set. one small table: not proof that this code is the better one
- another change: 16 columns in the table instead of 3, simple prices. a question costs 4: full $3 \times 4 + 4 = 16$, pruned $2 \times 4 + 3 + 4 = 15$. pruned wins
- so: a difference of a bit or two means little. a large difference is safer. use the prices the question gives, and the same prices for every tree

**Other things the simple formula leaves out**
- 3 or more classes: the receiver also needs the right class of a wrong row. 3 classes: 2 left, 1 more bit per error. (a) $21 + 7\log_2 n$, (b) $30 + 4\log_2 n$, equal at $n = 8$, not 16
- a question on a number must also send its cut: about $\log_2$ of the number of possible cuts
- how many errors are listed

**It compares, it does not judge**
- the smallest total among the trees tried, nothing about trees not tried
- a small total is no estimate of accuracy on new rows. test rows are still needed for that
- compare with no tree at all: ten bus labels sent directly, 1 bit each, 10 bits. the full tree also needs 10, so nothing is saved. ten rows are too few for a tree to pay. a tree shows a real pattern in this sense only when its total is clearly below the plain labels

## In Java
```java
static int bits(int choices) {
  int b = 0;
  while ((1 << b) < choices) b++;
  return b;
}

static int cost(int questions, int leaves,
                int errors,
                int m, int k, int n) {
  return questions * bits(m)
       + leaves * bits(k)
       + errors * bits(n);
}
```
- `bits` is $\log_2$ rounded up, with whole numbers only: `bits(3)` is 2, `bits(10)` is 4, `bits(16)` is 4. fine for table sizes up to $2^{30}$
- `cost(3, 4, 0, 3, 2, 10)` returns 10, `cost(2, 3, 1, 3, 2, 10)` returns 11
- rounds up all three prices, so equal to the formula with $\log_2 n$ only when $m$ and $n$ are powers of 2

## Deeper, one closed `details class="answers"` block, short
**Can 8 rows give 7 errors?**
- not with majority leaves. a leaf that names its majority class gets at least a third of its rows right with 3 classes, and at least one row if any reach it. three leaves: at least 3 of 8 right, so at most 5 errors
- fewest rows for (a), 3 leaves and 7 errors: 11, for example leaves of 6, 3 and 2 rows with 4, 2 and 1 wrong
- the $n = 8$ line is arithmetic practice. the conclusion "(a) below 16" holds for 11 to 15 rows

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $m$ | "m": columns a question can choose from |
| $k$ | "k": classes |
| $n$ | "n": training rows |
| $\lceil x \rceil$ | "ceiling of x": $x$ rounded up to a whole number |
| $h$ | "h": a hypothesis, here one tree |
| $D$ | "D": the data, here the training labels |
| $L(h)$ | "L of h": bits to write the tree |
| $L(D \mid h)$ | "L of D given h": bits to correct its errors |
| $\arg\min_h$ | "arg min over h": the $h$ that gives the smallest value |

## To remember
- total = tree bits + error bits; smallest total wins
- question $\log_2 m$, leaf $\lceil \log_2 k \rceil$, error $\log_2 n$, $n$ the training rows
- few rows favour the small tree; more rows make each error dearer
- no held-back rows needed to choose, but the winner depends on the code

## Test yourself
1. 8 columns, 4 classes. T1: 3 questions, 4 leaves, 5 errors. T2: 5 questions, 6 leaves, 2 errors. totals with $n$ in them? winner at $n = 32$? where does the winner change?
2. someone uses $\log_2 m$ as the price of an error. what is wrong?
3. 16 columns, 3 classes, 64 rows. a question with two branches removes one error. does it pay? and two errors?
4. a tree with no training errors: always the smallest total? give a case from the post
5. (which fits) 40 rows, none to spare; or 100,000 rows. a prune set or description length?
6. (draw it) the totals of (a) and (b) against $n$, with $n$ doubling. mark the crossing

Answers
1. question 3 bits, leaf 2. T1 $9 + 8 = 17$, plus $5\log_2 n$. T2 $15 + 12 = 27$, plus $2\log_2 n$. at 32: 42 and 37, T2. equal at $3\log_2 n = 10$, $n = 2^{10/3} = 10.08$: T1 up to 10 rows, T2 from 11
2. an error entry must say which training row is wrong, so one name out of $n$ rows. $m$ counts columns, already paid in the questions
3. price $4 + 2 = 6$, an error $\log_2 64 = 6$. one error: a tie, no choice from the rule. two errors: saves 12, pays
4. no. bus with the shape bits: full tree 17 with no errors, pruned 16 with one. also with 16 columns, 16 against 15
5. 40 rows: description length, since all rows can grow the tree (with care: a close result depends on the code). 100,000: a prune set, a direct check on rows not used for growing
6. two straight lines. (a) starts lower and is steeper (7 per doubling against 4). they meet at $n = 16$, 42 bits

## Figures
- `message`: the pruned bus tree, bits beside each box, and below it the 11-bit message in three groups: questions 0001, leaves 001, row 5 0101. place in the bus count, after the prices
- `abtrees`: trees (a) and (b) side by side, 4 in each question box, 2 under each leaf; 14 bits and 7 errors, 26 bits and 4 errors. the caption must say the numbers are bits. place before the working for (a) and (b)
- `lines`: total bits against $n$ = 4 to 64, each step a doubling; (a) steeper, (b) flatter, meeting at 16 rows, 42 bits. place after the table of $n$. the vertical axis starts at 20
- `bars`: full and pruned bus tree, tree bits and error bits; top pair with the simple prices (10, 11), bottom pair with one more bit for every box (17, 16). place at the first limit
- no demos
