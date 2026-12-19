## Part 4 of 6 (01:02:30 to 01:21:16)

This part continues the binary cross-entropy loss (M pages 21 to 23). The instructor explains why the true label appears as y for the positive class and 1 - y for the negative class, using pass and fail examples with probabilities. A student asks why squared error cannot be used for classification. The instructor then explains how the loss penalises misclassified instances, why the two penalty terms are added and why the minus sign is taken outside the bracket, and builds the average loss over N instances step by step, stressing that the formula can be understood rather than memorised. The instructor compares the shape of the cross-entropy loss with the bowl-shaped mean squared error, restates the gradient descent update rule, and announces three types of gradient descent. The part ends with a check on whether the class is following, and the first lines of the gradient descent types (batch, stochastic, mini-batch).

### Why the negative class is written as 1 - y (M page 21)

[01:02:30] The loss on screen is the binary cross-entropy for one example (M page 21):

```text
loss_i = -[ y_i log(y_hat_i) + (1 - y_i) log(1 - y_hat_i) ]
```

The instructor continues from part 3: if a class has a 60% probability of being positive, then 40% is the probability of the negative. That is why, when y_i is written for the positive class, 1 - y_i must stand for the negative class. The log term beside it holds the predicted value for the negative class, log(1 - y_hat_i). Here y is the true value and y_hat is the predicted value. The instructor asks the class to try to understand the formula and to ask questions, and says the question of why there is a negative sign, and why the losses are added, will come later.

[01:03:30] If the formula is understood, there is no need to memorise it. The instructor points to the two cases on M page 21: if y = 1, the loss is -log(y_hat_i); if y = 0, the loss is -log(1 - y_hat_i).

### Why squared error is not used for classification

[Q] [01:04:08] A student says they missed why squared error cannot be used for binary classification, when mean squared error is used as the loss for linear regression.

[A] [01:04:23] The instructor says it is because the predicted values are discrete. They lie between 0 and 1, and that is why MSE is not used. In linear regression the model predicts continuous values; here the predictions are 1 or 0 (as probabilities, values between 0 and 1). Because the predictions lie between 0 and 1, the two classes can be written as y_i and 1 - y_i. A positive-class prediction of 60% is 0.6: the model is 60% confident the instance is positive, and at the same time there is 40% uncertainty that it may not be positive. So 1 - 0.6 appears in the negative-class term. (The instructor calls the outputs discrete and also says they lie between 0 and 1; M page 21 only states that squared error is not used for classification.)

[01:05:29] An example: the instructor predicts there is an 80% chance that a student will pass the deep learning course. The chance of the positive outcome is 0.8, but there is still a chance of the negative. That chance is 1 - 0.8 = 0.2: a 20% chance the student gets a supplementary (a re-sit) in deep learning. If the instructor is more confident, say 95% sure a student will pass, the positive-class prediction becomes 0.95, and there is a 1 - 0.95 = 0.05 chance (5%) that the student gets a supplementary.

[01:06:30] That is why the positive is written as y and the negative as 1 - y. Because this value always lies between 0 and 1, this kind of loss function is needed and mean squared error cannot be used. Mean squared error was used when the predicted values were continuous. In cross-entropy the values to predict are discrete, either 0 or 1, so a squared-error loss does not suit them.

[01:07:12] The student says this is understood.

### How the loss penalises wrong predictions

[01:07:14] Back to the formula. If the instructor says with certainty that there is an 80% chance a student will pass, that is y, and the 20% chance of not passing is 1 - y. So the first part of the formula is the true value: the positive class given by y and the negative class by 1 - y. But what has the model predicted? It has predicted y_hat_i for the positive class, and the formula takes the log of that; it has predicted 1 - y_hat_i for the negative class, and the formula takes the log of that too. An error arises when a positive instance is misclassified as negative, or a negative instance is predicted as positive.

[01:08:22] The instructor points to a list of instances with their true and predicted classes on screen (this list is not in the module PDF). The first three instances are correct predictions, so they need no penalty. The fourth instance is a positive class that the model predicted as negative: this misclassification must be penalised, because the true class is positive and the predicted class is negative. The last instance is a negative class that the model predicted as positive,

[01:09:24] so it too must be penalised. The loss function does this penalising with the log of the prediction. There are two penalty terms, one per class: for the positive class the penalty is -log(y_hat_i), and for the negative class it is -log(1 - y_hat_i). Each penalty is multiplied by the true class label (y_i or 1 - y_i), and the two losses are added together. They are added because both contribute to the loss.

[01:10:26] Positive instances predicted as negative contribute to the loss, and negative instances predicted as positive also contribute, so both kinds of loss are added to get the total loss. Each term carries a minus sign (why it is minus comes with the loss curve below). Since both are minus, the minus is taken out as common, the two terms go into a bracket, and there is a plus sign between them. The instructor asks whether everyone has understood the loss function.

