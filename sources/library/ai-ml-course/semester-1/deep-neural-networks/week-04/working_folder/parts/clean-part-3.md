## Part 3 of 6 (00:44:28 to 01:01:26)

This part starts with a student's question about why the model needs more than the sigmoid (logistic) function: the answer is that training needs a cost function to minimise. The instructor then goes through the properties of the sigmoid (M page 14), turns sigmoid outputs into class labels with the 0.5 threshold, and works two small examples on the board, the second showing that some predictions come out wrong, which is why training and a cost function are needed. The instructor then restates logistic regression as a single artificial neuron, with the logit as the pre-activation and the probability as the post-activation (M pages 18 to 20), and introduces the binary cross-entropy loss (M page 21), comparing it with mean squared error. The part ends while the instructor is explaining the two terms of that loss.

### Why the sigmoid alone is not the whole model

[Q] [00:44:28] A student says they understand that the predictions should lie between zero and one, that the model then classifies, and that after classification the model can be trained on those inputs. The student starts to ask why more is needed.

[A] [00:44:55] The instructor corrects the order: training does not come after classification. What is being done now is training. A trained model is then used to classify. Training can be for regression or for classification.

[Q] [00:45:17] The student asks why the logistic (sigmoid) function alone cannot be used, and when it comes into the picture.

[A] [00:45:28] The instructor says the sigmoid is what has just been used. Training continues from here: there will be a cost function, and it has to be minimised. That will be done step by step. Right now the class is only converting the numbers (the weighted sums) into probabilities.

[Q] [00:45:57] The student asks again whether this cannot be done with the logistic function only.

[A] [00:46:03] The instructor restates the logistic function as

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

and explains that it cannot do the job alone, because in the end there is a cost function to minimise. That is the basis of any machine learning. In linear regression the class minimised the mean squared error function. In the same way, here an error function has to be minimised, and that is why the derivatives are needed. The student agrees that the main goal is to minimise the cost function. The instructor says the class is in the middle of the process and has not finished it; the loss function discussion comes next.

### Properties of the sigmoid function (M page 14)

[00:46:50] The instructor goes through the properties of the sigmoid on M page 14:

- **Range:** it lies between zero and one.
- **Monotonic:** it is always increasing.
- **Smooth:** it is differentiable everywhere.
- **Symmetry:** $\sigma(-z) = 1 - \sigma(z)$.
- **Derivative:** $\sigma'(z) = \sigma(z)\,(1 - \sigma(z))$.

[00:47:20] On its behaviour, as a student had said earlier: when $z \to +\infty$, $\sigma(z) \to 1$; when $z \to -\infty$, $\sigma(z) \to 0$; and when $z = 0$, $\sigma(z) = 0.5$. (The instructor first says "when sigmoid is equal to 0" and corrects it to "when z is equal to 0".) At $z = 0$ the value is $1/(1 + e^{0}) = 1/2 = 0.5$, and that is where the uncertainty is. That is why the rule was fixed earlier: a value greater than or equal to 0.5 is marked as class one, a value less than 0.5 as class zero, to remove this uncertainty. (The instructor says "Z greater than or equal to 0.5"; the threshold is on $\sigma(z)$, as M page 20 has it.)

[00:48:20] The further $z$ moves towards plus infinity, the closer the sigmoid output moves to one, so the model becomes more confident that the example is in the positive class. When $z$ moves towards minus infinity, the output comes close to zero, and the model becomes more confident that it is the negative class. So as $z$ increases, $\sigma(z)$ comes closer to one, and this behaviour is captured by the minus sign in the formula, $e^{-z}$.

[00:49:40] The instructor adds that if the function were simply $z$ itself, the value could shoot out to a very large value. Because the sigmoid transformation is taken, even a very large $z$ is squeezed into the range. [unclear: the instructor says "large value of Z is actually the smallest"; the point seems to be that a large $z$ makes $e^{-z}$ very small, so $\sigma(z)$ stays just below one.]

[Q] [00:50:17] A student asks whether there are always only two possibilities, zero and one.

[A] [00:50:22] The instructor says the sigmoid output is not zero or one; it tends towards zero or towards one. The student says the final conclusion is still zero or one. The instructor agrees: the final label comes from the threshold. When the output is closer to one, that is, greater than or equal to 0.5, it is mapped to one; when it is less than 0.5, it is mapped to zero.

### From sigmoid outputs to class labels: first example

[00:50:31] Suppose the sigmoid transformation gives these values for five examples: 0.9, 0.7, 0.3, 0.2, 0.5. The predicted labels $\hat{y}$ follow from the threshold:

| $\sigma(z)$ | 0.9 | 0.7 | 0.3 | 0.2 | 0.5 |
|---|---|---|---|---|---|
| $\hat{y}$ | 1 | 1 | 0 | 0 | 1 |

