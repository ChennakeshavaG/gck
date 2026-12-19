## Part 6 of 6 (01:40:40 to 02:07:45)

This part finishes the binary classification worked example and closes the session. It opens on the initialization of the tiny pass/fail dataset (M page 32), with a question on why sigmoid of 0 is 0.5. The instructor then walks through the first and second SGD iterations and the check on predictions after two steps (M pages 33 to 35), points to the computational graph for one SGD step (M page 36), and starts classification evaluation metrics (M pages 38 to 41): a ten-point example drawn by hand gives a confusion matrix, precision, recall, accuracy and the F1 score. The precision-recall trade-off is explained with medical diagnosis, exam cheating detection and spam filtering. The session ends with the plan for the next classes and what to read beforehand. Goodbyes at the end are left out.

### Why sigmoid of 0 is 0.5 (M page 32)

[Q] [01:40:40] A student asks whether sigmoid of 0 is 0.5 because there are only two classes.

[A] [01:40:48] The instructor says no: it is 0.5 only because of the formula. With $z = 0$, $\sigma(0) = \frac{1}{1 + e^{0}} = \frac{1}{1 + 1} = \frac{1}{2} = 0.5$, since $e^{0} = 1$. The student says this is clear now.

[01:41:16] The instructor goes on: $z$ was $w^\top x$ (plus a bias term, which here sits inside $w$ as $w_0$). Since the initial weights $w^{(0)} = [0, 0]^\top$ are all zero, $w^\top x$ is 0 for every example, so every initial prediction is $\hat{y} = 0.5$. That is the starting point; from here the weights have to be found.

### First SGD iteration (M page 33)

[01:41:36] The first example drawn is $x^{(1)} = [1, 1]$ (the 1 for the bias, then 1 study hour) with label $y^{(1)} = 0$; the instructor reads it as "1 1 0". Step 1, the forward pass: $z^{(1)} = X^{(1)} w^{(0)} = 0$, so $\hat{y}^{(1)} = \sigma(0) = 0.5$. Step 2, the error: $\hat{y}^{(1)} - y^{(1)} = 0.5 - 0 = 0.5$. Step 3, the gradient: $(\hat{y}^{(1)} - y^{(1)})\,x^{(1)}$. Step 4, the weight update. Then another example is selected.

[01:42:39] The instructor stresses that everything is the same as for the linear model (linear regression), except that the sigmoid is taken of the real value the linear equation produces. This is the complete numerical example.

### Second iteration and checking progress (M pages 34 and 35)

[01:42:39] After two SGD iterations the predictions are checked. The method is SGD because the example used at each step is picked at random: randomly select the second example, randomly select the third, and so on. Examples 1 and 2 have label 0, and their predictions are moving towards 0. Examples 3 and 4 have label 1, and their predictions are moving towards 1.

[01:43:51] The instructor points at the numbers: some have reduced and some have increased, so one pair is moving towards 1 and the other towards 0.

