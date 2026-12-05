# Transcript: Machine Learning, week 4 (lecturer B)

Lecture held 2026-11-21, 00:00:05 to 02:09:40. It continues linear regression from the cost function: minima, the closed form solution, gradient descent, a worked example, batch against stochastic, evaluation metrics, polynomial fits and basis functions, bias and variance. Made readable from `../transcript.vtt` in seven parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named. "R slide N" is the regression deck, `../../week-03/slides.pdf`, typed out in `../../week-03/working_folder/slides.md`.


---

## Part 1 of 7 (00:00:05 to 00:16:40)

The opening of the week 4 lecture. The instructor recaps where week 3 stopped: the cost function J(theta), worked out for theta_1 = 1 and theta_1 = 0.5, and the convex curve it traces (R slides 16 to 18). She then takes up the notion of maxima and minima (R slide 19): the slope of the cost curve, what a positive or negative slope says about where the minimum lies, the values of tan along a slope curve, and the rule for reaching the minimum (positive slope, decrease theta; negative slope, increase theta). On R slide 20 she shows that a cost curve can have many hills and valleys and that the aim is the global minimum, which the starting values of the parameters help or hinder. On R slide 21 she shows the same idea for two parameters, as a 3D bowl and as elliptical contours, with a walk from a random starting point towards the centre. She ends by starting the first method for estimating the parameters, the closed form solution (R slide 22), and the part breaks off when she stops to deal with her laptop battery. Roll call and names are left out.

### How the session will run

[00:00:07] Many topics are planned for today. The instructor will pause after each topic and wait for questions. While a topic is being taught, the class should note its questions in a notebook, and all the questions on that topic are taken together when it ends (after each topic, not all at the end of the lecture).

### Recap of week 3: the cost function and its convex curve (R slides 16 to 18)

[Instructor asks] [00:00:39] What did the class learn last time?

[Class] [00:00:48] A student says the notion of cost.

[00:00:50] The instructor agrees: the notion of the cost function, and the understanding that the cost function has to be as small as possible.

[00:01:04] The last class ended on the worked example of how changing the parameters raises or lowers the cost. Going back to R slides 16 and 17: the example first took theta_1 = 1 and computed the cost J(theta), then took theta_1 = 0.5. [00:02:07] Theta_0 is the intercept, the value of Y when X = 0. In this example the line passes through the origin, so theta_0 is 0. Computing J for more and more values of theta_1 gives a convex curve (R slide 18). The aim is to reach the minimum of that curve, because the lowest point gives the best estimated parameters for the data. Here the best line is the one at theta_1 = 1, the straight line through the points. This is where week 3 stopped.

### Maxima and minima: the slope of the cost curve (R slide 19)

[00:02:07] The next slide is the notion of maxima and minima (R slide 19, "In General", with a wavy curve marked "Point of maxima" at the peaks and "Point of minima" at the trough, each with a flat tangent line). Depending on the choice of the theta parameters, the minimum can be anywhere. A cost curve can have several hills and several valleys.

[00:03:10] What is wanted is the global minimum, the point that gives the least cost of all (she writes "global minima" at the top right of the slide). Finding it depends on the slope of the curve: whether the curve is going down or going up at the current point. If the current point is on a stretch where the curve falls, then to reach the minimum one has to keep going down that way. If it is on a stretch where the curve rises, the minimum lies back the other way. On the rising curve the slope is positive; on the falling curve the slope is negative (she writes "Positive" and "Negative" on the two stretches).

[00:04:11] The slope is the rate of change of Y for a unit change in X, simply dy/dx (the slide: for a maximum or minimum, m = dy/dx = tan 0 degrees = 0, which means the tangent is parallel to the X axis). Whether the slope is positive or negative is all the information there is in hand, and from it alone one has to find the way to the minimum.

### The tan curve: slope values for each angle (ink on R slide 19)

[00:04:11] To show this, the instructor draws the tan curve (tan of the angle the tangent makes), with values: tan 0 = 0, tan 30 = 0.57, tan 45 = 1, tan 60 = 1.73, [00:05:14] and tan 90 is infinite. Past 90 degrees the values turn negative: she gives tan 120 (that is, 90 + 30) as -0.57, tan 135 (90 + 45) as -1, tan 150 (90 + 60) as -1.73, and tan 180 as minus infinity. (The values past 90 are mixed up as spoken: in fact tan 120 = -1.73, tan 135 = -1, tan 150 = -0.57 and tan 180 = 0, with minus infinity reached just after 90 degrees. The ink on the slide shows the same symmetric labels 0.57, 1, 1.73 and infinity going up, and -0.57, -1, -1.73 and minus infinity going down. The point she is making, that a tangent tilted up has a positive slope and one tilted down a negative slope, is not affected.)

[00:05:14] What the tan curve is meant to show: if the value is tan 45, the slope is positive, so the curve is going upwards, [00:06:21] and the angle has to be decreased. Likewise, if the slope is negative, the curve is going downwards, and theta has to be increased. All of this is for one purpose: reaching the minimum (the global minimum, or simply the minimum), so as to optimise the theta values and get the best ones. (She uses "theta" here both for the angle of the tangent and for the parameter theta_1; the rule she draws on the slide is about the parameter.)

[Q] [00:07:08] A student says the logic is clear, but not what exactly the global minimum and global maximum are meant to achieve.

[A] [00:07:15] The instructor says they will get there, and goes back to the example. There is data, and the cost function is plotted for it. One thing is certain: the cost function should be as small as possible, because predicted minus actual has to be as low as possible. When the cost is lowest depends entirely on the thetas, the estimated values (from that point of view, she says, theta is simply the angle the line makes with the data). So the first point is that J(theta) should be as small as possible. [00:08:17] Then, computing J(theta) for different values of theta gives this convex curve. On a stretch where the curve goes upwards, the slope is positive, and one has to come down to reach the minimum. On a stretch where it goes downwards, the slope is negative, and one has to keep coming down to reach the minimum. She asks whether there is any confusion, hears none, and takes it as clear.

### The rule for reaching the minimum (ink on R slide 19)

[00:08:17] With the same aim of reaching the minimum point, she goes back to the tangent curve. If the slope is positive, say a slope of 1 (she says "if the theta value is 1", meaning tan 45 = 1), that says the curve is going upwards.

[Instructor asks] [00:09:23] Does one then have to go up or down?

[Class] [00:09:31] [unclear: the captions give "EL"; the instructor repeats the answer as "down"]

[00:09:32] Down.

[Instructor asks] [00:09:32] So should theta be decreased or increased?

[Class] [00:09:39] A student says decrease.

[00:09:32] Theta has to be decreased. The same reasoning holds when the slope is negative: [00:09:44] to reach the minimum, where the curve goes downwards, theta has to be increased. This, she says, is the crux of how the theta parameters are optimised. The ink on the slide records it as a small table headed "reaching minima":

- slope positive, curve upwards: decrease theta;
- slope negative, curve downwards: increase theta.

The points where the slope turns, from going up to going down or the other way, are what decide J(theta) and how its minimum is reached.

### Many hills and valleys; the global minimum (R slide 20)

[00:09:44] Because there are many possible parameter values, the cost curve can have many hills and valleys. On R slide 20 ("In Machine Learning": car price against mileage, with the candidate lines CarPrice = 1 + 0.05 Mileage, 1 + 0.25 Mileage and 1 + 0.75 Mileage, and a wavy curve of training error against the weight of mileage), taking theta_1 = 0.05, theta_1 = 0.25 [heard: "0. 025"] and so on, each value gives a different point, and the curve shows several minima and maxima. The aim is to reach the global minimum.

[00:10:46] How does one know which minimum is the global one? Only by trial and error; it cannot be found straight away. For this whole example, the global minimum is the lowest point on the curve (circled on the slide, "Point of minimum"). How quickly it is reached depends purely on the choice of the initial parameters. If the initial theta_1 is chosen close to the global minimum (she does not yet say how it is chosen), reaching it is quick. If a value far away is picked, it takes many iterations to get there. This will be covered in detail today. For now the intuition is the point: the aim is always to reach the global minimum, to get the optimal parameters. Textbooks call these parameters regression coefficients, parameters or weights.

[00:11:50] These parameters have to be estimated, because they are not known. All that is given is X and Y. Y is the target; here it is not a class label but, since this is regression, a continuous value to estimate. X is the independent variable and Y the dependent variable. So the choice of initial values decides how quickly the global minimum is reached. In short, the task is to find the point on the convex curve (for one stretch of the curve, or for the whole data) where the slope turns, which is the global minimum. (She says the slope turns "from positive to negative" there; at a minimum it turns from negative to positive, so this reads as a slip.)

### Two parameters: a 3D bowl and its contours (R slide 21)

[00:11:50] For simple linear regression the cost function gives a convex curve like this, [00:12:51] when only one parameter, theta_1, is estimated. With both theta_0 and theta_1, the cost becomes a 3D convex shape, a bowl (the small 3D surface at the top right of R slide 21, "Convex Function: Multivariate View"). Taking a cross section of that bowl gives back a curve like the one before.

[00:12:51] How is the global minimum found here? For a multiple linear regression cost like this, one starts from a random point, a random value. [00:13:53] For example, start at a point where theta_0 is about 600 and theta_1 about -0.12 [unclear: the captions give "minus point. Point. one, two"; the dashed point on the slide sits near theta_0 = 800, theta_1 = -0.15, marked with a blue star]. The goal is the global minimum. The larger the radius of a contour, the larger the error. If one picks a starting value far out on the contours (the ink has a red star near theta_0 = 1500, theta_1 = -0.5), one starts with about the highest error possible for this data. So one wants to pick a starting point from which the global minimum can be reached quickly.

[00:13:53] The contours come from the cone-like (bowl) shape: cutting it with a tilted cross section gives an ellipse, and the rings on the slide are such ellipses. This lets the problem be seen in two dimensions, [00:14:53] starting from a point on the 2D plot and aiming at the global minimum at the centre, where the error is least (the ink shows a chain of red crosses stepping from the blue star towards the centre of the rings). Linear regression is about how smoothly theta_0 and theta_1 are changed on the way there. Here there are only two regression coefficients, or weights. Real-world data comes with many regression coefficients, because there are seldom only two features to estimate Y; two variables [heard: "22 variables"] are used here only to make it easy to understand.

[Instructor asks] [00:14:53] Is this clear?

[Class] [00:15:39] Yes.

[00:15:39] Linear regression depends entirely on this and works on this.

### The first method: the closed form solution (R slide 22)

