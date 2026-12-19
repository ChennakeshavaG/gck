# Transcript: Deep Neural Networks, week 4

Lecture held 2026-11-22, about 00:00:03 to 02:07:45: linear neural networks for classification (a worked linear regression problem first, then binary classification, the sigmoid, binary cross-entropy, the kinds of gradient descent, a worked SGD example and classification metrics). Made readable from `../transcript.vtt` in six parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named, and the instructor is not given a pronoun. "M page N" is `../module4-linear-nn-classification.pdf`, typed out in `slides.md`; the notebook is typed out in `materials.md`.


---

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

---

## Part 2 of 6 (00:22:33 to 00:44:05)

This part finishes the types of classification (binary, multi-class and multi-label, M page 6), then covers binary classification with a 0.5 threshold (M page 8), why linear regression alone does not give probabilities (M page 10), logistic regression as a linear combination passed through the sigmoid (M page 12), and the sigmoid function, its curve and its derivative (M pages 13 and 14). The instructor works a small numerical example of turning logits into probabilities. Five student questions are answered: on a numerical example, whether the sigmoid formula must be memorised, why the exponent has a minus sign, why the sigmoid is called an activation, and how the sigmoid behaves as z grows.

### Binary and multi-class classification (M page 6)

[00:22:33] The part opens mid-way through the types of classification. The instructor says binary classification is another name for an algorithm the class will meet: so far they have learned linear regression, and binary classification is also called logistic regression. Next is multi-class classification, where K (the number of classes) is greater than two, that is, there are more than two class labels. One example is handwritten digit recognition, where the digit can be 0 to 9, so it is a 10-class problem. Another is classifying images of animals into cat, dog and tiger: there are more than two classes, so it is multi-class.

### Multi-label classification (M page 6)

[00:23:38] In multi-label classification [heard: multi-level classification], each example can belong to several classes at the same time. The example is movie genres: a movie can be action as well as comedy [heard: committee], so its label is not a single class. Each training example can belong to more than one class.

[00:23:38] The course will mainly discuss the first two types, binary and multi-class. Multi-label classification is not discussed in detail because it is mostly like multi-class classification with a small change.

[00:24:39] The instructor expands the movie example. Suppose action, comedy, horror and romance are the four genres [heard: journals]. Otherwise this would be a four-class [heard: full class] classification problem, but a particular movie can be both action and comedy, so it is called multi-label classification.

### Binary classification and the 0.5 threshold (M page 8)

[00:24:39] Binary classification, as said before, means there is a decision boundary that tries to separate class 0 from class 1. Examples are spam or not spam, and disease present or disease absent.

[00:25:40] Class 1 is called the positive class and class 0 the negative class, so every example in the data set maps to either 1 or 0. Then there is a threshold. The class has already met the sigmoid in some introductory classes and will learn it in detail today. The rule on the slide:

- predict $\hat{y} = 1$ if $f(x) \ge 0.5$;
- predict $\hat{y} = 0$ if $f(x) < 0.5$.

So the threshold is 0.5. The instructor sketches a curve with the 0.5 level marked [heard: card]: anything below the 0.5 line is class 0, and anything above it is class 1 [heard: plus one].

[Instructor asks] [00:26:41] What are these values of 0.5? The instructor answers: they are probabilities [heard: Programme]. Anything above 50 percent probability is marked as class 1, and anything below 50 percent probability is marked as class 0.

### Why linear regression is not enough (M page 10)

[00:26:41] The output of a linear model is any real value between minus infinity and plus infinity, the same as in linear regression [unclear: heard "the same thing that is for integration"]. Logistic regression maps these values into the range 0 to 1.

[00:27:47] The instructor contrasts the two on the slide: this is linear regression, and here the values are mapped to between 0 and 1. The function that does the mapping is the sigmoid function.

### Logistic regression: a linear model passed through the sigmoid (M page 12)

[00:27:47] If the linear equation is written $y = wx + b$ [heard: West X + b], the instructor corrects it: this is not $y$ but $\hat{y}$, so $\hat{y} = wx + b$. This was the original linear regression equation, with only one feature, $x$. Taking the sigmoid transformation of $\hat{y}$ gives

$$\sigma(wx + b) = \frac{1}{1 + e^{-(wx + b)}}$$

and this converts $\hat{y}$ into a probability.

