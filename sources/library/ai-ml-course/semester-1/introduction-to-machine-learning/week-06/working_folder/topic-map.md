# Topic map: Machine Learning, week 6 (lecturer B, 2026-12-05)

State: written 2026-12-23. Eight posts, none written yet. The worked numbers were
recomputed in Python. Numbers marked "lab" are copied from `lab.md` and were not run again.

Sources: `transcript.md` (00:01:45 to 02:19:11, four parts). Slides: "C slide N" is the
classification deck in week 5 (`../../week-05/slides.pdf`, typed out in
`../../week-05/working_folder/slides.md`); this week taught C slides 34 to 78. "Lab" is
`lab.md` here, made from `../lab/`. `../../week-05/working_folder/file-comparison.md` lists
the faults of the revised deck. Exam questions come from `../../past-papers/working_folder/`.

Every post: `date: 2026-12-05`, title starting `[Draft] `, picture first, still figures only,
10 to 15 minutes of reading. Posts sit in
`src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/`.

The lecture: recap; gradient descent for logistic regression; sentiment analysis; one step by
hand; prediction and coefficients; penalties; splits and k-fold; confusion matrix and its
measures; ROC and AUC; imbalance; practice exercises; several classes; the lab.

## What is already taught

- Week-05/06 and 07 (mapped, not yet written, so write them first): sigmoid, odds, log odds,
  boundary, cross entropy, and the running table. Week-05/01 and 02: ridge, lasso, and
  cross-validation in one paragraph.
- Week-04/03 to 05: gradient descent, the learning rate, one step by hand for linear
  regression. Week-02/06: accuracy, majority baseline, precision and F1 introduced, the three
  sets. Week-01/03: confusion matrix and recall, introduced. Week-03/05: stratified sampling,
  over- and under-sampling and SMOTE in full. Week-02/09: tokens and the document-term matrix.
- DNN week-04/04 and 06 and week-05/01 to 03 and 06: cross-entropy for a neuron, judging a
  classifier, softmax, scoring several classes. DNN has no specificity, ROC, AUC or k-fold.
  The posts here teach this subject's exam methods in full and link to these.

## Conventions

- Running table, $x_0 = 1$, $(x_1, x_2, y)$: (5.5, 6.7, 1), (5, 7, 0), (8, 6, 1), (9, 7, 1),
  (6, 8, 0), (7.5, 7.3, 0). $m = 6$ rows.
- Gradient: the mean, $\frac1m\sum_i (h^{(i)} - y^{(i)})\,x_j^{(i)}$. The gate questions of
  2022-23 use the sum, without $1/m$. Each worked example says which it uses.
- Penalty: $\frac{\lambda}{2}\sum_{j\ge1}\theta_j^2$ added to the cost, as in week-05/01, so a
  step is $\theta_j(1 - \alpha\lambda) - \alpha \times \text{slope}$. $\theta_0$ is not
  penalised. Some books write $\frac{\lambda}{2m}$; the factor is then $1 -
  \alpha\lambda/m$. An exam answer states the form it uses.
- Confusion matrix: actual in rows, predicted in columns, positive first.

## 01 `01-gradient-descent-for-logistic-regression.md`: Gradient descent for logistic regression

- Transcript: 00:01:45 to 00:23:24, 00:44:50 to 00:54:30, 01:01:42 to 01:03:23. Slides: C 34
  to 40, 45, 79. Past papers: P1 QA(i, ii), P7 Q1, the OR gate.
- Question: the cost is chosen; how does training lower it, by hand?

Headings:

1. **The rule, before the reason.** $\theta_j \leftarrow \theta_j - \frac{\alpha}{m}\sum_i
   (h_\theta(x^{(i)}) - y^{(i)})\,x_j^{(i)}$, all $j$ at once from the old values. Beside the
   linear rule it looks the same. The difference is inside $h$: $\theta^T x$ there,
   $g(\theta^T x)$ here. Table: hypothesis, cost, slope, rule, closed form. Linear regression
   has a closed form, $(X^TX)^{-1}X^Ty$; logistic regression has none, because $\theta$ sits
   inside the sigmoid. So it is always found by steps. The cost is convex: no false valleys.
2. **Where the rule comes from.** Three slopes multiplied (chain rule, MFML week-06/04).
   For one row, $J = -[y\ln h + (1-y)\ln(1-h)]$, $h = g(z)$, $z = \theta^T x$:
   $\frac{dJ}{dh} = -\frac{y}{h} + \frac{1-y}{1-h} = \frac{h-y}{h(1-h)}$;
   $\frac{dh}{dz} = h(1-h)$; $\frac{\partial z}{\partial\theta_j} = x_j$. The $h(1-h)$
   cancels: $(h-y)x_j$. The slope of the sigmoid by the quotient rule: $g' =
   \frac{e^{-z}}{(1+e^{-z})^2} = g(1-g)$; values 0.25 at $z=0$, 0.105 at 2, 0.018 at 4 (link
   DNN week-04/03, MFML week-07/04). Say that the derivation is not asked in the exam; the
   rule is.
