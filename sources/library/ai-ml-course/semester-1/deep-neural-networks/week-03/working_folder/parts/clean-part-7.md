## Part 7 of 7 (02:03:57 to 02:19:38)

This last part opens with student questions about the exam: what kinds of questions to expect from this module, whether coding will be asked, and what will be shared after class. The instructor then finishes the module PDF: training and test error (M page 33), the evaluation metrics MSE, RMSE and MAE (M page 34), the R-squared score (M page 35), the implementation tips on learning rate, early stopping, weight initialization, feature engineering and feature scaling, with a worked min-max example (M pages 39 and 40), the debugging checklist (M page 41) and the summary diagram (M page 43). The class ends with a note on what comes next.

### What the exam may ask from this module

[Q] [02:03:57] A student asks how questions on this material will come in the exam.

[A] [02:04:05] The instructor says a question may ask what gradient descent is, and then ask to compute the gradient update for up to two iterations for a given problem on a small data set, and to find the mean squared error over a number of instances. [02:04:28] There can also be conceptual questions: what the learning rate is; what happens if the learning rate is very small or very large; why the loss function is taken as the squared error, and what the problem is if mean squared error is not used as the loss; what the bowl-shaped curve is, why it is used as the loss function in optimization [heard: integration], and what advantage it has. [02:04:59] Others: the difference between the perceptron update and the gradient descent update, the limitations of the perceptron, and how linear regression solves the problem of the perceptron.

[Q] [02:05:14] A student asks whether programming questions, like the Python code shown in class, will also come.

[A] [02:05:25] Coding will not come in the exam, but the mathematics shown in class can. [02:05:32] In class the worked example used one value of x, a single instance. The instructor will share one sample problem as notes with three or four instances, so that students see how to find y_i minus y-hat_i for each instance, square it, sum, and divide by N.

[Q] [02:05:58] A student asks whether the notebook shown in class (in Google Colab) will be shared.

[A] [02:06:01] Yes. The instructor will share the slides, the PDFs and the class annotation notes today, and both notebooks: the one from the previous class (session 2, XOR) and today's.

[Q] [02:06:29] A student checks the understanding: the algorithms worked through in the lecture (computing gradients, the loss function and the related mathematical problems) can come in the exam, but not Python programming questions.

[A] [02:06:42] Yes. Programming questions come in the assignment; in the exam, expect the kind of mathematics done in class.

### Course notes

- [02:07:11] Sample questions: the instructor will share the type of questions from each module after each class, and some sample problems once classification is done. After the first four lectures the instructor will share personal notes on Teams for students in this section.
- [02:07:50] Labs: there is no separate lab session. Webinars run by the learning facilitators give access to the labs, and the instructor will demonstrate the BITS virtual lab [heard: beats lab] in a coming class, maybe the next one. The assignment also gives practice.
- [02:08:41] Webinars are on weekday evenings. Joining is not mandatory; the recordings can be watched later.

### Training error and test error (M page 33)

[02:09:08] The test error is computed the same way as the training error, only divided by the number of test cases, N_test, instead of the number of training cases:

J_train = (1/N_train) * sum over i in train of (y-hat_i - y_i)^2
J_test = (1/N_test) * sum over i in test of (y-hat_i - y_i)^2

