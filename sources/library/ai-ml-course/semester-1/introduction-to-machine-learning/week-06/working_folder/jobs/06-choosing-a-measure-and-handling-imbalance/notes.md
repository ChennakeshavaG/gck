# Facts for "Choosing the measure, the threshold and what to do about rare classes"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Data sets are made up, unless a line says otherwise.

## Links (full addresses, use each once or more)
- the four counts, every measure, vintage cars, model A and its ten customers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/
- resampling, SMOTE, stratified sampling, always "no": /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/
- why training drifts to the common class, stratified split: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- best cut when every mistake counts the same: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/
- a threshold other than 0.5 moves the boundary, weights untouched; cross entropy: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/
- training, validation and test rows; majority-class baseline: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- trees and rare classes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/
- precision against recall as the threshold moves, with a slider: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- costs with three classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/

Name without a link, posts of this week still to come: validation and cross-validation; the ROC curve and the area under it (AUC).

## What problem this solves
- two models, two sets of numbers. one better on precision, other on recall. which one goes to work?
- the measures themselves: post 05 (link). here: which to use, and why
- answer depends on what each mistake costs, how rare the positive class is, and where the threshold sits
- layout as before: actual in rows, predicted in columns, positive first. FN a miss, FP a false alarm

## Which mistake costs more? Figure `uses`
- infection screening. positive: ill
  - FN: ill, told healthy, goes on to infect others. FP: healthy, kept apart for some days
  - miss worse. keep FN low: watch **recall**
- spam filter. positive: spam
  - FN: one spam in the inbox, deleted by hand. FP: a real mail in the spam folder, perhaps never read
  - false alarm worse. keep FP low: watch **precision**
- question to the reader before the figure: in each, which cell hurts most?
- `uses`: two matrices, same layout. outlined cell: costly mistake
- choosing table:

| Situation | Costly mistake | Watch |
| --- | --- | --- |
| infection, cancer screening | miss | recall |
| fraud, when a check is cheap | miss | recall |
| spam filter | false alarm | precision |
| accusing a student of cheating | false alarm | precision |
| both matter about equally | both | F1 |
| classes and costs about equal | same | accuracy |
| threshold not chosen yet | not known | AUC (later post) |

- recall alone never enough: calling everything positive gives recall 1. so: recall first, with precision still acceptable. same for precision: calling only the one surest row can give precision 1
- pushing one: tune for recall, more is called positive, precision usually falls. tune for precision, fewer called positive, recall falls or stays

### Two models, two uses
- given only two rates:

| | FPR | FNR |
| --- | --- | --- |
| Model 1 | 41% | 3% |
| Model 2 | 5% | 25% |

- question to the reader: which for screening, which for spam?
- rates turned into counts. screening, 10,000 people, 1% ill (100 ill, 9,900 healthy):

| | missed (FN) | false alarms (FP) |
| --- | --- | --- |
| Model 1 | 3 | 4,059 |
| Model 2 | 25 | 495 |

- mail, 1,000 mails, 400 spam (600 real):

| | spam let in (FN) | real mail lost (FP) |
| --- | --- | --- |
| Model 1 | 12 | 246 |
| Model 2 | 100 | 30 |

- choice: Model 1 for screening, Model 2 for spam
- screening, the assumption: Model 1 has 22 fewer misses and 3,564 more false alarms. $3564/22 = 162$. better only if one miss is worse than 162 false alarms. a cheap second test for each alarm makes that easier to accept
- spam: Model 1 saves 88 spam but loses 216 more real mails. worse even if both mistakes cost the same

## Writing down a choice and defending it
- five steps, for any story:
  1. name the positive class
  2. say what an FN is and what an FP is, in the words of the story
  3. say which costs more, and why. no costs given: state the assumption
  4. name the measure that counts that mistake, give its value for each model, choose
  5. say what that measure does not show, with its number: the price of the choice
- short model answer, spam: "Spam is the positive class. A false positive is a real mail hidden in the spam folder; a false negative is a spam mail left in the inbox. The lost mail does more harm, so I compare precision: 0.909 for Model 2, 0.612 for Model 1. I choose Model 2. Precision does not show the spam that gets through: recall is 0.75, so 100 of the 400 spam mails reach the inbox." (the 1,000 mails above. working: 300/330, 388/634)
- shortcut before any costs: if one model has no more FN and no more FP than the other on the same rows, and fewer of at least one, it wins whatever the costs
- usual slip: naming a measure with no word on which mistake is costly