3. **One step on the running table.** $\alpha = 0.3$, $\theta = (0.5, 0.5, 0.5)$, no penalty.

   | Row | $z$ | $h$ | $h-y$ | times $x_1$ | times $x_2$ |
   | --- | --- | --- | --- | --- | --- |
   | 1 | 6.6 | 0.9986 | -0.0014 | -0.0075 | -0.0091 |
   | 2 | 6.5 | 0.9985 | 0.9985 | 4.9925 | 6.9895 |
   | 3 | 7.5 | 0.9994 | -0.0006 | -0.0044 | -0.0033 |
   | 4 | 8.5 | 0.9998 | -0.0002 | -0.0018 | -0.0014 |
   | 5 | 7.5 | 0.9994 | 0.9994 | 5.9967 | 7.9956 |
   | 6 | 7.9 | 0.9996 | 0.9996 | 7.4972 | 7.2973 |
   | Sum | | | 2.9955 | 18.4727 | 22.2685 |

   Divide by 6 and multiply by 0.3: 0.1498, 0.9236, 1.1134. New $\theta = (0.350, -0.424,
   -0.613)$. The four-step order for an exam (02:01:59): predictions, errors, sums for each
   $j$, new parameters; then the cost.
4. **Did it help?** $J$ went from 3.651 to 3.429. Before, every row was called 1; after, every
   $h$ is below 0.003 and every row is called 0. Next steps: 3.777, then 3.116. It jumps
   from side to side: $\alpha = 0.3$ is large for features near 7. Keep a table of iteration,
   $J$ and other scores, and stop when $J$ stops falling (question 01:01:42). Scale the
   features first; without scaling the walk is slow (mid-sem 2023-24 asks why, 2 marks).
5. **Exam question: the NOT gate** (2022-23, 4 marks). $w = (0, 1)$, $\eta = 1$, summed
   slopes. Errors $h-y$: $-0.5$ and $0.731$. Sums: $0.231$ and $0.731$. New $w_0 = -0.231$,
   $w_1 = 0.269$. Total loss 2.006 becomes 1.528.
   **OR gate**, all weights 0: every $h = 0.5$, total loss $4\ln2 = 2.773$; errors $0.5,
   -0.5, -0.5, -0.5$; sums $-1, -1, -1$; new weights 1, 1, 1; total loss 1.616.
6. **Exam question: will the team qualify?** (December 2025, 10 marks.) Five teams, batsmen 7,
   5, ?, 8, 4; runs 820 to 900 in steps of 20; wickets 40 to 56 in steps of 4; qualified 1,
   0, 1, 1, 0. (a) Fill the gap with the mean, 6 (the median is 6 too). (b) Runs: mean 860,
   sd 28.28; wickets: mean 48, sd 5.66 (dividing by the number of rows). Both columns become
   -1.41, -0.71, 0, 0.71, 1.41. (c) $\theta = (0.1, 0.1, 0.1, 0.2)$, $\alpha = 0.1$: $z$ =
   0.377, 0.387, 0.700, 1.113, 0.923; $h$ = 0.593, 0.596, 0.668, 0.753, 0.716; errors
   -0.407, 0.596, -0.332, -0.247, 0.716; mean slopes 0.065, -0.195, 0.197, 0.197; new
   $\theta$ = (0.0935, 0.1195, 0.0803, 0.1803). (d) Cross entropy after the step 0.664 (it was
   0.675). (e) Team D: $z = 1.235$, $h = 0.775$, a 77% chance to qualify. Rounding the
   z-scores differently moves the last digit; that is accepted.

- Figures: (1) three-link chain with its three slopes and the cancelling; (2) the step as a
  drawn worked example, row by row; (3) $J$ over the first iterations, the zigzag at 0.3; (4)
  the six points with the boundary before and after; (5) the gate steps side by side.
- Kept questions: is it a matrix multiplication (00:22:09): yes, $\theta \leftarrow \theta -
  \frac{\alpha}{m}X^T(h - y)$. How were the new weights computed (00:53:34): the table. Is
  the same calculation repeated (01:01:42): yes, from the new weights.
- Test yourself: second step for $\theta_0$ on the running table: errors sum to $-2.992$, so
  $\theta_0 = 0.350 + 0.150 = 0.500$.

## 02 `02-reading-and-regularizing-logistic-regression.md`: Reading a logistic regression, and keeping its weights small

- Transcript: 00:54:30 to 01:01:42, 02:00:58 to 02:03:00. Slides: C 46 to 48, 72. Past papers:
  P1 QA(iii), P2 to P8 as named below.
- Question: what does a trained model say about one candidate and about each feature, and what
  stops its weights from growing?

Headings:

1. **Predict for one candidate.** $\theta = (0.4, 0.3, -0.45)$, candidate CGPA 5, IQ 6: $z =
   0.4 + 1.5 - 2.7 = -0.8$, $h = 0.310$, so no. With IQ 6 the answer turns at CGPA 7.67.
   These weights get four of the six training rows right (rows 1 and 4 are missed).
   Exam form with another threshold (spam length): $z = 0.03 \times \text{length} - 1.2$,
   length 50: $z = 0.3$, $h = 0.574$. At 0.5 it is spam; at a 70% threshold it is not. The
   70% line is reached at length 68.2.
2. **What a coefficient means.** One more CGPA point multiplies the odds by $e^{0.3} = 1.350$,
   up 35%. One more unit of IQ multiplies them by $e^{-0.45} = 0.638$, down 36%. A factor
   below 1 lowers the odds. The candidate's odds are 0.449; at CGPA 6 they are 0.607 and $h =
   0.378$. The probability rose by 0.068, not by 35%: the factor is for the odds.
   The size of a coefficient shows how much a feature matters only when features share one
   scale.