(For reference, M page 34: the second step uses $x^{(3)} = [1, 3]$, $y^{(3)} = 1$; $z^{(3)} = 1 \cdot (-0.25) + 3 \cdot (-0.25) = -1.0$; $\hat{y}^{(3)} = \sigma(-1.0) = \frac{1}{1 + e^{1.0}} \approx 0.269$; error $= 0.269 - 1 = -0.731$; gradient $= -0.731 \cdot [1, 3] = [-0.731, -2.193]$; $w^{(2)} = [-0.25, -0.25] - 0.5 \cdot [-0.731, -2.193] = [0.116, 0.847]$. M page 35 then gives $\hat{y}^{(1)} \approx \sigma(0.963) \approx 0.724$, $\hat{y}^{(2)} \approx \sigma(1.810) \approx 0.859$, $\hat{y}^{(3)} \approx \sigma(2.657) \approx 0.934$, $\hat{y}^{(4)} \approx \sigma(3.504) \approx 0.971$. The instructor did not read these numbers aloud. Note that after this second step the predictions for examples 1 and 2 sit above 0.5, so the slide's claim that they are moving towards 0 holds after the first step, when all weights went down, more clearly than after the second.)

[Q] [01:44:04] A student asks the instructor to go back to the first iteration slide: the first part was clear, but not what happened in the next step.

[A] [01:44:36] The instructor goes over it again. The first example is taken at random: $x^{(1)}$ is $[1, 1]$ and its class is 0, which is why it is written "1 1 0". The forward pass is $z^{(1)} = X^{(1)} w^{(0)}$. The initial weight is $[0, 0]$ and $x^{(1)}$ is $[1, 1]$, so $1 \cdot 0 + 1 \cdot 0 = 0$. Then $\hat{y}^{(1)} = \sigma(0) = 0.5$. The error is $0.5 - 0$, because the true class was 0 and the predicted $\hat{y}^{(1)}$ was 0.5, which gives 0.5. The gradient is computed the same way: $0.5 \cdot x^{(1)} = 0.5 \cdot [1, 1] = [0.5, 0.5]$. Then the update: $w^{(1)} = w^{(0)} - \eta \nabla \ell = [0, 0] - 0.5 \cdot [0.5, 0.5] = [-0.25, -0.25]$ (with learning rate $\eta = 0.5$, from M page 32). The student says it is clear.

[01:45:47] This gives the new weights, and the same is done for the next example; for the second example the result looks like M page 34, which the class can verify. The observation is that for the first two examples the predictions are going down and for examples 3 and 4 they are going up. That is the right direction: the first two examples have class 0, so their predictions should decrease, and the last two have class 1, so theirs should increase. So SGD is working.

### Computational graph for one SGD step (M page 36)

[01:46:50] The instructor points to the graphic on M page 36: it shows the same steps as a flowchart (weights and input multiplied to give $z$, the sigmoid gives $\hat{y}$, subtract the label to get the error $e$, multiply by $x$ to get the gradient, scale by $-\eta$ and add to get the updated weights). The class can use it to follow the computation.

### Plan before wrapping up

[01:46:50] The next class will cover multi-class classification. Before that, the instructor covers evaluation metrics quickly. [01:47:40] [unclear: the instructor takes a blank slide to draw on].

### Classification evaluation metrics (M pages 38 to 41)

[01:47:58] For regression the class used mean squared error, mean absolute error and $R^2$ to check how well a regression model performs. For classification, a confusion matrix [heard: one fusion matrix] is built, and from it come precision, recall [heard: Likon] and the F1 score [heard: F1 school]. These are the evaluation metrics for classification.

### A drawn example: ten points and a decision boundary

[01:48:58] The instructor draws 10 data points. Class 0 is marked by small dots and class 1 by crosses [heard: Plus, ditto is marked by this small dots. Plus one is marked by this clause]. Then a decision boundary is drawn, with class 1 on one side and class 0 [heard: Jio] on the other.

[Instructor asks] [01:49:51] What are the true positives, that is, points that are actually class 1 and predicted as class 1?

[Class] [01:50:38] A student says four. The instructor agrees: there are four such points, so TP = 4. The true negatives are three: TN = 3.

[Instructor asks] [01:50:39] What is the false positive count?

[Class] [01:51:01] A student says it is 2. The instructor confirms: FP = 2, points predicted as positive that are actually negative. The false negatives number 1: FN = 1.

[01:51:29] The confusion matrix follows directly. Rows are actual, columns predicted:

| | Predicted cross (1) | Predicted dot (0) |
|---|---|---|
| Actual cross (1) | TP = 4 | FN = 1 |
| Actual dot (0) | FP = 2 | TN = 3 |

(Cross predicted as cross: 4. Cross predicted as zero: the false negatives. Dot predicted as cross: in the spoken account the instructor says 1 here and 2 a moment earlier; the counts settled on are FP = 2 and FN = 1. Dot predicted as dot: 3.) The total is $4 + 2 + 3 + 1 = 10$.

### Precision and recall

[01:52:00] Precision depends on the number of false positives, and recall depends on the number of false negatives. Both have the true positives in their formulas:

$$\text{Precision} = \frac{TP}{TP + FP}, \qquad \text{Recall} = \frac{TP}{TP + FN}$$

[01:53:03] For this example, precision $= \frac{4}{4 + 2} = \frac{4}{6} = \frac{2}{3} \approx 0.67$ and recall $= \frac{4}{4 + 1} = \frac{4}{5} = 0.8$.

### F1 score and accuracy

[01:54:04] The F1 score is the harmonic mean of precision and recall:

$$F_1 = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$$

The instructor leaves the class to work it out [heard: you will get to know that what is the IQR]. (For this example: $F_1 = \frac{2 \cdot 0.667 \cdot 0.8}{0.667 + 0.8} \approx 0.727$; not computed in class.)

Accuracy is the true positives plus true negatives over all records:

$$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN} = \frac{4 + 3}{10} = \frac{7}{10} = 70\%$$

Only three points were misclassified (the instructor points to each); the other seven, the true positives and true negatives, were classified correctly.