### Worked: three tests for a rare disease
- 10,000 people, 150 ill. positive: ill

| | A | B | C |
| --- | --- | --- | --- |
| TP | 135 | 105 | 144 |
| FN | 15 | 45 | 6 |
| FP | 265 | 35 | 816 |
| TN | 9,585 | 9,815 | 9,034 |
| precision | .338 | .750 | .150 |
| recall | .90 | .70 | .96 |
| F1 | .491 | .724 | .259 |
| specificity | .973 | .996 | .917 |

- working for A: 135/400, 135/150, 270/550, 9585/9850
- F1 picks B. but B sends home 45 of 150 ill people
- price a miss in false alarms. let one miss be as bad as $r$ false alarms: cost $= r \times FN + FP$

| $r$ | A | B | C |
| --- | --- | --- | --- |
| 5 | 340 | 260 | 846 |
| 50 | 1,015 | 2,285 | 1,116 |
| 100 | 1,765 | 4,535 | 1,416 |

- $r = 5$: B. $r = 50$: A. $r = 100$: C. every model wins somewhere
- switch points: B to A at $230/30 = 7.7$ (A has 30 fewer misses, 230 more alarms). A to C at $551/9 = 61.2$ (C has 9 fewer misses, 551 more alarms)
- so "B, because it is balanced" is a full answer only with the assumption that misses and alarms are not far apart in cost. serious disease, cheap safe second test: A or C

### Worked: 94.5% against 88%
- 5,000 job applications, 300 deserve an interview (6%). positive: deserves one. Model A accuracy 94.5%, Model B 88%. which is better?
- first compare with always "no": right on 4,700 of 5,000, 94%. A barely above that. B below it
- accuracy cannot decide. ask for the matrix, then precision, recall, F1 of the rare class
- the matrices, once asked for:

| | A | B |
| --- | --- | --- |
| TP, FN | 45, 255 | 240, 60 |
| FP, TN | 20, 4,680 | 540, 4,160 |
| precision | .692 | .308 |
| recall | .15 | .80 |
| F1 | .247 | .444 |

- A finds 45 of 300 good applicants, B 240. if a person reads what the model picks, B is more use. if each pick is costly, A may still be right
- from accuracy alone B could also have been poor: the matrix had to be seen

## F-beta: F1 with a lean
- F1 counts precision and recall equally. **F-beta** lets one count more:

$$
F_\beta = \frac{(1+\beta^2)\,P R}{\beta^2 P + R}
$$

- from counts:

$$
\frac{(1+\beta^2)\,TP}{(1+\beta^2)\,TP + \beta^2 FN + FP}
$$

- $\beta$ above 0. $\beta = 1$: F1. $\beta = 2$, **F2**: leans to recall. $\beta = 0.5$, **F0.5**: leans to precision
- why: in the bottom one FN counts $\beta^2$ times one FP. F2: 4 times. F0.5: a quarter
- the mail counts above, both models:

| | Model 1 | Model 2 |
| --- | --- | --- |
| TP, FN, FP | 388, 12, 246 | 300, 100, 30 |
| precision | .612 | .909 |
| recall | .97 | .75 |
| F1 | .750 | .822 |
| F2 | .868 | .777 |
| F0.5 | .661 | .872 |

- F2 for Model 1: $1940/(1940 + 48 + 246) = 0.868$. F0.5 for Model 2: $375/(375 + 25 + 30) = 0.872$
- F2 picks Model 1, F0.5 picks Model 2. spam: F0.5 fits
- infection screening: F2 fits better than F0.5, a miss is the worse mistake. but its lean is fixed at 4: on the three disease tests F2 is .675, .709, .462, still B. real costs known: use the costs

## The threshold is a setting. Figure `cuts`
- **threshold** $t$: called positive when the probability is at or above $t$. 0.5 only a default. moved without training again
- model A, ten customers (link): + at .93, .81, .66, .54, .47, .42. - at .58, .36, .21, .08
- question to the reader before the figure: raise the threshold to 0.6. what happens to precision, to recall?

| threshold | .6 | .5 | .42 | .35 |
| --- | --- | --- | --- | --- |
| TP, FN | 3, 3 | 4, 2 | 6, 0 | 6, 0 |
| FP, TN | 0, 4 | 1, 3 | 1, 3 | 2, 2 |
| precision | 1 | .80 | .857 | .75 |
| recall | .50 | .667 | 1 | 1 |
| specificity | 1 | .75 | .75 | .50 |
| F1 | .667 | .727 | .923 | .857 |

