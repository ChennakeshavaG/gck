# Facts for "More than two classes: one-vs-all and one-vs-one"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed. Data sets are made up, unless a line says otherwise. A short post: main path is one-vs-rest, one-vs-one, how many models, softmax in brief, averages over classes, the summary table. The rest goes near the end.

## Links (full addresses, use each once or more)
- the output $h$ as a probability of class 1, log odds: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/
- boundary, $h \ge 0.5$, cross entropy: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/
- training by gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/
- meaning of a coefficient, penalty, `C`: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/
- validation, folds: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/
- precision, recall, F1, the three-class fruit table: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/
- rare classes, class weights, threshold: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/
- ROC curve, AUC: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/
- multi-class classification, the term first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- nearest neighbours, a vote among neighbours: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- decision tree: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- multi-class model with one output for each class: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/
- softmax in full: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- cross-entropy for many classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- macro and weighted averages in full, top-K: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/

## What problem this solves
- logistic regression: one output $h$, probability of the positive class. answers yes or no
- many real problems: more than two classes. a rating: good, better, best. a shape: triangle, square, cross
- each row belongs to exactly one of $K$ classes, $K > 2$: multi-class classification
- idea: keep the two-class model, use it several times, combine the answers. two ways: **one-vs-rest**, **one-vs-one**
- third way: one joint model with softmax
- works for any two-class classifier, not only logistic regression
- some models take many classes as they are: a decision tree, nearest neighbours. no such trick needed

## One-vs-rest. Figure `rest`
- **one-vs-all** (OvA), also **one-vs-rest** (OvR): two names for one thing, both in the opening. "one-vs-rest" used from here on. one model for each class: this class positive, all other classes together negative
- triangle, square, cross. three models:

| Model | positive | negative |
| --- | --- | --- |
| $h_1$ | triangle | square, cross |
| $h_2$ | square | triangle, cross |
| $h_3$ | cross | triangle, square |

- $h_k(x)$: model $k$'s estimate of the probability that $x$ is in class $k$
- every model trains on all the rows. only the labels change: 1 for its own class, 0 for the rest
- each trained as usual: cross entropy, gradient descent. each has its own parameters
- `rest`: fifteen rows, three classes, then the three yes-or-no problems. filled: the positive class. dashed: the fitted boundary. a cross here is a class, like the triangle and the square
- choosing: put the new row through all $K$ models, take the class with the largest output

$$
\text{predicted class} = \text{the } k \text{ with the largest } h_k(x)
$$

- question to the reader before the answer: a new row gets 0.2 from the triangle model, 0.7 from the square model, 0.1 from the cross model. which class?
- square: 0.7 is the largest
- no threshold 0.5 used here. outputs 0.2, 0.4, 0.3: every model says "not mine", still square, the largest. outputs 0.6, 0.8, 0.1: two models say "mine", square
- outputs come from separate models: need not add to 1. 0.45, 0.30, 0.60 add to 1.35. (0.2, 0.7, 0.1 add to 1 only by chance.) 0.45, 0.30, 0.60: third class
- to report them as probabilities: divide each by their sum. 0.60/1.35 = 0.444. the order stays the same
- cost of this way: negatives outnumber positives when the classes are of similar size. $K$ equal classes: 1 positive for every $K - 1$ negatives. $K = 10$: 1 to 9. imbalance, remedies in post 06

## One-vs-one. Figures `duel`, `vote`
- **one-vs-one** (OvO). one model for each pair of classes. trained only on the rows of those two classes. rows of all other classes left out
- which of the two is called positive: free choice, must be written down. below each class is positive once

| Model | positive | negative | left out |
| --- | --- | --- | --- |
| 1 | triangle | square | cross |
| 2 | cross | triangle | square |
| 3 | square | cross | triangle |

- `duel`: the same fifteen rows, one pair in each panel. faded: the class that model never saw
- predicting: each model votes for one of its two classes. output $\ge 0.5$: the positive one. below 0.5: the other one. most votes wins
- worked example, one new row:

| Model | output | vote |
| --- | --- | --- |
| triangle or square | 0.2 | square |
| cross or triangle | 0.6 | cross |
| square or cross | 0.3 | cross |

