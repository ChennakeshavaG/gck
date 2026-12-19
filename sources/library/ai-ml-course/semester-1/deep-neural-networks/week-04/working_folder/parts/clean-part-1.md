## Part 1 of 6 (00:00:03 to 00:21:30)

Deep Neural Networks, week 4, held 2026-11-22. This part opens with a worked problem on linear regression carried over from the last class: one iteration of gradient descent on a three-patient data set, predicting the relative risk of coronary heart disease from diastolic pressure and BMI. The problem was shared as a Word document, which is not among this week's materials, so its numbers beyond those spoken are not known. The instructor then starts module 4, linear neural networks for classification: how classification differs from regression (M page 4), how a regression problem turns into a classification problem with a threshold, the examples of classification problems (M page 5), and the types of classification (M page 6), up to binary classification and the decision boundary. The talk about the recording at the start is left out.

### Course notes

[00:00:03] The recording was started a little early. The instructor asks the class to say so at once if the recording is ever not started.

[00:00:28] A student who joined late asks the instructor to go over the opening again, since the first minutes might not be recorded. The instructor agrees.

### Why a worked problem on linear regression

[00:00:46] In the last class, on linear models for regression [heard: linear models for integrations], the instructor solved a problem that had only one instance. With one instance, the step of dividing by m (the number of instances) never came up. So the instructor has brought a real problem with several instances, to show how linear regression works on an actual data set. This is what happens under the code when linear regression is run from scikit-learn [heard: Skykit learner], PyTorch or any other package: the calculations are done this way.

### Setting up the model

[00:01:48] The formula for linear regression, as given before, is

y_hat = w_0 x_0 + w_1 x_1 + w_2 x_2 + ... + w_n x_n.

(The instructor first says it as W0X0 plus W1X2 plus W2X3, then corrects it to w_0 x_0, w_1 x_1 and so on.) Here, in place of x_0, x_1, x_2, the features are mapped straight to the names of the features in the data set. The problem states that the dependent variable is RRCHD, the relative risk of coronary heart disease. This is y, the true label that the model is to predict.

[00:02:49] The data set has four features, but the problem says that RRCHD depends only on diastolic pressure and BMI. So those two are the features used to set up the model. There is also the bias term: it is a constant, its weight is w_0, and its feature is x_0, which is always 1. So the model is written as

y_hat = w_0 + w_1 * (diastolic pressure) + w_2 * BMI.

The other two features, systolic pressure and waist circumference (feature 1 and feature 4), can safely be ignored, because the problem says the dependent variable does not depend on them. The features in question are feature 2 and feature 3.

[00:03:51] The weights w_0, w_1 and w_2 are the ones changed during training, so they need starting values, which the problem gives: w_0 starts at 5, and w_1 and w_2 start at -0.03. Updating the weights also needs a learning rate, given as alpha = 0.02.

[00:04:52] So: the independent variables in the model are BMI and diastolic pressure; the dependent variable y is the relative risk of coronary heart disease; the initial weights are 5 for w_0 and -0.03 for w_1 and w_2; the learning rate is 0.02. Here the instructor states the prediction as

y_hat = w_0 + w_1 * BMI + w_2 * (diastolic pressure)

[heard: W 0 into W 1 into BMI plus W 2 into dash to the equation], with the two features in the other order from the formula at 00:02:49. The gradients that follow use this second order (w_1 with BMI, w_2 with diastolic pressure).

### The cost function and the weight update

[00:04:52] The weight update formula for gradient descent [heard: gradient design] is

w_j(new) = w_j(old) - alpha * dJ/dw_j,

where dJ/dw_j is the partial derivative of the cost function J with respect to the weight w_j. The cost function is the mean squared error:

J = (1 / 2m) * sum over i = 1 to m of (y_hat_i - y_i)^2.

(The instructor says "1 by two N" for the factor in front and then uses m for the number of instances; it is the same count.) Here y_hat_i is the prediction and y_i is the ground truth, the true label. The 1/2 is part of the formula, and m comes from the number of instances.

[00:05:56] In this problem there are only three records, patients 1, 2 and 3, so m = 3. The true values of y are 1.81, 1.22 and 1.71. What has to be found is y_hat for each instance from the linear regression equation. Then (y_hat - y)^2 is worked out for the first, second and third instances, the errors are summed over the three, and the sum is divided by 3 to give the mean squared error. (Here the instructor speaks of dividing by 3, without the extra 1/2.)

### The gradients with respect to the weights and bias

[00:06:57] When the cost function is differentiated with respect to each weight w_j (w_0, w_1 and w_2), the terms in the sum are multiplied by the matching feature:

dJ/dw_j = (1/m) * sum over i = 1 to m of (y_hat_i - y_i) * x_ij.

- For w_0 the feature is x_0, which is always 1, so the factor drops out: dJ/dw_0 = (1/m) * sum of (y_hat_i - y_i).
- w_1 goes with BMI, so each term is multiplied by that patient's BMI: dJ/dw_1 = (1/m) * sum of (y_hat_i - y_i) * BMI_i.
- w_2 goes with diastolic pressure, so each term is multiplied by that patient's diastolic pressure: dJ/dw_2 = (1/m) * sum of (y_hat_i - y_i) * DP_i.

These are the gradients with respect to the weights and the bias.

### The step-by-step solution: one iteration