[Q] [01:55:52] A student asks what the F1 score means: what is it telling us?

[A] [01:55:57] The F1 score is the harmonic mean of precision and recall. Mathematically, precision and recall cannot be optimized at the same time: if precision increases, recall may decrease, and if recall increases, precision may go down. The instructor will explain the reason in the next class, since time is up. Because one goes up when the other goes down, the harmonic mean is taken to get a balanced score, and the F1 score is treated as more reliable for that reason.

### Why precision and recall cannot both be optimized

[01:58:06] In both formulas the true positives stay the same. The only thing that differs is the false positives in precision and the false negatives in recall. False positives and false negatives cannot be optimized at the same time. If the model is changed so that a false positive becomes a true negative [heard: true positive], there is a high chance that some other instance becomes a false negative. And if a false negative is turned into a true positive [heard: true negative], there is a high chance that a negative instance turns into a false positive.

### The precision-recall trade-off, with examples

[01:59:08] This matters because in some problems precision is more important and in others recall is. In classification this is called the precision-recall trade-off.

[Instructor asks] [01:59:08] In medical diagnosis, should false positives or false negatives be minimized?

[Class] [01:59:42] Two students say false negatives.

[01:59:45] The instructor agrees. A person who has cancer must not be diagnosed as free of cancer. If someone without cancer is told they have it, that can still be managed: the wrong diagnosis will cost the person a lot of money, but in the end that caution can save lives. So false positives matter less than false negatives here, and in medical diagnosis recall gets more weight than precision; the recall score should go up.

[01:59:59] The second example: an AI method to catch students cheating in an examination. Here precision should be increased. If a student did not cheat but the system flags them as a cheater, that is a false positive, and nobody can be punished unless it is certain they cheated. The system must keep false positives down so that only real cheaters are caught. So precision is what matters here.

[02:01:31] The third example: spam and not spam. Precision matters more here too, because if the filter marks mail as spam too strictly, legitimate emails may be missed. So precision gets more weight than recall.

[02:01:31] So precision and recall cannot be optimized at the same time: some problems put the emphasis on precision, others on recall. That is the precision-recall trade-off. [02:02:18] They have to be balanced with a single score, the harmonic mean of the two, which is the F1 score. Accuracy is never a proper measure on its own, though it is still calculated as above: true positives plus true negatives over all cases, 70% in this example.

[Q] [02:02:43] A student asks whether these measures (accuracy, precision, recall and the like) apply only to some use cases, so that it is not always necessary to apply all of them to every model.

[A] [02:03:03] The instructor says it depends on what kind of classification problem is being solved. That decides whether to optimize precision or recall, which is why the three or four examples were given: in some cases recall matters more, in others precision. What the training should aim for depends on the problem itself.

### What comes next in the course

[02:03:03] The next class starts multi-class classification. Binary cross-entropy and binary cross-entropy loss are already covered, as are the discussions of SGD, so the instructor hopes to finish the classification module quickly and then start the multi-layer perceptron (MLP) and hidden layers.

Course notes:
- Plan to the mid-semester: in the next four classes, three topics: finish the classification module, then backpropagation for the multi-layer perceptron (MLP), then convolutional neural networks (CNNs), which the instructor calls very important and expects to take about two classes. Classes 6, 7 and 8 cover CNNs, and that is the end of the mid-semester syllabus.
- The instructor ended at about 12:33 instead of 1:00 because of another lecture at 1:30.

[Q] [02:05:17] A student asks whether data leakage must also be taken care of in classification.

[A] [02:05:27] Yes, obviously [heard: Adviously]. The instructor will explain data leakage when covering the test set and validation set. It was not discussed at length in regression because those topics belong to later modules. The next class will take up the question: what data leakage [heard: data cage] is, what regularization is, why a test set and validation set are needed, and what the train/test split should be.

[Q] [02:06:03] A student asks what to read before the next class, to get a head start.

[A] [02:06:13] Today's class covered the sigmoid function, which maps to values between 0 and 1. Before the next class, read a quick overview of the softmax [heard: software] function: in place of the sigmoid, softmax is used for multi-class classification, while the sigmoid is used for binary classification. Today's class also covered binary cross-entropy loss; the next class covers categorical cross-entropy loss [heard: categorical loss entropy]. So the pairs are: binary loss today, categorical loss next; sigmoid today, softmax next. The two things to study before the class are the softmax function and the categorical cross-entropy loss function.

[02:07:33] The instructor closes the session. (End of the transcript; the part ends with goodbyes.)