[00:15:39] Now the first model. Some things are clear: there is data, scattered points, and a best fit line has to be found for it (she sketches crosses with a line through them on R slide 22, the divider "Learning Model Parameters, Closed Form Solution", and writes "estimate the parameters" and "J(theta) is min"). The objective is to estimate the parameters so that the cost function J(theta) is as small as possible. Everything comes down to one thing: estimating the parameters.

[00:16:40] How are the parameters estimated? The first method is the closed form solution. It uses linear algebra: only matrix multiplications, nothing more; it is a very straightforward procedure. She begins an example ("say I have ...") and then stops to fix her laptop battery, which is not charging.

(The part ends here, mid-example, at 00:16:40, as the instructor pauses for the battery. The example she was starting is the hours studied and CGPA matrices written on R slide 22.)

---

## Part 2 of 7 (00:17:36 to 00:37:55)

This part teaches the first way to learn the parameters of linear regression, the closed form solution. The instructor sets it up with an example of hours studied against CGPA and works out the sizes of theta, X and y as matrices (R slide 22). She adds a column of ones, x_0, so the intercept fits into one matrix product, grows the idea to d features, and works a tiny example with three rows (R slide 24). She restates the cost function in matrix form, sets its derivative to zero, and gives the closed form theta = (X^T X)^{-1} X^T y (R slides 25 and 26), then explains why it is costly on large data and what to check before using it: a singular matrix, redundant features, and more rows than features (R slide 27). She shows the salary example, where theta_0 = 1 and theta_1 = 1 (R slide 28), takes student questions, and starts the second way, gradient descent, by explaining why the cost function has a 1/2 in front (R slides 29 and 30). The part ends in the middle of that derivation.

### Setting up the closed form: hours studied against CGPA (R slide 22)

[00:17:50] The instructor goes back to the example she had started. Suppose the data tells, for each student, the number of hours studied and the CGPA [heard: CVP], for n students. Hours studied is a continuous value such as 5, 8 or 20 hours, and the CGPA might be 5, 7.5, 8 or 2.5. From this data theta_0 and theta_1 have to be estimated.

[Instructor asks] [00:18:54] What is the independent variable here?

[Class] [00:18:57] A student answers: the number of hours studied.

[00:18:59] The instructor agrees. The number of hours studied is the independent variable and the CGPA is the dependent variable: the CGPA depends on how many hours a student has studied. The hypothesis, seen in the last class, is h_theta(x) = sum of theta x, a weighted sum of the inputs. To write it as a matrix multiplication: the parameters are theta_0 and theta_1. With only one x value there is only one slope, theta_1, to estimate, along with the intercept theta_0. X has n rows and one column, x_1. The equation to reach is y = theta_0 + theta_1 x, which is simply a weighted sum of the independent values.

[00:20:00] She rewrites it: y = theta_0 + theta_1 x, with theta the column [theta_0, theta_1] and X running over rows 1 to n. The size of theta is two rows and one column, 2 x 1.

[Instructor asks] [00:20:45] What is the size of X here?

[Class] [00:20:42] A student asks "rows, what?" and then answers [unclear: n cross one].

[00:20:52] The instructor says X is n rows by 1. To make the matrix multiplication work, theta_0 stands on its own, so she adds an x_0 as well: a column that is just ones, next to x_1, which is the actual data (5, 8 and so on). She asks whether this can be done.

[Class] [00:21:15] A student says it can.

[00:21:16] The instructor says yes. The aim is to get theta_0 + theta_1 x out of one matrix multiplication. Theta is 2 x 1 and X is now n x 2. She first calls the product "X transpose theta", saying the X matrix is transposed to fit the rules of matrix multiplication, and asks what size the result is: n x 1. (The sizes as she gives them, X of n x 2 times theta of 2 x 1, give the product X theta, which is what R slides 22 and 24 write and what she says from 00:23:17 on.)

[Class] [00:22:06] A student agrees.

[00:22:08] The instructor points out that y is also n x 1, so the sizes match.

[00:22:16] Arranging the matrices this way, so that the result is n x 1, means all the multiplications and additions are done in one step, with no struggle. The closed form solution follows the same idea: it takes theta transpose x (for one row) or X theta (for all rows) to get the whole multiplication and addition done in one go.

### From one feature to d features (R slides 23 and 24)

[00:22:16] With one feature the matrices are small, but real data has many features, and then the X matrix grows wide: x_0 and then d features. [00:23:17] For every feature there is one theta to estimate, so theta has size (d + 1) x 1, the extra one being theta_0, and X has size n x (d + 1). Then the model is X times theta. For simplicity she writes X as n x d and theta as d x 1; multiplying them gives an n x 1 vector, the y vector, the vector of the dependent value (the class vector, in her words). The new idea here is that every theta, starting from theta_0, the intercept, has its own x, with x_0 taken as a column of ones for the intercept, [00:24:20] so the whole linear sum of products is done in one go with matrices.

### A tiny example: three rows, two unknowns (R slide 24)

[00:24:20] In case this is confusing, she shows a tiny example (the ink on R slide 24). For three students, x_0 is (1, 1, 1) and x_1 is (5, 3, 2). The y is already known: (6, 8, 9). X and y are known; the thetas are not. The fit line is a weighted sum, so how many thetas are needed? Two. So X has the rows (1, 5), (1, 3) and (1, 2).

[00:25:21] X is multiplied by the column [theta_0, theta_1] (she calls it the y vector here, a slip for the theta vector), and the simple matrix multiplication gives three equations:

- theta_0 + 5 theta_1 = 6
- theta_0 + 3 theta_1 = 8
- theta_0 + 2 theta_1 = 9

That is two unknowns and three equations, and solving them gives the theta parameters. It is easy when it is written in matrix form, which is why the closed form solution works entirely in matrix multiplication. The final hypothesis is h_theta(x) = X theta.

[00:25:21] This also explains the indices in the formula h(x^(i)) = sum over j from 0 to d of theta_j x_j^(i) [unclear: she says something about why "i" is used, then corrects herself]. [00:26:32] The j runs over the dimensions of the input data, the independent variables: j is each feature, such as the number of hours studied in the library, the number of classes attended, the number of assignments solved. The i runs over the observations: each row, for example each student in student data.

[Instructor asks] [00:26:32] Is the class fine with this equation?

[Class] [00:27:03] A student says yes.

### The cost function in matrix form, and setting its derivative to zero (R slides 25 and 26)

[00:27:04] The objective does not change: the cost function has to be as small as possible. The cost function takes, for each observation from 1 to n, the difference between the predicted value and the actual value, squares it, and sums them. The predicted value comes from the hypothesis, which is now known to be X theta. Each difference is called a residual, and the sum is the sum of squared errors [heard: R squared sum errors]. The sum of squared errors should be as small as possible, so this equation has to be solved:

J(theta) = 1/(2n) sum_{i=1}^{n} (h_theta(x^(i)) - y^(i))^2 = 1/(2n) (X theta - y)^T (X theta - y)

[00:28:04] Solving it with matrices means taking the partial derivative of this equation, dJ(theta)/dtheta, and setting it equal to 0, because the objective is the minimum. The equation holds X, theta and y. X and y are known; the thetas are the unknowns. Setting the derivative to zero and solving the equations for the unknowns gives the closed form solution (R slide 26):

[00:29:08] theta = (X^T X)^{-1} X^T y

This one product gives the whole theta vector: as many regression coefficients as there are input features, theta_0, theta_1, and so on up to theta_d. It is now a simple plug and play equation. From the data there is X and there is y; the equation says to take X^T X, invert it, and multiply that by X^T y, and the result is the theta vector.

### Why the closed form is costly on large data (R slide 26)

[00:29:08] It sounds simple, but there is a complexity. Imagine 500 observations and 20 features (the ink on R slide 26 shows a data matrix of 500 rows and 20 columns). [00:30:08] First X^T has to be formed and multiplied by X, then the whole product inverted, then multiplied again by X^T and by y. That is a lot of computation. This example is small: real data does not come with 500 rows, which is very few. Real data comes with 5 million observations or far more, and solving for the thetas at such sizes brings a high cost and a heavy computational burden.

[00:30:08] Otherwise it is a one shot solution. There is no tuning of the theta parameters or anything else, because the thetas are found from the condition that dJ(theta)/dtheta is zero. So the values that come out of solving it are the thetas that give the least possible error. [00:31:10] Solving is easy, just plug and play with X and y. If the sizes are manageable it can be done directly; at high dimensions powerful computers can still do it, but it takes time.

### What is expected in the exam and in practice

[00:31:10] The derived equation is already given. Nobody will ask for this derivation in the exam. The instructor explained it so the class knows what happens behind the scenes to reach the equation. In practice too, nobody writes this equation out by hand: Python and other libraries already know it, and one only chooses the closed form solution as the method to solve the problem.

### Checks before using the closed form (R slide 27)

