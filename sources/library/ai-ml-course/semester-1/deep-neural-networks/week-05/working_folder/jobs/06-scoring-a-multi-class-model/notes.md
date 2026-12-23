# Facts for "Scoring a multi-class model: per-class metrics, averages and top-K"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the multi-class model, K classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/
- softmax, argmax: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- the loss of a blind guess, $\log K$: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- the worked new input with probabilities 0.187, 0.687, 0.126: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- the two-class confusion matrix, accuracy, precision, recall, F1 and why F1 stays near the smaller, the ten points, moving the threshold, always answering the common class: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- scores are counted on test rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- class imbalance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
Next post:
- the three models of the module side by side, and in code: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/

## What problem this solves
- two classes: one positive class, four counts TP, FN, FP, TN, four scores (link)
- $K$ classes: no single positive class. each class in turn = the positive class, all others together = the negative class
- gives $K$ precisions, $K$ recalls, $K$ F1 scores. averages join each set into one number
- one more score for many classes: top-K accuracy
- all counts on test rows, not trained on (link)

## From one table to one number. Figure `overview`
- `overview`: four boxes downwards. K by K matrix counts all classes -> fold per class, K two-class tables -> precision, recall, F1 for each class -> average, macro or weighted, one number
- running example: 3 classes, 150 test examples, 50 of each class

## The K by K confusion matrix. Figure `matrix`
- $K$ rows, $K$ columns. entry in row $i$, column $j$ = number of examples of class $i$ that the model called class $j$
- layout here: actual class in rows, predicted class in columns, as in the two-class post. some books and libraries swap them: read the labels first
- the matrix:

$$
\begin{bmatrix} 45 & 3 & 2 \\ 5 & 38 & 7 \\ 2 & 4 & 44 \end{bmatrix}
$$

- row 1: of 50 examples of class 1, 45 called class 1, 3 called class 2, 2 called class 3
- row sums 50, 50, 50 = class sizes. column sums 52, 45, 53 = how often the model gave each class
- diagonal = correct answers. each cell off it = one kind of mistake
- kinds of mistake: 2 classes have 2 (FP, FN). 3 classes have 6, one per ordered pair of different classes. in general $K(K-1)$
- largest mistake cell here: 7 examples of class 2 called class 3
- accuracy = correct answers over all answers:

$$
\frac{45 + 38 + 44}{150} = \frac{127}{150} = 0.847
$$

- as a formula:

$$
\text{Accuracy} = \frac{1}{N} \sum_{i=1}^{N} \mathbf{1}\left[\hat{k}^{(i)} = y^{(i)}\right]
$$

- $N$: number of examples. $y^{(i)}$: true class of example $i$. $\hat{k}^{(i)}$: predicted class, the one with the highest probability, picked by argmax (link softmax)
- **indicator** $\mathbf{1}[\cdot]$: 1 when the statement in the brackets is true, 0 when false. so the sum counts correct answers = the diagonal
- weakness, same as with two classes: all mistakes in one number, no sign of which class pays. class 2 has 38 of 50 right, 0.847 does not show it

## One class against the rest. Figure `fold`
- **one-vs-all**, also **one-vs-rest**: score one class at a time as if there were two classes. that class positive, all others together negative
- folding the $3 \times 3$ matrix: one $2 \times 2$ matrix per class
- counts for class $k$:
  1. $TP_k$: diagonal cell $(k, k)$. class $k$, called class $k$
  2. $FN_k$: rest of row $k$. class $k$, called something else
  3. $FP_k$: rest of column $k$. other classes, called class $k$
  4. $TN_k$: everything else, $N - TP_k - FN_k - FP_k$. not class $k$, not called class $k$
- looks odd at first: example of class 2 called class 3 is a mistake, but a true negative for class 1. it is not class 1 and was not called class 1
- four counts add to 150 for every class: each example in exactly one cell
- `fold`: same matrix three times, row and column of the class tinted, crossing at TP, two-class table on the right. class 1: TP 45, FN 5, FP 7, TN 93. class 2: TP 38, FN 12, FP 7, TN 93. class 3: TP 44, FN 6, FP 9, TN 91
- check: the FPs of all classes add to $7 + 7 + 9 = 23$, the FNs to $5 + 12 + 6 = 23$, both = the $150 - 127 = 23$ mistakes. reason: each mistake is one class's FN and another class's FP

## Precision, recall and F1 for each class. Figure `readings`
- question before the figure: in the matrix, find the TP of class 1 and its FP (examples wrongly called class 1)
- `readings`: column 1 outlined for precision, row 1 for recall, both share the 45. $45/52 = 0.865$, $45/50 = 0.90$
- two-class formulas with a subscript $k$:

