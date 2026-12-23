# Facts for "Overfitting in decision trees"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Log base 2 throughout. Gains from unrounded entropies. Counts written (Yes, No), or (Allow, Reject) for the shapes.

## Links (full addresses, use each once or more)
- overfitting, bias, variance in general, error against complexity: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- the tennis tree, leaf, root, depth, majority, why not take the tree that fits exactly, boundaries parallel to an axis: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- information gain: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/
- ID3 grown in full, the 14 days, the nine shapes, the rule for an empty branch: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/
- the shapes tree on four new rows, confusion matrix, training / validation / test rows, XOR: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/
- best cut of a number column, 97.5 on the ten incomes, gain 0.281: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/
- noise and outliers, and how they differ: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- one far row moves the cut of a least squares line; logistic regression holds: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/
- regularization keeps weights small: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/

Named in words, no link: pruning (next post, this week).

## The two errors, a short reminder
- training error: share of training rows predicted wrong. error on new rows: same share, on rows kept out of growing. error = 1 - accuracy
- underfitted: too simple, both errors high, close together. remedy: more complexity
- overfitted: training error low, error on new rows clearly higher. it has fitted the noise too. remedy: less complexity
- wanted: lowest error on new rows, somewhere between
- general treatment in week 4 (link). here: what it looks like in a tree, where complexity = number of questions, or depth

## One noisy row. Figures `noisy`, then `redrawn`
- tennis tree from the 14 days. Sunny branch asks Humidity: High is No (D1, D2, D8), Normal is Yes (D9, D11)
- a 15th day: D15 = Sunny, Hot, Normal, Strong, class No. suppose the class was recorded wrongly: noise
- old tree says Yes for it: Sunny, then Normal. ask the reader first: should the tree change?

**Way one: keep the tree, grow that leaf further**

| Day | Temperature, wind | Played? |
| --- | --- | --- |
| D9 | Cool, Weak | Yes |
| D11 | Mild, Strong | Yes |
| D15 | Hot, Strong | No |

- the leaf now holds (2, 1), entropy 0.918. columns left: Temperature, Wind
- Temperature: Cool (1, 0), Mild (1, 0), Hot (0, 1). all pure. weighted entropy 0, gain 0.918
- Wind: Weak (1, 0), Strong (1, 1). weighted entropy $\tfrac23 \times 1 = 0.667$, gain 0.252
- Temperature wins. one leaf becomes three leaves of one day each. 15 of 15 training days right
- what the new leaf claims: sunny, normal humidity, hot: No. evidence: one day, and that one wrong
- figure `noisy`: the leaf with three days, then the three leaves

**Way two: run ID3 again on all 15 days**
- root: Outlook still, gain 0.280 (Humidity 0.078, Wind 0.078, Temperature 0.064). Overcast and Rain branches unchanged
- Sunny node: 6 days, (2, 4), entropy 0.918

| Question | Groups | Gain |
| --- | --- | --- |
| Temperature | Hot (0, 3), Mild (1, 1), Cool (1, 0) | 0.585 |
| Humidity | High (0, 3), Normal (2, 1) | 0.459 |
| Wind | Weak (1, 2), Strong (1, 2) | 0 |

$$
\begin{aligned}
&\text{Temperature: } \tfrac{3}{6} \times 0 + \tfrac{2}{6} \times 1 \\
&\quad + \tfrac{1}{6} \times 0 = 0.333 \\
&\text{gain } 0.918 - 0.333 = 0.585
\end{aligned}
$$

- with 14 days at this node: Humidity 0.971, Temperature 0.571. Humidity won easily. one row reverses the order
- new Sunny branch: Temperature first. Hot No (D1, D2, D15). Cool Yes (D9). Mild (D8 No, D11 Yes): one more question. Humidity and Wind tie there with gain 1; Humidity taken, being first in the table. High No, Normal Yes
- so one row changed a question, and everything under it
- predictions for other days change too. Sunny, Cool, High, Weak: old tree No, new tree Yes. Sunny, Hot, Normal, Weak: old tree Yes, new tree No
- figure `redrawn`: the Sunny branch before and after
- better here: leave D15 predicted wrong, 14 of 15
- but only because we were told it is noise. in real data nothing marks a noisy row. a tree grown without limits fits it and nobody notices. so the remedy cannot be "delete the noisy rows"; it has to be a limit on the tree
- if D15 were a true day, it would still be one day: weak evidence for a rule. rows decide, more of them