3. **A large coefficient guarantees nothing** (exam, 2 marks). High CGPA raises the log odds,
   but the sign of the whole sum decides: a low intercept or other features can keep $h$
   below 0.5.
4. **Why the weights grow.** Rows $x = -2, -1$ (class 0) and $1, 2$ (class 1): a line
   separates them. Doubling the weight keeps every answer and lowers the cost, so descent
   never stops. With $\alpha = 1$ from 0: $\theta$ = 2.10, 4.02, 6.23, 8.52 after 10, 100,
   1,000, 10,000 steps, and $J$ = 0.065, 0.0091, 0.00098, 0.0001. Large weights are the steep
   sigmoids of week-05/06: sure of itself right beside the boundary, so a small change in a
   row flips the answer.
5. **Add a penalty.** $J + \frac{\lambda}{2}\sum_{j\ge1}\theta_j^2$ (L2, ridge) or $J +
   \lambda\sum_{j\ge1}|\theta_j|$ (L1, lasso, some weights exactly 0). Same rows: $\lambda$ =
   0.025, 0.25, 2.5 gives $\theta$ = 2.28, 1.01, 0.24. A larger $\lambda$ means smaller
   weights and less overfitting; too large underfits. In scikit-learn, `LogisticRegression(C=1.0)`:
   $C$ is the inverse of the strength, so a small $C$ is a strong penalty, and a penalty is on
   by default. $\lambda$ is a hyperparameter, chosen on validation rows (post 04).
6. **Exam questions, short.** NOT gate with $\lambda = 1$: $w_1 = 1 - 0.731 - 1 = -0.731$,
   $w_0 = -0.231$. "Decreasing $\lambda$ reduces overfitting": false. Penalise without zeros:
   L2; choose features: L1. Training accuracy 0.94, validation 0.70, weights 85 and $-72$:
   overfitting; the data are nearly separable and nothing holds the weights; remedies are a
   penalty, early stopping, more rows, fewer features. Early stopping: stop when validation
   loss starts to rise. Parameters ($\theta$) are learned; hyperparameters ($\alpha$,
   $\lambda$, threshold, number of iterations) are set.
   Noise features and outliers (6 marks): table for linear, logistic, tree. Noise: all three
   fit it, the unpruned tree most. Outliers in the inputs, correctly labelled: linear most
   (squared error), logistic less (a far point on the right side costs almost nothing), tree
   moderately (thresholds depend on order, not on size).
7. **The practice exercise, all of it** (C slide 72; the class named it exam practice).
   $\alpha = 0.8$, $\theta = (-0.1, 0.2, -0.5)$, $\lambda = 10$. $\alpha\lambda = 8$, so each
   step multiplies the old weights by $-7$.
   Start: $z$ = -2.35, -2.6, -1.5, -1.8, -2.9, -2.25; $h$ = 0.087, 0.069, 0.182, 0.142, 0.052,
   0.095; error sums -2.372, -17.911, -15.432.

   | After step | $\theta$ | cross entropy | with penalty |
   | --- | --- | --- | --- |
   | 0 | (-0.1, 0.2, -0.5) | 1.054 | 2.504 |
   | 1 | (0.216, 0.988, 5.558) | 23.81 | 183.1 |
   | 2 | (-0.184, -9.384, -41.88) | 172.8 | 9,381 |

   The cost explodes: the step is far too large. The candidate (9, 5) gets $z = -294$, $h
   \approx 0$: "no", from weights that mean nothing. After step 2 the CGPA weight is negative,
   which would say that a better CGPA lowers the odds: do not trust it.
   With no penalty: (0.216, 2.588, 1.558), 13.88; then (-0.184, 0.122, -1.416), 4.285;
   candidate $h = 0.002$. With $\alpha = 0.01$, $\lambda = 0.1$ the total falls: 1.068, 0.918,
   0.801.
   With the form $\lambda/m$: (0.216, 2.322, 2.224), then (-0.184, -3.241, -3.715); same
   lesson.
   Stochastic version, rows 1 to 4 in order, no penalty: (0.630, 4.217, 4.393), (-0.170,
   0.217, -1.207), (0.628, 6.595, 3.577), unchanged at row 4 ($h = 1$, error 0). Cross entropy
   29.6, 3.23, 33.9, 33.9. With the penalty the weights reach the thousands.

- Figures: (1) the candidate's sum as bars adding to $-0.8$, then the sigmoid; (2) odds before
  and after for both features; (3) weight against steps, with and without a penalty; (4) the
  exercise's cost against step on a log scale; (5) exam table for noise and outliers.
- Links: week-05/01, 02, 06; week-04/06 (stochastic); week-04/09.

## 03 `03-sentiment-analysis-with-logistic-regression.md`: Is this review positive? Logistic regression on text

- Transcript: 00:23:24 to 00:44:50. Slides: C 42 to 44.
- Question: logistic regression needs numbers in columns; how does a film review get there?

Headings:

1. **From text to a row.** Structured data has rows and columns; text has none. Each review
   becomes one row of features. Whatever is done to training text is done to new text too.
2. **Cleaning the text.** A pipeline drawn on one sentence, with a line on each step: remove
   special characters (keep them when they carry feeling, as on social media); one case; split
   into tokens ("I live in India": 4 tokens); drop stop words (a, the, of; keep "no" and "not"
   for sentiment, added); lexical substitution (common salt, NaCl, sodium chloride become one
   word); stemming (cut to a root: playing, played, playful become play); lemmatization
   (dictionary form); tag parts of speech. Which steps, and in what order, depends on the
   problem.
