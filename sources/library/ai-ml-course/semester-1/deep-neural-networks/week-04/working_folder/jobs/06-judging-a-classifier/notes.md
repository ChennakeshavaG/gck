# Facts for "Judging a classifier: the confusion matrix, precision, recall and F1"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- class 1 = positive class, class 0 = negative class, a threshold turns a number into a class: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/
- the sigmoid neuron, $\hat{y}$ as a probability, straight boundary, the 0.5 threshold: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- MSE, MAE, $R^2$ for a regression network: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- the same scores in the machine learning course: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- training, validation and test sets; first look at precision, dogs among cats: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- confusion matrix of 2,500 reviews, class imbalance, a model that always gives the common class: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- false positive and false negative in fraud checks and spam filters, setting a cut-off: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- spam filter whose detection rate is its recall: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/
- recall and precision as a condition turned round: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/
- data leakage from a column: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/

Later posts, to be named as coming later:
- week 5: more than two classes, false positive rate, costs of the mistakes, choosing between two models: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/
- week 5: breast cancer notebook, scaler fitted on training rows only: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/

## What problem this solves
- regression model: scored by how far its numbers are from the true ones. mean squared error, mean absolute error, $R^2$ (links)
- classifier: gives a class. each answer right or wrong. "how far off" has no meaning for a class
- two ways to be wrong, usually with different costs: a healthy patient called sick; a sick patient sent home
- so: count the answers of each kind. the counts tell how often the model is right, which mistakes it makes, how well it finds the cases it looks for
- counted on test rows, never seen in training (link). settings of the model, the threshold too, chosen on a separate validation set, not on the test rows (link)

## Ten points and a boundary. Figure `tenpoints`
- straight boundary, as a single sigmoid neuron draws (link). class 1 = positive class = the class the model looks for. class 0 = negative class (link)
- triangles = class 1, five of them. squares = class 0, five of them. tinted side: model says 1. outlines = wrong answers
- question before the count: how many triangles rightly called 1? how many squares wrongly called 1? -> 4 and 2
- **true positive** (TP): is 1, model says 1. here 4
- **false negative** (FN): is 1, model says 0. here 1
- **false positive** (FP): is 0, model says 1. here 2
- **true negative** (TN): is 0, model says 0. here 3
- naming rule: second word = what the model said (positive 1, negative 0). first word = was that right. a false negative = a "no" that should have been a "yes"

## The confusion matrix. Figure `matrix`
- **confusion matrix**: table of actual class against predicted class, number of examples in each cell (link: met with 2,500 reviews)
- layout here: rows actual, columns predicted, class 1 first
- each example in exactly one cell, so the counts add to all examples: $4 + 1 + 2 + 3 = 10$
- `matrix`: the four counts. diagonal from top left to bottom right = right answers. two highlighted cells = the two mistakes
- names from statistics: **Type I error** = false positive, an alarm with nothing behind it. **Type II error** = false negative, a real case missed (link: fraud checks and spam filters showed both)
- layouts differ: some books put predicted in the rows. scikit-learn (Python library for machine learning): actual in rows, but class 0 first, so top left is TN, not TP. read the labels before the numbers

## Four scores from four counts. Figure `cells`
- `cells`: four copies of the matrix. filled cells = top of the fraction. filled and outlined together = bottom. precision reads a column, recall reads a row. F1 panel: "4 x 2" = TP counted twice

$$
\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN} = \frac{4 + 3}{10} = 0.70
$$

$$
\text{Precision} = \frac{TP}{TP + FP} = \frac{4}{4 + 2} = 0.667
$$

$$
\text{Recall} = \frac{TP}{TP + FN} = \frac{4}{4 + 1} = 0.8
$$

$$
F_1 = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}} = 0.727
$$

- **accuracy**: share of all answers that are right, 7 of 10. both kinds of mistake in one number, so no sign of which kind
- **precision**: of the examples called positive, the share that are. six points called 1, four are: right two times in three when it says 1. "predicted 1" column. false positives pull it down (link: dogs among cats)
- **recall**: of the real positives, the share found. five triangles, four found. "actual 1" row. false negatives pull it down. also **sensitivity**, mostly in medicine; also detection rate (link: spam filter)
- same top, TP. one term of the bottom differs: FP for precision, FN for recall. each watches one kind of mistake
- comparison, a database query: precision = share of returned rows that you wanted. recall = share of the rows you wanted that came back. a query returning the whole table: recall 1, poor precision (when most rows are unwanted)
- as probabilities: recall = $P(\text{says 1} \mid \text{is 1})$, precision = $P(\text{is 1} \mid \text{says 1})$. bar = "given". same cell TP over two different totals (link)
- no value when the bottom is 0: precision, when nothing is called positive. recall, when the test rows hold no positive
- TN is in none of precision, recall, F1. matters when negatives are very common: 990 healthy, 10 sick. TN is large and lifts accuracy whatever happens to the ten. precision and recall use only the cells that involve the positive class