- `cuts`: same rows, four thresholds. triangles +, squares -. tinted side: called +. outlined: mistakes
- do precision, recall (sensitivity) and specificity change with the threshold? yes, all are counts of calls. one calculation shows it: specificity 3/4 at 0.42, 2/4 at 0.35. a move that passes no row changes nothing
- lower the threshold: recall rises or stays. specificity falls or stays. precision usually falls, can rise (0.5 to 0.42)
- raise it: the reverse. precision usually rises
- rare serious illness: lower threshold, recall up, precision usually down. usually acceptable when a miss is very costly and an alarm only leads to a second test
- best F1 here at 0.42, not at 0.5. ten rows only

## A threshold from costs. Figure `cost`
- story: 2,000 card payments, 100 frauds. at 0.5 the model finds 60 frauds and flags 20 good payments. a missed fraud costs 9,000 rupees, a false alarm 1,000 (a call to the customer). total cost of the mistakes? advice on the threshold?
- TP 60, FN 40, FP 20, TN 1,880
- $40 \times 9000 + 20 \times 1000 = 380{,}000$ rupees. misses: 360,000 of it, 95%
- advice: misses carry nearly all the cost, so lower the threshold. more alarms, fewer misses
- how far? question to the reader: is lower always better?

| threshold | .5 | .2 | .1 | .02 |
| --- | --- | --- | --- | --- |
| FN | 40 | 16 | 10 | 5 |
| FP | 20 | 76 | 110 | 255 |
| recall | .60 | .84 | .90 | .95 |
| precision | .750 | .525 | .450 | .271 |
| F1 | .667 | .646 | .600 | .422 |
| cost | 380 | 220 | 200 | 300 |

- cost in thousand rupees. lowest at 0.1 among these four. at 0.02 the false alarms alone cost 255,000
- `cost`: bar per threshold. filled: misses. outlined: false alarms
- F1 is best at 0.5, cost at 0.1. F1 does not know the costs
- where the best threshold comes from. one payment, probability of fraud $p$, right calls cost nothing:
  - flag it: expected cost $(1 - p)\,C_{FP}$
  - let it pass: expected cost $p\,C_{FN}$
  - flag when the first is smaller:

$$
p > \frac{C_{FP}}{C_{FP} + C_{FN}}
$$

  - here $1000/10000 = 0.1$
  - $C_{FP}$ cost of a false alarm, $C_{FN}$ cost of a miss
  - equal costs give 0.5: the usual rule (link, decision theory)
- conditions: the probabilities can be trusted (of the rows given 0.1, about 1 in 10 really positive). right calls cost nothing. costs the same for every row
- not sure of the probabilities: try many thresholds on validation rows, take the cheapest
- threshold chosen on **validation rows**, never on test rows: test score then too good as a rule. test once at the end
- deeper: if every flagged payment costs 1,000, true ones too: flag when $p\,C_{FN} > C_{FP}$, so $p > 1000/9000 = 0.111$

### In code. Output run and checked
```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

# 10,000 made-up payments, about 5% fraud
X, y = make_classification(
    n_samples=10000, weights=[0.95],
    flip_y=0.01, random_state=0)

# 60% train, 20% validation, 20% test
X1, X_test, y1, y_test = train_test_split(
    X, y, test_size=0.2,
    stratify=y, random_state=0)
X_train, X_val, y_train, y_val = train_test_split(
    X1, y1, test_size=0.25,
    stratify=y1, random_state=0)

def cost(y, yes):
    fn = np.sum((y == 1) & ~yes)
    fp = np.sum((y == 0) & yes)
    return int(9000 * fn + 1000 * fp)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

# choose the threshold on the validation rows
p_val = model.predict_proba(X_val)[:, 1]
cuts = np.arange(0.01, 0.91, 0.01)
best = min(cuts,
    key=lambda t: cost(y_val, p_val >= t))
print(round(float(best), 2))  # 0.11

# score once on the test rows
p = model.predict_proba(X_test)[:, 1]
print(cost(y_test, p >= 0.5))   # 818000
print(cost(y_test, p >= best))  # 556000
```
- found 0.11, close to the formula's 0.1
- `stratify=y`: same class shares in each part

## The same model, more negatives. Figure `skew`
- three classifiers. each keeps its two rates:

| | recall | FPR |
| --- | --- | --- |
| T1 | 0.50 | 0.01 |
| T2 | 0.99 | 0.10 |
| T3 | 0.99 | 0.01 |