3. **Stemming against lemmatization.** Computer, computing, computation: one token after
   stemming, three after lemmatization (computer, compute, computation). Stemming is quick and
   loses meaning; lemmatization keeps it and gives more tokens.
4. **Six features.** Count of positive words 3; negative words 2; contains "no" 1; first and
   second person pronouns 3; contains "!" 0; $\ln(\text{word count}) = \ln 66 = 4.19$.
   Why the log: 66 beside single digits would swamp the sum. With raw 66, $z$ would be $-2.1
   + 46.2 = 44.1$ and the model would answer "positive" to anything long.
5. **The prediction.** $\theta$ = 0.1; 2.5, -5.0, -1.2, 0.5, 2.0, 0.7. Contributions 0.1, 7.5,
   -10, -1.2, 1.5, 0, 2.933; $z = 0.833$; $P(+) = 0.697$, $P(-) = 0.303$: positive. One
   negative word fewer: $z = 5.833$, $P(+) = 0.997$: the largest weight is on that feature.
6. **Choosing features.** Make many, drop some later by their coefficients. Do not keep
   features that repeat each other: weight, height and BMI; date of birth and age. This is
   avoiding multicollinearity (week-04-webinar/03). It is a different thing from IID, which is about
   rows (week-02/07). In an exam with no rules given, state your assumption and go on.

- Figures: (1) the cleaning pipeline on one sentence; (2) the review with counted words
  marked, feeding six boxes; use a short review written for the post, with the same six
  counts, not the slide's text; (3) contributions as bars to 0.833; (4) stem and lemma tree.
- Kept questions: 00:27:42 (what are these steps for), 00:29:44 (does stemming lose meaning),
  00:35:07 (must all values be of one size), 00:39:50 (who says a word is negative: a word
  list made by people), 00:40:21 and 00:40:59 (other characters such as "?": a seventh feature
  is allowed), 00:42:53, 00:43:53 (would everyone choose the same: no).
- Links: week-02/09, week-03/06, ISM week-05/04 (the same task by Naive Bayes). The shortest
  post of the week.

## 04 `04-validation-and-cross-validation.md`: A score you can trust: validation and cross-validation

- Transcript: 01:04:46 to 01:09:24, 01:12:39 to 01:14:56, 02:14:57 to 02:18:03. Slide: C 51
  (ink). Lab: parts 1 and 2. Past papers: P1 QB(d, e), P5 Q3'.
- Question: how good is the model on rows it has not seen, and how sure is that number?

Headings:

1. **Three sets, three jobs** (short, link week-02/06). 100 rows: 70 to train, 10 to tune
   $\alpha$ and $\lambda$, 20 to test once. Try $\alpha = 0.01$, then 0.005, on the validation
   rows, never on the test rows. After many rounds the choices fit the validation rows too.
2. **One split is one exam paper.** Lab: breast cancer data, 569 patients; 30 different 80/20
   splits of the same data give accuracies from 0.939 to 1.000.
3. **k-fold.** Cut the training rows into $k$ equal parts; each is the validation part once;
   average the $k$ scores and give the standard deviation. 80 rows and $k = 5$: folds of 16,
   rows 1 to 16 first. Then train once more on all 80 with the chosen setting, and test once
   on the 20. The $k$ models are thrown away.
4. **Choosing a setting with it.** Same folds for each $\lambda$, keep the best average. Small
   table made for the post. Code: `cross_validate`, `GridSearchCV` named.
5. **Stratified folds.** Every fold keeps the class shares of the whole. Lab, 3,000 payments,
   163 frauds, 5 folds of 600: plain folds hold 30, 39, 37, 29, 28 frauds; stratified 32, 32,
   33, 33, 33. The standard deviation of recall falls from 0.059 to 0.030. With 10 plain folds
   it is 10 to 23 frauds a fold; stratified, 16 or 17. Use it for every classifier. Code:
   `StratifiedKFold(n_splits=5, shuffle=True)`.
6. **How many folds.** Breast cancer, stratified: 0.977, 0.974, 0.975, 0.977, 0.979 for $k$ =
   2, 3, 5, 10, 20. 5 or 10 is usual. The spread of the 10-fold average over redrawn folds is
   0.0008; it shows that the average is steady, not that the score is known that well for new
   patients.
7. **Leave-one-out.** $k = m$: each row is the test set once, so $m$ trainings. For small data.
   Exam question (2022-23, 3 marks), continued from week-05/05: seven points, boundary by
   nearest class mean, $x_2 = 5/6$. Leave each out, recompute, test it. The four positives
   stay right (the positive mean only slides along $x_2 = -1$). Without $(-2,4)$ the negative
   mean is $(1,2)$ and the point is right; the same for $(2,4)$, mean $(-1,2)$. Without
   $(0,0)$ the negative mean is $(0,4)$, boundary $x_2 = 1.5$, and $(0,0)$ is still called
   positive: wrong. Error 1/7. Part d: no point changes side when removed.
8. **Leaks.** Scaling fitted before the split lets the test rows influence training. Put the
   scaler in a pipeline so each fold fits its own (week-04-webinar/06). Exam: why keep the test
   set untouched (1.5 marks); stratified split of 10,000 loans with 800 approved: a 2,000 row
   test set gets 160.

