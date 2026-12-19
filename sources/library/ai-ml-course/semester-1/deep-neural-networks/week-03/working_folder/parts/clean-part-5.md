## Part 5 of 7 (01:24:33 to 01:44:00)

This part finishes the discussion of the learning rate: how to choose one, and why the loss must be differentiable and bowl shaped. The instructor then works one step of gradient descent by hand on a single data point (x = 2, y = 5) and shows that the loss falls from 4.5 to 1.125. Next comes the tiny house price dataset of the module PDF (M pages 26 and 27), with an explanation of where the 1/N and the 1/2 in the loss come from when there are several instances. A student asks whether the updated weights are the final model. The part ends as the instructor starts to recall the perceptron update rule, just before the code.

### Choosing the learning rate

[01:24:33] (Continuing from the previous part, about a learning rate that is too small.) With a very small learning rate the loss can crawl down very slowly. As a student pointed out earlier, it will still converge, but there is no control over how the learning process behaves, and nobody knows in advance what the best learning rate is. There are rules of thumb. In practice one or two standard values of the learning rate are used, because many experiments have shown that these values work well, and they are taken as a benchmark. Even so, there is no guarantee that a benchmark value is right for the problem at hand. So one checks several learning rates and plots, for each, whether the error really comes down and how long it takes to converge.

[01:25:34] This is why, as the student suggested, one can plot graphs for different learning rates and see how the loss function behaves: plot the learning rate eta against the loss [heard: "meta versus loss function"] and look at how the loss responds to it. The basic idea is to take an optimal learning rate. For a start, take a learning rate that is commonly used for this kind of problem. For larger problems, take a set of learning rates and apply a grid search method.

[01:26:35] With a grid search one changes the learning rate and checks, for each value, how well the model converges and how far the error falls. This can also be done by hand: for a given problem, try different learning rates and look at how the error behaves and how quickly it shrinks.

### Why the loss must be differentiable and bowl shaped

[01:26:35] The second point: the loss function should be differentiable, and it should form a bowl shape, so that it can be differentiated at every point. That is why the mean squared error is taken as the loss. It is differentiable everywhere, and its global optimum can be found, because the bowl shape ensures that gradient descent will converge at some point. The instructor states this as: functions of this kind, differentiable and bowl shaped, are convergent. [01:27:42] That is the mathematical principle behind the method. (This matches M page 18, "Why squared error?": differentiable, convex, a single global minimum for linear models; which page was on screen cannot be told from the transcript.)

[Q] [01:27:59] A student asks whether the learning rate is called a hyperparameter.

[A] [01:28:02] The instructor says yes.

### Worked example: one step of gradient descent on one data point

[01:28:08] To check that the update rule really reduces the loss, the instructor works a simple problem with one variable [heard: "one VDML"], just for the mathematics. The values (written by hand on the screen):

- input x = 2, target y = 5
- initial weight w = 1 (a random first value)
- initial bias b = 0
- learning rate eta = 0.1

**Prediction.** The model is $\hat{y} = wx + b$. With these values, $\hat{y} = 1 \times 2 + 0 = 2$.

[01:29:09] **Error.** The target y was 5, so the error is $e = y - \hat{y} = 5 - 2 = 3$. With the initial random values of w and b, the error is 3.

**Old loss.** The loss is half the squared error: $L = \frac{1}{2} e^2 = \frac{1}{2}(5 - 2)^2 = \frac{9}{2} = 4.5$. This is the current loss.

[01:30:12] **Derivatives.** The derivative of the loss with respect to the weight was derived earlier in the lecture as $\frac{\partial L}{\partial w} = -e\,x$. The instructor first says "minus e times w" by mistake, a student answers "one", and the instructor corrects it at [01:31:07]: the formula is minus e times x, not w. So

$$\frac{\partial L}{\partial w} = -e\,x = -3 \times 2 = -6.$$

The derivative with respect to the bias was simply minus e:

$$\frac{\partial L}{\partial b} = -e = -3.$$

**Weight update.** The update rule is $w_{\text{new}} = w_{\text{old}} - \eta \frac{\partial L}{\partial w}$. The old weight was 1, so

$$w_{\text{new}} = 1 - 0.1 \times (-6) = 1 + 0.6 = 1.6.$$

[01:32:13] **Bias update.** In the same way,

$$b_{\text{new}} = b_{\text{old}} - \eta \frac{\partial L}{\partial b} = 0 - 0.1 \times (-3) = 0 + 0.3 = 0.3.$$

(The instructor says "0 + 0.2" here, a slip; a student says "plus 0.3" a moment later and the instructor uses 0.3.) Everything is done step by step.

**New prediction.** With the new weight and bias, $\hat{y}_{\text{new}} = w x + b = 1.6 \times 2 + 0.3$.

[Instructor asks] [01:33:14] Does the class agree?

[Class] [01:33:19] A student says yes; another adds "plus 0.3".

[01:33:20] So $\hat{y}_{\text{new}} = 3.2 + 0.3 = 3.5$. Earlier the prediction was 2; now it is 3.5.