[00:31:10] There are a few prerequisites. The first is to check whether the matrix is singular [00:32:11] (she says "if X is a singular matrix"; the slide's condition is on X^T X). A matrix is singular when its determinant is 0, and then it is not invertible. The first part of the equation takes the inverse of X^T X, so if that matrix is singular the inverse cannot be taken. In that case a Python library is used to compute a pseudo inverse instead (the slide names `numpy.linalg.pinv(a)`). This does not tamper with the data; it puts the data in a form that can be used to estimate the parameters. The pseudo inverse is not part of the curriculum and not in scope for the course, but she wants the class to know it exists.

[00:32:11] A singular matrix is a square matrix like [00:33:16] [[1, 2], [2, 4]]. Its determinant is 1 x 4 - 2 x 2 = 0 (she reads it aloud as 1 x 4 - 2 x 4, but the slide ink has 2 x 2, which gives 0). Because the determinant is 0 it cannot be inverted, and that is when the pseudo inverse is needed. So the first check is on the X matrix before applying the closed form solution.

[00:33:16] The second check is for redundant features. She reminds the class of IID, independent and identically distributed. If two features are not independent, they influence each other across the observations. In that case care is needed, and the redundant feature should be removed.

[00:33:16] The third point: as already said, real data comes with more observations and fewer features. [00:34:17] It is the analyst's responsibility to do proper feature engineering and keep the number of features in check against the number of observations (she says "make sure that n is not far, far greater than d", which reverses the slide; the slide asks for d <= n, and her ink on it reads "feature engineering" and "n >> d", meaning many more rows than features is the healthy case). She names this the curse of dimensionality.

### Worked example: years of experience and salary (R slide 28)

[00:34:17] The working example on the slide has the number of years of experience and the salary of employees (experience 1 to 5 years, salary 2 to 6 lakhs).

[Instructor asks] [00:34:17] What is the independent variable here?

[Class] [00:34:56] A student answers: experience.

[00:34:58] The instructor agrees. Experience is the independent variable, and salary is what has to be estimated. [00:35:07] With the closed form solution, all that is needed is to take the X matrix and the y vector and substitute them into the equation, which gives the final estimated values. In this example theta_0 is 1 and theta_1 is also 1. The data is linear anyway: each year adds one to the salary, 3 to 4, 4 to 5, 5 to 6, and the starting point is 1, which is why theta_0 is 1. (The slide works the steps: X^T X = [[5, 15], [15, 55]], its inverse is [[1.1, -0.3], [-0.3, 0.1]], and the result is theta = [1, 1], so salary = 1 + 1 x years of experience. She does not read the steps aloud.) She asks whether the class is fine with the closed form solution.

[Q] [00:35:43] A student wants to confirm one thing: in the closed form solution, all of the training data is taken together in one equation to find the best possible values for theta_0 and theta_1?

[A] [00:36:03] The instructor says that is correct.

[Q] [00:36:06] The same student asks: so there is no iterative method, just one complete calculation?

[A] [00:36:09] The instructor says exactly, and that it was well noticed. There is no iterative procedure here, just one round of matrix multiplications and an inverse, which gives the final estimate. It is the closed form [heard: correct form] solution, and it is also a correct solution, because the theta equation was solved by setting dJ(theta)/dtheta equal to 0, which already enforces that the error is as small as possible. It is a one go, plug and play equation. She asks for more questions and moves on to gradient descent.

### Gradient descent: the second way to learn the parameters (R slide 29)

[00:36:52] The next way of learning the parameters again has to learn the thetas. As she said before, some people call them regression coefficients, betas, or weights, w; others call them thetas. They are all one and the same, so the class should not be confused (the ink on R slide 29 joins theta, beta and omega with a bracket). Now the thetas are estimated with the gradient descent approach.

### Why the cost function has 1/2 in front (R slide 30)

[00:36:52] The class knows this slide; they saw it earlier today too (R slide 30 repeats R slide 18). Why does the cost function have 1/2? She has said it is the mean of the sum of squared errors, so why is there a 2 in the denominator? It is there to adjust for the derivative that gradient descent takes. To find the minimum point, [00:37:55] the partial derivative of J(theta) has to be found, which the class already understands. Now she shows why the 2 was added. To find the minimum, J(theta) has to be differentiated. Suppose J(theta) = (h_theta(x) - y)^2 (she first says "minus J", then corrects it to "minus y").

(The part ends here, in the middle of the derivation. Part 3 continues with the partial derivative of J(theta) at 00:38:34.)

---

## Part 3 of 7 (00:38:34 to 00:56:29)

This part starts gradient descent. The instructor finishes showing why the cost function has one half in front (R slide 30), shows the cost as a bowl over two parameters (R slide 31) and as a bumpy surface with hills and valleys (R slides 32 to 34), and says why the starting point matters. Two student questions lead her to restate the whole regression problem with a student data example, and to set the closed form solution beside gradient descent (ink on R slide 34). She then walks through gradient descent on the housing example, step by step from a random start (R slides 35 to 43), answers a question about the value of theta one at the centre (R slide 42), and introduces the update rule, which way it moves theta, and the learning rate alpha (R slides 44 to 46). The part ends with a question to the class about step size.

### Why the cost function has one half (R slide 30)

[00:38:34] The instructor works the partial derivative of the cost on R slide 30, in ink. The cost is

$$J(\theta) = \frac{1}{2n} \sum \left( h_\theta(x) - y \right)^2$$

and the hypothesis $h_\theta(x)$ can be written as $\theta^T x$. Taking the partial derivative with respect to theta brings the power 2 down in front:

$$\frac{\partial}{\partial \theta} J(\theta) = \frac{1}{2n} \cdot 2 \sum \left( \theta^T x - y \right) \cdot x$$

The derivative of the inside, $\theta^T x - y$, with respect to theta is x. Y is a constant here: it is the dependent variable, always a real value, and the derivative of a constant is 0. The 2 that comes down is extra, and it cancels against the 2 in the $\frac{1}{2n}$ already in the formula, leaving $\frac{1}{n} \sum (\theta^T x - y) \cdot x$. Without that cancellation the 2 would complicate solving the equation. That is why the cost is written with $\frac{1}{2n}$ in the denominator [heard: determinant].

[00:39:34] To make the calculation easy when finding the minimum, the half is put in before the partial derivative is taken, so that it balances out when J theta is differentiated. Since the aim is to minimise J theta, the theta that minimises $\frac{1}{n} \sum (\theta^T x - y)^2$ is the same theta whether or not the extra half is there. The instructor calls it a correction value she adds, not a mistake: it does not change where the minimum is, and it makes the calculation come out cleanly.

[00:40:34] The figure on the same slide shows the simple cost function, the U shaped curve. This one is an even better cost function, because its minimum value is zero. All that matters about the cost function is its slope: theta has to be adjusted so that it moves towards the minimum, and whether the slope is positive or negative decides which way to move.

### The cost surface for two parameters (R slide 31)

[00:40:34] On R slide 31, J theta is on the third (vertical) axis, with theta naught and theta one on the other two. Unlike the previous slide, theta naught is not assumed to be 0 here. When J theta depends on both theta one and theta naught, both non-zero, the convex curve becomes this bowl. This is for two parameters only. With more thetas, the surface can have many hills and many valleys [heard: values].

### Hills and valleys: where gradient descent starts (R slides 32 to 34)

[00:41:36] The picture on R slide 32 is gradient descent on a surface with many hills and valleys. This picture does not apply to linear regression: simple linear regression always gives a convex curve, with no ups and downs, so there one only has to reach the single lowest valley, where the slope changes sign (she says from positive to negative). In general, in real world problems, the cost J theta will have many hills and valleys and is certainly not one convex bowl, which is why a surface like this one appears.

[00:41:36] How is theta found on such a surface? Suppose one is standing on a hill. From there one looks for the nearest valley and goes down to it. [00:42:38] Standing there, one looks again for any valley nearby, and again, and eventually, over the iterations, reaches the lowest possible valley. The target is the theta that gives the minimum value of J theta: the lowest valley, the global minima.

[00:42:38] The question then is where to start. Starting at one point, it may take many iterations to reach the valley; starting at another, the valley may be reached in the very next step. How does one know where to start? This is the general problem of gradient descent: the choice of initial values decides which minimum is reached [unclear: "would consider the minima"]. R slide 34 adds that since the least squares objective function is convex, there is no need to worry about local minima. [00:43:42] In gradient descent, reaching the minimum takes many iterations. In linear regression there is no worry about different minima, because the curve is a simple convex one. But in general the choice of initial parameters is a big problem in gradient descent. It is settled by trial and error, and most of the time by knowing the domain well.

### Questions: what the third axis is, and what the real world problem is (R slide 34)

[Q] [00:44:21] A student asks whether the minimum is taken here in order to reduce the error.

[A] [00:44:27] The instructor says yes: the third dimension in the picture is the error.

[Q] [00:44:34] Another student asks what this gradient issue is in real world data. Since the classes started, they have talked about linear data and axes; the student wants to understand the real world problem being discussed, and how the gradient method helps with it, if possible by comparing the two.

[A] [00:45:16] The instructor restates the problem, drawing on R slide 34 [on screen: in ink, a data table with columns $x_1$, $x_2$, $x_3$ grouped as X, a column y, rows numbered down to n; beside it a scatter of points with a straight line through it, labelled $y = mx$ and $y = \theta_0 + \theta_1 x$]. There are always some n observations of data in d dimensions. One column may be the dependent variable and the rest the independent variables. Plotted in two dimensions it might look like a scatter, though data in d dimensions cannot really be plotted in two; she draws it that way only for the picture. That is the known data. Now there is an (n + 1)th data point, a new row, whose Y value is not known, and that value has to be estimated.

[00:46:17] For example, take student data. $X_1$ is the number of hours a student studied, $X_2$ the hours spent in the library, $X_3$ the assignments solved, and the last column is the CGPA. This is known for 10 students; the 11th student's CGPA is not known and has to be predicted. First one tries to understand the pattern in the 10 students. Plotted in Euclidean space, the points may look like the scatter. One then finds a regression fit line, the best fit line, that generalises all of them: $y = mx + c$, or $y = \theta_0 + \theta_1 x$.

[00:47:21] Once the best fit line is there, estimating the new value is no trouble, because there is an equation in hand: Y equals a weighted sum of the independent variables. If the weights are known, Y can be estimated. So how are the weights found? One way is the closed form solution, which gives the thetas as

$$\theta = (X^T X)^{-1} X^T y$$

While estimating theta, the aim was to set up a cost function: the difference between predicted and actual values, squared, summed and averaged. At its core it is the difference between predicted and actual, [00:48:23] and this cost should be as small as possible. In the closed form solution, the partial derivative of the cost is set equal to 0 and the equation is solved. In gradient descent, one first chooses random theta parameters and keeps working on J theta until it reaches its minimum. The student says this is clear.

### Gradient descent on the housing example (R slides 35 to 43)

[00:48:54] Back to the housing example (R slide 35). X is the size in square feet and Y is the price to be predicted: one X feature and one Y feature. Theta naught and theta one have to be estimated from the data to get the equation $y = \theta_0 + \theta_1 x$ for prediction. In gradient descent, the starting theta parameters are always a random choice (the ink on the slide reads "random choice"). The instructor calls this a real bottleneck, but says it can also give confidence: having started from a random choice, one sees in the end how well the data is fitting.

[00:49:56] Suppose the start is theta naught = 900 and theta one = -0.1: one point on the contour plot on the right, read off along the dashed lines to the two axes. On the left, the data clearly runs one way (upwards), but the predicted blue line runs the other way. It is plainly not the best fit line. That is why, in the contour plot of the cost (the convex J theta seen from above), the starting point sits on a big ellipse: the pair theta naught and theta one lies on one of the bigger, outer ellipses.

[Instructor asks] [00:49:56] From here, which way should theta go, inside or outside?

[Class] [00:51:03] A student says it should go inside.

[00:51:10] The instructor agrees. Theta should move inwards, estimate the parameters there, and check whether to stop or to look for a still smaller value, going further inside each time and checking whether J theta is at its minimum, until it reaches the minimum of all (R slides 36 to 43). With the next theta value, the regression line on the left, in blue, still clearly does not fit the training data: it predicts only a few data points properly, and the rest are far from the line. Then the next step, and the next, each line a little better, until the last one is the best fit line (R slide 43). [00:52:10] That is the best possible line for predicting the price from the square feet.

### Question: theta one at the centre is not zero (R slide 42)

[Q] [00:52:16] A student points out that on the contour plot the theta one value (the vertical axis) rises from zero: partway along it is 0, but when the path reaches the centre, theta one is not 0.

[A] [00:52:28] The instructor confirms that axis is theta one, and says theta one is not meant to be 0. J theta is what should be 0, [00:52:41] or as small as possible. Theta one is the weight of $X_1$: the weight that multiplies x in $y = \theta_0 + \theta_1 x$. Regression is always simply a weighted sum. The weight being estimated here comes out at about 0.1. If theta one is 0.1 and theta naught is maybe 50 or 100 (on the slide she reads about 250 off the plot), that gives the minimum, the best fit line for this data. The equation is then about $y = 250 + 0.1x$, and for any new value of x one can predict y. (The ink on R slide 42 reads "$J(\theta) \Rightarrow 0$ (min)", "$\theta_1 \Rightarrow$ weight of $x_1$" and "$y = 250 + 0.1x$".) The student says this is clear.

### The update rule: which way to move theta (R slide 44)

[00:53:35] Now the instructor shows how this is done mathematically (R slide 44). She draws the same small table as before, with columns slope, curve and theta.

[Instructor asks] [00:53:35] If the slope is positive, which way is the curve going?

[Class] [00:54:09] A student says upwards.

[Instructor asks] [00:54:10] And what should be done to theta to reach the minimum?

[Class] [00:54:14] A student says decrease.

[Instructor asks] [00:54:15] If the slope is negative, the curve is going which way?

[Class] [00:54:16] Students answer [unclear: "the Chris", "playing words"; probably "decrease" and "downwards"].

[00:54:21] The instructor completes the table: slope negative, curve going downwards, so theta must increase. The table on the slide:

| slope | curve | theta |
| --- | --- | --- |
| positive | upwards | decrease |
| negative | downwards | increase |

[00:54:24] So far this says increase or decrease; the update rule does it mathematically. There is the old theta, $\theta_j$, and the new one, $\theta_{j,\text{new}}$:

$$\theta_{j,\text{new}} \leftarrow \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta)$$