[00:07:57] The instructor walks through the step-by-step solution in the Word document. There are three sets of input values, one per patient, and three true outputs from the data set. The initial weights and each patient's values are put into the formula for the prediction, which gives y_hat for each instance. Then for each patient y_hat_i - y_i is taken, squared and summed.

[00:08:59] The gradients for w_0, w_1 and w_2 come from summing the terms over the patients and dividing by 3, because there are three instances. Finally the weight update formula is applied: w_j(old) is given in the question, the learning rate is known, and the derivative of the cost with respect to each weight is known from the sums. Putting these in gives the new values of w_0, w_1 and w_2. The weights have changed after the first iteration, and as this is repeated they keep being updated. (The individual predictions, gradients and new weights were on screen in the document and were not read out.)

[00:08:59] This is the first iteration, so the number of epochs is 1: the weights have been updated once using all the instances. [00:10:01] Doing it 10 times would be 10 epochs. The aim is to fit a line that predicts the relative risk of coronary heart disease from BMI and diastolic pressure.

[00:10:01] This type of problem can come in the examination. The instructor asks the class to rework the problem on their own and check that their answers match those in the Word document, and to get in touch if anything does not match or is unclear. The instructor adds that it is very straightforward.

### Classification versus regression (M page 4)

[00:11:03] Today's topic is linear neural networks for classification. With regression now fairly clear, the instructor asks what the basic difference is between classification and regression. In the regression problem, the risk of coronary heart disease was predicted from BMI and diastolic pressure for three patients (IDs 1, 2, 3), each with some value.

[00:12:06] The important point is that the values of the risk of coronary heart disease are continuous: they can take any real value. Now suppose the actual value is not wanted, only whether the person will suffer from coronary heart disease or not. That is a more concrete answer, a discrete one, in place of a continuous value for given BMI and diastolic pressure.

[00:13:09] So the continuous set of values is mapped into discrete values. That means forming a function that maps the set of real values, the continuous values, into a finite set of values that are discrete in nature.

[00:14:12] For example, given the values 1.2, 2.8 and 3.2, the aim may be to map them to yes or no. The individual values do not matter, only yes or no. Here K = 2, because the values are mapped into two distinct values. Or the classes might be yes, no and maybe, so K = 3, because the continuous values are mapped into three distinct values. In general the objective is to map real values in dimension d into a set of K values, where K is discrete: a function f from R^d to {1, 2, ..., K} (as on M page 4).

### From regression to classification: the CGPA example

[Instructor asks] [00:15:18] What solution comes to mind for this? How can it be done?

[00:15:18] The instructor gives another problem. From how much effort a student puts in and their previous background, the instructor wants to predict the CGPA [heard: CVP] the student may get in this programme [heard: beats; likely BITS]. There are two features: years of work experience and time spent studying.

[00:16:19] Collecting data from the class would give 15 or 20 instances. The instructor already has data from previous batches on their years of experience and time of study, and knows their CGPA. The model is trained on that, and then used on the current students' data to predict their CGPA. That is plain regression. Now, if the instructor wants to predict only whether a student has a chance of getting more than 8, the same regression problem becomes a classification problem.

[00:17:20] In place of predicting the exact CGPA for each of the 15 to 20 students, the model predicts only whether each will get more than 8. The real, continuous value is turned into a discrete value.

[Instructor asks] [00:17:20] From intuition, how can a problem with a continuous-valued target be turned into one with a discrete class label?

[Class] [00:18:12] A student suggests setting up a range of values: earlier the continuous value from the model was taken as it is, but it could be turned into ranges.

[00:18:23] The instructor says this is very good. In the coronary heart disease example, let the threshold be 2.5. If the RRCHD value is less than 2.5, the person will not suffer from coronary heart disease; if it is more than 2.5, the person is likely to. With this threshold, 1.2 maps to no, and 2.8 and 3.2 map to yes. So a threshold turns the continuous values into discrete values (the instructor first says it the wrong way round and corrects it), and the same problem changes from a regression problem to a classification problem.

### Examples of classification (M pages 4 and 5)

[00:19:26] As the slide says, regression predicts continuous values such as price and temperature, and classification predicts discrete categories such as spam or not spam, cat or dog. The class will now study classification in detail. The instructor points to the examples of classification problems (M page 5: spam detection, medical diagnosis, image recognition, sentiment analysis) without going into them, saying that how classification problems are set up was discussed before.

### Types of classification: binary classification (M page 6)

[00:19:26] There are two types of classification, or three, but broadly two. In binary classification the output is mapped into 0 and 1, no and yes, so K = 2.

[00:20:30] In classification, y and y_hat are called labels [heard: limits] or class labels [heard: class levels]; this is very basic. So K is the number of labels: K = 2 means two labels, or two class labels. When there are exactly two labels, a positive class and a negative class, the task is called binary classification.

[00:20:30] In an early class of this subject, the instructor showed a decision boundary with blue dots and pink or red dots, and tried to fit one decision boundary between them. [00:21:30] That is a classification problem: the decision boundary tries to separate the two kinds of data points (drawn as dots and crosses), one class label on each side. There can still be some misclassified points. This is a binary classification problem. The instructor stresses that binary classification is also called logistic regression.

(The part ends here, mid-explanation; part 2 picks up at 00:22:33 with binary classification as logistic regression and then multi-class classification.)