[01:11:28] To restate: each class's prediction is penalised by its log term, that penalty is multiplied by the class's true label, and the two products are added to give the total binary cross-entropy loss.

### Average loss over N instances (M page 22)

[01:11:28] The loss above is for one instance. The average binary cross-entropy loss adds the losses over all N instances, i = 1 to N, and divides by N, the same rule as before. The goal is to minimise this loss (M page 22):

```text
J(w) = -(1/N) * sum_{i=1..N} [ y_i log(y_hat_i) + (1 - y_i) log(1 - y_hat_i) ]
w* = argmin_w J(w)
```

### Why cross-entropy loss: the shape of the curve (M page 23)

[01:12:31] Why is the cross-entropy loss chosen? The instructor recalls why mean squared error was used: it forms a bowl-shaped curve [heard: bound car] and is differentiable at every point. Gradient descent starts somewhere on the curve and slides down until it reaches the optimum. The learning rate is chosen with care so that the steps do not shoot out to the other side and settle somewhere in between, which is not wanted. The weights move down step by step.

[01:13:32] The weights can start anywhere and still converge; this is possible only because the curve is bowl-shaped, a converging function. The cross-entropy loss is different. It adds two losses. Taken alone, the loss for the negative class gives one curve, and the loss for the positive class gives another (the two curves on M page 23: -log(y_hat) for y = 1, which falls towards y_hat = 1, and -log(1 - y_hat) for y = 0, which rises towards y_hat = 1). Added together, the two curves meet and the sum is equivalent to a bowl shape, so it is differentiable. One curve follows -log(1 - y_hat) [unclear: "Wankhade" in the captions, most likely y hat] and the other follows -log(y_hat).

[01:14:36] Taking them together, this plus this, gives something like the curve the instructor has marked on screen: it becomes bowl-shaped again, and differentiable. So gradient descent can be applied here in the same way, and it reaches a point where the loss is minimised.

### Writing the loss from understanding, not memory

[01:14:36] The instructor writes the loss once more to show how to remember it. The losses are added together and each is negative, so there is a minus outside. There is one true class, y, and it must be penalised for wrong predictions, so it is multiplied by log(y_hat), because y_hat is the prediction.

[01:15:41] There is one negative class, written 1 - y, and it must be penalised for wrong predictions too, so it is multiplied by log(1 - y_hat). There is nothing to memorise: the losses are added together, and a bracket goes around them because both terms carried a minus. This is for one instance. To continue for N instances, the instructor marks the instance with a superscript j, which counts the instances.

[01:16:42] Then the instructor takes the sum from j = 1 to N, which gives the total loss, and divides by N to get the average binary cross-entropy loss:

```text
J = -(1/N) * sum_{j=1..N} [ y^(j) log(y_hat^(j)) + (1 - y^(j)) log(1 - y_hat^(j)) ]
```

The instructor stresses that nothing was memorised: it was written from understanding. The first term is for positive classes, the second for negative classes; the instructor has explained why one carries y and the other 1 - y, and why each must be penalised. In the penalty terms (the logs) there is the prediction y_hat_i, and in the two class terms

[01:17:45] there is the plain ground truth, y_i. The superscript j indexes the instances: moving j over all instances gives the summation sign, from j = 1 to N, and dividing by N gives the average loss.

### The update rule again (M page 24)

[01:17:45] The same steps hold as before: take the derivative of the cost function, which is the sum over all training examples divided by N, and update the weights with the same update rule:

```text
w_new = w_old - eta * dJ(w)/dw
```

Here w_new is the new weight, w_old the old weight, eta the learning rate, and dJ(w)/dw the gradient.

[01:18:49] J(w) is the cost function. The partial derivative of J with respect to w is the gradient; whenever this symbol appears, it means the derivative of the loss function with respect to the weights. Next come three different types of gradient descent, which the instructor calls a long topic.

### Check on the class

[Instructor asks] [01:19:51] Is the class following, or does it seem difficult?

[Class] [01:20:01] Several students say they are following.

[01:20:10] The instructor says the class will need to listen to this lecture again and again, and promises to solve one numerical problem on this later. The concept will take time, so there is no need to worry. Any question can be asked at any time, in class or outside it, and no question is foolish; students can reach out personally. These concepts are important: they build the foundation for the whole course, and for anyone who stays in AI and ML in their work.

### Three types of gradient descent (M page 24)

[01:21:16] Back to gradient descent. It has three varieties: batch gradient descent (BGD), stochastic gradient descent (SGD) and mini-batch gradient descent. The part ends here, just as the instructor begins to name them; part 5 starts at the same timestamp.