## Perfect on its training rows. Figure `ticks`
- shapes tree from ID3 (link): root Shape. Round: Reject. Square: Size, Big Allow, Small Reject. Oval: Colour, Green Reject, Brown Allow, Black Reject (no training row there, so majority of the Oval rows: 1 Allow, 2 Reject)
- training: 9 of 9, error 0
- four rows held back:

| Row | Shape, colour, size | True; tree says |
| --- | --- | --- |
| 10 | Oval, Black, Small | Reject; Reject |
| 11 | Round, Brown, Big | Allow; Reject |
| 12 | Square, Brown, Big | Allow; Allow |
| 13 | Oval, Green, Small | Allow; Reject |

- 2 of 4 right, error 0.5. rows 11 and 13 wrong
- error 0 against 0.5: sign of overfitting. only a sign: with four rows one answer moves the error by 0.25
- why not judge a tree by its training rows? a tree with no limits gets them all right whenever no two rows have the same features and different classes. true even when the classes are random. so 9 of 9 says nothing about new rows
- "Brown or any other colour: Allow" under Oval instead of ID3's rule: row 10 wrong too, 1 of 4. this post keeps ID3's rule
- look at leaf sizes: Square Small holds one row (row 6), Oval Brown one row (row 8). a rule from one row
- figure `ticks`: rows 1 to 13, right or wrong

## Error against size. Figures `regions`, then `curves`
- nine rows and four rows are few. a bigger experiment, made-up points, two number features $x_1$ and $x_2$, each from 0 to 20
- class plus: 5,200 points. 5,000 in a round cloud (Gaussian, bell-shaped in each direction) centred at (10, 10), standard deviation $\sqrt{2} = 1.41$. 200 more spread evenly over the square: the noise
- class o: 5,200 points spread evenly over the whole square
- 10,400 in all. 1,040 (10%) for training, 9,360 for measuring. repeated 10 times with new random points, errors averaged. entropy, one binary cut at a time, the most useful cut first
- size = number of questions (inner nodes). leaves = questions + 1, for binary trees. number of questions and depth: related, different. depth = longest path from the root
- ask the reader first: how many questions does a box need? four: left side, right side, bottom, top

| Questions | Wrong, training rows | Wrong, new rows |
| --- | --- | --- |
| 1 | 32.4% | 34.2% |
| 2 | 17.1% | 18.7% |
| 4 | 8.5% | **9.4%** |
| 10 | 8.1% | 9.7% |
| 30 | 6.4% | 10.8% |
| 50 | 4.8% | 12.0% |
| 100 | 1.7% | 13.9% |
| no limit, about 129 | 0% | 14.6% |

- 1 to 3 questions: both errors high, close together: underfitted
- 4 or 5: lowest on new rows. 5 gives the same as 4 to the precision shown
- after that: training error goes on falling to 0, error on new rows climbs: overfitted
- 9.4% is not 0: some o points lie inside the box, some plus points outside. no tree gets those right on new rows, except by luck
- figure `regions`, one of the ten runs. 4 questions: one box round the cloud, $x_1$ from 6.75 to 13.24, $x_2$ from 6.46 to 13.32. 9.3% wrong on new rows. 50 questions: box broken up, thin strips out to single points, 12.1% wrong. its training error 4.7% against 8.1%
- in that 50-question tree: 51 leaves, 12 of them hold one training row, 20 hold three or fewer
- figure shows about 100 of the 1,040 training points; filled triangle = plus, empty square = o; tinted = called plus
- figure `curves`: both errors against number of questions
- which tree is better, 4 or 50? 4. simple is not the same as useless: it has the shape of the pattern
- how to choose the size: lowest error on rows held back. never from the training curve: it only falls, so it always points to the biggest tree. the flattening of the training curve does not show the place either
- rows used to choose the size are validation rows. a final score needs rows not used for that (link, using and judging)
- same recipe in a textbook's run: lowest about 10% at 4 or 5 questions, about 17% at 150, training error 0 at about 150. same shape
- condition: the best size depends on the data. 4 here since the pattern is a box. a pattern with more parts needs more questions
- 10% for training is unusual. 70/30 or 80/20 is common, so that training rows represent the data well. small share makes overfitting easy to see
- would more training rows cure it? with 80% for training (8,320 rows): tree without limit asks about 1,000 questions, still 14.1% wrong on new rows. 4 questions: 8.7%. more rows bring more noise to memorize. for an unlimited tree on noisy classes, limits are needed too