[00:28:51] The function that converts values from the range minus infinity to plus infinity into the range 0 to 1 is called the sigmoidal transformation function. The sigmoidal transformation of $wx + b$ is $1 / (1 + e^{-(wx + b)})$.

[00:29:53] Whatever the value of $wx + b$, after the sigmoid transformation it lies between 0 and 1, which gives a probability score. In logistic regression the values $wx + b$ before the transformation are called logits. The instructor tells the class to remember this for the rest of their lives: these are the logits, and after the sigmoid transformation the logits become probabilities. In this way all the data points follow a probability distribution, and this is done with the sigmoidal transformation function. The instructor says this is very important and invites questions at any point.

[Q] [00:30:58] A student asks for a numerical example of this: the logits, then their conversion into probabilities, as in the derivation just shown.

[A] [00:31:16] The instructor says this will come on the slide shortly. (The example follows at 00:38:13.)

### The linear combination in matrix form (M page 12)

[00:31:23] The first step is to compute the linear combination $z = w^T x + w_0$. This is equivalent to writing $wx + b$, only put into matrix form as $w^T x + b$. The instructor reminds the class why: $w$ is a vector of weights $w_0, w_1, \dots, w_n$, written as a column; $x$ is likewise a column of feature values; and the targets form a column $y_1, y_2, \dots, y_N$. Taking the transpose, $w^T$ is the row $[w_0 \; w_1 \; \cdots \; w_n]$.

[00:32:33] Taking the dot product $w^T x$ brings back the whole equation, so the matrix form is the same equation written another way. After the sigmoid is applied, the output is a probability between 0 and 1, as already said. The mathematical form of the sigmoidal transformation is the one already discussed: $\hat{y} = \sigma(w^T x) = 1 / (1 + e^{-w^T x})$.

[Q] [00:33:13] A student asks whether this formula must be remembered, or whether it can be derived from the idea of interpreting the output as a probability.

[A] [00:33:19] The instructor says it has to be remembered; there is nothing to derive. It is just the sigmoid function, $1 / (1 + e^{-z})$.

### The sigmoid function and its derivative (M page 13)

[00:33:31] The other thing to remember is why the sigmoid function is used. Plotting $1 / (1 + e^{-z})$ gives an S-shaped curve. The derivative of the sigmoid function is very easy: it is the function itself multiplied by one minus the function,

$$\sigma'(z) = \sigma(z)\,(1 - \sigma(z)).$$

[00:34:31] So the derivative has a very simple form, and plotting it gives a second curve (on the slide, a bell-shaped curve that peaks at 0.25 at $z = 0$, while the sigmoid itself passes through 0.5 at $z = 0$).

[Instructor asks] [00:34:31] Why is this kind of curve [heard: car] important? The instructor answers it: in the last class they found that the linear function gave simply a continuous set of values, and now there is a threshold. The derivative of the sigmoidal function is continuous at every point. On the slide, one plot is the sigmoid function and the other is the plot of its derivative.

[00:35:33] So there are two reasons for the sigmoid. One is that it converts the values into probabilities. The other is that its derivative is very simple: for $\sigma(z)$ the derivative is $\sigma(z)(1 - \sigma(z))$ [heard: sigma del Z into 1 minus sigma del Z], where, again, $z = w^T x + b$. These are some of the properties of the sigmoid (M page 14).

### Why the minus sign in the exponent

[Q] [00:36:11] A student asks the instructor to go back to the previous slide. The aim is to squeeze the values between 0 and 1 for classification. In the sigmoid, one is divided by something, so the result will be below one anyway. Why is there $e$ to the power minus? Why not just $e^{wx + b}$, since dividing one by one plus it would still give a value below one? What role does the minus sign play?

[A] [00:37:08] The instructor confirms the question is about the negative sign and gives two reasons. First, the objective in gradient descent is to reduce the loss by moving against the gradient, so the gradient flows in the negative direction; the negative sign is kept because the logits often come out negative, and a negative times a negative becomes positive. Second, and more simply, the sigmoidal function is by definition $1 / (1 + e^{-z})$, not $1 / (1 + e^{z})$. The S-shaped curve for the sigmoid is the plot of the form with $-z$. In mathematics the sigmoidal transformation is defined with $-z$; there is no $+z$ in the original form. (The second reason is the standard one: $1 / (1 + e^{z})$ would also lie between 0 and 1 but would fall as $z$ grows, so a larger logit would give a smaller probability of class 1. The first reason is as the instructor gave it.)