- output 0.2 for triangle in the first model: $1 - 0.2 = 0.8$ for square
- votes: triangle 0, square 1, cross 2. cross
- `vote`: the three outputs, the votes, the totals
- question to the reader: the row is really a cross. the triangle-or-square model never saw a cross. is its vote a problem?
- it has to vote for a class that is wrong. does no harm if the two models that know crosses are right: cross gets 2 votes, nobody else can have more than 1
- general: if all $K - 1$ models that include the true class are right, it gets $K - 1$ votes. every other class lost to it, so has at most $K - 2$. the true class wins
- check: the votes add up to the number of models
- tie possible. three classes: 1, 1, 1. broken by adding the outputs for each class (worked near the end)

## How many models. Figure `count`
- $K$ classes
  - one-vs-rest: $K$
  - one-vs-one: $\frac{K(K-1)}{2}$. each of $K$ classes meets $K - 1$ others, every pair counted twice, so halve

| Classes | one-vs-rest | one-vs-one |
| --- | --- | --- |
| 3 | 3 | 3 |
| 4 | 4 | 6 |
| 5 | 5 | 10 |
| 8 | 8 | 28 |
| 10 | 10 | 45 |

- with 2 classes one ordinary model is enough
- `count`: straight line against a curve that bends up
- size of each training set. 4 classes, 100 rows each:

| | one-vs-rest | one-vs-one |
| --- | --- | --- |
| models | 4 | 6 |
| rows for each | 400 | 200 |
| positive, negative | 100, 300 | 100, 100 |

- one-vs-one: more models, each smaller, and balanced when the two classes are of equal size. a pair of unequal classes stays unequal
- one-vs-rest usually preferred: fewer models to train, store and run, and one output for each class
- one-vs-one makes sense when training time grows much faster than the number of rows (some support vector machines), or when a pair is easier to separate than one class from all the rest

## One joint model: softmax
- one-vs-rest models are trained apart, none knows the others' outputs
- **softmax** regression (multinomial logistic regression): one weighted sum $z_k$ for each class, all turned together into $K$ probabilities that always add to 1. trained together, one cost. largest probability chosen
- formula, one line: $e^{z_k}$ divided by the sum of $e^{z_j}$ over all classes. full treatment: link, softmax and its cost
- current scikit-learn: `LogisticRegression` with its default solver (`lbfgs`) does this for three or more classes. `OneVsRestClassifier` and `OneVsOneClassifier` ask for the other two. older books and older versions: one-vs-rest was the default
- its `liblinear` solver takes two classes only (checked in version 1.9): wrap it in `OneVsRestClassifier`

## One score for all classes: macro and micro
- each class can be the positive one in turn: a precision, a recall and an F1 for each class (post 05). how to join them into one number?
- **macro average**: plain mean of the per-class values. every class counts the same, large or small
- **micro average**: add the TP, FP and FN of all classes first, then one division. every row counts the same, so large classes lead
- example, 100 rows, actual in rows, predicted in columns, classes A, B, C:

| | said A | said B | said C | total |
| --- | --- | --- | --- | --- |
| **is A** | 76 | 3 | 1 | 80 |
| **is B** | 4 | 10 | 1 | 15 |
| **is C** | 3 | 1 | 1 | 5 |
| **total** | 83 | 14 | 3 | 100 |

- question to the reader: 87 of 100 are right. which average of the recalls will show the trouble with C?

| | precision | recall | F1 |
| --- | --- | --- | --- |
| A | 76/83 = 0.916 | 76/80 = 0.950 | 0.933 |
| B | 10/14 = 0.714 | 10/15 = 0.667 | 0.690 |
| C | 1/3 = 0.333 | 1/5 = 0.200 | 0.250 |
| macro | 0.654 | 0.606 | 0.624 |
| micro | 0.870 | 0.870 | 0.870 |