$$
\text{Precision}_k = \frac{TP_k}{TP_k + FP_k}
$$

$$
\text{Recall}_k = \frac{TP_k}{TP_k + FN_k}
$$

$$
F1_k = \frac{2\,TP_k}{2\,TP_k + FP_k + FN_k}
$$

- F1 = harmonic mean of the two, $2PR/(P + R)$ with $P$, $R$ the precision and recall of the class; the counts form above is the same thing. stays near the smaller one (link)
- **per-class precision**: of the examples called class $k$, the share that are class $k$. bottom = column sum
- **per-class recall**: of the examples of class $k$, the share found. bottom = row sum
- class 1: TP 45. FP = rest of column 1 = $5 + 2 = 7$ (five of class 2, two of class 3). precision $45/52 = 0.865$. FN = rest of row 1 = $3 + 2 = 5$. recall $45/50 = 0.90$. F1:

$$
F1_1 = \frac{90}{90 + 7 + 5} = \frac{90}{102} = 0.882
$$

- easy slip: rest of row 1 taken as FP. that gives the recall under the name precision. check: what does the bottom count? for precision, every time the model said "class 1" = column 1
- memory aid: precision, predicted, column. recall, real, row. (for actual in rows; swapped layout swaps them)
- all three (four narrow columns are fine here):

| Class | Precision | Recall | F1 |
| --- | --- | --- | --- |
| 1 | 0.865 | 0.900 | 0.882 |
| 2 | 0.844 | 0.760 | 0.800 |
| 3 | 0.830 | 0.880 | 0.854 |

- what accuracy hid: class 2 lowest recall, 12 of its 50 missed, 7 of them called class 3. class 3 lowest precision, 9 of the 53 called class 3 belong elsewhere, 7 of those are class 2. both weak numbers mostly from the same cell
- a high accuracy does not promise that every class does well

## What a confusion between two classes means
- look at the pair of cells $(i, j)$ and $(j, i)$ together
- running example: classes 2 and 3: $7 + 4 = 11$ of the 23 mistakes
- both cells large: the model cannot separate the two classes well. usual reasons: they look alike in these features; the features do not hold what tells them apart; labels between them are unclear or wrong
- only one of the two large: the model leans one way. one common reason: the favoured class is far more common in training
- second example, 450 film reviews, classes in order 1 poor, 2 fair, 3 good, 4 excellent. rows actual, columns predicted:

$$
\begin{bmatrix} 60 & 8 & 2 & 0 \\ 10 & 90 & 30 & 5 \\ 2 & 25 & 110 & 13 \\ 0 & 3 & 12 & 80 \end{bmatrix}
$$

  - row sums 70, 135, 150, 95
  - accuracy: diagonal $60 + 90 + 110 + 80 = 340$, $340/450 = 0.756$
  - class 2: TP 90. FP = rest of column 2 = $8 + 25 + 3 = 36$. FN = rest of row 2 = $10 + 30 + 5 = 45$. precision $90/126 = 0.714$. recall $90/135 = 0.667$
  - fair and good: $30 + 25 = 55$ of the 110 mistakes, half
  - class sizes differ: compare shares of the row, not raw counts. $30/135 = 0.22$ of fair called good, $25/150 = 0.17$ of good called fair
  - reading: neighbouring ratings use similar words. poor called excellent and excellent called poor: 0. so most mistakes are one step off
  - how serious: depends on what the classes are used for. average star rating: one step off changes little. a shop that contacts every buyer below "good": 30 unhappy "fair" buyers never contacted
- what may help: features or examples that tell the two apart, more labelled examples of those two, checking their labels, or merging the two classes if the use allows it

## The macro average
- three precisions hard to compare with another model's three -> one number
- **macro average**: plain mean of the per-class scores. every class counts the same, whatever its size

$$
\text{Precision}_{\text{macro}} = \frac{1}{K} \sum_{k=1}^{K} \text{Precision}_k
$$

- recall and F1 the same way. here: macro precision 0.847, macro recall 0.847, macro F1 0.846
- scikit-learn (usual Python library for these scores): `average="macro"`. its macro F1 = mean of the per-class F1 values, not the F1 of macro precision and macro recall
- macro recall = accuracy here, because the classes have equal sizes. each class $n$ examples: $\text{Recall}_k = TP_k/n$, mean = sum of the $TP_k$ over $Kn$ = correct over all
- macro precision agrees to three decimals only by chance: bottoms are 52, 45, 53. unrounded 0.846673 against accuracy 0.846667