### Numerical example: logits to probabilities

[00:38:13] Suppose the values of $z$ are $z_1 = 0.3$, $z_2 = 0.5$ and $z_3 = -0.1$. The sigmoid transformation of each is:

- $\sigma(0.3) = 1 / (1 + e^{-0.3})$;
- $\sigma(0.5) = 1 / (1 + e^{-0.5})$;
- $\sigma(-0.1) = 1 / (1 + e^{0.1})$, since minus a minus becomes a plus.

[00:39:17] The instructor invites anyone with a calculator to compute these and check that all of them lie between 0 and 1. (Worked out here, not in class: $\sigma(0.3) \approx 0.574$, $\sigma(0.5) \approx 0.622$, $\sigma(-0.1) \approx 0.475$. With the 0.5 threshold the first two would be class 1 and the third class 0.) The function is designed as $1 / (1 + e^{-z})$, with a negative $z$, so that it and its derivative have the shapes shown. This is the numerical example a student asked for earlier.

[00:39:17] Up to this point everything is the same as linear regression: the values $z_1, z_2, z_3$ come from linear regression itself. [00:40:14] The only extra step is to take the sigmoidal transformation of them and turn them into probabilities. The values from linear regression are the logits; taking their sigmoid turns them into probabilities. Nothing else has been added: the class has already solved linear regression problems, where they got values of $\hat{y}$, which play the role of $z$ here. Those $\hat{y}$ values go into $1 / (1 + e^{-z})$ to give probabilities, and then a threshold decides whether each example is class 1 or class 0.

[00:41:14] The instructor repeats the steps: these values come from linear regression (the instructor first says logistic regression, then corrects it to linear regression); they are the raw logits [heard: logics]; and from the logits come the probabilities $1 / (1 + e^{-0.3})$, $1 / (1 + e^{-0.5})$ and $1 / (1 + e^{0.1})$.

### Why the sigmoid is called an activation

[Q] [00:41:57] A student asks why the sigmoid is called an activation.

[A] [00:42:01] The instructor says not to talk about activation yet: how the sigmoid acts as an activation will be covered in a later module, and bringing it in now would confuse things. For now, remember that the sigmoid is a function used to map a continuous set of input values into values between 0 and 1 for binary classification.

### How the sigmoid behaves as z changes

[Q] [00:42:39] A student, confused by the previous slide, says there is an inverse relationship between $z$ and $e^{-z}$: as $z$ increases, $e^{-z}$ keeps decreasing. What is being achieved, and what happens to $1 / (1 + e^{-z})$?

[A] [00:43:00] The instructor points to the curve: for values of $z$ on one side one part of the curve applies, and as $z$ increases the other part applies [heard: car]. Plotting for all values gives the bell shape for the derivative and the S shape for the function itself.