- 100 positives each time. negatives 100, then 1,000, then 10,000. **class skew**: another name for unequal class sizes
- question to the reader: precision, does it stay the same?
- T2 worked: TP 99 each time. FP 10, 100, 1,000. precision 99/109, 99/199, 99/1099
- precision, F1:

| Negatives | T1 | T2 | T3 |
| --- | --- | --- | --- |
| 100 | .980, .662 | .908, .947 | .990, .990 |
| 1,000 | .833, .625 | .497, .662 | .908, .947 |
| 10,000 | .333, .400 | .090, .165 | .497, .662 |

- `skew`: each bar all the rows called positive. filled: really positive. outlined: false alarms
- recall and FPR stay: each looks inside one actual class. precision falls: it mixes the two, and false alarms come from a growing crowd
- T3 best at every size: against T1 same FPR, higher recall. against T2 same recall, lower FPR. no costs needed
- T1 or T2: by F1, T2 at 100 and 1,000, T1 at 10,000. by cost at 10,000: T1 misses 49 more, T2 raises 900 more alarms, so T2 is cheaper when a miss is worse than $900/49 = 18.4$ alarms
- accuracy at 10,000: T1 .985, T2 .901, T3 .990. always "no" .990. most accurate says little here
- lesson: precision and F1 from two test sets with different class shares cannot be compared directly. test rows keep the real mix, or the precision is not the one met in use
- deeper: real calls to false calls $= \frac{\text{recall}}{\text{FPR}} \times \frac{\text{positives}}{\text{negatives}}$ (FPR above 0). T1: ratio 50 at every size. at 10,000: $50 \times 0.01 = 0.5$, one real call for two false, precision 1/3. T2 9.9, T3 99

## The best model depends on the measure. Figure `winners`
- made-up fraud data, 3,000 payments, 163 frauds (5.4%). mean scores over 5 folds (named: validation post)

| Model | acc. | prec. | recall | F1 |
| --- | --- | --- | --- | --- |
| logistic | **.972** | .953 | .503 | **.653** |
| balanced logistic | .860 | .252 | **.792** | .381 |
| tree | .956 | .741 | .306 | .425 |
| neighbours | .953 | **1.000** | .141 | .247 |
| forest | .964 | .971 | .356 | .517 |
| always no | .946 | none | 0 | 0 |

- AUC: logistic .860, balanced .873, tree .830, neighbours .867, forest .918 (best). always no .5
- neighbours: nearest neighbours, 15 of them vote. forest: many trees voting, a later topic. balanced: next section
- `winners`: a line from 0 to 1 per measure. thin marks: models. thick mark: the best, named
- four different winners for five measures. so choose the measure first, from the cost, then compare models. the other way round, a measure can be found to suit almost any model
- neighbours: precision 1 with recall .141: no false alarm, 86% of frauds missed

## Rare classes: what to do
- first, in every project: count the classes. before training, before any score
- then, in any combination:
  1. **another measure**: recall, precision, F1 of the rare class. compare accuracy with always "no"
  2. **stratified split**: both parts keep the class shares, so the test rows hold enough of the rare class (link)
  3. **change the training rows**: fewer common, more rare, or SMOTE. taught before (link). training rows only, after the split. SMOTE is in the package `imbalanced-learn`, not in scikit-learn
  4. **class weights**: below
  5. **move the threshold**: above. needs no new training
  6. **another algorithm**: trees, support vector machines (later). may do better, no guarantee. trees also lean to the common class (link)
- more real rows of the rare class help most, where they can be had

### Class weights
- **class weight**: a number that multiplies the cost of each row of a class in training. rare class gets the larger one
- cost with weights, $w_i$ weight of row $i$'s class:

$$
J = \frac{1}{m}\sum_{i=1}^{m} w_i \times \text{cost}_i
$$

- $\text{cost}_i$: cross entropy of row $i$ (link). $m$ rows. some programs divide by the sum of the weights instead
- usual choice, "balanced":

$$
w_c = \frac{m}{K\,m_c}
$$