In the class program there were about 75 test cases, so the test error was divided by 75, and the training error by 330, from the train-test split used. The formula stays the same; only the value of N changes. (The notebook itself prints 313 training samples and 79 test samples for its 80/20 split; the instructor's figures were from memory.)

### Evaluation metrics: MSE, RMSE, MAE (M page 34)

[02:09:08] The class used MSE, mean squared error:

MSE = (1/N) * sum_{i=1}^{N} (y-hat_i - y_i)^2

Root mean squared error takes the square root of the mean squared error:

RMSE = sqrt(MSE) = sqrt( (1/N) * sum_{i=1}^{N} (y-hat_i - y_i)^2 )

Mean absolute error drops the square and takes the absolute value (the modulus) of y_i minus y-hat_i, then divides by N:

MAE = (1/N) * sum_{i=1}^{N} |y_i - y-hat_i|

[02:10:12] MAE is less sensitive to outliers because nothing is squared: an error of 3 stays 3 and does not become 9.

### The R-squared score (M page 35)

[02:10:12] R-squared follows the formula:

R^2 = 1 - [ sum_{i=1}^{N} (y_i - y-hat_i)^2 ] / [ sum_{i=1}^{N} (y_i - y-bar)^2 ]

Here y_i is the ground truth [heard: ground group level], y-hat_i the predicted value, and y-bar the mean of the ground truth values. Putting the values into the formula gives R-squared.

[02:11:15] How to read it:

- R^2 = 1: a perfect fit; the model is perfect.
- R^2 = 0: the model is no good at all; it is only predicting the mean.
- R^2 < 0: the model is worse than that baseline (the module PDF notes this is possible on the test set).
- The typical range for a good model is 0.7 to 0.9. If R-squared comes out between 0.7 and 0.9 after training, it is a good model.

The Python implementation was shown earlier in the class.

### Practical tips: learning rate and when to stop (M page 39)

[02:11:15] Learning rate: take a set of values, plot the loss against the iterations for each, and see which learning rate is best. (The PDF lists 0.001, 0.01, 0.1 and 1.0 as a starting set.) [02:12:19] Changing the learning rate is one way to fine-tune the model.

When to stop training: in the graph from the class program, after about 75 epochs [heard: blocks] the error was almost steady, so there was no need to continue to 200 iterations. Stopping the training once the error is no longer changing much, or has reached a set threshold, without running the full 200 epochs, is early stopping. Since the error had almost stabilized after the first 75 epochs, there is no point in training on to 200.

### Practical tips: weight initialization, feature engineering, feature scaling (M page 40)

[02:12:19] Weight initialization: weights are often initialized at zero, and [02:13:20] taking all weights and biases as zero is a trick that works well for linear regression. Large initial values should be avoided, because they can cause divergence.

Feature engineering means engineering new features out of the given ones, to capture a more important relationship between X and y. Example: a derived feature such as price per square foot. Given the price and the total square feet, compute the price per square foot and use that single derived feature to predict the price of a house.

Feature scaling is needed because when features are on haphazard scales, some values very large and some very small, [02:14:22] convergence takes longer. Two kinds of scaling are used, min-max scaling and standardization. Min-max scaling:

x'_j = (x_j - min(x_j)) / (max(x_j) - min(x_j))

[Q] [02:14:48] A student asks whether all this is available in Python or has to be prepared before using Python.

[A] [02:14:53] It is available in Python: the class program used StandardScaler [heard: standard scalar]. But some of the mathematics can come in the exam.

[02:14:58] Worked example of min-max scaling. Suppose a feature's values vary widely: 2, 200, 500, 10, 50, so the feature is not scaled at all. The minimum of x_j is 2 and the maximum is 500 [heard: "mean of XJ is 2" and "fiber date"; from the working, the minimum and maximum are meant]. The value 2 becomes (2 - 2) / (500 - 2) = 0. [02:15:59] The value 200 becomes (200 - 2) / (500 - 2) = 198 / 498 (about 0.40). That is the scaled feature. This way all values of the feature are brought into the range 0 to 1. (The instructor first called this standard scaling, then described it as scaling to the 0 to 1 range, which is min-max scaling.)

Standardization (the z-score) gives the feature zero mean and unit variance:

x'_j = (x_j - mu_j) / sigma_j

where mu_j is the mean and sigma_j the standard deviation of feature j. [02:16:59] The class program used standardization, with mean 0 and standard deviation 1, but could also have used min-max scaling. MinMaxScaler and StandardScaler are both available in scikit-learn [heard: a scale art], so depending on the problem, features can be scaled directly with the matching library function.

### Debugging checklist (M page 41)

[02:16:59] The checklist shows how to tell whether the learning rate is too large or too small.

- Training works but test error is high: overfitting. This will come in more detail in the next class, with classification. Overfitting is when training accuracy is high but test accuracy is low [heard: has gone up]; the model is overfitted. (The PDF gives the solution as regularization, more data, or a simpler model.)
- Loss not decreasing, loss has stabilized: this can mean the learning rate is too small. [02:18:01] In the class program the learning rate was 0.05, which may be part of why the loss stopped decreasing and stabilized after about 75 epochs. (The PDF also lists a bug in the gradient computation or a wrong sign in the update rule.)
- Loss oscillating: the learning rate is too large. The loss goes up and down, increasing and decreasing in turn; that is loss oscillation.

(The PDF's first item, loss becoming NaN or infinite from too large a learning rate or unscaled features, was not read out.)

### Summary of the module (M page 43)

[02:18:01] The summary diagram shows what was covered: data and initialization; the model (a linear regression model, a single neuron with linear activation); the objective, to find the minimum of the MSE loss function; and learning, the weight update w(t+1) = w(t) - eta * grad J(w). These steps are repeated until the loss is minimum [heard: Undeliverable loss is minimum]. That is what was done in the whole class.

### Close of class

[02:19:02] The instructor ends the class (it is 12:47 and the instructor has another class at 1:30). All materials will be shared. The next class starts classification, with a brief lecture on overfitting and underfitting.

The part, and the transcript, end here with the goodbyes at 02:19:38.