## A model that cannot tell the classes apart. Figure `tie`
- every class gets probability $1/3$ for every example. happens when all logits (class scores before softmax) are equal, e.g. all weights zero
- no largest probability. NumPy's `argmax` returns the first of equal values -> every example called class 1
- `tie`: column 1 holds 50, 50, 50, other columns 0
- class 1: recall $50/50 = 1$, perfect and meaningless. precision $50/150 = 0.333$ shows the problem
- classes 2 and 3: recall 0. precision $0/0$, undefined: never called. scikit-learn by default uses 0 and prints a warning
- with 0 for those: macro precision $(0.333 + 0 + 0)/3 = 0.111$. macro recall 0.333. accuracy 0.333, what guessing gives with three equal classes
- loss per example: true class has probability $1/3$, $-\log(1/3) = \log 3 = 1.099$ (natural log), the loss of a blind guess (link)
- scores only count what the model did. scores look bad (and the counting is right) -> fix the model and its training: weights, learning rate, epochs. not the formulas

## The weighted average and class imbalance. Figure `averages`
- **weighted average**: each class's score times that class's share of the examples, added up

$$
\text{Precision}_{\text{weighted}} = \sum_{k=1}^{K} w_k \, \text{Precision}_k
$$

$$
w_k = \frac{N_k}{N}
$$

- $N_k$: examples of class $k$, its row sum. weights add to 1
- all classes the same size: $w_k = 1/K$, weighted = macro. running example: both 0.847
- they can differ under **class imbalance**: some classes far more common than others (link)
- example, 80 test photos: 10 cats, 40 dogs, 30 tigers. weights $10/80 = 0.125$, $40/80 = 0.5$, $30/80 = 0.375$
- made-up matrix, rows actual, columns predicted, order cat, dog, tiger:

$$
\begin{bmatrix} 6 & 3 & 1 \\ 2 & 36 & 2 \\ 2 & 4 & 24 \end{bmatrix}
$$

- column sums 10, 43, 27. precisions: cat $6/10 = 0.600$, dog $36/43 = 0.837$, tiger $24/27 = 0.889$. accuracy $(6 + 36 + 24)/80 = 0.825$
- question before the figure: which average is higher, macro or weighted, and why?
- `averages`: two panels, one precision axis. bars at each class's precision, bar height = its weight. ring = the average = balance point. macro 0.775, weighted 0.827

$$
\begin{aligned}
\text{macro} &= \tfrac{1}{3}(0.600 + 0.837 + 0.889) \\
&= 0.775
\end{aligned}
$$

$$
\begin{aligned}
\text{weighted} &= 0.125 \times 0.600 \\
&\quad + 0.5 \times 0.837 \\
&\quad + 0.375 \times 0.889 \\
&= 0.075 + 0.419 + 0.333 \\
&= 0.827
\end{aligned}
$$

- cats: rarest and worst. macro gives them a third of the say -> pulled down to 0.775. weighted gives an eighth -> 0.827, weak class nearly invisible
- which to use:
  - macro: every class matters equally whatever its size. rare class often the important one (fraud among payments, a disease among scans)
  - weighted: classes should count as often as they turn up, and the test set has the same mix as real use
- keep the per-class table beside either one: an average hides detail
- weighted recall = accuracy, always (each example has one true class and one predicted class):

$$
w_k \cdot \text{Recall}_k = \frac{N_k}{N} \cdot \frac{TP_k}{N_k} = \frac{TP_k}{N}
$$

  - sum over the classes = diagonal over all. animals: 0.825. so weighted recall adds nothing to accuracy. weighted precision (0.827) is a different number

## Choosing between two models
- the higher accuracy is not always the model to use. steps: which mistake costs more -> the score that watches it -> count both kinds of mistake for each model -> choose, and name the drawback
- example, made up: 1,000 chest scans, 800 healthy, 150 pneumonia, 50 tuberculosis (TB). same test scans for both models. rows actual, columns predicted, order healthy, pneumonia, TB

$$
A = \begin{bmatrix} 780 & 15 & 5 \\ 28 & 120 & 2 \\ 22 & 8 & 20 \end{bmatrix}
$$

$$
B = \begin{bmatrix} 690 & 60 & 50 \\ 12 & 130 & 8 \\ 4 & 6 & 40 \end{bmatrix}
$$

| | Model A | Model B |
| --- | --- | --- |
| accuracy | 0.920 | 0.860 |
| TB recall | $20/50 = 0.40$ | $40/50 = 0.80$ |
| TB precision | $20/27 = 0.741$ | $40/98 = 0.408$ |
| macro recall | 0.725 | 0.843 |