**New loss.** The target is still 5, so

$$L_{\text{new}} = \frac{1}{2}(5 - 3.5)^2 = \frac{1}{2}(1.5)^2.$$

[Instructor asks] [01:34:25] Someone please work out 1.5 squared divided by 2 on a calculator.

[Class] [01:34:47] A student answers: 1.125.

[01:34:49] The instructor agrees: 1.125. The loss was 4.5 and is now 1.125, so it has dropped a great deal (the instructor says "up to 80%"; the exact drop is 75%, from 4.5 to 1.125) after just one iteration of gradient descent. The weight and bias were updated once with the gradient descent update rule and the loss went down. One continues in this way until $y - \hat{y}$ is approximately zero, [01:35:50] repeating the update again and again; the whole objective is to reduce the loss. The instructor says this should make clear how the derivative is related to reducing the loss, and what actually happens in gradient descent, now checked on a real problem.

[Instructor asks] [01:35:50] Are things clearer now? Does the class understand what is being done?

[Class] [01:36:27] Students say yes.

### The tiny house price dataset in matrix form (M pages 26 and 27)

[01:36:36] The instructor turns to the worked example in the module PDF. It has one feature, with values 1, 2, 3, and targets 2, 4, 5 (M page 26: predict house price from size). For $x_0$ a column of ones is written on the left of the input matrix. There are three instances, and the number of columns is the number of features plus one, so X is 3 by 2. This is how the problem is formulated in matrix form:

$$X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{bmatrix}, \quad y = \begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix}, \quad w = \begin{bmatrix} w_0 \\ w_1 \end{bmatrix}.$$

[01:37:40] For N instances the sum is divided by N. Here N = 3, so it is divided by 3, and because the loss carries a factor of one half, the factor in front becomes 1/6 (M page 27: $J(w) = \frac{1}{2N}\lVert Xw - y \rVert^2$, so $J(w^{(0)}) = \frac{1}{6}(4 + 16 + 25) = 7.5$). This is the same thing as the hand example, done for more points.

### Where 1/N comes from: the hand example with more instances

[01:37:40] In the hand example there was only one instance, (x, y) = (2, 5). With several values of x, one finds $y - \hat{y}$ for each instance and then divides by N. [01:38:44] (The instructor also says something like "our bias star is 1" here [unclear: probably a slip for the initial weight, which was 1].)

The instructor adds a second instance to the hand example, keeping w = 1 and b = 0. For the first instance the error is 5 - 2 = 3. For the second it is 6 - 3 = 3 (so the added point is x = 3, y = 6, predicted as 3). The squares are 9 and 9, and their sum is 18. One half comes from the loss formula, and another half from dividing by the two instances, so the loss becomes

$$L = \frac{1}{2} \cdot \frac{1}{2}(3^2 + 3^2) = \frac{18}{4}.$$

[01:39:51] Then a third instance is added, with an error of 2, whose square is 4. The sum of the squared errors is 9 + 9 + 4 = 22. One half comes from the formula and one third from the three instances, so the loss is

$$L = \frac{1}{2} \cdot \frac{1}{3}(9 + 9 + 4) = \frac{22}{6}.$$

(The instructor then says a word the captions give as "ADAK" [unclear: probably "average"].) This is why N comes in when the number of x values grows. In the hand example there was only one x. With more x values nothing else changes: for each instance one finds $y - \hat{y}$, [01:40:54] squares it, sums the squares over all instances, and divides by the total number of instances, be it two or three, together with the half that comes from the loss formula. Otherwise the procedure is the same.

[01:41:26] To restate: for any number of instances, each instance has its own error; square all the errors, sum them, and divide by the total number of instances:

$$J = \frac{1}{2N}\sum_{i=1}^{N}\left(y_i - \hat{y}_i\right)^2.$$

### Are the updated weights the final model?

[Q] [01:41:57] A student asks about the new values $w_{\text{new}}$ and $b_{\text{new}}$. Suppose eta = 1 were found to be the best value of the hyperparameter [01:42:16] (the instructor notes that in this example eta was 0.1). Would the $w_{\text{new}}$ and $b_{\text{new}}$ obtained this way be the final parameters of the model that fits the use case?

[A] [01:42:31] Yes. If one keeps going, the error may fall further at the next step. The example stopped after one iteration only to check that the error goes down. If the error threshold is lower still, one continues for another iteration, and another, and another. The final aim is that $\hat{y}$ be as close to y as possible; that is the final step.

### Recalling the perceptron update rule (start)

[01:43:17] Before going to the code, the instructor asks the class to recall one last thing: the perceptron [heard: "per second"] update rule, and how it differs from gradient descent. The update rule was $w_{\text{new}} = w + \eta\,(y - \hat{y})\,x_i$ [unclear: the captions give "W plus me time, too. Why? ... Exciting", read here as "w plus eta times (y minus y hat) times x i"].

The part ends here, in the middle of this recap of the perceptron rule; the code walk-through follows in part 6.
