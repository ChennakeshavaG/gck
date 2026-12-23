D = /library/ai-ml-course/semester-1/deep-neural-networks (write links in full)

## Around the week
- Week before: D/week-03/ : one neuron trained for regression by gradient descent, the update derived by the chain rule, then written in matrix form.
- This week: one more regression step, worked on three patients with two features; then the same neuron becomes a classifier. A sigmoid turns its weighted sum into the chance of class 1, a new loss (binary cross-entropy) measures how wrong that chance is, and the weights are updated one example at a time. The last post counts the right and wrong answers of a classifier.
- Why now: the update has the same form as in week 3, error times input. Only the sigmoid and the loss are new.
- Assumes week 3's gradient descent and its matrix form. Each gets a short reminder and a link.
- Week after: D/week-05/ : more than two classes. Softmax, categorical cross-entropy, one mini-batch step by hand.
- Read the pages in order.

## What the reader can do
- run one batch gradient descent step on a small table in matrix form, check the cost after it, and say why large unscaled features make it blow up
- tell regression from classification by the target; tell binary, multi-class and multi-label classification apart
- turn a number into a class with a threshold
- say why a straight line cannot give probabilities, and what the sigmoid does instead
- write logistic regression as one neuron, compute its output for a few inputs, read off the class
- derive the sigmoid's slope, σ(z)(1 - σ(z)), and say why it is at most 0.25
- compute binary cross-entropy for a few predictions; build its formula from its two penalties
- say why squared error trains a sigmoid neuron badly
- derive the gradient of one neuron, (ŷ - y)x, by the chain rule
- tell batch, stochastic and mini-batch gradient descent apart; count the updates in one epoch
- run two steps of stochastic gradient descent (SGD) by hand
- read, write and correct the training loop in NumPy
- build a confusion matrix; compute accuracy, precision, recall and F1
- say what moving the threshold does to each kind of mistake, and which mistake matters more for a given task

## Class notes differ
Post "One step of gradient descent on three patients": D/week-04/01-one-gradient-descent-step-on-three-patients/
- With two features the model is a plane. Class called it a line.
- scikit-learn's LinearRegression does not take gradient descent steps. It solves for the best weights directly. Class said libraries do this arithmetic.
Post "From regression to classification": D/week-04/02-from-regression-to-classification/
- Binary classification is the task, and logistic regression is one model for it. Class called them the same thing.
Post "The sigmoid, and logistic regression as one neuron": D/week-04/03-the-sigmoid-and-logistic-regression/
- The rule for class 1 is σ(z) >= 0.5, which is the same as z >= 0. Class wrote z >= 0.5.
- The minus sign in e^(-z) makes the curve rise with z. Class linked it to gradients flowing backwards; it has nothing to do with them.
- The sigmoid's output lies strictly between 0 and 1. The slides once write [0, 1], with both ends included.
Post "Binary cross-entropy: the loss for one neuron that says yes or no": D/week-04/04-binary-cross-entropy/
- ŷ in the loss is the predicted chance of class 1, not the predicted class.
- Squared error can be computed for a classifier. It trains badly, because the sigmoid leaves almost no slope when the model is confidently wrong. The slides say it cannot be used.
- The cost as a function of the weights is one bowl. Class said the two curves of the loss add up to a bowl.
- The loss grows without limit, but logarithmically. The slides say exponentially.
Post "Batch, stochastic and mini-batch, and SGD worked by hand": D/week-04/05-stochastic-gradient-descent-by-hand/
- In the four-student example each step moves all four predictions the same way. After two steps students 1 and 2 are at 0.724 and 0.859, further from 0 than at the start. The slides and class said they move towards 0.
- Batch sizes are usually powers of 2 by convention; any size works, and the last batch may be smaller. Class said a multiple of 4, all the same size.
Post "Judging a classifier: the confusion matrix, precision, recall and F1": D/week-04/06-judging-a-classifier/
- Accuracy is a fair score when the classes are about equally common and both mistakes cost about the same. It says little when one class is rare. Class said it is never a proper measure on its own.

## Exam
- Mid-semester exam: closed book, sessions 1 to 8. This is session 4. Seven past mid-sem papers looked at. In both newest ones (100 marks), one of the five 20-mark questions is on logistic regression. None of the five older ones asks a logistic regression step.
- Scoring and choosing a model: both newest papers, about 20 of the 100 marks in each, spread over several questions. Forms:
  - which model to deploy, from recall, costs, or how easily it can be explained. Say which mistake costs more, use the given numbers, choose, name one drawback.
  - accuracy on unbalanced data, and what a model that always gives the common class scores.
  - the effect of the threshold. Down: false positives rise or stay, false negatives fall or stay. Up: the reverse.
  - precision and recall of one class in a table of 3 or 4 classes; week 5 teaches it (D/week-05/06-scoring-a-multi-class-model/).
- One full step of logistic regression: December 2025, 6 of 100. z, the sigmoid, (ŷ - y)x, the update. The bias has input 1.
- The class of two points, and the class at two thresholds: January 2026, 4 of 100.
- The code: both newest papers. Fill the blanks (5 marks), or find three errors (8 marks). Planted errors seen in the logistic regression program: 1 - np.exp(-z) for 1 + np.exp(-z), a missing half of the loss, y - y_pred for y_pred - y. In the linear regression program: a missing square, a missing X.T, a plus in the update. Read which way the error is written before judging the sign: with ŷ - y the update subtracts.
- One batch step of linear regression on two rows: December 2025, 6 of 100. State whether the cost has 1/N or 1/(2N), because the gradient changes with it. The three-patient example is this kind of problem. The question asks for the step; checking the cost afterwards is for your own understanding.
- Raw or scaled features: December 2025, 3 of 100. Scaled features give a rounder bowl.
- Deriving the slope of binary cross-entropy in z: one older paper (2023 regular), 5 of 30. Slope of the loss, slope of the sigmoid, product, short result ŷ - y.
- Batch, stochastic and mini-batch compared, or named from a path: two older papers, 1 of 30 each. Why the rows are shuffled before mini-batches: one older paper, 1 of 30.
- End-sem papers also ask why cross-entropy and not squared error for a classifier (3 of 120), and why the sigmoid and binary cross-entropy go together (4 of 120).
- Practise: one SGD step from new weights by hand, with a calculator; four scores from four counts, and the accuracy of always giving the common class; the training loop from memory; the derivation of ŷ - y.
- Revision page, all topics with worked questions: "Deep Neural Networks: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/
- Practice paper, a full paper with answers (question 3 is logistic regression): "Deep Neural Networks: practice paper for the mid-sem", /library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/