## Why trees overfit easily
- nothing in the method stops it: grows until every leaf is pure or columns run out. can end at one row per leaf
- low bias: with enough questions a tree can take almost any shape. high variance: a few different training rows give a different tree. the 15th tennis day showed it
- measured in the experiment: two trees grown from two different training sets, what share of the square do they disagree on (average over all pairs of the ten)? 4 questions 2.8%. 50 questions 8.5%. no limit 13.1%
- deeper means fewer rows per node, so chance decides more questions

**Useless columns make it worse**
- each node keeps the best of all columns. with many columns, some useless one looks good by luck
- the ten loans (3 Yes, 7 No): best real cut, Income below 97.5, gain 0.281. add one column of random numbers. its order against the classes: 120 equally likely arrangements ($\binom{10}{3}$, "ten choose three"). in 48 of them its best cut gains as much as Income or more. 40%
- five such columns: chance that at least one does so: $1 - 0.6^5 = 0.922$
- condition: ten rows. with many rows a random column seldom gains much. but deep nodes have few rows, whatever the table's size
- in the experiment, 20 random columns added: tree without limit 14.6% to 15.8% wrong. 4-question tree unchanged, 9.4%

## What to do
- one aim: a less complex tree
- **limit the depth**: at most $d$ questions on a path. binary splits: at most $2^d$ leaves. depth 4: at most 16
- **training rows per leaf**: a split is allowed only if every branch gets at least so many training rows. training rows, not nodes
- **minimum gain**: split only if the gain reaches a threshold. weakness: XOR, first gain 0 (link using and judging)
- **pruning**: grow, then cut back; next post. limits while growing are pre-pruning, also next post
- the right values are not known beforehand: try several, keep the one with the lowest error on validation rows

**The 15 days again, at least 2 rows per branch**
- Sunny node: Temperature not allowed, Cool has one day. Humidity (3 days, 3 days) allowed, gain 0.459. chosen
- Normal leaf (2, 1): Temperature gives single days, Wind gives Weak one day. neither allowed. stop. majority: Yes
- result: the old tree exactly. D15 outvoted 2 to 1. 14 of 15
- depth at most 2 alone does not do it: Sunny node still picks Temperature (0.585). limits act differently

**In scikit-learn** (Python library; copy exactly)

```python
from sklearn.tree import DecisionTreeClassifier

tree = DecisionTreeClassifier(
    criterion="entropy",
    max_depth=4,
    min_samples_leaf=25,
)
```

- `max_depth` depth limit. `min_samples_leaf` training rows per leaf. `min_impurity_decrease` minimum gain, multiplied by the share of all rows that reach the node. `max_leaf_nodes` number of leaves. defaults: no limit on depth, 1 row per leaf
- in the experiment, average of ten runs:

| Limit | Wrong, training rows | Wrong, new rows |
| --- | --- | --- |
| none | 0% | 14.6% |
| depth 2 | 17.1% | 18.7% |
| depth 4 | 8.3% | 9.5% |
| depth 6 | 6.8% | 10.4% |
| 5 rows per leaf | 6.8% | 11.6% |
| 25 rows per leaf | 8.5% | 9.4% |
| depth 4 and 25 rows | 8.5% | 9.4% |

- too tight a limit underfits: depth 2
- 25 fits 1,040 training rows. on 15 rows it would allow no split at all

## Outliers
- outlier: a value far from the rest; noise: random error (link)
- a cut uses only the order of the values. ten incomes, best cut 97.5, weighted entropy 0.600. change 220K to 2,200K: order the same, counts on each side the same. still 97.5, still 0.600. only the cut above 125 moves, 172.5 to 1,162.5, same 0.826
- condition: the row keeps its place in the order. a new row added changes the counts; it counts as one row, however far away it lies
- not immune: an odd row (a far value with a class unlike its neighbours) gets its own leaf in a tree without limits. the strips in `regions` are this. rows per leaf stops it

**Three models, two troubles** (a house price high or low, from area and age)

| Model | Two columns of noise added | Correctly labelled outliers |
| --- | --- | --- |
| Linear regression | affected | strongly affected |
| Logistic regression | affected | less affected |
| Decision tree | strongly affected | locally affected |