- Figures: (1) the 70/10/20 bar; (2) five folds as five rows; (3) 30 single scores as dots
  beside the k-fold averages; (4) frauds per fold, plain and stratified; (5) the seven points
  with the boundary when (0, 0) is out.
- Kept questions: repeat k-fold (01:12:39); where do the learning rate and validation data come
  in (01:14:19): outside the formula; train once for each value and compare.
- Links: week-02/06, week-05/02, week-03/05 (stratified sampling).

## 05 `05-the-measures-of-a-classifier.md`: The confusion matrix and every measure from it

- Transcript: 01:03:23 to 01:04:46, 01:09:24 to 01:12:39, 01:14:56 to 01:31:20. Slides: C 49
  to 54, 73. Lab: part 3. Past papers: P2 Q4, P3 Q4, P4 Q4, P7 Q4, P8 Q4.
- Question: a model made some right and some wrong calls; which number describes it? The most
  often asked exam topic of the week.

Headings:

1. **Four counts.** TP, FN, FP, TN, read as sentences: FN is "falsely called negative". These
   measures serve every classifier; regression has its own (week-04/07).
2. **Accuracy, and when it misleads.** 1,000 cars, 10 vintage. Model 1 calls all ordinary: TP
   0, FN 10, FP 0, TN 990, accuracy 99%, and it finds none. Model 2: TP 10, FN 0, FP 500, TN
   490, accuracy 50%, finds all ten, with precision 0.020. Neither is good. The lab's version:
   20 frauds in 1,000, always no: accuracy 0.98, recall 0, balanced accuracy 0.5.
3. **The measures, by which row or column they use.** Table with formula and question:
   accuracy; error rate $= 1 -$ accuracy; precision TP/(TP+FP), down the predicted-positive
   column; recall = sensitivity = true positive rate TP/(TP+FN), along the actual-positive row;
   specificity = true negative rate TN/(TN+FP); false positive rate FP/(TN+FP) = 1 -
   specificity; false negative rate FN/(TP+FN) = 1 - recall; F1 $= 2PR/(P+R) =
   2TP/(2TP+FP+FN)$; balanced accuracy, the mean of recall and specificity. When nothing is
   called positive, precision is 0/0; code reports 0.
4. **Why F1 is a harmonic mean.** Precision 1 and recall 0.02: plain mean 0.51, F1 0.039. It is
   high only when both are.
5. **The cancer exercise, in full** (C slide 73, exam practice). TP 90, FN 210, FP 140, TN
   9560: precision 0.391, recall 0.300, F1 0.340, specificity 0.986, accuracy 0.965, error rate
   0.035. 96.5% accuracy, and 210 of 300 patients missed.
6. **Measures for the other class.** Call the other class positive and swap. Fraud table 60, 0,
   120, 20: fraud precision 0.333, recall 1; not fraud precision 1, recall 0.143; accuracy
   0.40. Second table 350, 150, 200, 800, negative class: precision 0.842, recall 0.800, F1
   0.821. Point to make in the "observations" mark: the model calls almost everything fraud.
7. **From probabilities to a matrix** (December 2025, 5 marks). Ten rows, threshold 0.5,
   compared row by row; no sorting needed.

   | Row | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | class | + | + | - | - | + | + | - | - | + | - |
   | M1 | .73 | .69 | .44 | .55 | .67 | .47 | .08 | .15 | .45 | .35 |
   | M2 | .61 | .03 | .68 | .31 | .45 | .09 | .38 | .05 | .01 | .04 |

   M1: TP 3, FN 2, FP 1, TN 4: 0.75, 0.60, F1 0.667. M2: TP 1, FN 4, FP 1, TN 4: 0.50, 0.20,
   0.286. M1 is better on all three.
8. **From a story to a matrix.** 1,000 patients, TP 120, FN 30, FP 85, TN 765: accuracy 88.5%,
   precision 58.5%, recall 80%, F1 67.6%. (Its cost question is in post 06.) Three classes with
   predicted in rows, A (23, 34, 22), B (17, 16, 8), C (20, 10, 10): class B precision 16/41 =
   0.390, recall 16/60 = 0.267. Check first which side holds the actual class. More on three
   classes: DNN week-05/06.

- Figures: (1) the matrix with the four counts and small people; (2) which cells each measure
  uses, small multiples; (3) the two car models; (4) the cancer matrix with areas in proportion;
  (5) ten rows sorted by M1's probability with the cut at 0.5.
- Kept question: how was the row chosen for recall (01:24:51): recall starts from the people who
  are really positive, so it stays in the actual-positive row; precision starts from the calls.
- Test yourself: TP 40, FN 10, FP 20, TN 130: accuracy 0.85, precision 0.667, recall 0.80,
  F1 0.727, specificity 0.867.
- Links: week-01/03, week-02/06, DNN week-04/06.

## 06 `06-choosing-a-measure-and-handling-imbalance.md`: Choosing the measure, the threshold and what to do about rare classes

- Transcript: 01:31:20 to 01:40:21, 01:57:51 to 02:00:58, 02:18:03. Slides: C 55 to 58, 66 to
  68. Lab: parts 4 to 6. Past papers: P4 Q3(b), P5 Q3', P6 Q4, P8 Q4(c).
- Question: two models, two sets of numbers; which one do you put to work?

Headings:

1. **Three classifiers while the negatives grow.** T1 finds 50 of 100 and wrongly calls 1% of
   negatives; T2 finds 99 and wrongly calls 10%; T3 finds 99 and wrongly calls 1%. Precision
   and F1:

   | Negatives | T1 | T2 | T3 |
   | --- | --- | --- | --- |
   | 100 | 0.980, 0.662 | 0.908, 0.947 | 0.990, 0.990 |
   | 1,000 | 0.833, 0.625 | 0.498, 0.662 | 0.908, 0.947 |
   | 10,000 | 0.333, 0.400 | 0.090, 0.165 | 0.498, 0.662 |

   Recall and false positive rate do not change down a column: each looks inside one actual
   class. Their ratio TPR/FPR is 50, 9.9 and 99 at every size. Precision falls because false alarms come from a growing crowd. T3 is best
   throughout. T1 against T2 changes over: T2 has the better F1 at 100 and 1,000, T1 at 10,000.
   Accuracy at 10,000: 0.985, 0.901, 0.990; always no scores 0.990.
2. **Which mistake costs more?** Screening for an infection: a missed case spreads it, a false
   alarm is kept apart for some days. Want few false negatives: recall. Spam filter: a lost
   real mail is worse than one spam in the inbox. Want few false positives: precision. C slide
   58: Model 1 FPR 41%, FNR 3%; Model 2 FPR 5%, FNR 25%. In 10,000 people with 1% ill: Model 1
   misses 3 and alarms 4,059; Model 2 misses 25 and alarms 495. In 1,000 mails with 400 spam:
   Model 1 loses 246 real mails, Model 2 loses 30. Model 1 for screening, Model 2 for spam.
   When both matter: F1. Equal classes and equal costs: accuracy.
3. **F2 and F0.5** (added; asked in the Q&A sheet). $F_\beta = (1+\beta^2)PR/(\beta^2P + R)$. F2
   leans to recall, F0.5 to precision.
   Exam table, rare disease, 200 ill in 10,000 (2024-25, 5 marks):

   | | TP, FP, FN, TN | precision | recall | F1 | specificity | F2 |
   | --- | --- | --- | --- | --- | --- | --- |
   | A | 180, 200, 20, 9600 | 0.474 | 0.900 | 0.621 | 0.980 | 0.763 |
   | B | 150, 50, 50, 9750 | 0.750 | 0.750 | 0.750 | 0.995 | 0.750 |
   | C | 190, 500, 10, 9300 | 0.275 | 0.950 | 0.427 | 0.949 | 0.638 |

   The key picks B for balance. If a missed patient is much worse than a false alarm, A or C is
   the better choice. State the cost you assume, then choose. A miss worth 50 false alarms:
   cost 1,200, 2,550, 1,000.
4. **The threshold is a setting.** Lower it: recall rises or stays; precision usually falls.
   Four measures, one calculation (exam, 2 marks): post 05's M1 at 0.5 has precision 0.75,
   recall 0.60, specificity 0.80; at 0.45 (that value included) TP 5, FP 1: 0.833, 1.00, 0.80;
   at 0.35, TP 5, FP 3: 0.625, 1.00, 0.40. Money: a miss costs 50,000 and a false alarm 2,000,
   so FN 30 and FP 85 cost 1,670,000, of which 1,500,000 is misses: lower the threshold. With
   trustworthy probabilities, calling positive pays when $p > 2{,}000/52{,}000 = 0.038$ (added).
   Choose the threshold on validation rows. Lab, 5% fraud, logistic regression: 0.5 gives F1
   0.649; the best is 0.667 at 0.26.
5. **The best model depends on the measure.** Lab part 6 table (five models and always no, five
   measures; copy from `lab.md`). The winner changes with the measure:
   accuracy and F1 logistic regression, precision k-nearest neighbours, recall balanced
   logistic regression, AUC random forest. Choose the measure first, from the cost.
6. **Rare classes: what to do.** Check the class shares first, in every project. Then: another
   measure than accuracy; a stratified split; more or fewer rows, or SMOTE (one line and link
   week-03/05: it makes new rare rows between neighbours, on training rows only, package
   `imbalanced-learn`); class weights, `class_weight="balanced"` (lab: recall 0.503 to 0.792,
   precision 0.953 to 0.252); another algorithm, such as trees (week 7).
   Exam (3.5 marks): loans, 800 approved in 10,000. A has 95% accuracy, B 84%. Always "reject"
   scores 92%, so A is barely better and B may find more approvals: ask for precision, recall,
   F1 and the matrix.

- Figures: (1) T1 to T3: three crowds with the same rates and falling precision; (2) the two
  uses with the costly cell marked; (3) M1's ten rows with three cuts and the measures under
  each; (4) lab table as dots, winner ringed; (5) accuracy of "always no" as fraud gets rarer:
  0.499, 0.797, 0.897, 0.946, 0.975, 0.985 at the settings 50, 20, 10, 5, 2, 1%.
- Kept questions: which model is more accurate (01:35:33): accuracy can deceive; is the choice
  made on precision, recall and F (01:36:45): yes, by what the problem needs.
- Test yourself: M1 with TP 1800, FN 200, FP 400, TN 1600 and M2 with 1600, 400, 800, 1200:
  accuracy 0.85 and 0.70, F1 0.857 and 0.727: M1.

## 07 `07-the-roc-curve-and-auc.md`: The ROC curve and the area under it

- Transcript: 01:40:21 to 01:57:51, 02:03:30 to 02:06:34. Slides: C 59 to 65. Lab: part 4. The
  class said to expect this in the exam.