- $K$ classes, $m_c$ rows in class $c$
- 1,000 rows, 950 good, 50 fraud. good: $1000/(2 \times 950) = 0.526$. fraud: $1000/(2 \times 50) = 10$
- totals: $950 \times 0.526 = 500$ and $50 \times 10 = 500$. each class pulls equally. one fraud counts as 19 good rows
- like repeating each fraud 19 times in the cost, without the extra rows. same risk of leaning on a few rare rows
- in scikit-learn: `LogisticRegression(class_weight="balanced")`. own weights: `class_weight={0: 1, 1: 9}`
- effect, table above: recall .503 to .792, precision .953 to .252. three of four alarms false. fine for fraud if a check is cheap, not for a spam filter
- price: the probabilities come out too high for the rare class, no longer the real share. on the test rows of the code above: 5.4% fraud, mean probability 5.7% without weights, 32.3% with. so do not put the cost formula for the threshold on top of weights. resampling has the same effect
- weights or threshold? probabilities can be trusted: threshold alone, simpler. for logistic regression the two often give similar results. same test rows: threshold 0.11 costs 556,000, balanced weights at 0.5 cost 589,000, plain at 0.5 818,000

## More worked questions
### When does precision matter more, when recall?
- precision: police act on a face match. positive: "is the suspect". FP: an innocent person stopped. FN: suspect passes one camera
- recall: smoke detector. positive: fire. FP: a needless walk outside. FN: people asleep in a fire
### A measure for the negative class
- 2,000 rows, TP 360, FN 140, FP 240, TN 1,260 (link, post 05)
- negative class: precision 1260/1400 = .90, recall 1260/1500 = .84, F1 2520/2900 = .869
- which tells most? F1 of the negative class, when both its mistakes matter. recall alone (= specificity) says nothing on positives wrongly called negative
### Claims, right or wrong
- "Lowering the threshold for a rare illness raises recall and may lower precision." right, recall may also stay
- "A model with higher accuracy finds more frauds." wrong. always "no" has high accuracy and finds none
- "Precision depends only on the model." wrong. also on the class shares
- "Class weights also belong on the test rows." wrong for judging: test rows keep the real mix

## Slips to avoid
- a measure named without the costly mistake
- accuracy quoted without the share of the common class
- FN cost multiplied by FP, or the reverse
- threshold chosen on test rows
- resampling before the split
- recall quoted alone

## Symbols
| symbol | how to say it, and what it means |
| --- | --- |
| $P$, $R$ | "precision", "recall" |
| $F_\beta$ | "F beta": precision and recall in one number, a miss counted $\beta^2$ times a false alarm |
| $t$ | "t": threshold |
| $p$ | "p": probability that a row is positive |
| $C_{FN}$, $C_{FP}$ | "cost of a false negative", "cost of a false positive" |
| $r$ | "r": how many false alarms are as bad as one miss |
| $w_c$ | "w c": weight of class $c$ |
| $m$, $m_c$, $K$ | rows, rows in class $c$, number of classes |

## To remember
- ask which mistake costs more. miss: recall. false alarm: precision. both: F1
- costs known: count FN and FP, multiply, add. smallest total wins
- threshold is a setting: $C_{FP}/(C_{FP} + C_{FN})$ when the probabilities can be trusted. chosen on validation rows
- positives rarer, same recall and FPR: precision falls
- rare class: count first, another measure, stratified split, then rows, weights or threshold

## Test yourself
1. M1: TP 720, FN 80, FP 180, TN 1,020. M2: TP 640, FN 160, FP 60, TN 1,140. accuracy, precision, recall, F1? which for a cancer check, which for a spam filter? -> M1 .87, .80, .90, .847. M2 .89, .914, .80, .853. cancer M1 (80 fewer missed), spam M2 (120 fewer false alarms). F1 and accuracy almost level, do not decide
2. 1,000 machines, TP 30, FN 20, FP 40, TN 910. a missed failure costs 6,000, a needless check 400. total? advice? best threshold if the probabilities can be trusted? -> $120{,}000 + 16{,}000 = 136{,}000$. misses are 88% of it: lower the threshold. $400/6400 = 0.0625$
3. model A on the ten customers, threshold 0.6 and then 0.35: specificity? -> 4/4 = 1, then 2/4 = 0.5
4. recall 0.80, FPR 0.05. precision with 100 positives and 100 negatives? with 100 and 2,000? -> 80/85 = .941. 80/180 = .444
5. balanced weights for 1,800 common and 200 rare rows? -> $2000/3600 = 0.556$ and $2000/400 = 5$
6. 99% accuracy on a test set where 1% is positive. which two things to ask? -> what always "no" scores (99%), and recall of the rare class, with precision
7. from week 3: rare rows are copied, then the data is split. what goes wrong? -> copies of one row in both parts, score too good. split first
8. draw from memory the two matrices for infection and spam, outline the costly cell -> FN top right. FP bottom left