- outliers here: area ten times the usual, age 0 or over 100
- linear, noise columns: small weights that fit chance. training error falls, error on new rows rises. regularization helps
- logistic, noise columns: same reason
- tree, noise columns: strongest when grown deep. picks a noise column at a small node, and everything below depends on it
- linear, outliers: squared error makes one far row count heavily; the line turns towards it. earlier example (link): one far row at 30 moves the cut from 5 to 6.16 and a right row turns wrong
- logistic, outliers: a far row on its own correct side costs almost nothing, since the sigmoid is already near 0 or 1, so it hardly pulls. condition: correct side of the boundary. a far row on the wrong side does pull
- tree, outliers: the cuts hardly move; odd small leaves may appear. small harm with limits, moderate to strong in a deep tree
- a sign in the first column for all three: training score up, score on new rows down

## Worked question: two trees
- ask the reader before the answer

| Tree | Limits | Training; test accuracy |
| --- | --- | --- |
| A | none, one row per leaf allowed | 99%; 71% |
| B | depth at most 4, at least 25 rows per leaf | 86%; 83% |

- which one overfits? A. gap 28 points, against 3 for B
- why does B do well on new rows? limited: at most 16 leaves (binary splits), each backed by 25 rows or more. it cannot follow single rows, so it keeps to patterns many rows share
- how do the limits act? they lower variance and raise bias a little: B's training accuracy is 13 points lower. worth it here, test 12 points higher
- which to use? B
- second question: two trees grown on the same rows by the same method, one with half the depth limit of the other. true or false: the shallower one has less variance? true: fewer questions, more rows in each leaf, so other training rows change it less. careful: lower variance is not always lower error on new rows. too shallow underfits (depth 2 above)

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $x_1$, $x_2$ | "x one, x two": the two number features of the experiment |
| $d$ | "d": the largest depth allowed |
| $2^d$ | "two to the d": the most leaves at that depth, with binary splits |
| $\binom{10}{3}$ | "ten choose three": ways to pick 3 rows of 10, which is 120 |

## Remember
- a tree without limits gets its training rows right, noise included. training score cannot judge it
- one noisy row can change a question and all below it
- training error only falls with size. error on new rows falls, then climbs. choose the size on held-back rows
- limits: depth, training rows per leaf, minimum gain, or pruning
- outliers move a cut little; useless columns and wrong classes do the harm

## Test yourself (answers in the closed aside)
1. A tree has training error 0 and error 0.3 on new rows. another 0.12 and 0.14. which overfits, which to use? Answer: the first overfits; use the second
2. Validation errors for depth 1 to 6: 0.31, 0.22, 0.15, 0.16, 0.19, 0.24. training errors: 0.30, 0.20, 0.11, 0.06, 0.02, 0. which depth? what would the training errors choose? which depths underfit? Answer: depth 3. training would choose 6. depths 1 and 2: both errors high and close
3. A leaf holds (4, 1). Wind splits it into (4, 0) and (0, 1). gain? allowed with at least 2 rows per leaf? what does the leaf say then? Answer: entropy 0.722, gain 0.722; not allowed; Yes, one training row wrong
4. Largest income 220K typed as 22K by mistake, class No. does the best cut stay? Answer: the order changes, 22 is now the smallest. counts change: below 97.5 (3, 4), above (0, 3), weighted 0.690. below 80 (0, 4), above (3, 3), weighted 0.600. best cut moves to 80. so an error that changes the order does matter
5. Ten useless columns are added to a table of 30 rows. logistic regression with regularization, or a tree without limits: which suffers more, and why? Answer: the tree; at small nodes some useless column looks best by luck, and all below depends on it
6. From last week: in the shapes tree, what does the empty Black branch under Oval say, and why? Answer: Reject, majority of the Oval rows (1, 2)
7. Draw the two error curves against number of questions from memory; mark the underfitted side, the overfitted side, the size to choose. Answer: training only falls, to 0; new rows falls, lowest, climbs; left underfitted, right overfitted; choose the lowest point of the new-rows curve

## Figures, once each
- `noisy`, `redrawn`, `ticks`, `regions`, `curves`, as described where they are named
- `curves`: solid line = new rows, dashed = training rows, filled dot = lowest
- captions must not say "blue" or name colours