- F1 from counts: A 152/163, B 20/29, C 2/8
- micro working: TP $= 76 + 10 + 1 = 87$. FP $= 7 + 4 + 2 = 13$. FN $= 4 + 5 + 4 = 13$. $87/(87 + 13) = 0.87$
- why FP and FN are equal: each mistake is an FP for the class that was said and an FN for the class that was missed
- so micro precision = micro recall = micro F1 = accuracy, when each row has exactly one true class and one predicted class, and all classes are counted
- 4 of 5 C rows missed: macro recall 0.606 shows it, micro 0.87 hides it
- rare classes matter: macro. every row matters the same: micro, which is the accuracy
- macro F1: the mean of the F1 values (scikit-learn's way). not the F1 of macro precision and macro recall, which is 0.629 here
- third kind, weighted average, by class size: link, DNN post
- the fruit table of post 05 (predicted in rows, actual in columns, 130 pieces). precisions 31/44 = 0.705, 27/45 = 0.600, 26/41 = 0.634: macro 0.646. recalls 31/42 = 0.738, 27/48 = 0.5625, 26/40 = 0.650: macro 0.650. micro 84/130 = 0.646. classes of similar size: the averages almost agree
- ROC with several classes: one curve for each class against the rest, from that class's probability. $K$ curves, $K$ areas. their plain mean: macro AUC

## Logistic regression on one page
Two columns, each row with its link:

| Part | In short |
| --- | --- |
| Model | weighted sum $z = \theta^T x$, then the sigmoid (week-05/06) |
| Output | $h$, probability of class 1, between 0 and 1 (week-05/06) |
| Boundary | $\theta^T x = 0$ at threshold 0.5. straight in the features given (week-05/07) |
| Cost | cross entropy. no false valleys (week-05/07) |
| Training | gradient descent. no closed form (week-06/01) |
| Coefficient | one unit more of $x_j$, others fixed: odds times $e^{\theta_j}$ (week-06/02) |
| Penalty | keeps the parameters small. scikit-learn's `C`: small `C`, strong penalty (week-06/02) |
| Checking | validation rows or folds (week-06/04) |
| Measures | confusion matrix, precision, recall, F1 (week-06/05) |
| Threshold | set by the cost of the mistakes (week-06/06), or read off the ROC curve (week-06/07) |
| Many classes | one-vs-rest, one-vs-one or softmax (this post) |

- against linear regression: same weighted sum, same aim of a small error. different: output between 0 and 1, cost is cross entropy, not squared error

## In code. Output run and checked, scikit-learn 1.9
- Iris: real data, 150 flowers, 4 measurements, 3 kinds, 50 of each. 60 test rows

```python
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.multiclass import (
    OneVsOneClassifier, OneVsRestClassifier)

X, y = load_iris(return_X_y=True)  # 3 classes
X_tr, X_te, y_tr, y_te = train_test_split(
    X, y, test_size=0.4, stratify=y,
    random_state=0)

base = LogisticRegression(max_iter=1000)
rest = OneVsRestClassifier(base).fit(X_tr, y_tr)
pairs = OneVsOneClassifier(base).fit(X_tr, y_tr)
joint = base.fit(X_tr, y_tr)  # softmax

print(len(rest.estimators_))   # 3 models
print(len(pairs.estimators_))  # 3 models

for model in (rest, pairs, joint):
    pred = model.predict(X_te)
    print(
        round(model.score(X_te, y_te), 3),
        round(f1_score(
            y_te, pred, average="macro"), 3),
        round(f1_score(
            y_te, pred, average="micro"), 3))
# one-vs-rest  0.933 0.933 0.933
# one-vs-one   0.983 0.983 0.983
# softmax      0.983 0.983 0.983

# one ROC curve for each class, areas averaged
p = joint.predict_proba(X_te)
print(round(roc_auc_score(
    y_te, p, multi_class="ovr"), 3))  # 1.0
```
- columns: accuracy, macro F1, micro F1
- one-vs-rest: 4 of 60 wrong. the other two: 1 of 60. one split of a small data set: weak evidence about which way is better
- macro F1 agrees to three places here: the three classes have equal size and few mistakes. micro F1 is the accuracy always
- `multi_class="ovr"` in `roc_auc_score`: needs probabilities that add to 1 in each row
- area 1.0 with one wrong label: the area judges the order of the rows within each class's own column. the label compares columns

## More worked questions
### From the parameters to the class
- two features, $x = (1, 2, 3)$ with $x_0 = 1$. one-vs-rest parameters:

| Class | $\theta$ | $z$ | $h$ |
| --- | --- | --- | --- |
| triangle | $(1, -0.6, -0.4)$ | $1 - 1.2 - 1.2 = -1.4$ | 0.198 |
| square | $(-1.15, 0.25, 0.5)$ | $-1.15 + 0.5 + 1.5 = 0.85$ | 0.701 |
| cross | $(0.1, -1, -0.1)$ | $0.1 - 2 - 0.3 = -2.2$ | 0.100 |

- square
- shortcut: the sigmoid always rises, so the largest $z$ has the largest $h$. comparing the $z$ values is enough
- number of parameters with $n$ features: $n + 1$ for each model. here 3 models, 9 parameters

### Four classes, six votes
- classes A, B, C, D. winners: A-B: A. A-C: C. A-D: A. B-C: C. B-D: B. C-D: C
- votes: A 2, B 1, C 3, D 0. sum 6. class C

### An output of exactly 0.5
- triangle or square 0.2, cross or triangle 0.5, square or cross 0.3
- rule $h \ge 0.5$ is positive: the second vote goes to cross. votes 0, 1, 2. cross

### A tie
- triangle or square 0.6: triangle. cross or triangle 0.9: cross. square or cross 0.7: square. one vote each
- add each class's outputs, using $1 - h$ for the negative class:

| Class | outputs | sum |
| --- | --- | --- |
| triangle | 0.6 + 0.1 | 0.7 |
| square | 0.4 + 0.7 | 1.1 |
| cross | 0.9 + 0.3 | 1.2 |

- cross
- sums used only for a tie. scikit-learn breaks ties the same way, with its own scale for the scores

### Votes, not the largest output (deeper)
- triangle or square 0.55: triangle. cross or triangle 0.3: triangle. square or cross 0.95: square
- triangle 2 votes: triangle wins. the largest single output is 0.95, for square
- 0.95 says only: more like a square than a cross. outputs of different pairs answer different questions, so taking the largest one is a one-vs-rest habit that does not carry over

### A class in the middle (deeper)
- one feature. class 1 near 1 to 3, class 2 near 4.5 to 6.5, class 3 near 8 to 10, five rows each, evenly spaced
- one-vs-rest model for class 2: positives in the middle, negatives on both sides. a single straight boundary cannot separate them. fitted model: 0.333 for every row, its slope is 0
- outputs of the three models:

| $x$ | class 1 | class 2 | class 3 |
| --- | --- | --- | --- |
| 1.5 | 0.957 | 0.333 | 0.000 |
| 5.5 | 0.081 | 0.333 | 0.081 |
| 9.5 | 0.000 | 0.333 | 0.957 |

- the largest is still right for all fifteen rows here, because the other two fall below 0.333 in the middle. not guaranteed in general
- one-vs-one has no such trouble here: each pair is separated by one cut. softmax also gets all fifteen right

## Slips to avoid
- one-vs-rest: applying 0.5 to each model. take the largest
- expecting one-vs-rest outputs to add to 1
- one-vs-one: training a pair on all the rows. only the rows of the two classes
- one-vs-one: forgetting that an output below 0.5 is a vote for the other class
- $K(K-1)$ without the half
- micro average reported beside accuracy as if it were news: same number when each row has one class
- macro average alone: look at the per-class values too

## Symbols
| symbol | how to say it, and what it means |
| --- | --- |
| $K$ | "capital K": number of classes. some books write $n$, which here is the number of features |
| $k$ | "k": one class |
| $h_k(x)$ | "h k of x": output of the one-vs-rest model for class $k$ |
| $z_k$ | "z k": weighted sum for class $k$ |
| $\frac{K(K-1)}{2}$ | "K times K minus 1, over 2": number of pairs |

## To remember
- one-vs-rest: $K$ models, all rows, largest output
- one-vs-one: $K(K-1)/2$ models, two classes each, most votes
- softmax: one model, probabilities add to 1
- macro: mean over classes, shows a weak rare class. micro: pooled counts, equals accuracy when each row has one class

## Test yourself
1. 8 classes. how many models each way? -> one-vs-rest 8, one-vs-one $8 \times 7/2 = 28$
2. one-vs-rest outputs 0.45, 0.30, 0.60. class? is anything wrong with their sum? -> third class. sum 1.35, nothing wrong: separate models
3. 5 classes, 200 rows each. rows, positives and negatives for one model, each way? -> one-vs-rest: 1,000 rows, 200 and 800. one-vs-one: 400 rows, 200 and 200
4. triangle or square 0.7, cross or triangle 0.4, square or cross 0.8. class? -> votes triangle, triangle, square. triangle, 2 votes
5. actual in rows: is A 8, 1, 1. is B 2, 6, 2. is C 0, 3, 7. macro recall and micro recall? why equal? -> recalls 0.8, 0.6, 0.7, macro 0.7. micro 21/30 = 0.7. equal because the classes have the same size
6. a class has 5 rows of 1,000, and its recall is 0. which average shows it? -> macro
7. from the post on measures: for one class of three, which rows are the negatives? -> all rows of the other two classes together
8. draw from memory three groups of points, triangle, square, cross, and the split for each one-vs-rest model -> three drawings, one class against the other two in each
