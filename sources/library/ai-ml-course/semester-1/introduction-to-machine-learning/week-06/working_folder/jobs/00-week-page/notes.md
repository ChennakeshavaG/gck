M = /library/ai-ml-course/semester-1/introduction-to-machine-learning (write links in full)

## Around the week
- Week before: M/week-05/ : ridge and lasso, then classification, the sigmoid, the log odds, and the cost of logistic regression (cross-entropy). It stopped with a model and a cost, and no training yet.
- This week finishes logistic regression: train it by gradient descent by hand, read its weights, keep them small with a penalty, use it on text, extend it to more than two classes.
- The other half of the week is about any classifier: how to get a score you can trust (validation, cross-validation), which measures describe its mistakes, which measure and threshold suit the costs, and the ROC curve, which looks at all thresholds together.
- These measures and the checking are used again for every later classifier.
- One small table (CGPA, IQ, job offer; six rows) carries the gradient descent and the penalty. One model with ten customers carries the measures, the threshold and the ROC curve.
- Do the calculations with pen and paper. The posts on measures, on choosing a measure and on the ROC curve build on each other: read them in that order.
- Week after: M/week-07/ : decision trees, a classifier of another kind, judged with the same measures.

## What the reader can do
- take one gradient descent step of logistic regression by hand, and work out the cost before and after
- say why logistic regression has no closed form, and why the features are scaled first
- turn a trained model's weights into a probability and a class for one row, and say what one unit more of a feature does to the odds
- say why weights grow without limit when a boundary separates the classes, and what an L2 or L1 penalty does about it
- turn a piece of text into a row of features and score it
- choose settings on validation rows or by k-fold cross-validation, say when to use stratified folds and leave-one-out, and spot a leak
- build a confusion matrix from probabilities or from a story, and work out accuracy, precision, recall, specificity and F1 for either class
- choose a measure and a threshold from what each mistake costs, and name what to do when one class is rare
- draw an ROC curve from scores, tied scores included, and find the area under it
- classify with more than two classes by one-vs-rest or one-vs-one, and count the models each needs

## Class notes differ
- Three rows share the score 0.85 in the ROC example from class. Rows with the same score move together and give one point, so no threshold reaches the point (0.2, 0.6). The threshold nearest to the perfect corner is 0.93 and the area is 0.56. Class gave each tied row its own point, which leads to 0.85 and 0.60. M/week-06/07-the-roc-curve-and-auc/#rows-with-the-same-score
- The area belongs to the whole curve. No single threshold has an area, so "the threshold with the largest area" has no meaning; choose by the distance to (0, 1) or by costs. A curve through (0, 1) on test rows is the ideal and is not overfitting by itself, but check for a leak. Same post.
- Stratified folds keep the share of each class the same in every fold. Class described them as every row being tested once, which is true of every k-fold. They do not remove the luck of a small class: the lab showed the spread of recall halved, but over many redrawn cuts it is about the same with and without. M/week-06/04-validation-and-cross-validation/#stratified-folds
- Folds of 20 rows out of 80 make four folds, not five. Five folds have 16 rows each. Same post.
- One unit more of IQ multiplies the odds by 0.638: the odds fall by 36%. Class read it as an increase. The probability of 0.31 is the sigmoid of -0.8, not of 0.8. M/week-06/02-reading-and-regularizing-logistic-regression/
- The first gradient descent step on the job table gives (0.350, -0.424, -0.613). The slide rounds to 0.4, -0.4, -0.6. M/week-06/01-gradient-descent-for-logistic-regression/
- Ten vintage cars that the model misses are false negatives, FN = 10. The handwriting in class says FP. M/week-06/05-the-measures-of-a-classifier/
- In the example of three classifiers (T1, T2, T3), T3 is best at every size, on precision too. With 10,000 negatives T1 has precision 0.33 and F1 0.40. M/week-06/06-choosing-a-measure-and-handling-imbalance/
- Features that repeat each other (weight, height and BMI) are multicollinear. Class called avoiding them IID, but IID is about rows. M/week-06/03-sentiment-analysis-with-logistic-regression/
- For three or more classes, current scikit-learn trains one softmax model by default. One-vs-rest was the default in old versions. M/week-06/08-more-than-two-classes/

## Exam
- Closed book, calculator allowed, no coding.
- Of 8 past mid-semester papers: scoring a classifier was in all 8, for 3 to 8 marks. Logistic regression was in 7. ROC curves and more than two classes were in none, but class said to expect an ROC table with a threshold to choose, so practise one.
- Forms seen, scoring a classifier:
  - A matrix is given, or is to be built from ten probabilities at threshold 0.5, or from a short story. Then precision, recall, F1, sometimes specificity and accuracy, often for both classes. In 6 papers. All forms worked in M/week-06/05-the-measures-of-a-classifier/
  - Choose a model or a measure from what the mistakes cost; accuracy with a rare class; does a measure change with the threshold; the total cost of the mistakes and which way to move the threshold; one case where precision matters more and one where recall does. In 4 papers. Worked in M/week-06/06-choosing-a-measure-and-handling-imbalance/
  - Leave-one-out by hand, a stratified split, why the test set stays untouched. In 2 papers. Worked in M/week-06/04-validation-and-cross-validation/
- Forms seen, logistic regression:
  - One gradient descent step by hand and the cost: a NOT gate, and five cricket teams with four parameters. In 2 papers, 6 to 7 marks each, so the largest question of the week. Worked in M/week-06/01-gradient-descent-for-logistic-regression/ ; the same NOT gate step with a penalty in M/week-06/02-reading-and-regularizing-logistic-regression/
  - What the model means: coefficients as log odds, why a large coefficient guarantees nothing, why weights grow, whether the cost can be 0, the sigmoid for weights 1, 10 and 100. In 5 papers. M/week-06/02-reading-and-regularizing-logistic-regression/ , M/week-05/06-the-sigmoid-and-the-log-odds/ and M/week-05/07-the-boundary-and-the-cost-of-logistic-regression/
- How to write the answers:
  - A gradient step: z, h, errors, the sums for each parameter, new values, then the cost with the new values. Natural log.
  - Read whether the question wants the sum or the mean over the rows, and write which one you use. Write the form of the penalty too. The constant weight is not penalised.
  - A matrix: name the positive class, write the four counts, check that they add up to all rows, then formula, numbers, and one sentence on what the result means.
  - Choosing a model: say which mistake you take to be costly, then choose. An answer from accuracy alone earned no marks in one paper.
  - Tied scores in an ROC table: one point for each different score, and say that the rows are tied.
  - One-vs-one: say which rule you use, the vote or the largest output.
  - When a question gives no rules for the features, write your assumption and go on.
- Cleaning text was given as background.
- Practise with pen and paper; the first three were set in class as practice:
  - the ten-row ROC table (scores .90 to .40), under "More worked examples" in M/week-06/07-the-roc-curve-and-auc/
  - the two steps with a strong penalty, M/week-06/02-reading-and-regularizing-logistic-regression/#the-whole-exercise-two-steps-with-a-strong-penalty
  - the cancer screening matrix, M/week-06/05-the-measures-of-a-classifier/#a-full-case-cancer-screening
  - the cricket teams, M/week-06/01-gradient-descent-for-logistic-regression/#a-full-question-will-the-team-qualify
- All topics of the subject in study order, with practice questions: the page "Machine Learning: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/
