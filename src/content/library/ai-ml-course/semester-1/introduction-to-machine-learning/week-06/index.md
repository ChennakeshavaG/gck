---
title: "Week 6"
description: "Training logistic regression, measuring any classifier, and choosing what to measure."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 5](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/) left logistic regression with a model and a cost function but no way to train it. This week picks up there: gradient descent finds the weights, a penalty keeps them from growing without limit, and the model extends to text and to more than two classes. One small table of job offers carries the gradient descent and the penalty, and every step can be done with pen and paper.

The other half of the week stands back from logistic regression and asks how to judge any classifier. Validation and cross-validation give a score you can trust. A confusion matrix gives precision, recall, specificity, F1 and accuracy. When one mistake costs more than another, the right measure and the right threshold depend on those costs, and the ROC curve shows what happens across all thresholds at once. One model with ten customers carries the measures, the threshold and the ROC curve.

The posts on measures, on choosing a measure and on the ROC curve build on each other: read them in that order. Everything here applies again in [Week 7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/), which introduces decision trees and judges them with the same tools.

## By the end of this week

- Take one gradient descent step of logistic regression by hand, and work out the cost before and after.
- Say why logistic regression has no closed-form solution, and why the features are scaled first.
- Turn a trained model's weights into a probability and a class for one row, and say what one unit more of a feature does to the odds.
- Say why weights grow without limit when a boundary separates the classes, and what an L2 or L1 penalty does about it.
- Turn a piece of text into a row of features and score it.
- Choose settings on validation rows or by k-fold cross-validation, say when to use stratified folds and leave-one-out, and spot a leak.
- Build a confusion matrix from probabilities or from a story, and work out accuracy, precision, recall, specificity and F1 for either class.
- Choose a measure and a threshold from what each mistake costs, and name what to do when one class is rare.
- Draw an ROC curve from scores, tied scores included, and find the area under it.
- Classify with more than two classes by one-vs-rest or one-vs-one, and count the models each needs.

## If your class notes say something else

- One unit more of IQ multiplies the odds by 0.638: the odds fall by 36%. Class read it as a rise. The probability of 0.31 is the sigmoid of $-0.8$, not of 0.8. See [Reading a logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/).
- Features that repeat each other (weight, height and BMI) are multicollinear. Class called avoiding them IID, but IID is about rows, not features. See [Logistic regression on text](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/03-sentiment-analysis-with-logistic-regression/).
- Stratified folds keep the share of each class the same in every fold. Class described them as every row being tested once, which is true of every k-fold. They do not remove the luck of a small class: the lab showed the spread of recall halved, but over many redrawn cuts it is about the same with and without. See [Validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/#stratified-folds).
- Folds of 20 rows out of 80 make four folds. Five folds have 16 rows each. See [Validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/).
- Ten vintage cars that the model misses are false negatives, FN = 10. The handwriting in class says FP. See [The confusion matrix and every measure from it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/).
- In the example of three classifiers (T1, T2, T3), T3 is best at every size, on precision too. With 10,000 negatives T1 has precision 0.33 and F1 0.40. See [Choosing the measure and the threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/).
- Three rows share the score 0.85 in the ROC example from class. Rows with the same score move together and give one point, so no threshold reaches the point (0.2, 0.6). The threshold nearest to the perfect corner is 0.93 and the area is 0.56. Class gave each tied row its own point, which leads to 0.85 and 0.60. See [The ROC curve and the area under it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/#rows-with-the-same-score).
- The area belongs to the whole curve. No single threshold has an area, so "the threshold with the largest area" has no meaning. Choose by the distance to (0, 1) or by costs. See [The ROC curve and the area under it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/).
- A curve through (0, 1) on test rows is the ideal. Class called it a sign of overfitting. It is a reason to check for a leak, or for a curve drawn on training rows. See [The ROC curve and the area under it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/).
- For three or more classes, current scikit-learn trains one softmax model by default. One-vs-rest was the default in old versions. See [More than two classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/08-more-than-two-classes/).

## For the exam

The exam is closed book with a calculator allowed. No coding.

**Scoring a classifier** was in all 8 past mid-semester papers looked at, for 3 to 8 marks. Forms seen:

- A matrix is given, or is to be built from ten probabilities at threshold 0.5 or from a short story. Then precision, recall and F1, sometimes specificity and accuracy, often for both classes. In six papers. Worked in [The confusion matrix and every measure from it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/).
- Choose a model or a measure from what the mistakes cost. Judge an accuracy when one class is rare. Show that a measure changes with the threshold. Find the total cost of the mistakes and say which way to move the threshold. Give one case where precision matters more and one where recall does. In four papers. Worked in [Choosing the measure and the threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/).
- Leave-one-out by hand, a stratified split, why the test set stays untouched. In two papers. Worked in [Validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/).

**Logistic regression** was in 7 of the 8. Forms seen:

- One gradient descent step by hand, and the cost: a NOT gate, and five cricket teams with four parameters. In two papers, for 6 to 7 marks each. Worked in [Gradient descent for logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/). The NOT gate step with a penalty is in [Reading a logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/).
- What the model means: coefficients as log odds, why a large coefficient guarantees nothing, why weights grow, whether the cost can be 0, the sigmoid for weights 1, 10 and 100. In five papers. Worked in [Reading a logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/), [The sigmoid and the log odds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) and [The boundary and the cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/).

**ROC curves and more than two classes** were in none of the 8. Class said to expect an ROC table with a threshold to choose, so practise one. Cleaning text was given as background.

How to write the answers:

- **A gradient step.** $z$, $h$, errors, the sums for each parameter, new values, then the cost with the new values. Use the natural log. Read whether the question wants the sum or the mean over the rows, and write which one you use. Write the form of the penalty too. The constant weight is not penalised.
- **A matrix.** Name the positive class, write the four counts, and check that they add up to all rows. Then formula, numbers, and one sentence on what the result means.
- **Choosing a model.** Say which mistake you take to be costly, then choose. In one paper, an answer from accuracy alone earned no marks.
- **Tied scores in an ROC table.** One point for each different score, and say that the rows are tied.
- **One-vs-one.** Say which rule you use, the vote or the largest output.
- **No rules given for the features.** Write your assumption and go on.

Practise with pen and paper. The first three were set in class as practice:

- The ten-row ROC table (scores .90 to .40), under "More worked examples" in [The ROC curve and the area under it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/#more-worked-examples).
- The two steps with a strong penalty, in [Reading a logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/#the-whole-exercise-two-steps-with-a-strong-penalty).
- The cancer screening matrix, in [The confusion matrix and every measure from it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/#a-full-case-cancer-screening).
- The cricket teams, in [Gradient descent for logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/#a-full-question-will-the-team-qualify).

[Machine Learning: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/) has all topics of the subject in study order, with practice questions. A full paper to try: [Machine Learning: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/08-machine-learning-practice-paper/).
