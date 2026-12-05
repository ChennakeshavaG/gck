# Transcript: Machine Learning, webinar 1

Held 2026-11-27, 00:00:10 to 01:45:20, between the lectures of week 4 and week 5. A hands-on session: slides on regression, three notebooks run live (simple, multiple and polynomial linear regression), and a long question and answer stretch on the virtual lab and Assignment 1. Made readable from `../transcript.vtt` in five parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a question and its answer (many were asked in the chat and are inferred from the answer), `[Instructor asks]` / `[Class]`, `[heard: ...]`, `[unclear: ...]`. People are not named; "the presenter" and "the instructor" are the same person. "W slide N" is the webinar deck, `../slides.pdf`, typed out in `slides.md` here (its title page says "Webinar 2"). The notebooks are in `../lab/`, written up in `lab.md`.


---

## Part 1 of 5 (00:00:10 to 00:18:32)

The opening of the webinar. The presenter says how the session will run and what it covers, answers questions from the chat about the first assignment, and shows how to reach the virtual lab and where to save files in it. After some trouble with screen sharing and old chat messages, she starts on the slides: linear regression and its equation (W slides 9 and 10), the simple linear regression problem on salary and experience (W slide 12), the steps of the modelling (W slide 13), and multiple linear regression with the 50 companies data set (W slides 14 and 15). No notebook cell is run in this part. Greetings, audio checks and repeated requests to mute are left out.

### How the session will run

[00:00:10] Two organisers will answer questions in the chat during the session. Doubts can be put in the chat and will be cleared in between, after each topic. There will be a 5 minute break in which the presenter will go through the chat queries before continuing.

[00:01:01] The presenter will start with an overview of what regression is and the types of regression (W slides 3 to 8). This is only an introduction, since the class should have studied these in the contact sessions. Some of the class may not yet have studied regularization, so she will say what it is with the help of the slides (W slide 25). Then she will go straight to the demo, and explain line by line what each line of code does to implement simple linear, multiple linear and polynomial regression.

