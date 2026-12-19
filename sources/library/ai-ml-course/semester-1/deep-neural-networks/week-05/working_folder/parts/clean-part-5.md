## Part 5 of 6 (01:21:52 to 01:38:59)

This part finishes the instructor's answer to a student's question from the end of part 4 (why the model is trained on labelled examples) with an analogy between training a model and preparing a student for an exam. It returns to the tiny four-point training set of the multi-class worked example (M pages 73 and 74) to say what generalising to a new point means, then explains underfitting and overfitting with the story of a child memorising a class 3 book, and names regularization as the remedy, to come later. A school example of solving two equations graphically is used to describe how a model learns from known points. Then the class moves to evaluation metrics for multi-class classification (M pages 84 to 86): accuracy, the K by K confusion matrix, one-vs-all per-class metrics and averaging, and the 3-class confusion matrix example, with its accuracy of 84.7 percent. The instructor starts computing precision and recall for class 1 with the class. There are no student questions in this part.

### Training as preparation for an exam

[01:21:52] (Continuing the answer from part 4.) If the model can remember a pattern by some mathematical means, then when an unknown pattern is given to it, it can map that pattern to the knowledge it already has. To explain how machine learning works, the instructor takes a completely different setting. Teaching the class how softmax works, how sigmoid works, how classification and regression work is like the training given to a machine learning model. The students try to understand what they are learning and the principle behind it, and so they are trained in a particular way. In the examination they will be given a new problem, and they have to apply what they learned to solve it.

[01:22:53] Their result shows how well they were trained. Machine learning is the same: the machine is taught what the pattern is, and when it is presented with unknown examples it uses what it has learned to predict which class a test example maps to. In the exam, a student looks at a problem and works out which part of the training is needed to solve it.

[01:23:53] How well that goes depends on how well the student learned during training. In the same way, the model is first trained and is then expected to generalise when it is presented with unknown inputs.

### What the model learns from the training set (M pages 73 and 74)

[01:23:53] The instructor goes back to the tiny dataset of the multi-class worked example (M page 73, with the bias column x0 added in the design matrix on M page 74: four examples, features x1 and x2, classes 1, 2 and 3). Because this is supervised learning, the classes are given with the data so that the model can be trained. From this data the neural network learns the pattern, the relationship between x0, x1, x2 and the classes 1, 2 and 3.

[01:24:56] Ultimately the model is trying to find a function: a model is nothing but a function, learned from the features it is shown. Suppose it is given x1 = 5 and x2 = 10. That point is not in the training examples; (5, 10) is an entirely new example. For (5, 10) the model should be able to predict whether it is in class 1, 2 or 3. That is the objective: the four data points are used to train, and once the model has learned enough it is given new points such as (5, 10) [unclear: the other example points the instructor names, heard as "5 - 1" and "10 to"] and left to predict the target class.

### Underfitting and overfitting

[01:25:57] Sometimes the number of training examples is not enough, and the model must be given more so that it can properly understand the pattern. The instructor will come to underfitting and overfitting [heard: under feet and over feet] later, but in short: if the model is given too few training examples, it underfits, because it does not understand the pattern. If it is given a huge number of training examples, it tends to memorise them, and it overfits; a model that has memorised does not generalise. (This is what was said. The usual account in the course material ties overfitting to a model that fits its training data too closely, often a model too complex for the data, rather than to having many examples; more data usually reduces overfitting.)

[01:25:57] The analogy: a parent takes a class 3 book and makes the child memorise every concept in it.

[01:26:58] Then the child gets a question paper that does not match what was memorised. The child will not do well, because the child memorised everything taught but does not generalise. When the question paper varies even a little, the child fails badly. That is not wanted. The child has overfitted: the child has memorised every training example, every data point, so any small deviation in the question paper from what was memorised causes trouble. The same thing happens in machine learning.

[01:27:58] Overfitting is not wanted. The other way round, if the child is taught too little, the child cannot generalise either, because the concepts given are not enough to sit the exam. That child is underfitted. A machine learning model is the same: with too few training examples it does not generalise, because it underfits; with too many it tends to memorise, and again it does not generalise, which is overfitting. A balance has to be struck between underfitting and overfitting, and keeping that balance is the greatest challenge in machine learning.

### Regularization, to come later

[01:27:58] Once a model has overfitted, some kind of regularization is applied to the weights to reduce the problem of overfitting. This will be done for neural networks too. There are several regularization techniques, such as batch normalization and early stopping, which the class will learn about in the near future.

[01:28:59] For now the class should understand that the right balance has to be found between underfitting and overfitting: the model should not be given so few data points that it underfits, and it should not be allowed to memorise all the training examples so that it fails to generalise on the test data. The number of instances given to the model should strike the right balance between the degree of underfitting and the degree of overfitting.

### Learning from known points, like solving equations graphically