If the curve is going upwards, the slope is positive; if it is going downwards, the slope is negative.

[Instructor asks] [00:54:24] Does $\theta_{j,\text{new}}$ behave as wanted?

[00:54:24] If the slope is positive, theta has to be reduced, and the rule subtracts: with a slope of +1.73, $\theta_{j,\text{new}} = \theta_j - \alpha(+1.73)$, so theta goes down. If the slope is negative, theta has to go up: with a slope of -1.73, minus times minus becomes plus, $\theta_{j,\text{new}} = \theta_j - \alpha(-1.73) = \theta_j + 1.73\alpha$, so theta goes up. (1.73 is tan 60 degrees, the slope value from the ink on R slide 19.) So the rule decreases or increases theta just as the table says.

[Class] [00:55:27] A student agrees.

### The learning rate alpha (R slides 44 to 46)

[00:55:28] It is still the same idea, playing with the slope, and nothing beyond what has been covered; the update rule only writes it mathematically. Along with it comes a new term, alpha. Alpha is a hyperparameter (the ink on R slide 44 reads "$\alpha \Rightarrow$ hyperparameter (learning rate)"). It is known that theta must be decreased or increased; alpha says at what rate. It is the learning rate: the rate at which theta is increased or decreased. (She starts to say more about it, then says she will come back to it later.)

[00:55:28] Going over it once more (R slides 45 and 46): if the curve is going upwards [heard: curvy password], the slope is positive, so the derivative is a positive number [unclear: she gives an example value that sounds like "1030"], [00:56:29] and theta has to go down, so it is decreased. Likewise, if the slope is negative, theta has to go up: the derivative is a negative value, so theta is increased.

[00:56:29] Back to alpha: there is a size to each move, which she calls the step size (the ink on R slide 46 reads "step size" and "$\alpha$ = learning rate"). The decrease or increase happens at the rate alpha, the learning rate.

[Instructor asks] [00:56:29] Should these increases and decreases be large steps or small steps?

(The part ends on this question; the class's answers come in the next part.)

---

## Part 4 of 7 (00:57:18 to 01:15:44)

This part continues gradient descent. The instructor finishes the question of how large the step size (the learning rate alpha) should be (R slides 46 and 47), shows the effect of different learning rates on the fitted line and three ways to decide when to stop (R slide 48), and works out the partial derivative of the cost function by hand to get the update rule for each theta_j (R slide 49). She then shows the full algorithm with simultaneous updates and the L2 norm test for convergence, and sets a homework on L1 and L2 norms (R slides 50 and 51). She adds feature scaling to the list of things that affect convergence (R slide 52), restates the update equations in the form used for problems (R slide 53), and gives the class the worked example to read (R slide 54). The part starts in the middle of her question about the step size, which she put to the class at the end of part 3.

### How large should the step size be? (R slides 46 and 47)

[Q] [00:57:18] A student says they did not get the question completely and asks her to repeat it.

[A] [00:57:20] The instructor repeats it. There is a curve, and the goal is to reach its minimum. If the current point is on one side of the minimum, theta has to decrease; if it is on the other side, theta has to increase. The size of each increase or decrease comes from alpha, the learning rate. [00:57:41] She calls this the step size. With what step size should theta be increased or decreased: should it be large, small, or something else?

[Class] [00:57:55] A student says small: small steps, repeated until the minimum is reached.

[00:58:01] The instructor accepts "small" and asks whether anyone has another answer. A large step might also seem fine, since it would reach the bottom quickly.

[Class] [00:58:15] A student says that with a large step the minimum might be missed.

[00:58:19] The instructor agrees. If the step is too large, the minimum may be missed, because one step can jump straight past it to some other value on the far side. If the step is too small, that sounds like a good solution, and it will certainly converge and reach the value, but it will take an enormous amount of time to converge. So she calls on the Goldilocks principle: not too small, not too large, an optimal value. In practice alpha is started at 0.01, which she believes is also the default value in the library. Otherwise, do not go for very small step sizes. The learning rate is a hyperparameter, so on real world data it has to be found by trial and error. Start with a number that is neither too large nor too small; with numbers that are too big it is very evident that there is [00:59:21] a chance of missing the golden point, the minimum to be reached.

[00:59:21] Hyperparameters cannot be learned from the data; they have to be decided by trial and error. Whenever an experiment is run, it is run for different learning rates, and from the results one decides which learning rate gives the best fit line for the problem. She stresses that gradient descent is the crux of machine learning models: most machine learning algorithms use gradient descent to learn their parameters [she said "alphas"; the parameters learned are the thetas]. So the class should understand this thoroughly. Someone who only uses the Python libraries may not know what happens behind them, which mathematical steps are taking place, and that is what the class should know. That is why the course goes through all of this.

### The effect of the learning rate on the fitted line (R slide 48)

[00:59:21] The slide shows an example with different learning rates. The source calls the learning rate eta; it can equally be called alpha here. The panels show alpha = 0.02, alpha = 0.1 and alpha = 0.5 [she names 0.02 and 0.5 aloud; the slide ink has all three]. [01:00:25] When alpha is too small: the dashed line is the starting line, and each line drawn after it is the prediction after one iteration. Even after many iterations, the fitted line is not even close to the actual data.

[Q] [01:00:49] A student asks: on the previous slide she wrote alpha as 0.01. Is that a default value for alpha, or how is it chosen?

[A] [01:00:56] The instructor says she believes it is a default value. As far as she remembers, when there is no clue about the data, as first timers, alpha is started at 0.01. [01:01:10] But do not hold to it strictly. If after a few iterations, a few epochs, in the Python notebook the model is not reaching any satisfactory values, change alpha. That is why it is a hyperparameter: there is no single set of rules for choosing good hyperparameters.

[01:01:10] Going back to the slide: when alpha is too small, the best fit line is not reached. When alpha is too large, the lines start from the bottom and may skip past the fitting line and go and fit a line somewhere else. So the choice of alpha should always be moderate: not too big, not too small, just right.

### When to stop: accuracy, epochs or a threshold (R slide 48)

[01:01:10] She turns to how the performance, the goodness, of the model is judged, which also decides when to stop. One way is to measure accuracy. [01:02:12] The aim is to get close to 100% accuracy without overfitting [heard: "without fitting"]. A second way is to fix a number of epochs and end the algorithm there. Choosing the number of epochs comes only with experience: one may see that the algorithm converges in 200 epochs, or in 100. A third way is the epsilon parameter, an error measurement: measure the error of the previous iteration against the error of this iteration. Epsilon is a threshold, the amount of error the application can accept. Keep measuring from one iteration to the next, and when the change reaches the threshold, stop there. [Ink on R slide 48 lists the three: 1. Accuracy, 2. Epochs, 3. epsilon, threshold.]

### Deriving the partial derivative of J(theta) (R slide 49)

[01:02:12] The goal now is to compute the partial derivative of J(theta) with respect to theta, the term in the update rule

$$\theta_j \leftarrow \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta)$$

[01:03:14] She says this derivation is not part of the course, but she is solving it because she thinks the topic is incomplete without it, so she goes through it quickly. It is a simple partial derivative [the partial symbol is captioned as "Dou" throughout]. This derivative is the slope. Everything said so far has been from the point of view of the slope: whether the slope is positive or negative decides the new theta.

[01:03:14] Step 1. Write out the cost function: one by 2n [heard: "one by two North"; n is captioned as "North" throughout], times the sum over i = 1 to n, for the n observations, of the inner sum over k = 0 to d (the d dimensions of x) of theta_k x_k^(i), minus y^(i), the whole squared:

$$\frac{\partial}{\partial \theta_j}\left[\frac{1}{2n}\sum_{i=1}^{n}\left(\sum_{k=0}^{d}\theta_k x_k^{(i)} - y^{(i)}\right)^2\right]$$

[01:04:16] Since 1/(2n) is a constant, it can be brought to the front, and only the rest needs to be differentiated. Imagine everything inside the square as u, so the term is u squared. By the chain rule, the derivative of u squared with respect to x is 2u times du/dx. Following the same rule here gives twice the bracket, the sum over k = 0 to d of theta_k x_k^(i) minus y, times the derivative of the bracket with respect to theta_j [unclear: "Amns"; the step is the du/dx part of the chain rule].

[01:05:19] Now differentiate the bracket, the u term. Here y is a constant, and the derivative of a constant is 0. What is left is theta_k x_k. The 2 from the chain rule cancels against the 2 in 1/(2n), leaving 1/n times the bracket (the sum over k of theta_k x_k, minus y). Differentiating theta_k x_k with respect to theta_j gives x_j. So:

$$\frac{1}{2n} \cdot 2\left[\sum_{k=0}^{d}\theta_k x_k^{(i)} - y\right] \cdot \frac{\partial}{\partial \theta_j}(\theta_k x_k) = \frac{1}{n}\left[\sum_{k=0}^{d}\theta_k x_k - y\right] x_j$$

This derivative tells how much the error changes when theta_j changes slightly.

[01:06:22] In this expression the bracket is the residual: the sum over k of theta_k x_k is the prediction, which can also be called y hat [heard: "Y cap"] or h_theta(x), so the bracket is h_theta(x) minus y. The x_j at the end is the feature contribution. She solved this because it is needed for theta_j: the new theta_j is the old theta_j minus the learning rate alpha times 1/n times (h_theta(x) minus y) times x_j:

$$\theta_j = \theta_j - \alpha \frac{1}{n}\left[h_\theta(x) - y\right] x_j$$

For theta_0, the intercept, x_j is 1. For theta_1, x_j is x_1, and so on: x_1, x_2, x_3 and the rest come from the data. [The handwriting on the slide drops the sum over i in its later lines; the printed version on R slide 50 keeps it.]

[01:07:23] She says that if this is not clear, the class should sit with it after class: it is easy, the kind of thing done in school, and everyone forgets such things, which is why she added it. All she has done is take the partial derivative of J(theta), the slope, and arrive at the equation for theta.

### The full algorithm: simultaneous update (R slide 50)

[01:07:23] The next slide explains the same thing in print. The aim is to estimate the slope and solve for all the thetas simultaneously: initialize theta, then repeat until convergence the update for every j from 0 to d at once. The derivation printed there is the one she just did:

$$\frac{\partial}{\partial \theta_j} J(\theta) = \frac{1}{n} \sum_{i=1}^{n} \left(\sum_{k=0}^{d} \theta_k x_k^{(i)} - y^{(i)}\right) x_j^{(i)}$$

The advantage of updating all the thetas simultaneously is that it also tells when to converge, when to stop: as she said, one can always take the difference between the old thetas and the new thetas and look at the error.

### Testing convergence with the L2 norm (R slide 51)

[01:07:23] The difference is measured with the L2 norm, which the class knows: [01:08:26] it is the Euclidean distance, the square root of the sum of the squared differences:

$$\|v\|_2 = \sqrt{\sum_i v_i^2} = \sqrt{v_1^2 + v_2^2 + \ldots}$$