- Question: how good is a model over all thresholds, and which threshold should it use?

Headings:

1. **One threshold, one point.** Across: false positive rate. Up: true positive rate (recall).
   (0, 0): everything called negative. (1, 1): everything called positive. (0, 1): perfect. The
   diagonal: as good as a coin. Below it: worse; turning its answers round puts it above. Name:
   receiver operating characteristic.
2. **Build one by hand** (C slide 65, exam practice). Sort by score, highest first; lower the
   cut one row at a time.

   | Score | Class | TP | FP | TN | FN | TPR | FPR |
   | --- | --- | --- | --- | --- | --- | --- | --- |
   | 0.90 | P | 1 | 0 | 5 | 4 | 0.2 | 0 |
   | 0.80 | P | 2 | 0 | 5 | 3 | 0.4 | 0 |
   | 0.70 | N | 2 | 1 | 4 | 3 | 0.4 | 0.2 |
   | 0.60 | P | 3 | 1 | 4 | 2 | 0.6 | 0.2 |
   | 0.55 | P | 4 | 1 | 4 | 1 | 0.8 | 0.2 |
   | 0.54 | N | 4 | 2 | 3 | 1 | 0.8 | 0.4 |
   | 0.53 | N | 4 | 3 | 2 | 1 | 0.8 | 0.6 |
   | 0.51 | N | 4 | 4 | 1 | 1 | 0.8 | 0.8 |
   | 0.50 | P | 5 | 4 | 1 | 0 | 1.0 | 0.8 |
   | 0.40 | N | 5 | 5 | 0 | 0 | 1.0 | 1.0 |

   A P moves the curve up by 1/5, an N moves it right by 1/5.
3. **The area.** Rectangles: $0.2(0.4) + 0.6(0.8) + 0.2(1.0) = 0.76$. In general the trapezoid
   rule, $\sum (x_{k+1} - x_k)(y_k + y_{k+1})/2$. Meaning (added): the chance that a random
   positive scores above a random negative; here 19 of the 25 pairs. 1 is perfect, 0.5 is
   random. The area belongs to the whole curve; no threshold has an area.
4. **Choose a threshold.** Nearest point to (0, 1): $\sqrt{FPR^2 + (1-TPR)^2}$. Here (0.2,
   0.8), threshold 0.55, distance 0.283. It treats both rates alike; when costs differ, use
   costs (post 06).
5. **The class's example, with a tie** (C slides 62, 63). Scores .95+, .93+, .87-, .85-, .85-,
   .85+, .76-, .53+, .43-, .25+. Three rows share 0.85, so one cut takes all three. One point
   for each different score: (0, 0.2), (0, 0.4), (0.2, 0.4), (0.6, 0.6), (0.8, 0.6), (0.8, 0.8),
   (1, 0.8), (1, 1). The tie is a sloping line. AUC 0.56. Nearest to (0, 1): (0, 0.4),
   threshold 0.93, distance 0.60.
   The slide gives each tied row its own point: a staircase with area 0.60 and nearest point
   (0.2, 0.6), distance 0.447, threshold 0.85. No threshold can reach that point. In an exam:
   use one point for each score and say that 0.85 is tied; know that 0.85 was the class's
   answer.
6. **Compare two models.** Higher area is better overall. When curves cross (C slide 64) one
   model is better at small FPR and the other at large: decide by the FPR you can accept.
   Post 05's M1 has AUC 0.92 and M2 0.40.
7. **When positives are rare.** FPR has a huge denominator, so ROC can look fine while most
   alarms are false. Precision-recall curve: recall across, precision up; a random model is a
   flat line at the share of positives. Lab, 5% fraud, 900 test rows: logistic regression AUC
   0.786, random forest 0.910; to catch 80% the forest raises 71 false alarms for 41 frauds
   caught (49 in all, recall 0.837).
   Code: `roc_auc_score(y, model.predict_proba(X)[:, 1])`; give it the probabilities, not the
   labels.

- Figures: (1) the empty square with its corners and diagonal; (2) the staircase with scores at
  its steps, beside the sorted rows; (3) the area cut in rectangles; (4) the tie: sloping line
  against the slide's staircase; (5) two crossing curves.
- Kept questions: does ROC suit every model (01:46:34, 01:47:05): every classifier that gives a
  score, trees included; not regression. Will data be given in the exam (01:47:43): yes, scores
  and classes. Is 0.85 a guess from the shape (01:54:44): use the distance. How is the area
  measured (01:55:02), is there a formula (01:55:53): heading 3. Distance to the corner
  (01:56:23): heading 4. How were the positives marked (02:03:30), then the graph (02:06:11):
  heading 2.
- Exam question worked (Q&A sheet): labels 1, 0, 1, 0, 1; scores .9, .7, .6, .3, .2. Above 0.8:
  (0, 0.33). Above 0.5: (0.5, 0.67). AUC 0.5.
- For the writer: (0, 1) on test rows is the ideal. It is a reason to look for a leak, or for a
  curve drawn on training rows.

## 08 `08-more-than-two-classes.md`: More than two classes: one-vs-all and one-vs-one

- Transcript: 02:06:34 to 02:14:57. Slides: C 74 to 78.
- Question: logistic regression answers yes or no; how does it choose among three?

Headings:

1. **One-vs-all** (one-vs-rest). One classifier for each class: this class is positive, all
   others negative. Triangle, square, cross: three models. Scores for a new point 0.2, 0.7,
   0.1: square. The scores come from separate models and need not add to 1. Every model trains
   on all rows, and its negatives outnumber its positives.
2. **One-vs-one.** One classifier for each pair, trained on those two classes only: $n(n-1)/2$.
   Vote: triangle or square gives square; triangle or cross gives cross; square or cross gives
   cross: cross wins 2 to 1. A tie is broken by adding the scores. The class picked the highest
   score instead (0.2, 0.3, 0.5: cross).
3. **How many models.**

   | Classes | one-vs-all | one-vs-one |
   | --- | --- | --- |
   | 3 | 3 | 3 |
   | 4 | 4 | 6 |
   | 5 | 5 | 10 |
   | 10 | 10 | 45 |

   With 100 rows in each of 4 classes: one-vs-all trains 4 models on 400 rows (100 against 300);
   one-vs-one trains 6 on 200 rows (100 against 100). One-vs-all is usually preferred for its
   fewer models.
4. **One joint model.** Softmax gives all classes probabilities that add to 1 (DNN week-05/01,
   02). Current scikit-learn does this in `LogisticRegression` for several classes;
   `OneVsRestClassifier` and `OneVsOneClassifier` ask for the other two.
5. **Logistic regression in one page.** Summary of weeks 5 and 6 as a table: model, output,
   boundary, cost, training, penalty, measures, several classes; each row links its post.

- Figures: (1) three classes and the three one-vs-all splits; (2) the three one-vs-one splits
  with the left-out class faded; (3) the vote; (4) number of models against number of classes.
- Exam form: "8 classes, how many models each way?" 8 and 28. Predictions 0.45, 0.30, 0.60 from
  three one-vs-all models: the third class.
- A short post.

## Exam questions and where they are worked

| Question | Post |
| --- | --- |
| NOT gate: loss; one step; with L2 | week-05/07; 01; 02 |
| OR gate: loss and one step | 01 |
| Qualify for the playoffs, 10 marks | 01 |
| Why scale features for gradient descent | 01 |
| $J = 0$ statements; range of $w_0$ for AND | week-05/07 |
| Sketch $\sigma(wx)$; coefficients as log odds | week-05/06 (sketch, derivation); 02 (meaning) |
| Large $\theta$ guarantees selection; $\lambda$ and overfitting; L1 or L2; weights 85 and -72; noise and outliers; parameters or hyperparameters | 02 |
| Generative or discriminative | week-05/04 |
| Boundary from class means; training error | week-05/05 |
| Leave-one-out; untouched test set; stratified split | 04 |
| Precision and recall from a matrix, both classes; from probabilities; from a story; three classes | 05 |
| Does the threshold change the measures; 95% against 84%; rare disease; cost of mistakes; precision or recall scenarios | 06 |
| ROC table, threshold, AUC | 07 |

## Week page: Course notes

- 00:02:09, the mid-sem is close; no date was given in this class.
- 00:52:03 and 02:01:59: a gradient descent step for logistic regression can be asked. 01:47:47:
  so can an ROC table with a threshold. C slides 65, 72 and 73 were given as practice.
- 00:41:09: when a question gives no rules for features, state an assumption and go on.
- 00:31:23: text cleaning belongs to information retrieval and was given as background.
- 02:14:57: the module ends here. Decision trees come next, and support vector machines after
  the mid-sem.
- In your own notes, check these: the first step on C slide 45 gives 0.350, -0.424, -0.613; on C
  slide 46 the value is $\sigma(-0.8)$, and a unit of IQ lowers the odds, by a factor of 0.638;
  $p/(1-p)$ is the odds; ten missed vintage cars are FN = 10; folds of 20 rows out of 80 make
  four folds; stratified folds keep the class shares, they are not about reusing rows; features
  that repeat each other are multicollinear, and IID is about rows; on C slide 57, T1 has
  precision 0.33 and F1 0.40; on C slide 63, 0.85 is one threshold; row 9 of C slide 65 has TN 1
  and FN 0; an ROC curve through (0, 1) is not overfitting by itself; the area belongs to a
  curve, not to a threshold; the class labels in brackets on C slide 67 are swapped; SMOTE is in
  `imbalanced-learn`; the accuracy on C slide 73 is 96.50%; scikit-learn's logistic regression
  no longer uses one-vs-rest by default.

## Shared terms

| Term | Post |
| --- | --- |
| gradient of the cross entropy, slope of the sigmoid | 01 (slope also in DNN week-04/03) |
| odds factor $e^{\theta_j}$ (odds ratio) | 02 |
| separable data and growing weights | 02 |
| regularized logistic regression, `C` | 02 |
| early stopping | 02 |
| sentiment analysis, lexicon | 03 |
| stop word, lexical substitution, stemming, lemmatization, parts of speech | 03 |
| k-fold cross-validation (in full), fold | 04 |
| stratified k-fold, leave-one-out | 04 |
| error rate, sensitivity, specificity, TPR, TNR, FPR, FNR, balanced accuracy | 05 |
| confusion matrix, precision, recall, F1 | 05 in full (met in week-01/03, week-02/06) |
| class skew, F-beta, class weights | 06 |
| cost of a mistake, cost-based threshold | 06 |
| ROC curve, AUC, trapezoid rule for the area | 07 |
| precision-recall curve | 07 |
| one-vs-all (one-vs-rest), one-vs-one | 08 |