[01:30:02] The objective is to ask what information is obtained from training, and to form the model from that information: a model that maps one function.

[01:30:15] In a very simple form, the class can recall from secondary school how to solve equations graphically. Take two equations:

```text
Y = X1 + 3 X2
Y = 2 X1 - X2
```

These two equations are used to solve for X1 and X2. For each pair of values of X1 and X2 there is a value of Y.

[01:31:22] When X1 = 0 and X2 = 0, Y = 0. When X1 = 1 and X2 = 1, the first equation gives Y = 1 + 3 = 4. In this way X1 and X2 are used to plot Y: one graph is plotted, another graph is plotted, and then the pair is solved for X1 and X2. The same thing happens with a model: it is given some known points, then some unknown points, and it finds the solution, as the graphs do. The model is made to understand how the data points behave in the feature space,

[01:32:25] and then it is given unknown data points, the test data, and left to predict. That lets the class evaluate how the model behaves on unknown data. The instructor notes that this example (M page 73) was already done.

### Evaluation metrics for multi-class classification (M page 84)

[01:32:25] Evaluation metrics for multi-class classification are almost the same as for binary classification, apart from a few things. Accuracy is already known: the number of correct predictions divided by N. In the binary case the number of correct predictions is true positives plus true negatives, and N is all the predictions, TP + TN + FN + FP:

```text
Accuracy = (TP + TN) / (TP + TN + FP + FN)
```

[01:33:31] The confusion matrix is a K by K matrix. The entry in row i and column j is the number of examples of class i that were predicted as class j. Two further things are needed for multi-class evaluation, beyond the usual precision, recall and accuracy: the one-vs-all strategy, which computes the metrics for each class separately, and averaging across the classes, by a macro average or a weighted average.

### The 3-class confusion matrix example (M page 85)

[01:33:31] The example on M page 85 is a confusion matrix for three classes, with the actual class on the rows and the predicted class on the columns:

```text
                 Predicted
                 Class 1  Class 2  Class 3
Actual Class 1      45        3        2
Actual Class 2       5       38        7
Actual Class 3       2        4       44
```

[01:34:34] Anyone who attended the last class will know what this means. The diagonal elements are the true predictions [heard: two classes, two predictions], where the actual and predicted classes are the same, which is why they are marked in green. Reading the first row: 45 examples are actually class 1 and predicted as class 1, so 45 correct predictions. 3 are actually class 1 but predicted as class 2, three misclassifications. 2 are actually class 1 but predicted as class 3, another two misclassifications. Adding along a row gives the total number of instances of that class. There are 50 examples per class:

[01:35:39] 45 + 3 + 2 = 50, 5 + 38 + 7 = 50 and 2 + 4 + 44 = 50, so every row sums to 50. Adding down a column gives the number of predictions for that class: how many data points were predicted as class 1, as class 2 and as class 3. So the column sums count predictions per class and the row sums count instances per class.

[01:35:39] Accuracy is then easy. The true predictions are 45 + 38 + 44 = 127. Dividing by the total number of instances, 50 per class, so 150:

```text
Accuracy = (45 + 38 + 44) / 150 = 127 / 150 = 0.847, or 84.7%
```

### Per-class precision and recall (M page 86)

[01:36:41] Per-class metrics: the precision for class k is the true positives for class k divided by the true positives plus the false positives for class k:

```text
Precision_k = TP_k / (TP_k + FP_k)
Recall_k    = TP_k / (TP_k + FN_k)
```

[Instructor asks] [01:36:41] Using this formula, someone should find the precision for class 1,

[01:37:18] and someone else the recall for class 1. Precision depends on false positives and recall on false negatives. That is why the two formulas are the same except for the denominator: precision adds the false positives, and recall has FN in place of FP. The instructor shows the two formulas, suggests the class take a screenshot, and goes back to the confusion matrix.

[Instructor asks] [01:38:21] For the precision of class 1, how many true positives are there for class 1?

[Class] [01:38:31] Two students answer 45.

[Instructor asks] [01:38:35] The instructor agrees: precision is 45 / (45 + FP_k). What is the number of false positives for class 1?

[Class] [01:38:46] One student answers 5 + 2 = 7. Another answers 3 + 2 = 5.

[01:38:52] The instructor takes the second answer: precision for class 1 is 45 / 50. [Class] A student says 0.9. (By the slide's layout, with actual classes on the rows, the false positives for class 1 are the other entries in the class 1 column, 5 + 2 = 7, as the first student said. So the precision for class 1 is 45 / 52, about 0.865, and 45 / 50 = 0.9 is the recall, since 3 + 2 = 5 are the false negatives in the class 1 row. In part 6 the instructor gives recall as 45 / 52, so the two values end up swapped.)

[Instructor asks] [01:38:59] Similarly for recall, only the false negatives are needed. How many false negatives are there for class 1? (The part ends here, before the answer; part 6 picks it up.)
