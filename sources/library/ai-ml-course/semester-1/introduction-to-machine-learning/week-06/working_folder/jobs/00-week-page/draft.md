---
title: "Week 6"
description: "Training logistic regression, measuring any classifier, and choosing what to measure."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 5](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/) left logistic regression with a model and a cost function but no way to train it. This week picks up there: gradient descent finds the weights, a penalty keeps them from growing without limit, and the model extends to text and to more than two classes. One small table (CGPA, IQ, job offer) carries the gradient descent and the penalty from start to finish, so every step can be done with pen and paper.

The other half of the week stands back from logistic regression and asks how to judge any classifier. Validation and cross-validation give a score you can trust. A confusion matrix gives precision, recall, specificity, F1 and accuracy. When one mistake costs more than another, the right measure and the right threshold depend on those costs, and the ROC curve shows what happens across all thresholds at once. The posts on measures, on choosing a measure and on the ROC curve build on each other: read them in that order. Everything here applies again in [Week 7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/), which introduces decision trees and judges them with the same tools.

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

- The first gradient descent step on the job table gives (0.350, -0.424, -0.613). The slide rounds to 0.4, -0.4, -0.6. [Gradient descent for logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/)
- One unit more of IQ multiplies the odds by 0.638: the odds fall by 36%, not rise. The probability of 0.31 is the sigmoid of -0.8, not of 0.8. [Reading and regularizing logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/)
- Features that repeat each other (weight, height and BMI) are multicollinear. Class called avoiding them IID, but IID is about rows, not features. [Sentiment analysis with logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/03-sentiment-analysis-with-logistic-regression/)
- Stratified folds keep the share of each class the same in every fold. Class described them as every row being tested once, which is true of every k-fold. They do not remove the luck of a small class: the lab showed the spread of recall halved, but over many redrawn cuts it is about the same with and without. [Validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/#stratified-folds)
- Folds of 20 rows out of 80 make four folds, not five. Five folds have 16 rows each. [Validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/)
- Ten vintage cars that the model misses are false negatives, FN = 10. The handwriting in class says FP. [The measures of a classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/)
- In the example of three classifiers (T1, T2, T3), T3 is best at every size, on precision too. With 10,000 negatives T1 has precision 0.33 and F1 0.40. [Choosing a measure and handling imbalance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/)
- Three rows share the score 0.85 in the ROC example from class. Rows with the same score move together and give one point, so no threshold reaches the point (0.2, 0.6). The threshold nearest to the perfect corner is 0.93 and the area is 0.56. Class gave each tied row its own point, which leads to 0.85 and 0.60. [The ROC curve and AUC](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/#rows-with-the-same-score)
- The area belongs to the whole curve. No single threshold has an area, so "the threshold with the largest area" has no meaning; choose by the distance to (0, 1) or by costs. A curve through (0, 1) on test rows is the ideal and is not overfitting by itself, but check for a leak. [The ROC curve and AUC](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/)
- For three or more classes, current scikit-learn trains one softmax model by default. One-vs-rest was the default in old versions. [More than two classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/08-more-than-two-classes/)

## For the exam

Closed book, calculator allowed, no coding.

**Scoring a classifier** appeared in all 8 past mid-semester papers, for 3 to 8 marks. Forms seen: a matrix is given, or is to be built from ten probabilities at threshold 0.5, or from a short story, then precision, recall, F1, sometimes specificity and accuracy, often for both classes (6 papers). Choosing a model or a measure from what the mistakes cost; accuracy with a rare class; whether a measure changes with the threshold; the total cost of the mistakes and which way to move the threshold; one case where precision matters more and one where recall does (4 papers). Leave-one-out by hand, a stratified split, why the test set stays untouched (2 papers). All forms are worked in [The measures of a classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/), [Choosing a measure and handling imbalance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/) and [Validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/).

**Logistic regression** appeared in 7 of the 8 papers. One gradient descent step by hand and the cost (a NOT gate, and five cricket teams with four parameters) appeared in 2 papers at 6 to 7 marks each, the largest question of the week. What the model means (coefficients as log odds, why a large coefficient guarantees nothing, why weights grow, whether the cost can be 0, the sigmoid for weights 1, 10 and 100) appeared in 5 papers. Worked in [Gradient descent for logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/), [Reading and regularizing logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/), [The sigmoid and the log odds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) and [The boundary and the cost of logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/).

**ROC curves and more than two classes** were in none of the 8 papers, but class said to expect an ROC table with a threshold to choose, so practise one.

**How to write the answers.** For a gradient step: z, h, errors, the sums for each parameter, new values, then the cost with the new values. Use the natural log. Read whether the question wants the sum or the mean over the rows, and write which one you use. Write the form of the penalty too; the constant weight is not penalised. For a confusion matrix: name the positive class, write the four counts, check that they add up to all rows, then formula, numbers, and one sentence on what the result means. When choosing a model: say which mistake you take to be costly, then choose. An answer from accuracy alone earned no marks in one paper. For tied scores in an ROC table: one point for each different score, and say that the rows are tied. For one-vs-one: say which rule you use, the vote or the largest output. When a question gives no rules for the features, write your assumption and go on. Cleaning text was given as background.

**Practise with pen and paper.** The first three were set in class as practice:

- The ten-row ROC table (scores .90 to .40), under "More worked examples" in [The ROC curve and AUC](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/).
- The two steps with a strong penalty, in [Reading and regularizing logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/#the-whole-exercise-two-steps-with-a-strong-penalty).
- The cancer screening matrix, in [The measures of a classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/#a-full-case-cancer-screening).
- The cricket teams, in [Gradient descent for logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/#a-full-question-will-the-team-qualify).

All topics of the subject in study order, with practice questions: [Machine Learning: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/).
