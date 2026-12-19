## Part 4 of 7 (01:03:47 to 01:24:26)

This part finishes the matrix form of the data. The instructor fills in the feature matrix X for the small whiteboard data set, with a first column of ones for the bias, and works out its size (slide 5, M page 12). A student asks whether the bias column is something added by hand, which leads to the point that x0 is always 1 but its weight w0 (the bias b) is learned (slide 6). The instructor then ties the whiteboard work back to the module PDF: the single neuron, the gradient and the weight update rule (M pages 13, 14, 22 and 23). After that comes why the loss is the squared error divided by two: it must be differentiable, and squaring removes the sign of the error and gives a bowl-shaped curve (slide 6, M pages 17 to 19). The part ends on gradient descent down the bowl, the minus sign in the update, and what the learning rate does when it is too large or too small (slide 7, M pages 20 and 23), with student questions on whether a learning rate is needed at all and how to choose one.

### The feature matrix for the whiteboard data set

[01:03:47] The instructor continues with the small data set written on the whiteboard (slide 5). It has a column x0 of ones, two features x1 and x2, and a target y:

| x0 | x1 | x2 | y  |
|----|----|----|----|
| 1  | 2  | 3  | -1 |
| 1  | 3  | 4  | 2  |
| 1  | 4  | 9  | 3  |
| 1  | 5  | 20 | 4  |
| 1  | 6  | 9  | 5  |

(The values of x2 are read from the whiteboard on slide 5; the captions give them as a run of digits.) Targets are written the same way as features, by position: y^(4) is the fourth value, so y^(4) = 4, and y^(1) is the first value, so y^(1) = -1. If there are n features, each instance has one value for each of them. All the entries in one column are values of the same feature: the x1 column is all x1, the x2 column all x2. The instructor asks the class how this data set is written as a feature matrix X.

[01:04:53] The instructor explains that there is one constant for the bias. x0 is not given in the data set, but it is always 1, so the first column of X is all ones. The rows of X are then (1, 2, 3), (1, 3, 4), and so on down to the last row (1, 6, 9). Every entry in the first column is 1 because x0 is the bias term and always gives 1. The values 2, 3, 4, 5, 6 are x1^(1), x1^(2), x1^(3), ..., x1^(N), and the x2 column is x2^(1), x2^(2), ..., x2^(N), on up to the last entry for N instances.

[01:05:55] The size of the matrix depends on the number of instances and features. Here there are 5 instances. In the other direction there are two features, plus one for the bias, so 2 + 1 = 3. The instructor says the matrix is of dimension 3 cross 5 (and writes "3 x 5" on slide 5): the 3 is the number of features plus one for the bias, and the 5 is the number of instances. Turning to the module PDF, the instructor says this is why the design matrix there is X in R^(N x (d+1)) (M page 12): N is the number of instances, which is however many records there are, and d + 1 is the number of features plus one, the extra one coming from the bias. (Note: as written on M page 12, with one row per example, this data set gives a 5 x 3 matrix, N rows by d + 1 columns. The 3 x 5 said in class is the same matrix counted the other way round.)

[Q] [01:07:14] A student asks whether the bias is something added by hand: in a real-life data set there would only be x1, x2, x3, and x0 is added for the purpose of solving the problem.
[A] The instructor answers that in real life too there is an x0 in every linear regression problem, and that this whiteboard data set is itself a real data set. The student checks that x0 will then always come out as 1. The instructor confirms that x0 is always 1, but the weight on x0 is not always 1 (slide 6). Writing the equation again:

y_hat = x0 w0 + x1 w1 + x2 w2 + ... + xn wn

Here x0 is 1, but w0 is not always 1. The objective is to find w0 to wn. This w0 is the bias b, so the objective is to find the weights and the bias: w0, w1, ..., wn.

[01:08:53] Because x0 is always 1, x0 w0 is simply written as w0, so y_hat = w0 + x1 w1 + ... + xn wn. To sum up: x0 is 1 but w0 is not always 1; x1, x2, ..., xn come from the data set; and w1, w2, ..., wn are what has to be found. The student says it is clear. No one has other questions.

### Linking the whiteboard to the module PDF

[01:09:42] The instructor goes back to the PDF and says this is exactly what was just done. On the single predicted value (M pages 13 and 14), because x0 is always 1, a 1 is written as the first input. The weights w0, w1, w2, ..., wd are what will be found, and finding them is the objective of linear regression. The products are summed, w0 + w1 x1 + w2 x2 + ..., and the function gives y_hat. This is the same as the matrix form shown on the whiteboard, w^T x.

[01:10:48] The instructor turns to the gradient (M page 22) and says this is the equation derived earlier in class; this is how [unclear: the gradient; heard: "the Venice"] is obtained. Gradient descent itself has not been covered yet, but this is the value obtained: multiply (y_hat^(i) - y^(i)) by x^(i), sum over all N instances, and divide by N:

grad J(w) = (1/N) * sum_{i=1}^{N} (w^T x^(i) - y^(i)) x^(i)

The weight update (M page 23) is

w(t+1) = w(t) - eta * grad J(w(t))

that is, w_new equals w_old minus the learning rate times the derivative of the cost function, and for N instances the sum is divided by N.

[01:11:50] That, the instructor says, is how the PDF relates to what was done on the whiteboard: for N instances the sum is simply divided by N.