Take this and always compare it with the threshold [she says "eta" here and in what follows; the slide's symbol is epsilon]. How is the threshold known? It comes purely from the domain: it is a hyperparameter. One has to come up with the error value that can be accepted while solving for all the thetas simultaneously. Solving for theta_0, theta_1 and theta_2 together gives a vector of theta values. So there is an old vector of thetas and a new vector of thetas [ink: "theta old" and "theta new" over two bracketed vectors with a minus sign between them]. Take the differences between the old vector and the new vector and take their L2 norm, the square root of the sum of squares; compare that with the threshold, the hyperparameter, to decide whether to stop [01:09:26] or to continue. If the L2 norm of the difference is greater than epsilon, solve for theta_j again for all the parameters, get a new vector, and repeat until the threshold is reached. The test on the slide is

$$\|\theta_{new} - \theta_{old}\|_2 < \epsilon$$

[Q] [01:09:54] A student asks about this hyperparameter epsilon: is it some kind of constant, or what is it?

[A] [01:10:03] The instructor says a hyperparameter comes from a domain expert or from trial and error. That is why, wherever parameters are tuned, they are called hyperparameters. In this case, as she said, the iterations that find the thetas can be stopped when the target accuracy is reached, or when the threshold is reached. The threshold has to come from a domain expert. In the exam, [01:10:35] it may be given in the question itself; otherwise it has to come from outside. It does not come from the data. Someone has to say what number of epochs to run, or that it is fine to accept so much error and proceed. For example, for COVID test results she might accept a margin of error of about 20%. But with aviation data, where radar data is collected and continuously communicated to aircraft, she would not accept even 1% error. So it depends entirely on the problem in hand and is domain specific.

### Homework: L1 and L2 norms (R slide 51)

[01:10:35] She sets a homework: why, or when, is the L2 norm used, the square root of the sum of squares? [01:11:37] If the modulus (absolute values) is taken instead, that is the L1 norm: the absolute value of v_1 plus the absolute value of v_2, and so on [ink: L1 norm = |v_1| + |v_2| + |v_3|]. In which applications is L2, or L2 regularisation, used, and in which is L1 regularisation preferred? She gives one pointer: when overfitting has to be prevented, use L2 [heard: "L2 now"]; when feature selection and interpretability are critical, use L1. Otherwise, the class should treat it as homework. She adds that in data science interviews this is a must: they ask at least one question on L1 and L2 norms every time. So the class should read about it.

### Feature scaling and the other things that affect convergence (R slide 52)

[01:11:37] The beauty of gradient descent is that it [01:12:37] gradually converges, reaching the global minimum. As she said before, the initial parameters play a crucial role, along with other things. Now she adds that feature scaling also plays a major role. The list so far: feature selection; the features should be IID (independent and identically distributed), which she said before; the initial parameters, which must be selected carefully; alpha and epsilon [she says "eta"] as hyperparameters; and now feature scaling [ink on the slide: normalization, standardization, IID, initial parameters, alpha and epsilon as hyperparameters].

[01:12:37] On the left of the slide is the scaled data, where convergence happens very quickly. On the right is the same data without scaling: [01:13:39] the cost stays high for longer and the number of iterations increases, while with scaled data it converges very quickly. Scaling here simply means normalisation or standardisation: the min-max normalisation and z-score standardisation the class has studied, where (for z-score) the mean becomes 0 and the standard deviation becomes 1. If the features are not scaled or standardised, gradient descent will take more time to converge, and the result would also not make much sense.

### The update equations for a problem (R slide 53)

[01:13:39] Next is an example problem to solve with gradient descent. All that has to be done is to estimate theta_0, theta_1, theta_2, [01:14:42] or however many thetas there are. The equation is the same: the new theta_0 is theta_0 minus 1/n times alpha times the sum of (h_theta(x) minus y) times x_0, where x_0 is always 1; for theta_1 it is times x_1. Because of the partial derivative, the x_j term appears, as the class will remember. That is the extra term at the end of each equation on the slide. In place of thetas this slide uses weights: weights w = theta = beta, three names for the same parameters. So it is the same equation:

$$w_j' = w_j - \frac{1}{n} \cdot \alpha \cdot \sum \left(h_\theta(x) - y\right) x_j$$

with h_theta(x), or y hat [heard: "ry cap", most likely "or y cap"], equal to w_0 + w_1 x_1 + w_2 x_2.

### The worked example to read (R slide 54)

[01:15:44] She checks that there is no confusion with the equations, then gives the class about 10 seconds to read the problem on the next slide and asks them to say what is given. The part is cut here; she reads the problem out at the start of part 5.

---

## Part 5 of 7 (01:16:40 to 01:39:15)

This part works the gradient descent problem on the coronary heart disease data by hand: one iteration, from the given starting values to new values of theta 0, theta 1 and theta 2 (R slides 54 to 57). The instructor then reads the result, says what the size of a coefficient tells about a feature, and answers a question on seeing the weights in practice and one on the column of 1s. She sums up closed form against gradient descent (R slide 58) and covers the three kinds of gradient descent: batch, stochastic and mini-batch, when each is used, and how smoothly each converges (R slides 59 to 64). The part ends with a student question on which approach to use and what the exam will ask, just as the instructor moves to evaluation metrics (R slide 65).

### Reading the problem (R slide 54)

[01:16:40] The instructor reads the problem on R slide 54. Fit a linear regression and show only the first iteration of gradient descent, using a learning rate of 0.02 [heard: "0.202"], for the given data, if the relative risk of coronary heart disease is believed to depend only, and linearly, on BMI and diastolic pressure. Assume the intercept of the regression model is 5 and the slope of each independent variable is -0.03. The data has three patients:

| Patient | Systolic pressure | Diastolic pressure | BMI | Waist circumference threshold | RR-CHD (relative risk) |
| --- | --- | --- | --- | --- | --- |
| 1 | 140 | 80 | 35 | 100 | 1.81 |
| 2 | 120 | 80 | 25 | 80 | 1.22 |
| 3 | 130 | 100 | 30 | 60 | 1.71 |

[Instructor asks] [01:16:40] What is 0.02 here?

[Class] [01:17:23] A student says it is the learning rate.

[01:17:25] The instructor agrees: alpha, the learning rate, is 0.02.

[Instructor asks] [01:17:25] What is the y variable here?

[Class] [01:17:26] A student does not give a clear answer [unclear].

[01:17:37] The instructor says y is the relative risk.

[Instructor asks] [01:17:37] What are the x variables?

[Class] [01:17:39] A student says BMI [heard: "PMI"] and diastolic pressure [heard: "diastomic"].

[01:17:45] The instructor confirms: x1 is BMI and x2 is diastolic pressure.

[Instructor asks] [01:17:45] What is the -0.03 here?

[Class] [01:17:55] A student says it is the bias, or theta 0.

[01:18:00] The instructor corrects this. Theta 0 is 5, the intercept. Theta 1 and theta 2 are both -0.03: the problem gives one slope for both independent variables together. In the equation y = theta_0 + theta_1 x, theta 0 is always the intercept and theta 1 is always the slope (her ink on R slide 54 labels them so).

[01:18:26] So everything needed is given. The problem asks for one iteration of gradient descent only, so the values are substituted into the update equations once, and that gives the new theta 0, theta 1 and theta 2. The initial values are given, so there is no need to choose them at random. The instructor says she does not usually give the answer on the day she teaches a topic, but this time she is giving it. That does not mean the class should go straight to the answer: she will explain it now, but each student should also solve it with pen and paper after the class. That will help in the exam too.

### Step 1: predictions for all three rows (R slide 55)

[01:19:26] Theta 0, theta 1, theta 2 and alpha are all known. The update rule on R slide 55 is

$$\theta_j \leftarrow \theta_j - \alpha \frac{1}{n} \sum_{i=1}^{n} \left(h_\theta(x^{(i)}) - y^{(i)}\right) x_j^{(i)}$$

and every theta_j is updated simultaneously. First the predicted value y-hat is needed; y, x1 and x2 come from the data. The prediction is simply a weighted sum, y-hat = theta_0 + theta_1 x1 + theta_2 x2. For the first patient, theta 1 and theta 2 are -0.03, x1 = 35 and x2 = 80 [heard: "3580"], so

$$\hat{y}_1 = 5 + (-0.03 \times 35) + (-0.03 \times 80) = 5 - 1.05 - 2.4 = 1.55$$

[01:20:31] The same is done for every observation, from the first to the nth; observations are always rows. The instructor first computes only this part, the predictions, for all rows, because she finds the computation easier that way; anyone who prefers another order can use it. With only three observations, the predictions are (from the notebook page on R slide 55):

$$\hat{y}_2 = 5 - 0.03 \times 25 - 0.03 \times 80 = 1.85$$

$$\hat{y}_3 = 5 - 0.03 \times 30 - 0.03 \times 100 = 1.10$$

### Step 2: the errors

[01:20:31] Next comes predicted minus actual, the error, for all three rows:

- first: 1.55 - 1.81 = -0.26
- second: 1.85 - 1.22 = 0.63
- third: 1.10 - 1.71 = -0.61

### Step 3: the updates (R slide 56)

[01:20:31] Then each error is multiplied by x_j, the value of the feature that belongs to the theta being updated. For theta 0, x_j is the unit vector (1, 1, 1), so nothing changes.

[01:21:31] The error vector is multiplied by (1, 1, 1), which leaves it as it is. Then comes 1/n [heard: "1 by North"], with n = 3 rows, and alpha = 0.02. So 1/n times alpha times the product of the error vector and this vector gives the change in theta 0:

$$\theta_0 = 5 - \frac{1}{3} \cdot 0.02 \, [-0.26 + 0.63 - 0.61] = 5.0016$$

For theta 1 the initial value is -0.03, 1/n is 1/3, alpha is known, the error vector is (-0.26, 0.63, -0.61) and the x vector is x1, BMI: (35, 25, 30) [heard: "352530"]. The two are multiplied term by term and added: -0.26 times 35, plus 0.63 times 25, plus -0.61 times 30 (she first says "plus 0.61" and corrects it to minus).

$$\theta_1 = -0.03 - \frac{1}{3} \cdot 0.02 \, [-0.26 \times 35 + 0.63 \times 25 - 0.61 \times 30] = 0.0476$$

[01:22:37] For theta 2 the x vector is diastolic pressure, (80, 80, 100), and the error vector is the one just computed. They are multiplied, because that is what the equation says:

$$\theta_2 = -0.03 - \frac{1}{3} \cdot 0.02 \, [-0.26 \times 80 + 0.63 \times 80 - 0.61 \times 100] = 0.1793$$

(The notebook page on R slide 56 writes 0.68 in place of 0.63 in this line; with 0.63 the sum is -31.4 and 0.1793 comes out. The three sums are -0.24, -11.65 and -31.4.)

So after one iteration, theta 0 = 5.0016, theta 1 = 0.0476 and theta 2 = 0.1793.

### Reading the result: direction and the size of a coefficient

[Instructor asks] [01:22:37] The initial values were theta 0 = 5 and theta 1 = theta 2 = -0.03. Compared with them, are the values going upwards or downwards?

[Class] [01:23:45] A student says they are going up.

[01:23:48] The instructor agrees: theta 0 is going upwards, and theta 1 also seems to be going upwards. How many iterations it will take to reach the global minimum is not known, but that is one takeaway from the first iteration.

[01:23:48] The coefficients also tell the significance, or impact, of each independent variable. In the equation theta_0 + theta_1 x1 + theta_2 x2, the magnitude of each weight after many iterations tells how important that feature is. If theta 1 ends up large, BMI is probably the more important feature for predicting coronary heart disease; if theta 2 is small, diastolic pressure [heard: "dialistic pressure"] may be less important. She says she is not sure what the values will be after n iterations; her point is that the magnitude of each coefficient shows the importance of its feature. (After this one iteration it is theta 2, diastolic pressure, that is larger, so her BMI example is a hypothetical one.)

[Q] [01:25:14] A student says that in real life nobody would do these iterative calculations by hand while training a model; the system, or existing code, would do it. Would we still be able to see the weights the model assigned internally?

[A] [01:25:41] The instructor says yes. With enough print statements, the regression coefficients can be captured after each iteration, and all these values can be seen. Usually the work is left to the system: one sets, say, 200 epochs, leaves it running and takes the best accuracy. Or, after working in a domain long enough, one knows the expected error, sets it as a threshold, sees where training stopped, and takes the weights (the regression coefficients) and starts using them directly. She says the student's idea is a very good one: verifying the weights makes one more confident about what one is doing.

[Q] [01:26:39] Another student asks about the column of 1s written as a matrix under theta 0 on the same slide.

[A] [01:26:47] The instructor says that is x0. Theta 0 is multiplied by x0, and x0 is a unit vector so that the matrix multiplication works, as the class will remember. To treat the sum as a matrix multiplication there must also be an x0, and x0 is the unit vector (1, 1, 1); that is what she wrote there (her ink on R slide 56: x0 = 1, and y = theta_0 x0 + theta_1 x1 + theta_2 x2).

[01:27:20] The instructor says today has been a lot and is sure it will be confusing. After the class, everyone should recap today's material, and if possible the last three classes. The answer is on the slide (R slide 57: W0 = 5.0016, W1 = 0.0476, W2 = 0.179).

### Closed form against gradient descent (R slide 58)

[01:27:20] In summary, gradient descent is a method of many iterations. The closed form solution is a single-shot method: compute (X^T X)^{-1} X^T y once, and it gives all the thetas. Gradient descent has parameters to choose: the learning rate alpha, and also epsilon [heard: "eta"], the stopping threshold, if needed (her ink on R slide 58 adds epsilon after alpha). The closed form solution has none. Gradient descent works well with large data as well. That is where the closed form solution suffers: the matrix computation is very costly, of the order of n cubed, O(n^3).

### Types of gradient descent (R slides 59 and 60)

[01:27:20] The next topic is the types of gradient descent algorithms. The instructor asks for questions.

[Instructor asks] [01:28:25] There are three types of learning, batch, mini-batch and stochastic, discussed in the first or second class. Does the class remember?

[Class] [01:28:47] A student says they think that class covered something about continuous learning [unclear: possibly online learning against batch learning].

[01:28:52] The instructor says the class may remember it partly. It depends on how the training data is used. If the whole data set is considered at once, it is called batch. If mini batches of the training data are considered, it is mini-batch. If each data point is taken and the model trained on it, it is called stochastic. In gradient descent all the parameters are learned simultaneously; how the training data is used while learning them is what separates batch, mini-batch and stochastic gradient descent.

### Batch gradient descent (R slide 61)

[01:28:52] Batch gradient descent takes all the training data before calculating an update, and does it all in one go. The simultaneous updates of the thetas happen in one go for each iteration, until convergence.

[01:29:56] As for when to stop: she uses epsilon, and checks the error, the cost function or the accuracy for convergence. In Python libraries all of this is done in the background, but as she always says, it is good to know what is being done mathematically.

### Stochastic gradient descent (R slide 62)

[01:29:56] Stochastic gradient descent is like sampling with replacement.

[01:30:39] Each data point is taken, the model is trained on it, the data point is put back into the data, and a new data point is taken. The data is not cut into training and testing; each observation is taken one at a time, trained on, and put back.

[Instructor asks] [01:30:39] Of batch and stochastic, which one moves smoothly towards the minimum? Batch uses all of the data; stochastic takes each data point separately.

[Class] [01:31:26] A student says it should be batch.

[01:31:30] The instructor agrees. Most of the learning happens with most of the available data. Usually the data is cut 80-20, or 60-40, or 70-30, and in batch the whole of the training part is used to learn [heard: "Elearn"]. So the signature of the data is captured well. When each data point is taken on its own, stochastic descent may take its own path.

[Instructor asks] [01:31:30] It feels intuitive that batch gradient descent will work well. Then why have stochastic gradient descent at all? Any wild guess?

[01:32:31] No one answers. The instructor gives two reasons (her ink on R slide 62: "1. large datasets", "2. rare data"):

1. **The data is too large** to manage on the device. Then batch gradient descent is not possible. She is not sure stochastic is then the choice, but the resources will not be enough to handle the data.
2. **Rare data**, where the data is very small and an 80-20 cut cannot be afforded. For example, rare disease data where the whole data set is 50 by 10: 50 observations and 10 features. One cannot afford to train on 30 observations and test on 20. Here stochastic gradient descent is used, because the signal of all 50 must be captured without losing data to testing.

[01:33:34] Whatever data is cut out for learning, or training, is in a way not used further: the model learns from it, it is kept aside, and the model is tested on the rest, the other 20%. If even that cannot be afforded and every data point must be used, as with rare disease data, stochastic gradient descent is the choice.

### Mini-batch gradient descent (R slide 63)

[01:33:34] For a large data set that the resources cannot handle, mini-batch is used. Mini-batch gradient descent divides the instances into N equal batches, each of size m. The size of each batch might be 32. This number is not picked at random: most research articles, and real-world problems, give 32.

[01:34:38] So observations 1 to 32 form the first batch, 33 to 64 the second, and so on, and the model is trained on each batch in turn. That is mini-batch gradient descent [heard: "latent descent"].

### How each one converges (R slide 64)

[01:34:38] The example on the right of R slide 64 shows batch gradient descent converging smoothly. Mini-batch is better than stochastic, and stochastic follows a much more zigzag path. The choice depends on the data size and the problem. All three converge; it is not that only one reaches the global minimum. What matters is how smoothly and how quickly each one converges.

[01:35:38] Looking back at the previous slide, she points out the smooth convergence of batch gradient descent against stochastic gradient descent on the plot (she first says "batch stochastic model" and corrects herself).

### Evaluation metrics next (R slide 65)

[01:35:38] The next topic is evaluation metrics. The instructor asks for questions.

[Q] [01:36:12] A student, unsure whether the question is relevant, says there now seem to be many approaches: random selection, closed form [heard: "close to form", "Closed phone"], the cost function, and the gradient descent [heard: "deviant descent"] variants, perhaps six approaches in all. How does one choose?

[A] [01:36:36] The instructor says there are only two approaches, closed form and gradient descent, and within gradient descent there are three. The student adds that gradient descent began with something random; the instructor confirms that gradient descent starts with random regression coefficients, or random weights.

[Q] [01:37:00] The student goes on: in class one example was solved, finding theta 1, theta 2 and so on [unclear: "in flow with the talkback", "theta three Ml"], and the real world is quite different. When solving problems, will the question itself state which approach to follow, or should it be decided from the data?

[A] [01:37:31] The instructor says the exam will mostly not ask specifically for mini-batch or stochastic, because that would not be fair with pen and paper: multiplying out 32 rows by hand would take a very long time. The example had just three rows, and solving it without her explanation would easily take 20 minutes. So exam problems will mostly be batch only. A question on mini-batch, stochastic or batch would be a conceptual question, not one to solve with pen and paper. Closed form is straightforward matrix multiplication. The student says gradient descent is a time-taking process; the instructor agrees. For gradient descent in the exam, she expects the initial parameters to be given, as in the example; otherwise each student would come up with different thetas and the evaluator could not mark them. All of this is for the exam's sake. How real-world problems are solved in practice is a different matter altogether.

[01:39:15] The instructor asks for more questions. The part ends here, before evaluation metrics begin; part 6 opens at 01:39:28 with evaluation of linear regression.

---

## Part 6 of 7 (01:39:28 to 01:59:44)

The instructor moves from fitting a regression line to judging one. She covers the evaluation metrics for linear regression: mean absolute error, mean squared error and root mean squared error (R slides 65 and 66), then R-squared, built from the residual sum of squares and the total sum of squares, with the mean line as the worst case (R slides 66 and 67). Two students ask about the residual, the total and why the mean line counts as the worst fit; she answers with the tips chart from week 3. She then starts linear basis models: what to do when a straight line does not fit, shown with polynomial fits of degree 0, 1, 3 and 9 (R slides 68 and 69); why an approximate fit is preferred to an exact one; and how transforming the input data (log, exp, square, one-hot coding) lets linear regression fit non-linear data, which is what a linear basis function does (R slides 70 to 72). The part ends with a remark about the exam and the instructor asking whether the class can stay a few more minutes.

### Evaluating a regression model: MAE, MSE and RMSE (R slides 65 and 66)

[Instructor asks] [01:39:28] On R slide 65 (Evaluation Metrics), the instructor asks the class what evaluating a linear regression model would mean. There are real values of X, and with linear regression the values of Y are predicted. So there is an actual value and a predicted value. What evaluation can be done with these? [The ink on the slide: $x_1, x_2, \dots$ and $y$ labelled "actual", "Predicted $\hat{y}$", and $[\hat{y} - y]$.]

[Class] [01:40:07] A student answers: how close the prediction is to the actual value. [01:40:11] The student adds that this seems to be the cost function again.

[01:40:13] The instructor agrees on both counts. It does look like the cost function again, and the student is right that evaluation is all about how close the predicted value is to the actual value, that is, the difference between the actual value and the predicted value. Evaluation uses that same quantity, in several forms (R slide 66, Evaluation of Linear Regression Model):

- If the absolute differences are taken, the measure is the **mean absolute error**: the mean of the absolute differences between each actual value and its predicted value, $MAE = \frac{1}{N}\sum_{i=1}^{N} |y_i - \hat{y}_i|$.
- If the differences are squared instead, it is the **mean squared error**, $MSE = \frac{1}{N}\sum_{i=1}^{N} (y_i - \hat{y}_i)^2$.
- The square root of that is the **root mean squared error**, $RMSE = \sqrt{MSE} = \sqrt{\frac{1}{N}\sum_{i=1}^{N} (y_i - \hat{y}_i)^2}$.

She calls these easy and self-intuitive: none of the three departs from the same understanding, which is to look at what is actual against what is predicted. There is one more score, R-squared (she calls it "R-squared error" throughout).

### R-squared (R slides 66 and 67)

[01:41:17] The equation for R-squared is slightly different. It is built from the residual, again the difference between predicted and actual, divided by a total. The total is the difference from the mean line. She reminds the class that the whole topic began with estimating tip money (the tips example from week 3, R slide 11). There they started from the worst case: take the mean of the data points and treat it as the best fit line. So for any data, taking the mean line as the fit is the worst case scenario. From these come two quantities, the **residual sum of squares** and the **total sum of squares** (on the slide, total variation sum of squares):

$$R^2 = 1 - \frac{SS_{residual}}{SS_{Total}}, \qquad SS_{residual} = \sum_{i=1}^{n} (y_i - \hat{y}_i)^2, \qquad SS_{Total} = \sum_{i=1}^{n} (y_i - \bar{y})^2$$

[Instructor asks] [01:42:18] She labels the residual sum of squares (1) and the total sum of squares (2), then calls them $SS_R$ and $SS_T$ [heard: SSD]. If the model is very good, would $SS_R / SS_T$ be large or small?

[Q] [01:42:57] A student says they did not understand the residual and total parts.

[A] [01:43:01] The instructor explains. The residual sum of squares is built from the difference between actual and predicted. For the total, she draws on the slide [the ink sketch on R slide 67: crosses for the data, a steeper red line through them as the predicted line, and a flat red line labelled "worst" as the average line]. The total variation is the difference between the actual values and the average. The average line is the worst possible fit line: it is what you get if you put in no effort and just take the average as the fit. [01:43:56] When she predicts with the fitted line instead, the expectation is that $y - \hat{y}$ is as small as possible (written beside the sketch: "$y - \hat{y}$ (as small as possible)"). [01:44:12] So the ratio takes something that should be as small as possible and divides it by the worst possible.

[Class] [01:44:24] The student replies that the whole value should then be on the smaller side.

[01:44:30] The instructor agrees: the ratio should be as small as possible. If that whole term is very small, R-squared is one, or close to one. So in the optimal case she expects R-squared to be 1, and calls that a **perfect fit**. If R-squared is 0, the predicted values are no better than the worst values. [01:45:07] When R-squared is 0, the fraction is 1, which means $SS_{residual} = SS_{Total}$ (the ink: "1 => $SS_r$ = $SS_{total}$"). She does not want that at all: the total is the worst of all, and a prediction just as bad as the worst means the model did not learn at all and did no better job. Any value less than 0 means the model is worse than the mean line. [The three readings written on R slide 67: $R^2 = 1$, perfect fit; $R^2 = 0$, no better than the mean; $R^2 < 0$, worse than the mean line.] The aim is to get as close to one as possible: the closer R-squared is to one, the better the prediction. For evaluation, then, one uses mean absolute error, mean squared error, root mean squared error or R-squared, or all of them together.

[Q] [01:46:11] A second student checks: the residual here is the difference she mentioned?

[A] [01:46:15] The instructor confirms: the residual is actual minus predicted, the difference of those two.

[Q] [01:46:22] The same student asks whether, overall, the denominator should be greater than the numerator in this case.

[A] [01:46:30] The instructor answers that the denominator uses just the mean line: $\bar{y}$ is the mean, so the line is a single mean value. Using the mean value as the fitted line usually gives a high value, the worst value with respect to the data points. [01:46:56] So she wants the numerator to be as small as possible, and in the denominator she is betting on the worst possibility.

### Why the mean line is the worst fit (the tips chart, R slide 11)

[Q] [01:47:09] The first student asks one more question: intuitively, if we take the mean of all the values, should that not be a good line? Why call it the worst?

[A] [01:47:25] The instructor goes back to the tips example [on screen: the tips chart from week 3, R slide 11, with the tips as points and the dashed mean line]. This is the mean line, and these are the actual tip amounts. Is this a good line, a best fit line? [01:47:50] The best fit line is something else. For this data, the best fit line would not carry this much error. If the mean line were the best fit line, there would be no reason to work so hard at linear regression: every prediction would simply be [unclear: the mean; the captions show a name here]. [01:48:07] So the mean line cannot be the best fit line. It only captures the plain variance of the data: [01:48:13] the difference between each actual value and the mean gives only the variance. So in the denominator she bets on the variance of the data, and in the numerator she takes the residual [heard: dual] error, the sum of squared errors left after the model's best learned parameters. The student says they understand.

### When a straight line does not fit: polynomial regression (R slides 68 and 69)

[01:49:00] On R slide 68 (Linear Basis Models, "What if output is a non-linear function of input vector?"): so far everything has been linear regression. What if a straight line cannot be fitted to the data? She recalls an example seen earlier where a quadratic line, the green one, fitted better than the black line. If the output is a non-linear function of the input, one starts with linear regression, and if that is not a good fit, a polynomial function has to be considered. But going from a linear function to a non-linear or polynomial function increases the complexity. So an alternative approach is taken: do something to the data so that the model becomes a linear fit again, and use that function as a linear regression fit line. This is what is called a **linear basis model**.

[01:50:01] She explains with the example on R slide 69 (Polynomial Regression). The blue dots are the data, and the green sinusoidal curve is the optimal line. [Four plots, each with ten blue data points, the green sine curve and a red fitted curve of order M.]

- **M = 0:** the model's complexity is 0: a plain flat line, the average line. The complexity is very low, but this straight line is clearly not the best fit for the data.
- **M = 1:** when a flat line does not work, the degree of the fitted line has to be increased. With M = 1 it still does not fit. The line is better, and a few points are closer to it [she circles them on the slide], but it still does not fit the whole data.
- **M = 3:** [01:51:03] with a more complex polynomial, $y = \theta_0 + \theta_1 x + \theta_2 x^2 + \theta_3 x^3$ (she says "quadratic", but the equation she reads and writes is of degree 3), the predicted red line approximately fits the data points. Not exactly, but approximately: they are close enough, with a little variance. She would call this the best fit line so far (written on the slide: "approximately").
- **M = 9:** a more complex polynomial of degree 9. Now every data point lies on the predicted line: an exact fit line (written on the slide: "Exact fit level").

[Instructor asks] [01:52:04] Degree 0 and degree 1 clearly cannot be taken as best fit lines [red crosses above those two plots]. Of degree 3 and degree 9, which line is wanted to solve this problem? An approximate fit or an exact fit?

[Class] [01:52:30] A student answers [unclear: "approximately, three"; the captions read "up from three"], and then: approximate [heard: a proxy me].

[Instructor asks] [01:52:42] The instructor presses: why the approximate fit line and not the exact fit line? Every data point is covered; what is wrong with that?

[Class] [01:52:51] Another student answers: the degree.

[01:52:53] The instructor agrees that the degree, the complexity, is definitely a problem. But even if resources allow that complexity, the exact fit will fail badly for a new data point [on screen: she marks a new point away from the degree 9 curve]. [01:53:06] For such a point, the same learned polynomial equation cannot be used; she cannot go further with it. [01:53:24] The whole model has to be retrained so that the exact fit line also passes through the new point. So first, the model's complexity is high; on top of that, every new data point demands retraining. That is why, even though the degree 9 curve looks like an exact fit, the aim is always an approximate fit. The aim is to minimise $J(\theta)$, not to drive $J(\theta)$ to exactly 0.

### Transforming the data instead (R slide 70)

[01:53:24] The class already knows that if a dataset cannot be modelled as a straight line, the data has to be transformed (from data pre-processing). The same principle applies here. If the problem cannot be solved with linear complexity, it is clear from the plots that the polynomial degree of the equation would have to go up. Instead of doing that, she transforms the data, in a way that the problem can still be solved [01:54:28] with linear equations only. This reduces the polynomial degree, the complexity, of the equation.

On R slide 70 (Linear Basis Function Models), the kinds of transformation: log transformation, exponential, and many more (the slide lists log, exp, square root, square, polynomial transformation, basis expansions, dummy coding of categorical inputs, and interactions between variables such as $x_3 = x_1 \cdot x_2$). Dummy coding, such as one-hot coding, is another (written under "Basis expansions" on the slide: "onehot coding"). She points to the slide's third table: $X_1$ = Graduate, $X_2$ = Post Graduate, $X_3$ = Others, one-hot coded. In the actual data this might be only one feature, the education level. Transforming it into several features lets the problem be solved with a lower degree, in linear form only.

[01:55:30] The function used to transform the data is called a **linear basis function**. A linear basis function expresses the target variable as a linear combination of transformed input features. How does one know whether a particular model is good? Again by the evaluation metrics: if they are satisfactory, one stays with linear regression. Otherwise the model is not good, and one has to either increase the complexity or transform the data. There is no hard and fast rule; the goodness of the model is checked by trial and error.

[Q] [01:56:15] A student asks about the previous slide: are the log and exponential transformations there meant to reduce the degree of the equation, or how are they used?

[A] [01:56:28] The instructor confirms. All of these aim to decrease the polynomial degree, the complexity, of the equation, so that simple linear regression can be used to solve it. As far as possible, only the input data is transformed, and whichever function is used to transform the input data is called a linear basis function. The next slide expresses the same thing.

### Linear basis functions (R slides 71 and 72)

[01:57:00] On R slide 71 (Linear Basis Function Models): all the model has is a weighted sum of the independent variables. Now each independent variable is transformed, and the transformed input is written $\phi(x)$ [heard: pi of x]. The transformation might be a polynomial, a sigmoid function or a Gaussian function; something is done so that the input data changes. Rather than raising the polynomial degree of the equation, the polynomial degree is applied to the input features in the first place. The input was plain $x$; now it is made $x^2$, and that $x^2$ is $\phi(x)$. [In the slide's table, years of experience X = 1, 2, 3, 4, 5, with a column $X^2$ = 1, 4, 9, 16, 25 headed "square" and "$\phi(x)$" in ink, for salaries 2, 3, 4, 5, 6 lakhs.] She would not use the original feature (a small cross above the X column) but the transformed one to solve the equation. Nothing else changes: everything stays the same, and only the transformed function, the linear basis function, comes in and takes the feature's place. If it were a sigmoid function, the sigmoid would be applied to the whole X vector, just as the square function was applied here. [01:58:01] Squaring is a linear basis function; a sigmoid is a linear basis function.

The slide's formulas:

$$y(x, \mathbf{w}) = w_0 + w_1 x + w_2 x^2 + \dots + w_M x^M = \sum_{j=0}^{M} w_j x^j, \qquad y(\mathbf{x}, \mathbf{w}) = \sum_{j=0}^{M-1} w_j \phi_j(\mathbf{x}) = \mathbf{w}^T \phi(\mathbf{x})$$

As before, $x_0$ is a unit vector, a column of ones; in the same way $\phi_0(x) = 1$ (so $w_0$ acts as the bias). The remaining variables are then handled by linear regression as usual. The data is turned into a form in which linear regression can still be applied; that is the whole crux of it.

On R slide 72 (Linear Basis Function Models, Examples), one can use polynomial basis functions (powers, $\phi_j(x) = x^j$), Gaussian basis functions, $\phi_j(x) = \exp\left\{-\frac{(x - \mu_j)^2}{2s^2}\right\}$, or sigmoidal basis functions, $\phi_j(x) = \sigma\left(\frac{x - \mu_j}{s}\right)$ with $\sigma(a) = \frac{1}{1 + \exp(-a)}$: whichever works better for the problem.

### The exam, and the time left

[Q] [01:58:57] A student asks whether, in the exam [unclear: "EC to examination"; perhaps an evaluation component such as EC-2], questions will come on all these formulas, such as the sigmoid and the basis functions.

[A] [01:59:08] The instructor says she is not the only one setting the question paper; about 8 to 10 faculty set it together. But mostly the functions would be given to the students.

Logistics: the instructor asks to take about ten more minutes; two topics remain, and she wants to cover at least the next one, which is easy. [01:59:44] She is checking how many students are still there and willing to stay; the part ends here, mid-exchange, and the next part starts on bias and variance.

---

## Part 7 of 7 (01:59:57 to 02:09:40)

The last part of the lecture, taken in a few extra minutes the class agreed to. The instructor covers the notion of bias and variance: the three fits of the same data (R slide 74), how training and testing error change with model complexity (R slide 75), and three ways to handle overfitting: more data, a lower order model, and stopping early (R slides 76 to 79). A student answers how to handle underfitting. Regularization is named as the topic for next class. After the close, a student asks about the exam: the instructor gives the split between numerical problems and concept questions, and says derivations are not asked.

### Bias and variance: the three fits (R slide 74)

[01:59:57] The instructor says she will go quickly, and the class should stop her if it goes over their heads. Bias and variance is an easy and intuitive topic. The slide shows the same data as before, size in square feet across and price up, with three fitted lines.

[Instructor asks] [01:59:57] Which of the three fitted lines should we aim for?

[Class] [02:00:26] A student answers: the second one.

[02:00:30] The instructor confirms the second one. We do not want to underfit a model, and we do not want to overfit it. The class has just seen that with an overfitted model a small change in the input data demands retraining, so overfitting is not acceptable; an underfitted model is of no use either. An underfitted model has high bias. An overfitted model has high variance, meaning it is highly sensitive [unclear: the captions read "Ios. High sensitive or high variance"]. What we want is the Goldilocks principle again: the fit that is just right. In the equations under the plots, the underfitted model is a linear equation, $\theta_0 + \theta_1 x$, while the overfitted model has a high degree, $\theta_0 + \theta_1 x + \theta_2 x^2 + \theta_3 x^3 + \theta_4 x^4$. It fits the data perfectly, but at a cost. The correct fit needed only a quadratic equation, $\theta_0 + \theta_1 x + \theta_2 x^2$, and the overfitted model went to a polynomial of degree four.

### Training and testing error against model complexity (R slide 75)

[02:01:32] The chart has model complexity across and prediction error up. The instructor says one thing is clear from it: as a model overfits, its complexity increases, but its training error becomes very low. An underfitted model has very low complexity but a very high training error, and its testing error is also very high, because the model is underfitted anyway. So for the underfitted model both training and testing error are high. For the overfitted model the training error is low but the testing error is high. [on screen: the instructor marks "underfitting" at the low complexity end and "overfitting" at the high end.]

[02:02:36] If you do not know whether a model is overfitted or underfitted, compare its training error and testing error:

- High training error and high testing error: the model is underfitted, with high bias and low variance.
- Low training error but high testing error: the model is overfitted, with high variance and low bias.

We want to reach a middle ground, somewhere in the middle of the chart, where the model complexity is manageable and the error is manageable too.

### Handling overfitting, way 1: more data (R slide 76)

[02:02:36] The first way to handle overfitting is to increase the size of the data sample. (She first says "reduce", then corrects herself to "increase".) With very few samples, as in the left plot, the model can end up overfitting. Going from 15 samples to 100 samples smooths out the learning.

### Effect of training size, and handling overfitting way 2: a lower order model (R slides 77 and 78)

[02:03:41] The second slide is Problem Type 4, interpreting the model fit. The size of the training data set needs to be large to prevent overfitting when a high order model is used. Look at whether the training and testing error you get comes from a high order model or a low order model. For example, if the underlying target function is quadratic, the slide tries a linear model. If the target is $x^3$, try a model with $x^2$ only: stop the model there. A highly polynomial model would look like the wiggly line on the slide.

[02:04:44] The advice is to build the model with a lower order, even when you know a higher order would give a better fit on the training data. Stop yourself and come back a few orders lower. Instead of fitting a high degree polynomial, reduce the complexity of the model to avoid overfitting. The instructor then notices the slide order is a little off: the example she has just described belongs with the next slide. R slide 77 (data size) and R slide 78 (reducing the complexity, lower order model) look almost the same to her; both pictures are about reducing the complexity of the model.

[02:05:48] On R slide 78, the red straight line is a linear equation, the dotted blue curve is a quadratic equation, and the green line is a polynomial of degree 300. With degree 300 the model is far too overfitted, so it is better to use the quadratic equation and solve the problem with that.

### Handling overfitting, way 3 (R slide 79)

[02:05:48] The instructor calls the third way reducing the complexity: look for the middle value, where with less complexity the training and testing error are both moderate and the difference between them is good. (The slide's title for way 3 is "Early Stop the Training", and her ink on R slide 75 lists the three remedies as increase the sample, decrease the complexity, and terminate the model early.) That is all for handling overfitting.

### Handling underfitting

[Instructor asks] [02:05:48] How do we handle underfitting?

[Class] [02:06:50] A student answers: following the same line of thought, by increasing the degree of the polynomial.

[02:06:56] The instructor agrees. Underfitted models are less complex models, so make them a little more complex. If they are linear models, go for a quadratic model or something similar. In short: an overfitted model is highly complex, so decrease its complexity; an underfitted model is too simple, so increase its complexity.

### What comes next

[02:06:56] Another way of handling an overfitted model is regularization. Next class the instructor will quickly finish this topic and move to the next one. The class covered many topics today and should revise all of them.

### Questions after the close

[Q] [02:07:43] A student asks whether the exam will have numerical questions or theory-based questions as well.

[A] [02:07:53] Mostly numerical questions with case studies. The exam gives a case study with a small data set and asks the student to apply what they have learnt to that data. Some questions are concept based. There is never a question asking to prove something. For example, on overfitting and underfitting, the question would give the complexities and the other details and ask what you observe and why you would increase or decrease the complexity. Expect about 80% of the question paper to be solving problems and 20% to be concepts.

[Q] [02:08:48] The student asks whether derivations will come in the exam.

[A] [02:08:51] No, derivations are not asked. The instructor does not think other faculty teach them in class either; she felt the topic was incomplete without at least discussing the derivation, so she took it here. [unclear: the captions read "That is the television"; probably "that is the derivation"] It will not be asked.

[02:09:21] The instructor thanks the class for staying beyond the time and closes the session. The part ends with the end of the lecture.