[00:51:33] The first two tend to one, the next two tend to zero. The last, 0.5, is actually uncertain, but the rule maps it to one. If the output were exactly the true label, the prediction would match the true class exactly: $y$ is the true class and the thresholded output is the predicted class, and the aim is for the two to match.

### Second example: some predictions are wrong, so training is needed

[00:51:50] The instructor draws a table with columns $z$, $\sigma(z)$, $\hat{y}$ and $y$ [heard: "Zed. Sigmoid del Z. Why hat what?"]. The true classes, given in the data set, are 1, 0, 1, 1, 0. Suppose the weighted sums are $z$ = 50, 20, -10, -5, 2. The instructor then writes sigmoid values of about 0.6, 0.4, 0.6, 0.2 and 0.6 or 0.7, saying these are only for illustration. (These made-up values do not match the $z$ values: $\sigma(50)$ and $\sigma(20)$ are almost exactly 1, and $\sigma(-10)$ is almost 0. The example is about comparing $\hat{y}$ with $y$, and that part is consistent.)

| $z$ | 50 | 20 | -10 | -5 | 2 |
|---|---|---|---|---|---|
| $\sigma(z)$ (as written) | 0.6 | 0.4 | 0.6 | 0.2 | 0.6 or 0.7 |
| $\hat{y}$ | 1 | 0 | 1 | 0 | 1 |
| $y$ (true) | 1 | 0 | 1 | 1 | 0 |

[00:53:34] Comparing $\hat{y}$ with $y$: the first three are correct predictions, the fourth is a misclassification and the fifth is another misclassification. Because $\hat{y}$ does not match the true class every time, the model has to iterate again. That is why training is needed, and training can only be done with a cost function in place that is then minimised. What the class is trying to do is make the class predictions correct.

### Logistic regression as a single neuron (M pages 18 to 20)

[00:55:03] The instructor maps the model onto a single artificial neuron (M page 18). The inputs are the feature vector $x_1, \dots, x_d$, there is a bias, and each feature has a weight. The neuron takes the weighted sum

$$z = \sum_{j=1}^{d} w_j x_j + w_0 = \mathbf{w}^\top \mathbf{x} + w_0,$$

then applies the sigmoid transformation to the whole of it, $\hat{y} = \sigma(\mathbf{w}^\top \mathbf{x} + w_0)$. (The instructor reads the sum index as "X equal to 1 to D".) After the threshold, the predicted label is zero or one.

[00:56:30] As on M page 19, $z$ is the logit, the value before activation, that is, before applying the sigmoid. After applying the sigmoid it becomes a probability. So $z$ is the pre-activation and $\hat{y}$ the post-activation. The decision rule is the same as before (M page 20): if $\hat{y} \ge 0.5$ the prediction is one; if $\hat{y} < 0.5$ the prediction is zero.

### The cost function: binary cross-entropy (M page 21)

[00:57:50] The instructor calls this the most important point, and says it will matter for the rest of the students' careers: the cost function for this kind of problem is the binary cross-entropy.

[Instructor asks] [00:58:20] What was the cost function for linear regression?

[Class] [00:58:39] A student says mean squared error.

[00:58:40] The instructor agrees. The cost functions so far, and the one coming:

- linear regression: mean squared error;
- logistic regression, that is binary classification: binary cross-entropy loss, often called BCE loss for short;
- multi-class classification: categorical cross-entropy, which is the binary cross-entropy with a small change.

[00:59:47] The instructor reads the loss on M page 21 for a single example $i$:

$$\ell_i = -\left[\, y_i \log \hat{y}_i + (1 - y_i) \log (1 - \hat{y}_i) \,\right]$$

and remarks that there should be a bracket around the two terms, so that the minus sign applies to both. The loss adds up the part from the positive class and the part from the negative class.

[Instructor asks] [01:00:30] What is $y$ here?

[01:00:54] The instructor answers: $y$ is the true class. [Instructor asks] And what is $\hat{y}_i$? [Class] [01:01:07] A student says negative. [01:01:08] The instructor says no: $\hat{y}_i$ is the class predicted by the model.

[01:01:26] Both $y_i$ and $\hat{y}_i$ refer to the positive class, but $y_i$ is the true value and $\hat{y}_i$ the predicted one; the hat marks the prediction. The instructor compares this with mean squared error, where the class computed $(\hat{y} - y)^2$, the predicted value minus the actual value, squared. In the same way, in $y_i \log \hat{y}_i$, $y_i$ is the true value of the class and $\hat{y}_i$ the predicted value. $y$ is the true value for the positive class, and $1 - y$ is the true value for the negative class. This is written because the values lie between zero and one.

(The part ends here, mid-explanation. The next part picks up at 01:02:30, so about a minute of the explanation of the negative-class term may fall between the two parts.)