[Instructor asks] [01:11:50] Does this seem difficult, or is it fine?
[Class] [01:12:23] A student says it is good.

[01:12:25] The instructor says it may feel a little overwhelming and confusing in the first days, but as the course goes on and the basics settle, it will not be hard. Regression and classification may seem difficult at first, and that is fine.

### Why the loss is the squared error over two

[01:12:25] The instructor moves on to two questions: why the update needs a learning rate, and why the loss function is not simply the error e_i = y_i - y_hat_i but e_i^2 / 2 (slide 6, M page 17). The reason is the partial derivative.

[01:13:28] The partial derivative is taken to minimise the error. From optimisation, to find a maximum or minimum one takes the derivative and sets it equal to 0. So the main condition is that the loss function must be differentiable. If it cannot be differentiated, the loss cannot be optimised this way. The mean squared error is differentiable (written on slide 6: "Loss function must be differentiable" and "MSE is differentiable").

[01:14:32] That is why the loss was chosen this way. Because it is differentiable, gradient descent on it will converge, and the curve has a bowl shape [heard: bound shape]: if the mean squared error is plotted, the curve looks like a bowl (drawn on slide 6; M pages 18 and 19 describe the surface as convex with one global minimum). The loss was chosen to get this bowl-shaped curve. To show how the errors are plotted, the instructor gives an example of actual and predicted values (slide 6):

| y | y_hat | y - y_hat |
|---|-------|-----------|
| 1 | 1.2   | -0.2      |
| 2 | 1.9   | 0.1       |
| 3 | 2.8   | 0.2       |

[01:15:34] The errors y - y_hat are -0.2, 0.1 and 0.2. They are squared to remove the negative signs, because an error can be in the positive direction or the negative direction; after squaring, every value is positive. Squaring and then dividing by two gives a set of values.

[01:16:38] If this error is plotted, it forms a bowl shape, and that is why this loss is used for linear regression. The advantage of the bowl shape is that the function is differentiable at every point: at this point, at that point, anywhere on the curve the derivative exists. So the partial derivative of the function can be taken. The instructor says this will now be looked at in more detail.

### Gradient descent down the bowl

[Q] [01:17:27] A student asks whether the bottom of the bowl, where the slope is 0, is where the function is minimised.
[A] The instructor says yes, exactly, and that this is the next point: the derivative of the loss [heard: additive of the laws] with respect to the weights and bias. Suppose training starts at a point high up on the bowl, where the error is very high to begin with (drawn on slide 7). The instructor writes the weight update again:

w_new = w_old - eta * dL/dw

[01:18:49] When the weights are updated, the loss starts to decrease. The minus sign is in the formula because the aim is to bring the point as close as possible to the bottom, to minimise the error, so the step must go downhill. With the minus sign, it does not matter where on the bowl training starts: from either side it ends up at the bottom. So the starting point, meaning the initial weights and biases, is not something to worry about, apart from a few conventions. Whenever the weights are updated along the slope, the bowl shape ensures that the step goes downhill.

[01:19:51] Because of the bowl shape and the minus sign, the error keeps moving down, step after step. At the bottom the error is at its minimum, and that is the point to stop. The values of the weights and biases at that point are the final values, and training stops there.

### What the learning rate does

[01:19:51] The learning rate eta scales the step: it multiplies the derivative of the loss with respect to the weights and biases, so it scales the move in the direction of the gradient. From this one can see how the learning rate affects training.

[01:20:52] If the learning rate is high, the steps are larger. With a very large learning rate the point moves fast, and then there is a chance it will not land at the bottom: it skips past the minimum and moves up the opposite side. That is not desirable. The other way round, if the learning rate is too small, the point barely moves; it crawls at a very small rate, and training slows down (M page 23: too large may overshoot the minimum, too small gives slow convergence).

[01:21:55] So with a very high learning rate the point moves around quickly and may miss the optimum, and with a very small one it crawls down and training is very slow. That is why choosing the learning rate matters.

[Q] [01:22:13] A student asks why a learning rate is needed at all: without one, the slope still gives a value, so the point would still slowly approach the bottom.
[A] The instructor answers that the step has to be scaled. Without a learning rate, yes, the point will still crawl down, but there is no way to control it: the learning process cannot be controlled without the learning rate. It all depends on the mathematics. With a learning rate, one can control whether training is fast or slow; without one, there is no control over training. The student says it would be slow but would still happen. The instructor agrees that it would happen, but with no control over it.

[Q] [01:23:09] A student asks whether this can be seen with values, for example a learning rate of 0.5, perhaps plotted on a graph.
[A] The instructor says that this is why different values must be tried: nobody knows the best learning rate in advance. One tries 0.1, 0.01, 0.5 (written on slide 7 as a list of values for eta) and checks the results. That is why the learning rate is a hyperparameter: it is not known which value is optimal, so several are tried to see for which one the loss function converges properly and quickly enough. The aim is to converge efficiently, not only to converge: to converge within a finite amount of time.

[Q] [01:24:21] The same student says that in that case there could be multiple possibilities, multiple iterations.
[A] The instructor begins to answer that yes, with multiple possibilities the loss can shoot up... (the part ends here, mid-answer; the answer continues at the start of part 5).