## F1: one number for two. Figure `means`
(keep "F1: one number for two" as this section's heading: another page links to it)
- why: comparing models with two numbers is awkward. one may have the better precision, the other the better recall
- **F1 score**: **harmonic mean** of precision and recall. between 0 and 1
- harmonic mean of two positive numbers $a$, $b$: reciprocal of the average of their reciprocals

$$
H = \frac{2}{\frac{1}{a} + \frac{1}{b}} = \frac{2ab}{a + b}
$$

- familiar case: same distance out at 60 km/h and back at 40 km/h. average speed 48 km/h, not 50: more time spent at the slower speed
- from the counts: reciprocal of precision $(TP + FP)/TP$, of recall $(TP + FN)/TP$ (TP above 0)

$$
F_1 = \frac{2}{\frac{TP + FP}{TP} + \frac{TP + FN}{TP}} = \frac{2\,TP}{2\,TP + FP + FN}
$$

- ten points: $\frac{8}{8 + 2 + 1} = \frac{8}{11} = 0.727$
- small number, large reciprocal, and that dominates the sum. so the harmonic mean stays near the smaller number: never as much as twice the smaller one
- `means`: two number lines. ten points: F1 0.727 and plain mean 0.733 almost together. one poor score, precision 1.0 and recall 0.1: plain mean 0.55 halfway, F1 0.18 near the smaller
- that second model: right every time it says positive, finds one positive in ten. $F_1 = \frac{2 \times 1.0 \times 0.1}{1.1} = 0.18$
- F1 high only when both are high. F1 = 1 only with no false positives and no false negatives (and at least one positive found)
- precision = recall: F1 equals both. happens when FP = FN (TP above 0)
- so: F1 is the usual single score when both kinds of mistake matter

## Why precision and recall pull against each other. Figure `thresholds`, then demo `threshold`
(keep "Why precision and recall pull against each other" as this section's heading: another page links to it)
- logistic regression gives a probability $\hat{y} = \sigma(z)$ between 0 and 1, not a class. **threshold** turns it into a class: 1 if $\hat{y}$ is at or above it, else 0
- so far 0.5 (link). but a choice, made after training. can be moved without training again
- one patient, two thresholds: $z = 0.4$, $\hat{y} = 0.599$. threshold 0.5: class 1. threshold 0.7: class 0. patient really class 1: 0.5 gives a true positive, 0.7 a false negative. one example does not settle which threshold is better; all the counts do
- scores for the ten points, made up to fit the figure at 0.5. for one trained neuron the score grows with distance from the boundary into the tinted side, falls on the other side
  - triangles (class 1): 0.92, 0.84, 0.76, 0.54, 0.34. 0.54 = the one just inside the boundary, 0.34 = the wrong one
  - squares (class 0): 0.66, 0.60, 0.44, 0.24, 0.12. 0.66 and 0.60 = the two wrong ones, 0.44 = nearest the boundary on the other side
- question before the figure: threshold up from 0.5 to 0.7. which counts can only fall, which can only rise (or stay the same)? -> TP and FP fall, FN and TN rise
- `thresholds`: same ten scored points at 0.3, 0.5, 0.7. P = precision, R = recall. outlines = wrong
- threshold up: points move from "says 1" to "says 0", never the other way
  - a square moves: false positive becomes true negative. precision up
  - a triangle moves: true positive becomes false negative. recall down
- threshold down: the reverse. FP up, FN down, or unchanged when no score lies between the old and the new threshold

| Threshold | TP | FP | FN | TN |
| --- | --- | --- | --- | --- |
| 0.3 | 5 | 3 | 0 | 2 |
| 0.5 | 4 | 2 | 1 | 3 |
| 0.7 | 3 | 0 | 2 | 5 |

| Threshold | Precision | Recall | F1 | Accuracy |
| --- | --- | --- | --- | --- |
| 0.3 | 0.625 | 1.0 | 0.769 | 0.7 |
| 0.5 | 0.667 | 0.8 | 0.727 | 0.7 |
| 0.7 | 1.0 | 0.6 | 0.75 | 0.8 |

- threshold up: recall falls or stays, never rises. reason: TP can only shrink, TP + FN = number of real positives = 5, fixed
- precision usually rises, not at every step: a triangle leaving before the next square makes it dip (a question at the end finds such a threshold)
- **precision-recall trade-off**: for one trained model, moving the threshold usually trades one for the other. recall rises only when the threshold falls
- cause: the scores of the two classes overlap. here triangles at 0.34 and 0.54 lie below squares at 0.60 and 0.66. so no threshold gives precision 1.0 and recall 1.0 together
- no overlap: a threshold between the two classes makes no mistake
- both better across the board: needs a better model, scores that keep the classes further apart
- demo `threshold`: same ten points on a score line, slider for the threshold, matrix and four scores counted again live. starts at 0.50, steps of 0.02
  - guess first: lowest threshold with precision 1.0? highest with recall still 1.0?
  - answers, after the demo: recall 1.0 up to 0.34 (a score equal to the threshold counts as 1). precision 1.0 from 0.68, the first step above the highest square at 0.66. no threshold gives both
  - above 0.92 nothing is called 1: precision has no value, demo shows "no 1s"

## Which mistake costs more
(keep "Which mistake costs more" as this section's heading: another page links to it)
- score to watch depends on the problem: which mistake costs more there. not every score is needed for every model

| Problem | The worse mistake | Watch |
| --- | --- | --- |
| Diagnosing cancer | FN: a sick patient told they are well | recall |
| Flagging cheating in an exam | FP: an honest student accused | precision |
| Spam filter | FP: a real email sent to spam | precision |

- diagnosis: healthy person told they may have cancer: more tests, cost, worry, but the tests clear them. sick person sent home: may be found only when harder to treat. so recall counts more, threshold set low (link: setting a cut-off)
- cheating: nobody punished unless it is certain. false positives kept down. precision counts more, threshold set high
- spam: a spam mail in the inbox costs one click. a real mail in the spam folder may never be read. precision
- F1: when both mistakes matter

## When accuracy misleads: a screening test, worked
- accuracy: a fair score when the classes are about equally common and the two mistakes cost about the same. one class rare: says little on its own
- 95 percent of examples negative: a model that always says "negative" has accuracy 0.95, finds no positive (link)
- worked case, made-up counts. 2,000 people screened for a disease, 100 have it. sick = positive class. threshold 0.5. TP 85, FN 15, FP 190, TN 1,710
- question first: compute accuracy, then the accuracy of a model that calls everyone healthy. which model is better?
- check: $85 + 15 = 100$ sick, $190 + 1710 = 1900$ healthy
- accuracy:

$$
\frac{85 + 1710}{2000} = \frac{1795}{2000} = 0.8975
$$

- everyone healthy: right on the 1,900 healthy, wrong on the 100 sick. accuracy $1900/2000 = 0.95$, higher. recall $0/100 = 0$: finds nobody. precision has no value, nobody called sick
- reason: 95 percent of the people are healthy, so accuracy mostly counts how the healthy were labelled. the 190 false alarms cost more accuracy than the 85 sick people found bring in
- the test: recall $85/100 = 0.85$. precision $85/275 = 0.309$, about 3 in 10 alarms real. F1 $170/375 = 0.453$
- so the test with the lower accuracy is the useful one. alarms lead to a second test
- same test, threshold down from 0.5 to 0.3, made-up counts: more people called sick. TP 94, FN 6, FP 380, TN 1,520

| | Threshold 0.5 | Threshold 0.3 |
| --- | --- | --- |
| FN, sick people missed | 15 | 6 |
| FP, false alarms | 190 | 380 |
| Recall | 0.85 | 0.94 |
| Precision | 0.309 | 0.198 |
| Accuracy | 0.8975 | 0.807 |

- 9 fewer sick people missed, 190 more false alarms. accuracy fell, yet for a serious disease with a cheap, safe second test it can be the better choice
- steps for any two-class table: which class is positive -> the four counts, check they add up -> the scores -> accuracy of always giving the common class -> which mistake costs more, and the score that watches it
- F1 with the rare class as the positive class: a usual choice with imbalanced classes, because it leaves the large TN out. with the common class as positive, F1 is high and hides the same failure
- one line, link only: false positive rate, putting costs on the mistakes, choosing between two models, more than two classes: week 5 (link)

## Data leakage
(keep "Data leakage" as this section's heading: other pages link to it)
- **data leakage**: information reaches training that the model will not have when it is used (link: a leaking column)
- matters for a classifier as much as for a regression model
- common case: scaler fitted on all rows before the split into training and test. mean and spread used on the training rows then carry information from the test rows
- effect: scores can come out better on those test rows than on new data (often a small effect for a scaler)
- fix: split first. fit the scaler on the training rows only. apply it unchanged to the test rows, as the breast cancer notebook of week 5 does (link)
- choosing the threshold on the test rows has the same effect: the score then flatters the chosen threshold. choose on validation rows, score once on test rows

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $TP$, $FN$ | "true positives", "false negatives": of the examples that are 1, those called 1 and those called 0 |
| $FP$, $TN$ | "false positives", "true negatives": of the examples that are 0, those called 1 and those called 0 |
| $F_1$ | "F one": harmonic mean of precision and recall |
| $H$ | "H": harmonic mean of two numbers $a$ and $b$ |
| $z$ | "z": the neuron's weighted sum |
| $\hat{y}$ | "y hat": the neuron's output $\sigma(z)$, probability of class 1 |
| $\sigma$ | "sigma": the sigmoid |
| $P(A \mid B)$ | "P of A given B": probability of $A$ when $B$ is known |

## To remember
- four cells: TP, FN, FP, TN. second word = what the model said, first = was it right
- rows actual, columns predicted: diagonal right. FP = Type I error, FN = Type II error
- accuracy $(TP + TN)/\text{all}$. precision $TP/(TP + FP)$. recall (sensitivity) $TP/(TP + FN)$
- F1 = $2\,TP/(2\,TP + FP + FN)$, harmonic mean, stays near the smaller
- threshold up: FP to TN and TP to FN. precision usually rises, recall falls or stays. threshold down: the reverse
- recall when a missed case is costly, precision when a false alarm is
- rare class: compare accuracy with always giving the common class
- preprocessing fitted on training rows only

## Test yourself
1. eight test examples, (true, predicted): (1, 1), (1, 1), (1, 0), (1, 1), (0, 0), (0, 0), (0, 1), (0, 0). TP, TN, FP, FN, then accuracy, precision, recall, F1? -> 3, 3, 1, 1. accuracy $6/8 = 0.75$, precision $3/4 = 0.75$, recall $3/4 = 0.75$, F1 $6/8 = 0.75$. precision equals recall, so F1 equals both
2. ten scored points, threshold 0.4. counts, precision, recall, F1, accuracy? precision against threshold 0.3: up or down, why? -> says 1: triangles 0.92, 0.84, 0.76, 0.54, squares 0.44, 0.60, 0.66. TP 4, FP 3, FN 1, TN 2. precision $4/7 = 0.571$, recall $4/5 = 0.8$, F1 $8/12 = 0.667$, accuracy $6/10 = 0.6$. down from 0.625: from 0.3 to 0.4 the triangle at 0.34 left "says 1", no square did
3. 1,000 patients, 50 sick. model calls 80 sick, 40 of them are. precision, recall, F1 with sick as positive, then with healthy as positive. which F1 shows how well the sick are found? -> sick: TP 40, FP 40, FN 10, TN 910. precision $40/80 = 0.5$, recall $40/50 = 0.8$, F1 $80/130 = 0.615$. healthy: TP 910, FP 10, FN 40, TN 40. precision $910/920 = 0.989$, recall $910/950 = 0.958$, F1 $1820/1870 = 0.973$. the first: half of those called sick are well, one sick patient in five missed. with the common class as positive F1 hides it, as accuracy does, 0.95 either way
4. precision or recall counts more, why: (a) donated blood screened for a virus before use. (b) a filter that deletes, without review, comments it judges abusive -> (a) recall. missed infected blood reaches a patient; a clean sample wrongly flagged is thrown away or tested again. (b) precision. a false positive deletes a harmless comment, nobody to put it back; a missed abusive comment can still be reported
5. $z = -0.1$ for a patient who is really class 1. $\hat{y}$ (link, sigmoid)? class at threshold 0.5 and at 0.4? name each outcome. which count can grow over all patients when the threshold is lowered? -> $\hat{y} = 1/(1 + e^{0.1}) = 0.475$. at 0.5 class 0, a false negative. at 0.4 class 1, a true positive. lower threshold: recall can rise, false positives can grow
6. confusion matrix from memory, rows actual, columns predicted, class 1 first. name the cells, mark Type I and Type II, the row recall reads, the column precision reads -> top row TP, FN. bottom row FP, TN. FP Type I, FN Type II. recall: top row, TP and FN. precision: left column, TP and FP
7. 800 light bulbs checked, 40 faulty. faulty = positive. TP 30, FN 10, FP 50, TN 710. (a) accuracy, and accuracy of a checker that calls every bulb fine? (b) precision, recall, F1? (c) threshold down from 0.5 to 0.3: what can happen to FP, FN, recall? (d) a faulty bulb can start a fire, a good bulb thrown away costs little: which score, which way to move the threshold? -> (a) $740/800 = 0.925$, against $760/800 = 0.95$ with no faulty bulb found. (b) $30/80 = 0.375$, $30/40 = 0.75$, F1 $60/120 = 0.5$. (c) FP up or same, FN down or same, recall up or same. (d) recall, down

## Figures and demo (names, what each shows, where it helps)
- `tenpoints`: ten points, boundary, tinted "says 1" side, three wrong points as outlines. first section, before the count
- `matrix`: the four counts, two mistakes highlighted. confusion matrix section
- `cells`: which cells each score uses. before the formulas or right after
- `means`: F1 against the plain mean, two pairs. F1 section
- `thresholds`: ten scored points at 0.3, 0.5, 0.7. after the question about moving the threshold
- demo `threshold`: drag the threshold. after the tables of the three thresholds