- calling every scan healthy: accuracy 0.80, TB recall 0. accuracy mostly measures the 800 healthy scans
- TB missed by A: 30 of 50. by B: 10 of 50. missed TB: patient untreated, can infect others. false alarm: a further test
- so B, although its accuracy is lower by 0.06
- drawback of B: 58 false TB alarms (50 healthy, 8 pneumonia) against 7. more tests, more worried patients. so each TB alarm is confirmed by a doctor or a second test, not acted on alone
- **false positive rate** of a class: $FP/(FP + TN)$, of the examples that are not the class, the share wrongly called it. for TB, 950 scans are not TB: A $7/950 = 0.7\%$, B $58/950 = 6.1\%$. different bottom from precision: precision divides by the alarms
- low false positive rate and low precision can go together when the class is rare: B, 6.1% of 950 is 58 alarms, more than the 40 true ones
- putting costs on it, invented: missed TB 100 units, false alarm 5 units
  - A: $30 \times 100 + 7 \times 5 = 3035$
  - B: $10 \times 100 + 58 \times 5 = 1290$
  - B costs less. B has 20 fewer misses and 51 more false alarms, so B stays cheaper as long as one miss costs more than $51/20 = 2.55$ false alarms
  - if every alarm is checked, true ones too, the 5 is paid on all 27 or all 98: 3135 against 1490. same choice. say which count the cost applies to
- when a false alarm is the costlier mistake, the same steps lead to precision (link: accusations, spam)
- one model at two thresholds is also a choice between two models: lower threshold, FP up and FN down, recall up; higher threshold, the reverse. (a count can also stay the same) (link)
- only accuracy, recall and class sizes given, two classes: the counts can still be found. 4,000 payments, 200 fraud, accuracy 0.95, fraud recall 0.70:
  - mistakes: $0.05 \times 4000 = 200$
  - missed fraud: $0.30 \times 200 = 60$
  - the rest are false alarms: $200 - 60 = 140$
  - works for two classes only: with more, some mistakes are between the other classes
- other things that can decide: a decision a customer, doctor or regulator must have explained -> a simpler model that can show its reasons may be worth a small loss in score. also time and memory on the device it runs on