[00:43:27] The student starts to restate it (as $z$ moves towards positive values ...). [00:43:41] The instructor suggests the student use a calculator: take the three values $z_1, z_2, z_3$, or any values at all, even large ones such as 5, 7 or 3, convert them with the sigmoid formula, and check that every result is squeezed between 0 and 1, whatever the input. (The student's point holds: as $z$ grows, $e^{-z}$ shrinks towards 0, so $\sigma(z)$ rises towards 1; as $z$ falls, $e^{-z}$ grows and $\sigma(z)$ falls towards 0.)

The part ends here, at 00:44:05; part 3 opens at 00:44:28 with a student's further question about prediction and classification.

---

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

---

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

---

## Part 5 of 6 (01:21:16 to 01:40:02)

This part covers the three varieties of gradient descent: batch gradient descent (BGD), stochastic gradient descent (SGD) and mini-batch gradient descent. The instructor explains that they differ only in when the weights are updated, works through a 100-record example of each, answers a student question on how batch sizes are chosen, and compares the three on smoothness, speed and how close they get to the minimum (the instructor draws this by hand on the PPT version of the module; the printed version is M page 28, with the benefits and challenges of SGD on M page 29). The part ends with the start of the numerical example on study hours and passing (M pages 31 and 32): the setup, the hyperparameters and the initial prediction of 0.5 for every example.

### Three varieties of gradient descent

[01:21:16] Continuing from gradient descent, the instructor says it has three varieties:

1. batch gradient descent, normally called BGD;
2. stochastic gradient descent [heard: Gradient Design], popularly called SGD;
3. mini-batch gradient descent.

All three are the same gradient descent with small differences, and the difference lies in the weight update.

[01:22:17] Before going into the differences, the instructor writes the weight update formula:

$$w_{\text{new}} = w_{\text{old}} - \eta \, \frac{\partial J}{\partial w}$$

that is, the new weight is the old weight minus the learning rate times the gradient. The cost function J(w) here varies with the type of problem being solved: it can be mean squared error (MSE) [heard: MAC], binary cross-entropy (BCE) [heard: BC] or categorical cross-entropy (CCE) [heard: CC].

### Batch gradient descent

[01:23:17] So far, the instructor says, the class has been doing this update over all the instances. The reason for saying "all the instances" is that the error is taken for every instance, the errors (and their gradients) are summed, and the sum is divided by N to get the average. Only then are the weights updated.

[01:23:17] For example, with 1000 records, for each of the 1000 instances the model finds y-hat, takes the difference y-hat minus y, sums these differences over all 1000 independent instances, and divides by N. The instructor writes this out for the MSE loss, but says the same was done for binary cross-entropy [heard: PCE]. The update is made only after this has been done for all the instances. That kind of gradient descent is called batch gradient descent: the variety studied so far in the course is batch gradient descent, because the weights are updated once all the instances have been gone through.

[Instructor asks] [01:25:24] If the number of records is 1 million, what happens to gradient descent? The model computes y-hat minus y for all 1 million instances, sums them and divides by N. Would batch gradient descent be slow?

[Class] [01:25:54] A student says yes.

### Stochastic gradient descent

[01:26:00] That slowness is why another variety came up, stochastic gradient descent. In SGD the model takes one random instance from the 1 million, finds the loss for it, and updates the weights directly with that loss. When the weight update is made from the error of one random instance, that is stochastic gradient descent.

[01:27:03] Instead of waiting for all 1 million records to compute their errors and then updating the weights, the model takes a random instance and updates, takes another instance and updates, and so on, so the weights are updated continuously. In batch gradient descent the whole data set is taken; in stochastic gradient descent a random training example is taken to find the error, and that error is used to update the weights at once, without waiting for the errors of all the instances. [01:28:03] In the next iteration another random instance is taken from the 1 million and its error is again used to update the weights, and so on.

### Mini-batch gradient descent

[01:28:03] The third variety, mini-batch gradient descent, is the most popular one and the one normally used. It is a combination of the two: it keeps the idea of (batch) gradient descent, and uses a part of the stochastic idea. Mini-batch divides the 1 million records into batches.

[01:29:04] The batch size can be 256, 128, 64, 32 or 16, depending on how much memory is available; with a lot of memory, 256 is possible. The 1 million records are then divided into groups of 256. This number is the batch size [heard: Bad Science], often written B. (The instructor says "divided into 256 batches", but the meaning, as the examples below show, is batches of 256 records each.) It is still gradient descent, but the gradient is computed after each batch, and after every batch the weights are updated.

[01:29:04] The instructor sums up the three with 100 instances:

- Batch gradient descent: take all 100 instances, then update the weights once.
- Stochastic gradient descent: take any one instance from the 100 at random, update the weights, and continue taking random instances.
- Mini-batch gradient descent: with 4 batches (a batch size of 25), take 25 records at a time, find the error for those 25 instances, update the weights; take the next 25, update; again 25, update; again 25, update. Instead of taking all 100 records, the data is broken into batches. (The instructor calls this "batch gradient descent" at [01:30:06] while describing it, and says "batch size is 4"; the meaning is mini-batch with 4 batches of 25.)

[01:30:06] These are the three varieties of gradient descent. Next come their advantages and disadvantages, which the instructor says are not properly shown on the screen, so the instructor draws them.

[Q] [01:31:14] A student asks whether, for mini-batch gradient descent, the batches are chosen at random or according to something.

[A] [01:31:23] The instructor says one just takes a value of B, which is normally a multiple of 4, such as 8 or 16.

[Q] [01:31:37] The student says that in another subject they studied dividing the data into batches like 25, then 50, then 75, and asks whether that applies here.

[A] [01:31:49] The instructor says any size can be used (the instructor's own example used 25), but the batches must all be the same size. [01:32:00] With a batch size of 25 and 100 records in total, there are automatically 4 batches of 25 each. With a batch size of 10, there are 10 batches of 10 records each. With a batch size of 5, there are 20 batches of 5 records each. But the batch size must be equal across batches: one batch of 5, another of 8 and another of 16 is not possible. The batch size is kept fixed. The student thanks the instructor.

### Comparing the three: smooth, noisy, and in between (M pages 28 and 29)

[01:32:52] The instructor draws how the weight updates move towards the minimum in batch GD, in SGD, and in mini-batch.

[01:33:29] Batch gradient descent is mostly smooth. It is slow, but smooth, because it converges slowly: it takes the errors from all the instances, divides by the total number of instances to get the average error, and updates the weights once all the instances have been covered. That is why it comes to convergence smoothly. The instructor writes that it is smooth and also deterministic: it follows a more or less smooth path and converges.

[01:34:30] Stochastic gradient descent is noisy and stochastic. Because it takes a random instance, that instance may increase a weight, the next may decrease it, the next increase it again, and so on. So it often happens in SGD that it does not converge along a clean path; it may oscillate near the minimum, because it takes one example and updates the weights directly from it. One cannot be sure it will converge that way; it is not deterministic.

[01:34:30] The trade-off is that SGD can still end up very close to the global minimum, though perhaps not exactly at it, and that is accepted because it is faster. [01:35:31] As an illustration, SGD might reach an error of 0.1 where batch GD reaches 0.08; that much is given up for a faster result. SGD gets close to the minimum; batch GD gets even closer. SGD is very random and oscillates quickly, which is expected because the weights are updated after every single step, so the weight values change a lot. That makes it noisy and non-deterministic. The advantage is that the weights are updated quickly: if the starting weights happen to be well chosen, SGD may get near the minimum in fewer iterations.

[01:36:31] In batch gradient descent, doing it over every instance is slow. One can be sure it will converge at some point, but nothing can be said for its speed.

[01:36:31] Mini-batch is a combination of the two and is the one normally used now. It is close to deterministic, though it may oscillate a bit. In the same illustration it might give an error of 0.09: the error is 0.01 higher than batch GD and 0.01 lower than SGD, and it is chosen because it is a good trade-off between speed and accuracy.

(M page 29 lists the benefits of SGD as speed, low memory, online learning, escaping sharp minima and scalability, and its challenges as noisy updates, sensitivity to the learning rate, oscillation near the minimum and careful tuning, with mini-batch SGD as the common compromise. The instructor did not read this page out; it is noted here as what the screen shows.)

### Numerical example: setup (M page 31)

[01:37:36] Before ending the class, the instructor turns to a numerical example. The instructor says the PDF version of the module shows this numerical more cleanly; the PPT version is being used only so the instructor can write on it.

[01:37:36] The example has a single feature: how many hours a student studies, and whether the student passes or fails. 0 means the student fails and 1 means the student passes, so the target is either 0 or 1.

[01:38:38] The input matrix X has rows (1, 1), (1, 2), (1, 3), (1, 4). The instructor asks whether the class understands where the 1s come from: they belong to w0, the bias. A student answers w0. (A short exchange with the student follows that cannot be made out.)

[01:39:02] So X is written with a first column of 1s, the constant for the bias term, and a second column with the hours 1, 2, 3, 4:

$$X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \end{bmatrix}, \quad y = \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}, \quad w = \begin{bmatrix} w_0 \\ w_1 \end{bmatrix}$$

y holds the two classes, 0, 0, 1, 1. There are two weights: w0 for the bias and w1, the true weight on the feature. That is how the problem is set up.

### Numerical example: initialization (M page 32)

[01:39:02] The hyperparameters are a learning rate of 0.5 and N = 4. N = 4 is obvious because there are four records. The initial weight vector w(0) is (0, 0). The sigmoid function is again

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

and the loss function is binary cross-entropy:

$$\ell(w; x, y) = -\left[\, y \log \hat{y} + (1 - y) \log(1 - \hat{y}) \,\right]$$

the negative of the two terms added together.

[01:40:02] Initial prediction: with w(0) = (0, 0), z = 0 for every example, so y-hat = sigma(0) = 0.5. The initial prediction is 0.5, 0.5, 0.5, 0.5 for the four examples, because the initial weights are zero. The instructor asks whether the class has understood this.

(The part ends here. Part 6 opens with a student asking whether sigmoid of 0 is 0.5 because there are two classes.)

---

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