[00:02:04] Logistics: the webinar 1 material will be uploaded to Taxila (the course's learning site) and to the general chat on Teams, and it should help with assignment 1. (The slide deck itself is titled "Machine Learning, Webinar 2", W slide 1.)

[00:03:00] She will not read the slides out, since they were covered in the contact sessions, and will spend the time on the demo. [unclear: a remark that sounds like "it will be somewhat like Greek and Latin for" someone, probably that the slides alone would be hard to follow without the demo.]

### Questions about assignment 1

[Q] [00:04:05] A student asks in the chat whether the presenter can guide them on the machine learning assignment. (The question itself is not in the transcript; this is inferred from the answer.)

[A] The presenter says she cannot guide the class on the assignment itself; they should follow the way the lecturer has set it. The assignment question may be in a different format, but in the end it comes down to implementing what has been taught. If time permits, she will look at how to approach the assignment towards the end of the session, so there is no need to worry.

[Q] [00:04:05] A student says in the chat that the class has not seen any examples of implementation, and asks whether that is what the assignment is about.

[A] The presenter says the assignment is not on data the class has already seen. It is like test data: the work has to be done for unseen data, [00:05:07] not for the training data that has already been seen.

[Q] [00:05:07] A student asks in the chat what kind of lab is provided. (Inferred from the answer.)

[A] The presenter does not know what other courses use, but this course has a virtual lab. Code and data files have to be uploaded to it, through the browser and mail. She says she will show how.

### The virtual lab

[00:06:00] If the lab is left idle for about 15 minutes, it asks for the password again.

[00:07:15] She shares the whole screen, since she has three files to show along with the spreadsheet of data. To reach the lab, first go to the dashboard of the virtual lab portal [unclear: the portal's name; the captions give what sounds like a person's name]. Under My Courses it lists the courses that have a lab. Select the course to use the lab for, then go to Launch.

[00:08:18] Clicking Launch VM Lab takes two to three minutes for the system to start the lab and connect to it. Inside the lab there are Jupyter Notebook, Visual Studio Code [heard: Visual Studio Port] and PyCharm, and any of them can be used. Jupyter Notebook is the easiest to work with. Double click it to open it, and it opens at the home folder. In the home folder there is a folder called workspace.

[00:09:22] Each course lab has this workspace folder [heard: post lab, for course lab]. All files must be saved only in workspace. She has saved her files there in folders for webinar 1 and webinar 2. A file saved anywhere other than workspace is not kept: when the lab is closed, everything outside workspace is wiped, because that storage is volatile [heard: water saved, banished, wallet].

[00:10:27] So anything for the assignment, or anything else to implement, must be done and saved in workspace before logging out of the lab. To bring files into the lab, open the Firefox browser inside the lab, go to Gmail, mail the files to yourself from outside, and download them inside the lab. She asks people not to call her or interrupt by voice, since many are still waiting in the lobby.

[00:11:29] to [00:14:10] Screen sharing trouble: the class could not see her screen for a while. [00:13:09] Once it is visible, she shows the lab page again: it shows the lab session that is running and how many hours of lab time she has used. From the dashboard, My Courses shows the courses and labs assigned to her. Click Launch Lab when ready; she has already launched hers. [00:14:10] Once the lab has launched, it opens the page she is showing.

### Interruptions, and the lab steps repeated

[00:14:59] The presenter asks what is unclear. Students tell her she is reading old chat messages, and that those questions are already settled. She asks whether everything is clear so far, and students say yes.

[Q] [00:15:16] A student asks whether she can demonstrate the lab.

[A] She goes on to repeat the lab steps (below, at 00:16:24).

[Q] [00:15:21] A student says the earlier explanation was not audible and asks her to repeat it. Asked which part, the student says the part about the virtual lab portal.

[A] [00:15:41] The presenter agrees to repeat it, and asks the class not to keep sending earlier messages again, because if everyone speaks there will be no time to teach.

[Q] [00:16:06] A student asks the organisers to mute everybody.

[A] [00:16:08] The presenter says that is why people are being muted: so there is no disturbance for the class or for her.

[Q] [00:16:18] A student asks her to start the course content now and not spend more time on logging in to the lab.

[A] [00:16:24] She agrees, and repeats the lab steps in one minute for the student who asked. Go to the virtual lab portal link and pick the course; click Launch Lab, which takes two to three minutes; then click Jupyter Notebook and go to the home folder. Save files only in the workspace folder there, otherwise everything vanishes when you leave the lab. Save there and run the programs from there. Her own files are already saved there. She says she will start with simple linear regression, and since the class knows linear regression, she will not go into all of it.

### Linear regression (W slides 9 and 10)

[00:17:28] Linear regression shows the relationship between an independent variable and a dependent variable. The equation is Y = aX + b [heard: "Y is equal to x + b"], where Y is the dependent (target) variable, X the independent (predictor) variable, and a and b are the coefficients (W slide 9). The picture on W slide 10 shows how the model behaves as the independent variable changes: salary on the y axis against years of experience on the x axis, with a straight line through the points. She says the class has seen all this in the contact sessions and she will not repeat it.

### Simple linear regression in Python: the problem (W slide 12)

[00:17:28] The demo will be simple linear regression in Python, on a data set of salary and experience. Salary is the dependent variable and experience is the independent variable, so salary changes with experience. (She said it the other way round, "based on the salary, the experience is going to change", but the slide and the variables make it clear salary depends on experience.) The goals are to find whether the two variables are correlated, to find the best fit line, and to see how the dependent variable changes when the independent variable changes.

### Steps for simple linear regression (W slide 13)

[00:18:32] The steps are:

1. Data pre-processing.
2. Fit the simple linear regression model to the training set.
3. Predict the test set results.
4. Visualise the training set results.
5. Visualise the test set results.

### Multiple linear regression (W slides 14 and 15)

[00:18:32] Multiple linear regression differs from simple linear regression in taking more than one predictor variable to predict the response variable. There is more than one independent feature, and so more than one coefficient:

Y = b0 + b1 x1 + b2 x2 + b3 x3 + ... + bn xn

where Y is the response variable, b0, b1, ..., bn are the coefficients of the model, and x1, x2, ..., xn are the independent (feature) variables (W slide 14). Multiple linear regression assumes little or no multicollinearity [heard: multi-linearity], that is, little correlation between the independent variables in the data. She stresses that this is the point to understand.

[00:18:32] It will be implemented on a list of companies (W slide 15): how much each spends on R&D, on administration and on marketing, its state, and its profit. These are the contents of the data set. (The slide adds that there are 50 start-up companies, that profit is the dependent variable and the other four are independent variables, and that the goal is to find which factor affects profit most.)

(The part ends here, at the end of the presenter's turn at 00:18:32, as she finishes describing the companies data set.)

---

## Part 2 of 5 (00:19:33 to 00:42:06)

This part finishes the slides and starts the first notebook. The presenter (the speaker labelled "Instructor" in the captions, who leads the webinar) completes multiple linear regression and its evaluation metrics (W slides 15 and 16), then covers polynomial regression: why it is needed, its equation, the bluffing detector problem and its steps (W slides 19 to 24), and names the two regularization techniques (W slide 25). After answering some chat questions and logging in to the lab machine, the presenter walks through `Simple_Linear_Regression - SV.ipynb` cell by cell: libraries, the salary data, the train and test split, fitting the model, R squared, slope and intercept, predictions, plots, the prediction for 7 years of experience, the performance measures, and the start of the gradient descent cell. The questions in the chat are not read out; only the presenter's answers are heard. The password typing is left out.

### Multiple linear regression: the goal and the evaluation metrics (W slides 15 and 16)

[00:19:33] (Continuing the 50 start-up companies data set, W slide 15.) The goal is to determine the maximum profit from all the other variables. So profit is the dependent variable, and all the other variables (R&D spend, administration spend, marketing spend, state) are independent. This gives the multiple linear regression [heard: multiple linear rectorial] form.

[00:19:33] The model is evaluated (W slide 16) with the mean squared error, the mean absolute error [heard: mean absolute square error], R squared, and the root mean squared error. These are the evaluation metrics.

### Polynomial regression: what it is and why it is needed (W slides 19 to 21)

[00:19:33] Polynomial regression again shows a relationship, as linear regression already did. The presenter asks what the difference is, and says the class will have studied some examples. Sometimes there are many independent variables.

[00:20:35] The presenter's example: a student's marks may depend on many factors, not only the number of hours studied, but also attendance and the score in the previous test. To check all those factors and work out how many marks the student will score based on them, the presenter says, can be done with polynomial regression, with the equation on the slide (W slide 19):

$$y = b_0 + b_1 x_1 + b_2 x_1^2 + b_3 x_1^3 + \dots + b_n x_1^n$$

(Note: an example with several different factors, such as hours, attendance and previous score, is multiple linear regression. Polynomial regression, as the slide's equation shows, uses powers of one variable $x_1$. The slide also writes $b_2$ twice where the third term should be $b_3$.)

[00:20:35] Why polynomial regression is needed (W slide 20): the data set used for polynomial regression is not linear; it is nonlinear. A simple linear model fitted to it does not give the expected output. Because of that, the loss function increases, the error rate increases, and the accuracy decreases. These are the main reasons a simple linear regression cannot be used for this kind of data set.

[00:21:36] The presenter says the data set will be shown soon, and gives a glance first (W slide 21). The data points lie in a nonlinear fashion. In a simple linear model the fit is a straight line, $y = b_0 + b_1 x$; when this nonlinear data set is fitted with it, the points do not fit the line. That is why a curved line is used, the polynomial model, $y = b_0 + b_1 x_1 + b_2 x_1^2$ on the slide. So if the data set is arranged in a nonlinear way, polynomial regression is used instead of simple linear regression [heard: reproduction].

### The polynomial equation, the bluffing detector and the steps (W slides 22 to 24)

[00:21:36] The presenter shows the equations (W slide 22) and asks the class to go through them, without explaining them further.

[00:21:36] The problem statement (W slide 23): a candidate is applying for a position through an HR company. [00:22:40] The candidate says his previous salary was 160K, and HR has to check whether this is true or a bluff. To identify a bluff, the model uses the salaries of top company positions and the position levels, which have a nonlinear relationship in the data set. Based on the model, HR checks whether there is any bluff [heard: blast], and then decides whether to hire the candidate. This is the problem statement for polynomial regression.

[00:22:40] The steps (W slide 24): for polynomial regression too, the data must first be pre-processed. Whatever the type of regression, pre-processing comes first, then model building. The presenter points out a surprise: for polynomial regression a linear regression model is also built. The only difference is in the polynomial features, where the degree of [00:23:42] the features is increased. So polynomial regression is implemented using the linear regression function. The results of the two models are visualized, and then the output is predicted.

### Regularization (W slide 25)

[00:23:42] Next comes regularization, which the slide calls an unavoidable and important step. Regularization is used to prevent overfitting: the model should not overfit, and that is the main reason for regularization techniques. There are two: ridge regression and lasso regression [heard: Lazo], called L2 and L1 regularization. The presenter says the difference between ridge and lasso will be explained in the demo.

[Instructor asks] [00:24:45] Is the explanation part complete? Is there any doubt before proceeding?

### Questions from the chat

[Q] [00:25:02] A student asks in the chat (not read out; inferred from the answer) how linear and polynomial forms differ.

[A] [00:25:02] Linear means the form $Y = aX + b$. Polynomial means the number of features increases, for example $aX + bX^2 + cX^3$, and so on.

[Q] [00:25:02] A student asks in the chat (inferred from the answer) whether a Python package must be downloaded.

[A] [00:25:02] No package needs to be downloaded. Everything is already in the lab environment; the class only has to put the code there and run it. The presenter says the data set will be shown and explained. [unclear: "Tube or aspire", then a request to someone, possibly an organiser, to show something on screen]

[00:26:06] The presenter says that answering every chat question leaves time only for the chat. Two members (organisers) were supposed to join and help in the chat section but have not. The presenter will return to the chat queries after the implementation, and asks the class to be patient.

[00:26:06] Logistics: the lab machine asks for a password, and the presenter mentions 15 minutes left [unclear: possibly a session timer on the lab machine].

### Simple linear regression notebook: installing and importing (`Simple_Linear_Regression - SV.ipynb`)

[00:27:27] The presenter has already run the code, but will run it side by side for the class's understanding. The first line installs the package:

```python
!pip install scikit-learn
```

[on screen: this install cell; it is not in the shared copy of the notebook] The exclamation mark means the line is a command line command, run from the notebook cell as if in a shell. It installs scikit-learn [heard: Skykit hyphen learn]. This should be the first line of any model implementation, because most ML model implementations are done with [00:28:30] scikit-learn.

[00:28:30] The next cell, `#Import all the necessary libraries`, imports the main libraries: NumPy, pandas and matplotlib.

```python
import numpy as np
import matplotlib.pyplot as mtp
import pandas as pd

%matplotlib inline
```

NumPy is used for numerical and statistical calculations. Matplotlib is used for drawing: visualizing with graphs, scatter plots, bar graphs, histograms, whatever is needed. Pandas is used for the computations on the data. The line `%matplotlib inline` makes the plots appear directly in the notebook, wherever they are needed.

[00:29:34] So the first step is installing the packages, and the second is importing the modules: NumPy, pandas and matplotlib.

### The salary data set

[00:29:34] The data set is `Salary_year.csv`. The presenter has opened it beforehand to save time. It has only two variables: salary and years of experience. One is dependent and the other independent. (The presenter first says it the wrong way round, then settles it: salary is the dependent variable and years of experience the independent one, as on W slide 12.) With only two columns, one dependent and one independent, the data set is clearly for linear [00:30:39] regression. The equation to keep in mind is $y = b_0 + b_1 x$: a straight line.

### Reading the data and visualizing it

[00:30:39] The data is imported with `read_csv` [heard: read under score CSP], in the cell `#Import the dataset`:

```python
data_set = pd.read_csv('Salary_year.csv')
data_set.head(2)
```

`head(2)` shows the first two rows, to check that everything is fine. The presenter mentions `head` and `tail` and suggests the class explore the other functions available later.

[00:30:39] The next cell copies all the columns except the last [00:31:39] into X, and the last column into y, as values:

```python
x = data_set.iloc[:, :-1].values  # all columns except the last
y = data_set.iloc[:, 1].values    # the last column only
```

[00:31:39] The cell `# Visualize the dataset` plots the data with matplotlib. `scatter` draws a scatter plot; `title` gives it the title, salary versus experience; `xlabel` labels the horizontal axis and `ylabel` the vertical axis.

```python
mtp.scatter(x, y, color='blue')
mtp.title('Salary VS Experience (Observations)')
mtp.xlabel('Year of Experience')
mtp.ylabel('Salary')
mtp.show()
```

The presenter stresses this plot is only for observation, to see the data, and nothing else.

### Splitting into training and test sets

[00:32:43] The cell `# Splitting the dataset into training and test set` imports another function, `train_test_split` [heard: test and train split]:

```python
from sklearn.model_selection import train_test_split
x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=1/3, random_state=0)
```

There are variables for training and testing, for both X and y: `x_train` and `y_train` are the training data, `x_test` and `y_test` the test data. The whole data set is not used for training. The presenter first says 80 percent is used for training, then reads the notebook: here the test size is one third. So one third of the data, the unseen data, is used for testing and the rest for training. There are 30 observations in total, so 20 are used for training and 10 for testing. (At 00:33:46 the presenter says "training" for the 10; the notebook comment says testing.)

[Instructor asks] [00:33:46] The split uses `random_state = 0`. What does random state mean? Has anyone heard of it?

[Class] [00:33:46] A student answers in the chat that each time it takes different values, so the same values are not repeated, and that it is the random seed. The presenter agrees: random seed, correct.

[00:34:51] The presenter explains it as selecting the data randomly: with 20 rows, the split should not pick the same data again and again for training. (The notebook's comment says `random_state` is the seed for the random number generator. Fixing it, here to 0, makes the split come out the same each time the cell is run.)

### Fitting the simple linear regression model

[00:34:51] With the packages and modules ready, the next cell, `#Fitting the Simple Linear Regression model to the training dataset`, calls the linear regression model. First the class is imported from the package `sklearn.linear_model`. [00:35:53] Then the model is created as an instance:

```python
from sklearn.linear_model import LinearRegression
model = LinearRegression()
model.fit(x_train, y_train)
```

If this line succeeds, the output shows `LinearRegression()`, which means the linear regression model has been created. Then the model is trained with the `fit` function, passing the X and y training sets initialized earlier: X is the years of experience and y is the salary.

### R squared, slope and intercept

[00:35:53] The next cell, `#r-square value`, finds R squared:

```python
r_sq = model.score(x_train, y_train)
print(f"coefficient of determination : {r_sq}")
```

The presenter asks whether R squared needs explaining, then explains it as the variation in y, here [00:36:54] the salary, with respect to the model: based on the linear regression, how much of the variation in y the model accounts for. The output prints the coefficient of determination, 0.89 (on screen: 0.8963).

[00:36:54] The next cell prints the slope and the intercept:

```python
print('Slope(Coefficient):', model.coef_)
print('Intercept:', model.intercept_)
```

The intercept is like a constant. The slope is the coefficient, found when the model was fitted. These are printed to check that they are in line with the data. (On screen, from the notebook output: slope 5994.32, intercept 34636.73, so the fitted line is Salary = 34636.73 + 5994.32 × Experience.)

### Predicting and visualizing the training and test results

[00:36:54] Then the training [00:37:59] and test set results are predicted with the same function, `predict`, once for the training data and once for the test data:

```python
x_pred = model.predict(x_train)
y_pred = model.predict(x_test)
```

[00:37:59] The training results are visualized with matplotlib again (cell `#Visualize the fitted regression line`): `scatter` draws the training points, and the title, X label and Y label are given.

```python
mtp.scatter(x_train, y_train, color="green")
mtp.plot(x_train, x_pred, color="red")
mtp.title("Salary vs Experience (Training Dataset)")
```

In the training result plot the points are fairly well [00:39:01] aligned with the straight line.

[00:39:01] The next cell, `#visualizing the Test set results`, plots the test points against the same line. The test result is almost fine too: only one or two points show some difference from the line.

### Predicting the salary for 7 years of experience

[00:39:01] The cell `#Making Predictions` predicts the salary for 7 years of experience. The value 7 is a scalar, one-dimensional, so it is converted into a two-dimensional array; [00:40:04] that is why it is reshaped.

```python
x = np.atleast_1d(7).reshape(-1, 1)
y_pred_ = model.predict(x)
print('For x= 7 yrs of experience, predicted salary = ', y_pred_)
```

Reshaping to one value gives one dimension only, but `reshape(-1, 1)` gives a two-dimensional shape. The reshaped X value is then passed to `predict` to get the predicted salary. (On screen: for 7 years of experience, the predicted salary is 76596.96.)

[00:40:04] Next, the cells `y_test` and `y_pred` show the test set salaries next to the predicted salaries. Typing a variable name on its own in a cell prints its value. (On screen: the test salaries begin 39751, 86000, 57081, and the predictions begin 42429.34, 85588.43, 59213.43.)

### Performance measures

[00:40:04] Coming to the evaluation metrics (cell `#Performance measures`): there are the mean squared [00:41:05] error, the mean absolute error, the root mean squared error and others. The most important ones considered here are the mean squared error and the R2 score.

```python
from sklearn.metrics import mean_squared_error, r2_score
print("Mean squared error = %.2f" % mean_squared_error(y_test, y_pred))
print('Variance score = %.2f' % r2_score(y_test, y_pred))
```

The cell prints these, and the variance score, and the values appear below it. (On screen: mean squared error = 4827816.09, variance score = 0.98.)

### Gradient descent (begins)

[00:41:05] Next is the cell `# Visualizing Gradient Descent for Simple Linear Regression on Salary Dataset`. If there is error in the cost of the values the model has predicted, gradient descent is used to reduce that error. Gradient descent is an optimization technique.

[Instructor asks] [00:42:06] What is gradient descent used for: to reduce the error in predicting on the training data or the test data?

The part ends here, with the question to the class unanswered; the next part opens with the class's reply.

---

## Part 3 of 5 (00:42:29 to 00:59:19)

This part is all notebook work; no slide is on screen. The presenter finishes the simple linear regression notebook with its last cell, which runs gradient descent on the salary data, explains each line of it, and reads the two plots it draws. She then opens the multiple linear regression notebook on the 50 companies data (the dataset described on W slide 15): loading the data, separating the independent and dependent variables, one-hot encoding the State column with a column transformer, splitting, fitting, and the statsmodels OLS cell. Midway she explains one-hot encoding a second time, because the class says it has not studied it. The part opens just after the class answers her question from the end of part 2, and ends as her screen locks.

### Gradient descent on the salary data (Simple_Linear_Regression - SV.ipynb)

[Class] [00:42:29] The part opens on the class's reply (not in the captions) to the question the presenter put at the end of part 2, about what gradient descent is used for. She says the answer is correct: gradient descent is an optimization technique.

[00:42:29] Gradient descent works iteratively. The parameters are updated again and again, for N iterations, on the training data, and each update reduces the error. She has already run the cell and now walks through it: the cell that starts `# Visualizing Gradient Descent for Simple Linear Regression on Salary Dataset`, the last code cell of the notebook. It takes the data set of years of experience and salary as X and y. Then it normalizes X. Only once the feature is normalized is it given to gradient descent; the notebook's comment says this is for better gradient descent performance.

[00:43:30] To normalize, the cell finds the mean and the standard deviation of X and applies the formula the class knows, x minus mu over sigma [heard: signal]:

$$x_{\text{norm}} = \frac{x - \mu}{\sigma}$$

To the normalized values it adds the intercept term (a column of ones). Then it sets the constants for gradient descent: a learning rate of 0.01 [heard: point 0 when] and 1000 iterations. It takes m as the length of y, the salary values in the data set. It initializes theta 0 and theta 1 to zero.

```python
X_mean = np.mean(X)
X_std = np.std(X)
X_norm = (X - X_mean) / X_std
X_b = np.c_[np.ones(len(X_norm)), X_norm]   # add the intercept term
learning_rate = 0.01
n_iterations = 1000
m = len(y)
theta = np.zeros(2)   # theta 0 and theta 1 start at zero
cost_history = []
```

[00:44:32] At the start there is no cost history, so the list is empty. The regression line is stored at chosen iterations so that it can be drawn: 0, 10, 50, 100, 500 and 1000. The updates run in a loop, because all these iterations have to be done. In the loop is the gradient descent formula. She first says 1 over m, then corrects herself to 2 over m: the gradient is 2 over m times X_b transpose, times X_b theta minus y [heard: theta minus 1]. X_b theta calculates the predicted values for the whole training set.

[00:45:35] From these predictions the actual values are subtracted, the result is multiplied by the transpose of X_b, and that is scaled by 2 over m. This gives the gradient. The gradient is multiplied by the learning rate (she calls it lambda) and put into the update formula, theta new equals theta old minus the learning rate times the gradient of J of theta:

$$\nabla J(\theta) = \frac{2}{m} X_b^{T} (X_b \theta - y)$$

$$\theta_{\text{new}} = \theta_{\text{old}} - \lambda \, \nabla J(\theta)$$

With the new theta, the cell finds the mean of the squared errors, the cost [heard: means coherent], from X_b theta minus y, squared.

[00:46:37] This is the formula the class knows, 1 over m times the sum from 1 to m:

$$J(\theta) = \frac{1}{m} \sum_{i=1}^{m} \left( \hat{y}_i - y_i \right)^2$$

The cost is appended to the history, which started empty, and this repeats in every iteration. At each of the chosen iterations a copy of theta is kept, and those are plotted.

```python
for iteration in range(n_iterations + 1):
    gradients = 2/m * X_b.T.dot(X_b.dot(theta) - y)
    theta -= learning_rate * gradients
    cost = np.mean((X_b.dot(theta) - y) ** 2)
    cost_history.append(cost)
    if iteration in iterations_to_plot:
        theta_history[iteration] = theta.copy()
```

For the plot the cell uses the seaborn style, `seaborn-v0_8` [heard: Seaborn version 8.8], a figure of size 10 by 6, a scatter plot of the data, and `np.linspace` [heard: line space] from the minimum to the maximum of X with 100 points. Those points are normalized the same way, and each stored line is drawn over them.

[00:47:38] She reads the first plot [on screen: the cell's output, "Gradient Descent Progression for Linear Regression", the data points with one line per stored iteration in a different colour]. It shows how gradient descent progresses for the linear model. At iteration 0 the line starts in one place; at iterations 10, 50 [heard: 15], 100, 500 and 1000, shown in the colours of the legend, it moves step by step toward the data, and the error falls until it settles at a point. The second plot [on screen: "Cost Function Decrease Over Iterations", cost (MSE) against iteration] shows the cost function decreasing as a curve: the mean squared error [heard: MSC] falls as the number of iterations grows.

[00:48:38] This is over a fixed number of iterations. That completes simple linear regression.

[Q] [00:48:38] A student's question is not in the captions (it was probably in the chat). From the answer it seems to be whether the formula has to be applied by hand.

[A] [00:48:38] [unclear: the presenter answers "no" and then says the formula is applied; the words are broken.] She asks whether the class is clear and says that, as time is short, they must move on to multiple linear regression.

[Q] [00:49:31] Again the question is not in the captions; from the answer, a student asks where in the code the iterations to plot are set.

[A] [00:49:31] Only the for loop does the work. The number of iterations is set at the top, and the list of iterations to plot is given separately: it starts at zero and goes 10, 50, 100, 500 and 1000. That is what the code does, and the output shows it. She says any further doubts [heard: data] will be taken at the end.

### Multiple linear regression: the 50 companies data (Multiple_Linear_Regression.ipynb)

[00:49:31] For multiple linear regression the notebook uses the list of 50 companies, which she has as a spreadsheet and has already described (W slide 15). The columns are the amounts spent in each department (R&D, administration, marketing), the state,

[00:50:33] and the profit obtained. Profit depends on all the other variables. So instead of one independent variable and one dependent variable, there are several independent variables and one dependent variable: this is multiple linear regression. As usual the libraries are imported, and the first rows of the data are shown (`data_set.head(4)`). Then the independent and dependent variables are extracted: X takes every column but the last, and y takes the column at index 4, the profit.

```python
data_set = pd.read_csv('50_CompList.csv')
data_set.head(4)
x = data_set.iloc[:, :-1].values
y = data_set.iloc[:, 4].values
```

### One-hot encoding and the column transformer

[00:51:36] Next X is transformed with a column transformer and a one-hot encoder (the cell that starts `from sklearn.compose import ColumnTransformer`). She assumes the class knows the one-hot encoder: whichever value is of interest in the matrix is marked as one, and all the other values are marked as zero. That is what the one-hot [heard: one part] encoder does. The package is imported, and then the data is transformed.

[00:52:23] Because there are several variables, the column transformer is used to carry this out, and then the model is fitted.

```python
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
ct = ColumnTransformer(transformers=[('encoder', OneHotEncoder(), [3])], remainder='passthrough')
x = np.array(ct.fit_transform(x))
```

(In the notebook the encoder is applied to column index 3, State; the other columns pass through unchanged. The next cell, `x = x[:, 1:]`, drops one of the new state columns, with the comment "avoiding the dummy variable trap". The presenter does not mention that cell in this part.)

[00:53:42] Something goes wrong on her screen and she sorts it out (a short pause, left out).

### Split, fit, coefficients (Multiple_Linear_Regression.ipynb)

[00:54:06] The data set is split into training and test sets (the cell that starts `# Splitting the dataset into training and test set.`, with a test size of 0.2). Then the model is ready. The same function as in simple linear regression is used for multiple linear regression: `LinearRegression` is trained on X and y, and the cells print the coefficients and then the intercept.

### OLS with statsmodels

[Instructor asks] [00:54:52] Here the notebook uses OLS (the cells from `#Advanced Linear Regression With statsmodels` to `model = sm.OLS(y_train, x)`). What is OLS used for? Can anyone say?

[00:54:52] No one answers, and she explains. Ordinary least squares is the method linear regression uses to estimate the regression coefficients. Its main aim is to minimize the sum of the squared residuals [heard: residues]. A residual is an error: when the model is trained on the observations, some error can remain between the actual and the predicted value, and that is called a residual.

```python
import statsmodels.api as sm
x = sm.add_constant(x_train)
model = sm.OLS(y_train, x)
results = model.fit()
print(results.summary())
```

### One-hot encoding explained again

[Class] [00:54:52] The class says (in the chat, it seems) that it has not studied the one-hot encoder.

[00:55:54] She gives a short note. Take a one-dimensional matrix. Suppose only one particular value should be enabled for an operation and the rest should not. The one-hot encoder puts a one for that value, and the other values are disabled with zeros. It is a pre-processing tool.

[00:57:00] Her first example: a column holds values such as king, queen, man and woman, and only queen is of interest. The other values in that column should not be enabled for the operation. So the target value is marked as one and the rest as zero. A second small example: if only the mark of one particular student is of interest, then each time the calculation runs it should take that student's mark and not consider the other marks.

[00:58:01] So internally that value is represented as one and the others as zero.

(For the reader: in the notebook's case, one-hot encoding turns the State column into one column per state. A company has 1 in the column of its own state and 0 in the others, so the text values become numbers the regression can use.)

[Q] [00:58:01] The question is not in the captions; from the answer, a student asks why one-hot encoding is used here but was not used in simple linear regression.

[A] [00:58:01] Because this is multiple linear regression. With many columns, at a given time one may be interested in only one of them, so the column of interest is enabled as one and the rest as zero. That is the reason the one-hot encoder is used here.

[Q] [00:58:01] A student suggests (again not in the captions) that it is done just to clean the data.

[A] [00:58:01] She says no, it is not just to clean the data; it is because this is multiple linear regression, as above. When the column transformer is imported, the one-hot encoding is done first, and then the column transformation.

[00:59:05] She asks whether that is clear and goes on. [00:59:19] Her screen locks if she leaves it idle for about 15 minutes, and she pauses to unlock it. (The part ends here; part 4 opens as she unlocks the screen and returns to OLS.)

---

## Part 4 of 5 (00:59:50 to 01:21:40)

This part is spent in the notebooks. The presenter finishes the multiple linear regression notebook with the statsmodels OLS summary, then runs the whole polynomial regression notebook (`Linear_Polynomial.ipynb`) on the bluff detection case study (W slides 23 and 24): a plain linear fit, a degree 4 polynomial fit, the two plots, the two predictions for level 6.5, and Lasso and Ridge regularization (the topic of W slide 25). Along the way she explains how to choose the degree, overfitting and underfitting, and what the regularization parameter does. Questions from the chat and from students cover sharing the notebooks, the limit on the degree, lambda or alpha, when to use Lasso or Ridge, the overall steps of a regression task, the assignment deadline against the next webinar, and how to save files in the lab virtual machine. The screen lock at the start is left out.

### The OLS summary in statsmodels (`Multiple_Linear_Regression.ipynb`)

[00:59:50] The presenter says she has no time to do everything in the slides, so she has switched back to the lab and will move on to polynomial regression shortly. First she finishes the multiple linear regression notebook. Ordinary least squares (OLS) is the method used to estimate the regression coefficients. It shows how far the sum of the squared residuals is minimised, using the formula

$$\sum_{i=1}^{N} (y_i - \hat{y}_i)^2$$

[01:00:51] The library [unclear: "is wireless", most likely statsmodels] has already been imported (cell `import numpy as np` / `import statsmodels.api as sm`). Using the OLS model from statsmodels, the notebook uses this mathematical method to optimise the coefficients. (She first said "convert" and corrected herself to "optimise".) The cells she runs:

```python
x = sm.add_constant(x_train)
x = np.array(x, dtype=float)
model = sm.OLS(y_train, x)
results = model.fit()
print(results.summary())
```

The output is the OLS regression results table. It names the dependent variable, the model and method, the number of observations and the time, the log-likelihood, R squared and the other measures. Under the table are two notes. The first says the standard errors assume that the covariance matrix of the errors is correctly specified [heard: "for the standard is the code is correctly specified"]. [01:01:51] The second says the condition number is very large, which means the features may be strongly multicollinear, or there are other numerical problems. (In the notebook's saved output the condition number is 1.48e+06.) That completes multiple linear regression.

### The bluff detection case study (`Linear_Polynomial.ipynb`, W slide 23)

[01:01:51] The presenter moves to linear polynomial regression and starts with the first cell, which imports the libraries and the data set (`data_set= pd.read_csv('Positions_Salary.csv')`). This is the case she described earlier: an HR company is going to recruit a candidate. The data set gives the positions in the candidate's previous company, the level of each position and its salary. Polynomial regression is used to detect whether the candidate is bluffing about his previous salary. (W slide 23 states the claim as 160K per annum, and the data set has ten positions, levels 1 to 10, with salaries from 45,000 for a Business Analyst up to 1,000,000 for the CEO.)

The first cell takes the level as x and the salary as y:

```python
x= data_set.iloc[:, 1:2].values
y= data_set.iloc[:, 2].values
```

### A plain linear fit first

[01:02:51] The imports are familiar by now, so she goes straight on. She displays [unclear: "MC", most likely y, the cell that only shows `y`] and then fits a linear regression (cell `#Fitting the Linear Regression to the dataset`).

```python
from sklearn.linear_model import LinearRegression
lin_regs= LinearRegression()
lin_regs.fit(x,y)
```

She stresses that even for polynomial linear regression only the linear regression model is used. What changes is the number of features: the features are transformed into polynomial features before the model is fitted [unclear: "based on that, two features only, it is going to chip"]. That is why the linear model is used: there is no separate polynomial regression function.

[01:03:54] A practical tip: if running any of this code gives a problem with NumPy, upgrade the package with the command she shows [on screen: an upgrade command, not in the shared notebook; she says scikit-learn will already be installed but should be upgraded so it is the latest version and compatible]. Then import the linear regression class, call it, and train the model with `fit` on x and y. The output `LinearRegression()` means the model is working. The next cell prints the coefficient and the intercept (cell `print(lin_regs.coef_)`). (The saved output shows a slope of about 80,878.79 and an intercept of about -195,333.33.)

### Polynomial features of degree 4

[01:03:54] Now comes the polynomial regression. The pre-processing step transforms the features into polynomial features with degree 4 (cell `#Fitting the Polynomial regression to the dataset`). Degree 4 means the features x, x^2, x^3 and x^4.

```python
from sklearn.preprocessing import PolynomialFeatures
poly_regs= PolynomialFeatures(degree=4)
x_poly= poly_regs.fit_transform(x)
lin_reg_2 =LinearRegression()
lin_reg_2.fit(x_poly, y)
```

[01:04:56] Raising the degree again and again does not simply make the model better and more flexible. If the degree is too high, the model overfits. If the degree is too low, it underfits. Neither is wanted. For a quadratic curve the model is b_1 x + b_2 x^2; for a cubic, add b_3 x^3; and so on (the general form is on W slides 19 and 22: y = b_0 + b_1 x + b_2 x^2 + ... + b_n x^n). Here the degree is 4, so the terms go up to x^4. The `fit_transform` line is the important line for polynomial regression. Once the transformation has been done, the linear regression model is trained on the transformed features, and the next cell displays the coefficients of the polynomial model (cell `print(lin_reg_2.coef_)`).

### Plotting the two fits (W slide 24)

[01:04:56] The results can then be seen on a scatter plot (cells `#Visulaizing the result for Linear Regression model` and `#Visulaizing the result for Polynomial Regression`). [01:06:01] As she explained before, as the position level rises the salary rises too, but the relationship is not linear: the polynomial model gives a curved graph. From it one can easily see how the salary changes with the level. This is how the HR person finds out whether the candidate is bluffing, and picks a candidate for the position.

### Predicting for level 6.5

[01:06:01] Then the predicted values (cells `lin_pred = lin_regs.predict([[6.5]])` and `poly_pred = lin_reg_2.predict(poly_regs.fit_transform([[6.5]]))`). For the polynomial model the input is transformed in the same way before predicting. [01:07:02] The two cells show the difference between linear regression and polynomial linear regression: one prediction is from the polynomial model and the other from the linear model, and the values are clearly different. (She does not read the numbers out. The saved outputs are about 330,378.79 for the linear model and about 158,862.45 for the polynomial model, close to the 160K the candidate claims.)

### Why regularize, and Lasso and Ridge (W slide 25)

[01:07:02] Next the notebook applies regularization (cell `# Applying regularization`). The reason: as the degree increases there is a chance of overfitting, and to reduce overfitting in linear regression one uses regularization techniques. For that, Lasso and Ridge are imported.

[Instructor asks] [01:07:02] Has the class studied regularization techniques earlier?

[Class] [01:07:02] From the replies, they have not. She says it will be covered in the course, so there is no need to worry. [01:08:07] She will only say what it is, because polynomial regression is not covered in the class either.

[Q] [01:08:07] A student (in the chat) asks whether the notebooks will be shared.

[A] [01:08:07] Yes: she will share them today itself, in Teams and on the portal, so the class can run them and see.

[Q] [01:08:07] A student asks for a flowchart of the code [unclear: she says she could not understand what was said].

[A] [01:08:07] She repeats that she will share everything today in Teams and on the portal, so the class can run it and get a glimpse.

### How to choose the degree

[Q] [01:09:09] A student asks what the limit on the degree is. She asks others with questions to wait.

[A] [01:09:09] If the degree is 10 instead of 2, the model is more flexible and will fit almost any complex pattern. That is not the problem. The problem is that it brings noise from the training data into the model, and the model overfits. That is the main reason not to keep raising the degree. How to choose the best degree depends on the features, the data set and so on. Here 4 was chosen only as an example.

(Logistics: she mentions there is a contact session tomorrow, Saturday.)

[Q] [01:10:13] A student comments (in the chat) that a degree 2 polynomial regression with its weights takes the form of a quadratic equation.

[A] [01:10:13] She agrees, and repeats her point: do not think degree 4 is always best. It was chosen because of the features in this data set. A student remarks that it is chosen by trial and error, and she agrees. A degree of 10 will be flexible and fit the pattern, but it will bring in noise, and that is what has to be understood. Always try increasing the degree and see which fits better: [01:11:14] when the scatter plot is drawn, the difference shows, and the curve should fit properly, as it does here.

### What Ridge and Lasso add to the cost

[01:11:14] Either Lasso or Ridge regression can be applied. Ridge regression is L2 regularization [heard: "L2 regression"]. It adds a penalty to the model's loss function. If there are many large coefficients without need, the model overfits. To reduce the overfitting, a penalty is added to the cost function, which is the sum of the squared errors, and so the error from overfitting is reduced. Ridge adds the squares of the regression coefficients to the sum of the squared errors ([01:14:24], below).

[01:12:17] The penalty is controlled by a regularization parameter. She first says alpha, then lambda (scikit-learn calls it `alpha`):

- If lambda is 0, there is no regularization.
- A small lambda gives a small penalty to the model being trained.
- A moderate lambda gives greater shrinkage of the coefficients.
- A very large lambda can make the coefficients very, very small, and the model then underfits the data.

This will be taught in class, so there is no need to worry. For now it is enough to know that regularization is used to prevent overfitting in linear regression. There are two techniques, Lasso and Ridge, and in the notebook alpha is 0.1 for both.

```python
from sklearn.linear_model import Lasso, Ridge

lasso_reg = Lasso(alpha=0.1)
lasso_reg.fit(x_poly, y)
lasso_pred = lasso_reg.predict(poly_regs.fit_transform([[6.5]]))

ridge_reg = Ridge(alpha=0.1)
ridge_reg.fit(x_poly, y)
ridge_pred = ridge_reg.predict(poly_regs.fit_transform([[6.5]]))
```

The models are fitted on the polynomial features and predict for level 6.5. [01:13:22] For Lasso, the predicted salary for level 6.5 is 136,029 dollars (the notebook note says about $136,029.30). For Ridge, the same position gives about 149 thousand (the note says about $149,764.35). What this means: Lasso tends to perform feature selection by forcing some coefficients [to be exactly zero, as the notebook note completes it], while Ridge shrinks the coefficients towards zero. The details will come in the contact sessions.

[01:13:22] Lasso stands for least absolute shrinkage and selection operator. It adds the absolute value of each coefficient to the existing sum of squared errors. [01:14:24] Ridge adds the square of each regression coefficient to the sum of squared errors. That is the difference. In symbols (she said this in words only), with lambda as the parameter and beta_j as the coefficients:

$$\text{Ridge: } \sum_{i=1}^{N} (y_i - \hat{y}_i)^2 + \lambda \sum_{j} \beta_j^2$$

$$\text{Lasso: } \sum_{i=1}^{N} (y_i - \hat{y}_i)^2 + \lambda \sum_{j} |\beta_j|$$

That completes the notebook.

[Q] [01:14:24] A student asks (apparently in the chat) whether the parameter is lambda or alpha.

[A] [01:14:24] Take it as alpha here; for both Lasso and Ridge alpha is taken as 0.1.

[Q] [01:14:24] Students ask when to use Lasso and when to use Ridge, and ask her to explain more about the Lasso and Ridge algorithms.

[A] [01:15:30] They will be taught in the contact sessions, where the class can understand them more fully. Rather than teach them here, she has said what they are used for. She then opens the floor and asks students to unmute one by one.

[Q] [01:16:06] A student asks her to explain these algorithms with the use case, so the class can relate them to the problem and know where to apply which algorithm and with what parameters. She confirms the student means Lasso and Ridge.

[A] [01:16:27] She says she will first take any other doubts and then explain. (Her explanation is not in this part.)

### The overall steps of a regression task

[Q] [01:16:38] A student asks what the overall steps are.

[A] [01:16:44] First, import the packages. She will share that PDF too. Second, import the modules. [01:17:03] The student suggests dividing the data into training and test next; she says the third step is loading the data set. [01:17:15] Then the data is split into training and test sets. [01:17:29] Once the data is split, the next step is prediction; she corrects herself to pre-processing. Pre-processing (handling nulls and so on) she will take up in the next webinar, a session on the end-to-end pipeline: pre-processing, then exploratory data analysis (EDA) [heard: "EDE"], then feature extraction and feature selection, then model performance.

### The assignment deadline and the next webinar

[Q] [01:18:01] A student says that to complete the assignment they must follow the whole process: pre-processing, checking for data leakage, then the train and test split, training, testing and so on. The assignment asks for every step. The presenter opens the assignment to check.

[A] [01:18:35] She does not know why it is tied to the second webinar.

[Q] [01:18:38] The student says it must be submitted before the 5th, so they need this covered before then.

[A] [01:18:45] The next webinar is on December 8th. [01:18:51] The student repeats that the assignment is due on the 6th at the latest, so they are aiming for the 5th; another student confirms the deadline given is the 5th or 6th of December. [01:18:57] She points out that there is a contact session tomorrow. [01:19:05] The course instructor set the December deadline because the term is only five months. The webinars were planned so that the first one covers only regression, not pre-processing. To help with pre-processing, she can upload a sample, after getting permission from the course instructor, so the class can see how it is done. [01:19:41] It is the sample she will explain in the second webinar; she can put it on the portal to help with the assignment. In this webinar she has to cover only regression.

[01:19:44] She reads the assignment's parts: data understanding and preparation; baseline and regression models; building a pre-processing and feature engineering pipeline; [01:20:47] and error analysis and recommendations. She suggests the class ask the course instructor at tomorrow's contact session, since pre-processing and feature engineering were not covered and the next webinar is after the deadline; the course instructor may extend the date. She will also talk to her about it.

### Working in the lab virtual machine

[Q] [01:20:46] A student asks how to run the notebook in the virtual machine (VM).

[A] [01:20:51] Everything must be done in the lab environment [unclear: "PRIYA", the name of the virtual lab]. Everything needed is available there, so there is no need to download anything, and files cannot be downloaded out of it. To bring files in, go through the browser: send the files to yourself by mail, then, using the Firefox browser in the VM, download them into the workspace and keep them there. Otherwise they vanish, and all the work has to be started again from the beginning.

[Q] [01:21:36] A student asks whether this applies to the code files or the CSV files of the assignment.

[A] [01:21:40] Everything: whatever file is saved has to be saved in the workspace [heard: "box space"].

(The part ends at 01:21:40, after this answer; part 5 opens with a student asking about access to Git on the lab server.)

---

## Part 5 of 5 (01:21:48 to 01:45:20)

This part is the question and answer stretch at the end of the webinar. Most questions are about the virtual lab (Prayogshala) and the assignment: how files get in and out of the lab, how much lab time there is, what to submit and how, and what each assignment question asks. The rest are about the material: what regularization does and how it helps choose features, how the loss leads to updated weights over many iterations, how a trained model reaches end users, how to pick the degree of a polynomial, and when to use polynomial rather than linear regression. No slide is presented in this part; the regularization slide (W slide 25) and the polynomial slides (W slides 20 and 21) are referred to. The assignment document is on screen for part of it. The part ends mid-answer, as the recording stops.

### Getting files into the virtual lab

[Q] [01:21:48] A student asks whether Git and other outside resources can be reached from the virtual lab server [heard: "PRABHAT server"].

[A] [01:21:54] The instructor says no: from inside the virtual lab you cannot see or reach anything outside it, not even your own local drive. She showed this at the start of the session and again later, once the screen was shared. The only way to bring a file in is to download it through the browser inside the lab. Do not send a zip file, because the virtual lab has no tool to extract zip files. Send each file on its own: attach it to a mail, open that mail inside the lab, and download the file there. It lands in the Downloads folder; cut it from there and paste it into the workspace folder.

[Q] [01:22:38] A student asks whether mail can be opened inside the virtual machine.

[A] [01:22:41] Yes. Mail is the only way in; nothing else works.

### What regularization is for (a remark from the chat)

[01:22:53] The instructor picks up a message from the chat about ridge regularization [heard: "rich regulation", "rigid ideation"]. As the message says, regularization removes unnecessary features, so that the model does not overfit and performs well on new data. That is the main aim of any regularization. (W slide 25 describes regularization as a shrinkage method that adds a penalty term to keep the model from becoming too complex. Strictly, ridge regression shrinks the weights of weak features towards zero, and it is lasso regression that can set them to exactly zero and so drop them. The instructor did not make this distinction here.)

### Pre-processing for the assignment, and the deadline

[Q] [01:23:22] A student says the assignment asks for feature engineering: looking at the distribution of the test data, checking for data leakage, finding null values and categorical columns. The class expected this to be shown in today's demo.

[A] [01:23:45] The instructor says that will be shown only in the next webinar, on December 8th; there was no time for it today. She asks the class to raise it with the course lecturer at tomorrow's contact session and ask whether the deadline can be extended, since this was not covered in the first webinar.

[Q] [01:24:14] The student says that otherwise the class is left with only AI tools to do the assignment, with only a few days left before the 5th.

[A] [01:24:22] The instructor repeats that the class should settle it with the course lecturer tomorrow, who she expects will extend the date within a day or two. She will also speak to the lecturer herself, because many students do not yet know the pre-processing steps.

[01:24:37] Logistics: to bring files into the lab, open Gmail in the Firefox browser inside the virtual machine and download them there. The instructor adds that Colab would have been easier, but the programme pays for the virtual lab and the class should use it.

### How much lab time there is

[Q] [01:25:22] A student says the virtual lab gives only 30 minutes and does not extend on its own.

[A] [01:25:29] The instructor says it is not 30 minutes: there are about 21 to 22 hours in total. She shows her own counter, which reads 3 hours 14 minutes used because she has kept the lab running all session. When you are not using the lab for a while, stop it, so the hours are not spent.

[Q] [01:25:53] The student asks whether the 22 hours renew every day or are the total for the whole semester.

[A] [01:25:56] The instructor does not answer this directly. Her advice is to need fewer hours: first write and run the program in your own Colab or a local Jupyter Notebook. When everything works, mail it to yourself and download it inside the virtual lab.

### Moving files: mail only

[Q] [01:26:28] A student asks whether copying files in is possible only through mail.

[A] [01:26:31] Yes, in the virtual lab mail is the only option.

[Q] [01:26:36] Another student suggests a file can be imported directly.

[A] [01:26:39] The instructor repeats the steps: upload the file to a mail, open the same mail inside the virtual lab, download the file, and put it in the workspace folder. It works only through the browser.

[Q] [01:26:51] A student checks that downloads made inside the lab stay there and cannot reach the local system directly.

[A] [01:27:00] Right, there is no such facility at present. The GPU lab does allow uploading straight from a local drive, but this lab does not.

### Getting the finished work out for submission

[Q] [01:27:13] A student says the assignment result is uploaded as a PDF. After finishing the work in Prayogshala [heard: "PRIYA Shala"], is it downloaded as a PDF and attached to an email?

[A] [01:27:31] Yes, the same way in reverse: mail the file from inside the lab, download it to your local system, then upload it when you submit the assignment. The instructor adds that the notebook file is a .ipynb file, because it is a Python notebook.

[Q] [01:27:55] A student asks what happens to the notebook file after it is put in the workspace folder: does it have to be run again inside the virtual machine, or does it just stay there?

[A] [01:28:14] To keep a file permanently in the virtual lab, it must be in the workspace folder. To run it, double-click the Jupyter Notebook application on the lab's desktop. That opens the Jupyter Notebook home page, which shows the workspace folder. Open the folder, click your saved file, and start running it. She showed this at the start of the session and points the class to the recording. The virtual lab is available for 5 months. Each assignment must include a screenshot of the code being run in the virtual lab; without it, marks will be deducted [heard: "detected"].

[Q] [01:29:27] A student says the assignment portal allows only one file to be uploaded, not several.

[A] [01:29:39] Combine everything into a single PDF: put it all in a Word file first and convert that to PDF. If the portal accepts a zip file, a zip of several files is also fine. Check this when uploading, because some assignments allow a zip and some allow only a single file.

### Deciding which features to keep

[Q] [01:30:15] A student asks a practical question. Suppose a CSV file has more than 10 features. How does someone decide which to drop and which to keep for the model?

[A] [01:30:39] Features that are not relevant can be dealt with by regularization, which will be taught in a later session. Regularization is a shrinkage method that removes unnecessary features, as the chat message said; this is what the earlier remark about ridge regression [heard: "red gender"] meant. For example, in salary prediction the years of experience matters. Other columns, such as two or three phone numbers or three different addresses, do not help predict the salary at all; the main predictor is the years of experience. In the same way, out of 10 features, regularization picks out the ones that are not relevant.

### What the assignment questions ask

[Q] [01:31:52] A student asks the instructor to explain the assignment question.

[A] [01:32:02] [on screen: the assignment document] The course lecturer wrote the assignment, and her expectations are set out in it. The instructor goes through it.

- You take the data set the assignment names. You are expected to know the evaluation metrics and use all their formulas.
- Question 1 is data understanding and preparation. Answer each item in terms of your data set: the size of the data set, the missing values, and the categories. All of this is pre-processing work, and it is the first thing to show. In the demo she used `head`; for the assignment, show the size instead. This question carries only 0.75 marks. Also describe what type of problem it is.
- Question 2 is a baseline model. Import what is needed, split into training and test data, train and test, and report the mean squared error, root mean squared error and R-squared.
- Question 3 is about feature engineering and a pre-processing pipeline. Pre-processing and feature engineering come first; only then comes model prediction. Unnecessary features can be removed, or, to prevent overfitting, use a regularized regression such as ridge [heard: "regionalizer regression"].
- Question 4 asks you to change features, in both the training and the test data, and see how each change affects the result. For example, change the time feature or a categorical variable.
- Questions 5 and 6: what happens with a polynomial of degree two, and how linear regression with ridge behaves.
- Questions 7 to 10 are error analysis, which she calls debugging: answer them from the results you got. The main work is in questions 1 to 4; for the rest you change values and check what happens.

[Q] [01:34:38] The student says the assignment asks for all the pre-processing steps and also for changing the features and seeing how that affects the model. So it is a complete end-to-end pipeline.

[A] [01:34:57] Yes: pre-processing, then feature engineering, then model fitting.

[Q] [01:35:04] The student says these steps have not been taught yet, which is why the class was waiting for today's webinar.

[A] [01:35:11] The instructor again says to ask the course lecturer tomorrow: these steps were not taught in this webinar and are planned for the second one, as the lecturer arranged. The lecturer will say how to handle it.

[Q] [01:35:58] A student asks whether graphs must be plotted, or whether text and numerical results are enough.

[A] [01:36:05] Plotting is not a big task. A graph is a visualization tool that helps us understand the results better. You can add one in the next cell, as she did in the notebooks. The assignment does not ask for graphs, so add them if you want; otherwise give exactly what is asked.

### Screenshots and where to submit

[Q] [01:36:44] A student checks their understanding: the assignment is run on the virtual machine, a screenshot is taken there and attached, but the submission itself is made on Taxila (the course portal).

[A] [01:37:07] Yes. Submit in the form they ask for. In a zip file, put the CSV files and the screenshots; or put the screenshots in a Word file and convert it, or include them as images. That is up to you.

[01:37:33] The screenshot is required. It can be a separate image file in the zip. Take a screenshot of the complete window, so the virtual machine and its login are visible. If the screenshot shows only the output, nobody can tell whether it was run on your local system or on the virtual machine.

[01:38:00] As another option, you can use Google Colab through Prayogshala; that is also fine.

### The loss, updated weights and training iterations

[Q] [01:38:14] A student asks about the linear regression model from this webinar. The loss function is calculated to optimize the model, but it is calculated after the model has been built. Is that right?

[A] [01:38:34] Yes. Only after the model has been trained and has made predictions can we see how well it performed.

[Q] [01:38:45] The student asks whether the weights are then recalculated and the model trained again.

[A] [01:38:49] Yes, the parameters are updated. For example, the model predicts a house costs 25 lakhs but the actual cost is only 20 lakhs. The difference, 25 minus 20, is the error, and the aim is to bring the prediction closer to the actual cost. We learn that the prediction is not equal to the actual value only after predicting.

[Q] [01:39:17] The student asks whether, after calculating the new weights and bias, the model is retrained and the loss calculated again.

[A] [01:39:23] Yes, that is what was done in the session. The update rule is: theta new equals theta old minus the learning rate times the gradient [heard: "the learning rate of that phone"]:

$$\theta_{\text{new}} = \theta_{\text{old}} - \alpha \, \frac{\partial J}{\partial \theta}$$

where $\alpha$ is the learning rate and $J$ is the cost (loss) function.

[Q] [01:39:35] The student asks whether training stops once the expected outcome is reached, and that model is then used to predict new values, such as whatever new input a customer gives.

[A] [01:39:52] Yes. This is done over iterations, as seen in the gradient descent plot: lines drawn at iteration 0 and at later iterations [heard: "zero, 5"]. At each iteration the model trains and the weights are updated. This is the cell beginning `# Visualizing Gradient Descent for Simple Linear Regression on Salary Dataset` in `Simple_Linear_Regression - SV.ipynb`. It starts both weights at zero, runs 1000 iterations with a learning rate of 0.01, and draws the fitted line at iterations 0, 10, 50, 100, 500 and 1000. The update inside its loop is:

```python
gradients = 2/m * X_b.T.dot(X_b.dot(theta) - y)
theta -= learning_rate * gradients
cost = np.mean((X_b.dot(theta) - y) ** 2)
```

### How a trained model reaches end users

[Q] [01:40:08] The student asks how a finished model is served to the end user.

[01:40:13] The instructor starts to answer with the years of experience and salary example. The student says that part is clear and restates the question. The data was split into training and test sets, the model was trained, the iterations found the right weights and bias, training finished, and the model was tested on the test data and works. Development is done. The model must now be deployed somewhere so that a real application can use it to predict on end users' data. How does that process work?

[A] [01:41:01] That belongs to the end-to-end pipeline, which the class has not seen yet. So far the class has only seen how a particular model works. The instructor mentions Streamlit [heard: "stream later"], which the class may have heard of. With Streamlit, the model can be put in front of an end user who wants to see how it works and what output it gives, as a visual app that whoever benefits from it can use.

[Q] [01:41:36] The student asks whether this is like exposing an API that the end user calls.

[A] [01:41:41] Yes. Streamlit is for presenting the model in a format everyone can understand.

### Choosing the degree of a polynomial

[Q] [01:41:52] The student asks how the degree of the polynomial is decided.

[A] [01:42:04] It depends on the features and on the data set. You can pick a degree such as 4 or 5 and it will work, but a high degree also fits the noise and outliers in the training data, so the model overfits. If that happens, reduce the degree and check again. She refers to the output she showed, a curve that follows the points properly. (In `Linear_Polynomial.ipynb` the cell beginning `#Fitting the Polynomial regression to the dataset` uses `PolynomialFeatures(degree=4)`.)

### Linear or polynomial regression

[Q] [01:42:40] The student asks: for a given problem, how do we decide between linear and polynomial regression? Is there a criterion?

[A] [01:42:55] Use polynomial regression [heard: "toilemia"] when the data set is nonlinear. Her example is a student's marks, which depend on several factors at once: attendance, internal marks, and the number of hours studied. When several factors must be taken into account to predict a value, she says, they are nonlinear and will not give a straight line. She points to the curved graph shown earlier [unclear: she calls it "the third one"; probably the polynomial model on W slide 21]. If such data is fitted with simple or multiple linear regression, the line will not fit: the points will be in one place and the line in another. That is why polynomial regression is used. (The slides give the criterion as data arranged in a nonlinear way, W slides 20 and 21. Several factors alone do not make data nonlinear: that case is multiple linear regression, as her next answer says.)

[Q] [01:43:56] The student asks whether it is right to say that when several features predict one target, we must use polynomial regression.

[A] [01:44:07] No: multiple linear regression exists for that, and again it depends on the data set. Keep examples like the ones she gave in mind. If the features are each different from one another, they should not be correlated [unclear: the rest of this answer, "we have to go for calling", cannot be made out]. Looking at the data set will show which to use.

### Close of the session

[01:44:41] The instructor thanks the class, stops sharing her screen, and hopes the session was useful and informative. They will meet again in the next webinar. She will discuss the assignment and pre-processing with the course lecturer, and asks the class to raise it with the lecturer too.

[Q] [01:45:07] A student asks whether, when building a machine learning pipeline, the whole thing can be done in a single file or should be split across different program files.

[A] [01:45:20] The instructor begins to answer, but the recording ends here, mid-sentence, and the answer is lost.