## Top-K accuracy. Figures `topk`, then `close`
(keep "Top-K accuracy" as this section's heading: other pages link to it)
- **top-K accuracy**: correct when the true class is among the $K$ classes with the highest probabilities
- this $K$ = a small number chosen for the score, 2 or 5 for example. not the number of classes

$$
\frac{1}{N} \sum_{i=1}^{N} \mathbf{1}\left[ y^{(i)} \in T_K\big(\hat{y}^{(i)}\big) \right]
$$

- $\hat{y}^{(i)}$: softmax probabilities of example $i$. $T_K(\hat{y}^{(i)})$: the set of the $K$ classes with the largest. $\in$: "is one of"
- top-1 = ordinary accuracy. $K$ = number of classes: always 1. never falls as $K$ grows
- the worked new input (link): class 1 0.187, class 2 0.687, class 3 0.126. suppose true class = 1
- `topk`: same three probabilities ranked, top 1, 2, 3 filled. top-1 miss, top-2 hit, top-3 hit
- over a test set, top-2 accuracy = share of examples whose true class is one of their two highest
- the probabilities also show how sure the model is. second example, logits 0.50, 0.58, 0.52: $e^z$ about 1.649, 1.786, 1.682, sum 5.117, probabilities 0.322, 0.349, 0.329
- `close`: both examples, class 2 on top in both. first leans clearly to class 2. second leads by about 0.02
- top-1 answer the same for both. the second nearly a three-way tie: worth knowing before acting. so report the probabilities with the class
- matters most with many classes. ImageNet challenge: photos in 1,000 classes, many alike (more than a hundred breeds of dog), many photos with more than one object. right class ranked second and right class ranked 500th: both wrong under top-1. top-5 tells them apart. top-5 was the challenge's usual headline score

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $K$ | "capital K": number of classes. in "top-K", the number of guesses allowed |
| $N$, $N_k$ | "capital N", "N k": all examples, examples of class $k$ |
| $y^{(i)}$ | "y i": true class of example $i$ |
| $\hat{y}^{(i)}$ | "y hat i": its $K$ probabilities |
| $\hat{k}^{(i)}$ | "k hat i": its predicted class |
| $\mathbf{1}[\cdot]$ | "indicator": 1 if true, 0 if false |
| $TP_k$, $FP_k$, $FN_k$, $TN_k$ | "T P k" and so on: the four counts with class $k$ as positive |
| $w_k$ | "w k": share of the examples in class $k$ |
| $T_K$ | "T K": set of the $K$ most probable classes |
| $\in$ | "is in": is one of |

## To remember
- $K \times K$ matrix: row $i$, column $j$ = class $i$ called class $j$. diagonal = correct. accuracy = diagonal over all
- one-vs-all for class $k$: TP diagonal cell, FN rest of row, FP rest of column, TN everything else (actual in rows)
- precision down a column, recall along a row
- two large cells $(i, j)$ and $(j, i)$: the model cannot tell classes $i$ and $j$ apart well
- macro: plain mean, classes count the same. weighted: by $N_k/N$. weighted recall = accuracy always
- choosing a model: which mistake costs more, then count it. name the drawback
- same probability for every class: scores of a guess, loss $\log K$
- top-K accuracy: hit when the true class is among the K most probable. suits many classes

## Test yourself
1. three classes, 40 examples. rows actual, columns predicted: A (8, 1, 1), B (2, 15, 3), C (0, 2, 8). fold around B: TP, FN, FP, TN. then precision and recall of all three, accuracy, macro and weighted precision -> B: TP 15, FN $2 + 3 = 5$, FP $1 + 2 = 3$, TN $40 - 15 - 5 - 3 = 17$. precision A $8/10 = 0.800$, B $15/18 = 0.833$, C $8/12 = 0.667$. recall A $8/10 = 0.800$, B $15/20 = 0.750$, C $8/10 = 0.800$. accuracy $31/40 = 0.775$. macro precision 0.767. weights 0.25, 0.5, 0.25: weighted precision $0.200 + 0.417 + 0.167 = 0.783$ (from unrounded values)
2. probabilities, true class: (0.6, 0.3, 0.1), 1; (0.2, 0.5, 0.3), 3; (0.1, 0.2, 0.7), 1; (0.45, 0.40, 0.15), 2. top-1, top-2, top-3 accuracy? -> rankings (1, 2, 3), (2, 3, 1), (3, 2, 1), (1, 2, 3). top-1: first only, 0.25. top-2: first, second, fourth, 0.75. top-3: all, 1.0, K = number of classes
3. macro or weighted, and why: (a) scans into healthy, common disease, rare disease, missing the rare one worst. (b) tickets tagged by topic, judged by how many a day are tagged correctly -> (a) macro: rare disease has few scans, barely counts in a weighted average, gets a third of the say in macro. (b) weighted: topics should count as often as they arrive
4. macro recall 0.90, weighted recall 0.80 on one test set. accuracy? large or small classes better recall? -> accuracy 0.80, weighted recall always equals it. macro gives small classes more say and is higher, so on the whole the small classes have the better recall
5. the ten points of the two-class post (link) as a two-class matrix: actual 1: 4 called 1, 1 called 0. actual 0: 2 called 1, 3 called 0. precision and recall for each class, macro precision? -> class 1: $4/6 = 0.667$, $4/5 = 0.8$. class 0: TP 3, FP 1 (class 1 called 0), FN 2: precision $3/4 = 0.75$, recall $3/5 = 0.6$. macro precision 0.708. two-class scoring = one-vs-all with $K = 2$; that post reported only the positive class
6. ten classes, every probability 0.1, test set 100 of each class. predicted class (NumPy argmax)? accuracy, recall and precision of class 1, macro precision (0/0 as 0), loss per example? -> first class for all 1,000. accuracy 0.1. recall 1, precision $100/1000 = 0.1$. other nine precision 0: macro $0.1/10 = 0.01$. loss $\log 10 = 2.303$
7. 5,000 payments, 250 fraud. model P: accuracy 0.96, fraud recall 0.60. model Q: accuracy 0.95, fraud recall 0.80. missed fraud costs 200, false alarm 20. mistakes of each kind, cost, choice, one drawback? -> P: 200 mistakes, 100 missed, 100 false alarms, cost $20000 + 2000 = 22000$. Q: 250 mistakes, 50 missed, 200 false alarms, cost $10000 + 4000 = 14000$. Q, although its accuracy is lower. drawback: twice the false alarms, 100 more honest customers stopped

## Figures (names, what each shows, where it helps)
- `overview`: the four steps. first section
- `matrix`: 3 by 3 matrix with sums, diagonal shaded. confusion matrix section
- `fold`: the matrix folded three ways. one class against the rest
- `readings`: column 1 for precision, row 1 for recall. after the question about class 1
- `tie`: matrix with everything in column 1. model that cannot tell the classes apart
- `averages`: macro and weighted as balance points. after the question on which is higher
- `topk`: top 1, 2, 3 of the same probabilities. top-K section
- `close`: a clear and a close prediction. end of the top-K section
