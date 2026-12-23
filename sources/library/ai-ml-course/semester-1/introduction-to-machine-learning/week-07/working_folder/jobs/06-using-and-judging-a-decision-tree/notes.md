# Facts for "Using and judging a decision tree"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Log base 2 throughout.

## Links (full addresses, use each once or more)
- tennis tree, root, leaf, branch, depth, majority rule at a leaf, the loan trees, greedy growing, missing values, cuts parallel to the axes (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- the four sport days, Sky and AirTemp equally good (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/
- information gain (same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/
- ID3, the empty branch, limits on growing, the shapes table (post before, same week): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/
- confusion matrix, precision, recall, F1 in full: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- training error against validation error as a model grows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- min-max scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- fitting every step on the training rows only: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/
- turning categories into numbers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- XOR, no single straight line divides it: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- imbalanced classes, under and over sampling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/

Named in words, no link:
- ROC curve, cross-validation: week 6
- keeping a tree small, cutting it back, number columns, missing values in trees: week 8

## What problem this solves
- known so far: how a tree is grown from a table (post before)
- missing: how to use it on a new row, how to tell whether it is any good, when a tree is the right choice

## Predicting. Figure `path`
- tennis tree: Outlook at the root. Sunny: Humidity (High No, Normal Yes). Overcast: Yes. Rain: Wind (Strong No, Weak Yes)
- new day: Sunny, Hot, High, Weak. ask the reader first: answer, and which values were read?
- Outlook Sunny, so Humidity. High, so No. two questions. Temperature and Wind never read
- figure `path`: the four values of the day on top, the two that were read lit; below, the tree with the path lit and the other branches marked skipped
- question: is the Wind side ignored completely? yes, for this row. Wind is asked only under Rain; what rainy days did says nothing about a sunny one. a tree cannot weigh the two sides together
- cost of one prediction: at most as many questions as the depth. here at most 2, whether the tree was grown from 14 rows or 14 million, as long as the depth is the same
- like walking down a search tree: one child per step, the rest never visited

### A column the tree never asks
- question: Temperature is nowhere in the tree. must it be supplied once the model is in use?
- the tree does not need it. its value changes no answer
- the input format may still demand it: a method with a fixed list of parameters must be called with all of them; a library may check that a row has the same columns as in training. then send it, any valid value gives the same answer
- or grow the tree again without the column: same tree, since it was never chosen

## Scoring on rows it has not seen
- four sport days, as in the post on weighted entropy:

| Row | Sky, AirTemp, Humidity, Wind, Forecast | Enjoyed? |
| --- | --- | --- |
| 1 | Sunny, Warm, Normal, Strong, Same | Yes |
| 2 | Sunny, Warm, High, Strong, Same | Yes |
| 3 | Rainy, Cold, High, Strong, Change | No |
| 4 | Sunny, Warm, High, Strong, Change | Yes |

- two equally good trees of one question: Sky (Sunny Yes, Rainy No), AirTemp (Warm Yes, Cold No). each right on 4 of 4
- new row 5: Rainy, Warm, Normal, Breeze, Same. true class: Yes
- ask the reader: what does each tree say?
- Sky tree: Rainy, so No. wrong. AirTemp tree: Warm, so Yes. right
- same training score, 4 of 4, different answers on a new row: the training score could not tell the two trees apart
- one row settles nothing about which tree is better in general. it does show why training rows cannot judge a tree
- Breeze never appeared in training. no harm: neither tree asks Wind

### Why the training score misleads
- statement to justify with an example: judging a decision tree by its training data alone is harmful
- a tree grown with no limits gets every training row right, provided no two rows have the same features and different classes. true even when the classes are random noise
- so 100 percent on training rows may only mean that the tree has stored them, noise included: overfitting (link)
- example to use: Sky tree 4 of 4, then wrong on the first new row; shapes tree below, 9 of 9, then 2 of 4
- the harm: a tree that fails in use gets chosen, since the largest tree nearly always looks best on training rows
- cure: score on rows kept out of growing

## Worked: the shapes tree on four new rows. Figures `held` and `matrix`
- table of nine training rows and ID3 tree: end of the post before. tree again:
  - Shape at the root. Round: Reject
  - Square: ask Size. Big: Allow. Small: Reject
  - Oval: ask Colour. Green: Reject. Brown: Allow. Black: no training row; ID3's rule for an empty branch = majority of the Oval rows, 1 Allow and 2 Reject, so Reject
- four rows kept back:

| Row | Shape, colour, size | True action |
| --- | --- | --- |
| 10 | Oval, Black, Small | Reject |
| 11 | Round, Brown, Big | Allow |
| 12 | Square, Brown, Big | Allow |
| 13 | Oval, Green, Small | Allow |

- ask the reader to walk the four rows before the figure
- row 10: Oval, Black: Reject. right
- row 11: Round: Reject. wrong. both Round training rows were Reject, so the tree never asks anything more
- row 12: Square, Big: Allow. right
- row 13: Oval, Green: Reject. wrong. row 9 of the training rows has the very same features and says Reject: no tree can be right on both rows
- figure `held`: the tree, each new row written under the leaf it reaches, the two wrong ones lit
- positive class = Allow
- TP 1 (row 12). FN 2 (rows 11, 13). FP 0. TN 1 (row 10). adds to 4
- figure `matrix`: left, true and predicted for each row. right, the confusion matrix: matrix rows = true class, columns = what the tree says. wrong rows lit
- reminder in one line for each score, then the link

$$
\begin{aligned}
\text{accuracy} &= \tfrac{TP + TN}{4} = \tfrac{2}{4} = 0.5 \\
\text{precision} &= \tfrac{TP}{TP + FP} = \tfrac{1}{1} = 1 \\
\text{recall} &= \tfrac{TP}{TP + FN} = \tfrac{1}{3} = 0.333
\end{aligned}
$$

$$
F_1 = \frac{2 \times 1 \times 0.333}{1 + 0.333} = 0.5
$$

- reading: when it says Allow it was right (one case only). it misses 2 of the 3 objects to allow
- training accuracy 9 of 9 = 1.0, against 0.5 on new rows. wide gap = sign of overfitting. with four rows one answer moves accuracy by 0.25, so a rough sign only
- the other way to draw the Oval branch, in one or two sentences only: "Brown or any other colour: Allow" sends Black to Allow. row 10 is then wrong too, a false positive, and the score is 1 of 4 (accuracy 0.25, precision 0.5, recall 0.333, F1 0.4). this post keeps ID3's rule
- the cure, a smaller tree: week 8

## Comparing models
- question: a logistic regression and two decision trees. compare on training, validation or test scores?
- three sets of rows, three jobs:

| Rows | Used for |
| --- | --- |
| Training | growing or fitting one model |
| Validation | choosing its settings, such as the depth |
| Test | comparing the finished models |

- answer: test scores, all models on the same test rows, same measure
- training score: shows how closely a model fits, which mostly follows how complex it is. says little about how good (link, training against validation error)
- validation score: used to pick settings, so the chosen setting looks a little better there than it is
- test rows: used once, when each model is finished. going back to change a model after seeing the test score turns the test rows into validation rows
- deeper: picking the best of many models by the test score makes the winner's score a little too good as well
- which measure: error or accuracy when classes are balanced and both mistakes cost the same; precision, recall or F1 when they do not. ROC curve: recall (also called true positive rate) against false positive rate, $FP / (FP + TN)$, at every cut-off; week 6

## Same preparation for new rows
- whatever was done to the training rows (fill gaps, scale, encode) is done to every new row, with the same numbers
- salaries in training: 2,000, 20,000, 200,000. min-max (link):

$$
x' = \frac{x - 2{,}000}{200{,}000 - 2{,}000}
$$

- gives 0, 0.091, 1
- new salary 50,000: $48{,}000 / 198{,}000 = 0.242$. learned minimum and maximum used again
- slip 1: no scaling at all: the model gets 50,000 where it has only seen 0 to 1
- slip 2: scaling the new rows by their own minimum and maximum: new salaries 50,000 and 100,000 become 0 and 1. right values 0.242 and 0.495
- a new salary of 300,000 gives 1.505. above 1, and correct: it is larger than any in training
- question: is scaling done before the split into training and test rows? no. split first, then learn minimum and maximum from the training rows, then apply them to both. learned before the split, they carry information about the test rows into training: data leakage (link)
- code view: store the fitted numbers with the model, ship them together
- a tree on its own needs no scaling: a cut asks only which rows are below it, and scaling keeps the order (link, feature scaling). a tree grown on scaled values does need new rows scaled the same way, since its cut-offs are in scaled units

## What trees are good at
- cheap to grow: at each node, count classes for each value of each column left. on category columns, each level of the tree reads each row once per column
- fast to use: at most depth questions
- readable when small: the path is the reason. hundreds of leaves: not readable
- unused columns fall away: Temperature. a copy of a column gains 0 once the first copy has been asked. condition: on few rows a useless column can still gain a little by chance and be picked
- nonlinear boundary without adding any features
- number columns: extreme values matter little, only the order counts for a cut. wrong class labels still do harm

### Categories need no number coding
- statement to justify with an example: changing categories into numbers can be skipped for a decision tree unless something demands it
- gain uses counts only. Outlook on the 14 tennis days: Sunny (2 Yes, 3 No), Overcast (4, 0), Rain (3, 2). gain 0.247. the words are never used in arithmetic
- logistic regression multiplies: $w \times \text{Outlook}$. a weight times "Sunny" means nothing. numbers are required
- numbers can harm: Sunny 0, Overcast 1, Rain 2 claims an order that weather does not have
- exception: scikit-learn's trees accept only numbers. a limit of that library, not of the method. there: one 0 or 1 column per value (one-hot encoding, link)

## What they are bad at

### Greedy
- best question now, never revised (link). no guarantee of the smallest or best tree. trying all trees is out of reach: their number grows far too fast with the number of columns

### One column per question. Figure `stairs`
- each cut is parallel to an axis. a slanted boundary becomes a staircase
- square with sides 1, two number features spread evenly, true boundary the falling diagonal
- figure `stairs`: dashed line = true boundary, thick line = the tree's, shaded = wrong side

| Leaves | Area on the wrong side |
| --- | --- |
| 2 | 25% |
| 4 | 12.5% |
| 8 | 6.25% |

- in this staircase, twice the leaves halves the error, never to 0. logistic regression needs one line
- ask first: how much is wrong with one cut across the middle? (two triangles, each 1/8: a quarter)

### A small change can flip the answer
- cut at an income of 80K, as in the loan tree: 79.9K gives "no default", 80K gives "default", for a divorced applicant with no home. nothing in between
- logistic regression's score changes smoothly, though its class also flips at the cut-off
- also: a few changed training rows can change a question near the root, and everything below it

### Large trees overfit
- without limits a tree goes on until single rows. week 8

### Two columns that only work together. Figure `xor`
- **interaction** between two columns: what one says about the class depends on the value of the other
- staircase lamp with two switches, A and B, each 0 or 1. lamp on when exactly one of them is 1. this is XOR (link)

| A | B | Lamp |
| --- | --- | --- |
| 0 | 0 | off |
| 0 | 1 | on |
| 1 | 0 | on |
| 1 | 1 | off |

- counts (on, off). (2, 2), entropy 1
- ask the reader: gain of A? gain of B?
- A = 0: (1, 1), entropy 1. A = 1: (1, 1), entropy 1. weighted 1, gain $1 - 1 = 0$. B the same, 0
- ask A anyway, then B: four pure groups, gain 1 at the second question. the tree is right on all 4
- figure `xor`: left to right, four rows, after asking A, after asking B. filled triangle = on, empty square = off. A across, B upwards (B = 0 in the lower row)
- so a tree can hold an interaction. gain, which looks at one column at a time, cannot see it coming
- consequence 1: a rule "stop when the gain is too small" stops at the root: one leaf, 2 of 4
- consequence 2: a useless column that gains a little by chance, 0.05 say, is asked before A and B
- a full XOR is the extreme case: with uneven counts A or B usually gains a little alone

## Imbalanced classes
- **class imbalance**: one class far more common. a tree can be grown on it, runs without trouble, and makes a fair **baseline**: a simple model that others must beat
- not immune, a common claim. two reasons it leans to the common class:
  - majority at the leaf. 1,000 rows, 20 of them rare. a leaf holds 30 common and 10 rare: half of all rare rows, 25 percent against 2 percent overall. the leaf still says "common", and all 10 are missed
  - entropy at the root is already small: $H(980, 20) = 0.141$. so no question can gain more than 0.141, and a limit on gain stops the tree early
- so: change the mix of the training rows, or give rare rows more weight (link, sampling). judge by recall and precision of the rare class. always answering "common" is 98 percent accurate here with recall 0

## Where trees are used
- fits: rows with named columns; a class as the target; rules of the "this and this, or that" kind; reasons wanted
- biomedical: disease or not from test results, a doctor can follow the path
- manufacturing: which machine settings lead to a faulty part
- banking: loan approval, where a refusal needs a reason
- make or buy: whether to make a part or buy it, learned from past cases

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $TP$, $TN$ | "true positives", "true negatives": right answers for each class |
| $FP$ | "false positives": the tree said Allow, the truth was Reject |
| $FN$ | "false negatives": the tree said Reject, the truth was Allow |
| $F_1$ | "F one": precision and recall combined |
| $x'$ | "x dash": the scaled value of $x$ |
| $H(980, 20)$ | "H of 980, 20": entropy of a group with those class counts |

## Remember
- prediction: one path, at most depth questions; columns off the path do not matter
- training score cannot judge a tree. shapes: 9 of 9 on training rows, 2 of 4 on new ones
- compare finished models on the same test rows
- new rows get the preparation learned from the training rows
- good: cheap, fast, readable when small, categories as they are. bad: greedy, one column at a time, overfits when large
- interaction: XOR gains 0 at the first question, everything at the second

## Test yourself (answers in the closed aside)
1. Tennis tree. Overcast, Cool, High, Strong. answer, and how many values were read? Answer: Yes, one value, Outlook
2. Ten new rows, positive = default. TP 3, FN 1, FP 2, TN 4. accuracy, precision, recall, F1? Answer: 0.7; 0.6; 0.75; $2 \times 0.6 \times 0.75 / 1.35 = 0.667$
3. Tree A: training 1.00, test 0.78. tree B: training 0.88, test 0.85. logistic regression: training 0.84, test 0.83. same test rows. which one, and what is wrong with A? Answer: B, highest test score. A has overfitted
4. Minimum 10 and maximum 60 learned in training. scale new values 35 and 70. Answer: 0.5 and 1.2. do not learn the range again
5. Two number features, classes divided by a slanted straight line: small tree or logistic regression? a table of categories, and reasons must be given: which? Answer: logistic regression; a small tree
6. Lamp that is on only when both switches are 1. gain of A alone? compare with XOR. Answer: entropy before $H(1, 3) = 0.811$. A = 0: (0, 2), 0. A = 1: (1, 1), 1. weighted 0.5, gain 0.311. A alone says something here
7. Draw from memory the shapes tree with the four new rows at their leaves. Answer: Round Reject (row 11, wrong). Square: Big Allow (row 12, right), Small Reject. Oval: Green Reject (row 13, wrong), Black Reject (row 10, right), Brown Allow

## Figures, once each
- `path`: one day, values read and skipped. `held`: shapes tree with four new rows at their leaves. `matrix`: the same rows in a confusion matrix; caption should say that matrix rows are the true class. `stairs`: slanted boundary, trees of 2, 4 and 8 leaves. `xor`: two switches, entropy before, after one question, after two
