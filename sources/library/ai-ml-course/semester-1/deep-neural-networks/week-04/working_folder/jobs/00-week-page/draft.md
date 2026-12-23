---
title: "Week 4"
description: "A single neuron learns to classify: the sigmoid, binary cross-entropy, stochastic gradient descent, and scoring a classifier."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

Week 3 left off with [one neuron trained for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/), its update derived by the chain rule and written in matrix form. This week starts there: one more regression step, worked on three patients with two features, in full matrix arithmetic. Then the same neuron becomes a classifier. A sigmoid turns the weighted sum into the chance of class 1, a new loss (binary cross-entropy) measures how wrong that chance is, and the weights are updated one example at a time. The last post counts the right and wrong answers. Read the pages in order.

The update still has the same form as in week 3: error times input. Only the sigmoid and the loss are new. Each week-3 idea (gradient descent and its matrix form) gets a short reminder and a link where it appears. Next, [week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/) moves to more than two classes, with softmax, categorical cross-entropy, and one mini-batch step by hand.

## By the end of this week

- Run one batch gradient descent step on a small table in matrix form, check the cost after it, and say why large unscaled features make it blow up.
- Tell regression from classification by the target. Tell binary, multi-class and multi-label classification apart.
- Turn a number into a class with a threshold.
- Say why a straight line cannot give probabilities, and what the sigmoid does instead.
- Write logistic regression as one neuron, compute its output for a few inputs, read off the class.
- Derive the sigmoid's slope, $\sigma(z)(1 - \sigma(z))$, and say why it is at most 0.25.
- Compute binary cross-entropy for a few predictions. Build its formula from its two penalties.
- Say why squared error trains a sigmoid neuron badly.
- Derive the gradient of one neuron, $(\hat{y} - y)\mathbf{x}$, by the chain rule.
- Tell batch, stochastic and mini-batch gradient descent apart. Count the updates in one epoch.
- Run two steps of stochastic gradient descent (SGD) by hand.
- Read, write and correct the training loop in NumPy.
- Build a confusion matrix. Compute accuracy, precision, recall and F1.
- Say what moving the threshold does to each kind of mistake, and which mistake matters more for a given task.

## If your class notes say something else

- With two features the model is a plane, not a line. [One step of gradient descent on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/)
- scikit-learn's LinearRegression does not take gradient descent steps. It solves for the best weights directly. [One step of gradient descent on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/)
- Binary classification is the task, and logistic regression is one model for it. They are not the same thing. [From regression to classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/)
- The rule for class 1 is $\sigma(z) \ge 0.5$, which is the same as $z \ge 0$, not $z \ge 0.5$. [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)
- The minus sign in $e^{-z}$ makes the curve rise with $z$. It has nothing to do with gradients flowing backwards. [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)
- The sigmoid's output lies strictly between 0 and 1. It never reaches either end. [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)
- $\hat{y}$ in the loss is the predicted chance of class 1, not the predicted class. [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)
- Squared error can be computed for a classifier. It trains badly because the sigmoid leaves almost no slope when the model is confidently wrong. It is not that squared error cannot be used at all. [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)
- The cost as a function of the weights is one bowl. The two curves of the loss do not add up to a bowl; the cost does. [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)
- The loss grows without limit, but logarithmically, not exponentially. [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)
- In the four-student example each step moves all four predictions the same way. After two steps students 1 and 2 are at 0.724 and 0.859, further from 0 than at the start. They do not move towards 0. [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/)
- Batch sizes are usually powers of 2 by convention. Any size works, and the last batch may be smaller. [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/)
- Accuracy is a fair score when the classes are about equally common and both mistakes cost about the same. It says little when one class is rare. That does not mean it is never a proper measure on its own. [Judging a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/)

## For the exam

This is session 4 of 8 covered by the closed-book mid-semester exam. Seven past mid-sem papers were looked at.

**Logistic regression step.** In the two newest papers (100 marks each), one of the five 20-mark questions is on logistic regression. None of the five older papers asks a logistic regression step. December 2025 gave a full step for 6 marks: $z$, the sigmoid, $(\hat{y} - y)\mathbf{x}$, and the update. The bias has input 1. January 2026 asked for the class of two points and the class at two thresholds, for 4 marks.

**Scoring and choosing a model.** The largest topic in both newest papers, about 20 of 100 marks in each, spread over several questions. Forms you will see:

- Which model to deploy, from recall, costs, or how easily it can be explained. Say which mistake costs more, use the given numbers, choose, name one drawback.
- Accuracy on unbalanced data, and what a model that always gives the common class scores.
- The effect of the threshold. Down: false positives rise or stay, false negatives fall or stay. Up: the reverse.
- Precision and recall of one class in a table of 3 or 4 classes; [week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/) teaches this.

**Linear regression step.** December 2025, 6 of 100 marks. One batch step on two rows. State whether the cost has $1/N$ or $1/(2N)$, because the gradient changes with it. The three-patient example in this week is this kind of problem. The question asks for the step; checking the cost afterwards is for your own understanding.

**Raw or scaled features.** December 2025, 3 of 100 marks. Scaled features give a rounder bowl.

**Code.** Both newest papers. Fill the blanks (5 marks), or find three errors (8 marks). Planted errors seen in logistic regression programs: a missing half of the loss, a missing X.T, a reversed sign in the update. Read which way the error is written before judging the sign: with $\hat{y} - y$ the update subtracts.

**Deriving the slope of binary cross-entropy in $z$.** One older paper (2023 regular), 5 of 30 marks. Slope of the loss, slope of the sigmoid, product, short result $\hat{y} - y$.

**Batch, stochastic and mini-batch.** Two older papers, 1 of 30 marks each. Comparison, or named from a path. Why the rows are shuffled before mini-batches: one older paper, 1 of 30 marks.

**End-sem papers** also ask why cross-entropy and not squared error for a classifier (3 of 120), and why the sigmoid and binary cross-entropy go together (4 of 120).

**Practise:** one SGD step from new weights by hand, with a calculator; four scores from four counts, and the accuracy of always giving the common class; the training loop from memory; the derivation of $\hat{y} - y$.

Worked questions covering all topics are in [Deep Neural Networks: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/). A full practice paper with answers (question 3 is logistic regression) is in [Deep Neural Networks: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/).
