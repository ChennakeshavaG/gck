## Part 2 of 7 (00:20:47 to 00:42:58)

This part finishes the derivation of the gradient descent update rule for linear regression with one input, written by hand on slides 2 and 3. The instructor completes step 2 (the derivative of the error with respect to the prediction), does step 3 (the derivative of the prediction with respect to the weight), joins the three steps with the chain rule to get the derivatives of the loss with respect to the weight and the bias, and explains why the chain rule is needed. The instructor then writes the update rules for the weight and the bias, and on slide 4 links them to the slope and intercept of a line, y = mx + c, showing how changing the parameters moves the line until the error is smallest. Many student questions are about the minus sign in step 2.

### Step 2: the derivative of the error with respect to the prediction

[00:20:47] (Slide 2.) The setting from part 1: the error for data point $i$ is $e_i = y_i - \hat{y}_i$, the loss is $L_i = \frac{1}{2} e_i^2$, and the prediction is $\hat{y}_i = w x_i + b$, with $w$ the weight and $b$ the bias. Step 1 gave $\frac{\partial L_i}{\partial e_i} = e_i$. In step 2 the instructor takes the partial derivative [heard: Daily Retrieval] of $e_i$ with respect to $\hat{y}_i$. Since $e_i = y_i - \hat{y}_i$, this is $\frac{\partial (y_i - \hat{y}_i)}{\partial \hat{y}_i}$. The term $y_i$ is a constant with respect to $\hat{y}_i$, so its derivative is zero, and what is left is minus the derivative of $\hat{y}_i$ with respect to $\hat{y}_i$, which is $-1$:

$$\frac{\partial e_i}{\partial \hat{y}_i} = \frac{\partial (y_i - \hat{y}_i)}{\partial \hat{y}_i} = 0 - 1 = -1$$

[Q] [00:21:33] A student asks the instructor to repeat step 2.

[A] [00:21:38] The instructor says that $e_i$ is $y_i - \hat{y}_i$, and in step 2 that value has simply been put in place of $e_i$. Then the partial derivative of $y_i - \hat{y}_i$ with respect to $\hat{y}_i$ is taken; this is simple mathematics.

[Q] [00:22:09] A student says the derivative itself is clear, but asks how $y_i - \hat{y}_i$ came into the picture from the derivative of $e_i$.

[A] [00:22:19] Because $e_i$ is defined as $y_i - \hat{y}_i$ (written at the top of the slide). The instructor has only replaced $e_i$ by its definition. The student says this is now understood.

[Q] [00:22:36] Another student asks how the result came to $-1$.

[A] [00:22:42] The instructor says this is simple partial derivative maths: $y_i$ is a constant term, and $\hat{y}_i$ has a minus sign in front of it, so the derivative is $-1$.

[Q] [00:22:40] A student asks whether $y$ is being treated as a constant, and (at 00:23:05) why it is taken as a constant when it is a value being put in.

[A] [00:23:09] The instructor says this is just the mathematical way of taking a partial derivative: when differentiating with respect to $\hat{y}_i$, everything else, including $y_i$, is held constant. Another student adds that the derivative of a constant is zero, leaving $-1$ [unclear: the student's remark is garbled in the captions]. The instructor says that the chain rule will need this result, and moves on.

### Step 3: the derivative of the prediction with respect to the weight

[00:23:15] (Slide 3.) In step 3 the instructor takes the derivative of $\hat{y}_i$ with respect to $w$. Since $\hat{y}_i = w x_i + b$, $\hat{y}_i$ is replaced by $w x_i + b$. The derivative of $w x_i$ with respect to $w$ is $x_i$, and the bias is a constant term whose derivative is 0, so

$$\frac{\partial \hat{y}_i}{\partial w} = \frac{\partial (w x_i + b)}{\partial w} = x_i$$

### The chain rule: derivative of the loss with respect to the weight

[00:24:17] (Slide 3.) The final derivative of the loss with respect to the weight is the product of the three steps. This is the chain rule: in the product the $\partial e_i$ terms cancel and the $\partial \hat{y}_i$ terms cancel, which leaves the derivative of the loss with respect to the weight. That was the target, because the aim is to find the derivative of the loss with respect to the weight first. Putting in the values found, $\frac{\partial L_i}{\partial e_i} = e_i$ and $\frac{\partial e_i}{\partial \hat{y}_i} = -1$ and $\frac{\partial \hat{y}_i}{\partial w} = x_i$:

$$\frac{\partial L_i}{\partial w} = \frac{\partial L_i}{\partial e_i} \cdot \frac{\partial e_i}{\partial \hat{y}_i} \cdot \frac{\partial \hat{y}_i}{\partial w} = e_i \cdot (-1) \cdot x_i = -e_i x_i$$

[00:25:20] Putting $e_i$ back in terms of $y_i$ and $\hat{y}_i$:

$$\frac{\partial L_i}{\partial w} = -(y_i - \hat{y}_i)\, x_i$$

So taking the partial derivative of the loss with respect to the weight gives this.

### The derivative of the loss with respect to the bias

[00:25:20] (Slide 3.) In the same way, the partial derivative of the loss with respect to the bias is the derivative of the loss with respect to $e_i$, times the derivative of $e_i$ with respect to $\hat{y}_i$, times the derivative of $\hat{y}_i$ with respect to $b$. [00:26:26] The first two terms are the same as in the previous equation, so the product starts as $-e_i$. The last term is $\frac{\partial (w x_i + b)}{\partial b} = 1$. So

$$\frac{\partial L_i}{\partial b} = \frac{\partial L_i}{\partial e_i} \cdot \frac{\partial e_i}{\partial \hat{y}_i} \cdot \frac{\partial \hat{y}_i}{\partial b} = e_i \cdot (-1) \cdot 1 = -e_i = -(y_i - \hat{y}_i)$$

These are the two equations found: the derivative of the loss with respect to the weight, and the derivative of the loss with respect to the bias.

### Why the chain rule is needed

[Q] [00:26:41] A student asks what the purpose of the chain rule is here: why is it being done?

[A] [00:26:46] The instructor finishes writing the bias result first, then answers. [Instructor asks] Imagine trying to find the derivative of the loss with respect to the weight directly: is there any way? [00:27:48] Recall what the neural network looks like: $\hat{y}$ sits in the outermost layer and the input sits at the start, so the partial derivative cannot be taken directly. Going by the equations, there is no way to compute the derivative of the loss with respect to the weight directly. [Class] A student agrees that there is no way.

[00:28:35] The loss function is $L_i = \frac{1}{2} e_i^2$. It contains only the term $e_i$: the loss is a function of $e_i$. That is why the first step finds the derivative of the loss with respect to $e_i$, $\frac{\partial L_i}{\partial e_i}$. Next, $e_i$ is a function of $y_i$ and $\hat{y}_i$, so the second step finds the partial derivative of $e_i$ with respect to $\hat{y}_i$. [00:29:40] Then $\hat{y}_i$ equals $w x_i + b$, so it contains $w$, and now $\frac{\partial \hat{y}_i}{\partial w}$ can be found easily. When these are multiplied together by the chain rule, the $\partial e_i$ terms cancel and the $\partial \hat{y}_i$ terms cancel, and what remains is $\frac{\partial L_i}{\partial w}$. So the partial derivative of the loss with respect to the weight is found indirectly.

The instructor sums up why it cannot be done directly: the loss function has nothing called $w$ in it; it is a function of $e_i$. So the partial derivative is first taken with respect to $e_i$. [00:30:41] Again, $e_i$ does not contain $w$; it contains only $y_i$ and $\hat{y}_i$. So the partial derivative of $e_i$ with respect to $\hat{y}_i$ comes next. Only $\hat{y}_i$ has $w$ in its equation, so the partial derivative of $\hat{y}_i$ with respect to $w$ can be taken. Multiplying them together gives the derivative of the loss with respect to the weight. The same happens for the bias. These two partial derivatives, of the loss with respect to the weight and with respect to the bias, are what the update rule is built from.

### Correcting a sign

[00:31:57] While a student starts a question, the instructor corrects the board: one of the boxed results is missing its minus sign. It should read with a minus in front, $-(y_i - \hat{y}_i)$ [unclear: which of the two boxed results was corrected; the slide shows both with a leading minus].

### The gradient descent update rules

[Q] [00:31:52] A student asks how this is going to help: the derivative has been found, so what now?

[A] [00:32:29] The instructor says this will become clear. Recall the perceptron update rule seen earlier: the old values must be updated using a factor of the learning rate, and only then are the new weights and biases obtained. The main objective of machine learning, said repeatedly in class, is to minimise the error function by altering the weights and biases, that is, by altering the parameters. The parameters are first taken at random, and they may not be the right parameters to fit a model to the data points. [00:33:32] The only way to fit the right model to the data is to modify the parameters: take some random parameters and then modify them. Gradient descent does the same. The parameters are modified as

$$w_{\text{new}} = w_{\text{old}} - \eta \frac{\partial L}{\partial w}, \qquad b_{\text{new}} = b_{\text{old}} - \eta \frac{\partial L}{\partial b}$$

where $\eta$ is the learning rate [heard: meter, little, new job]. Both derivatives have already been found, so they can be put in. [00:34:38] The new weight is

$$w_{\text{new}} = w_{\text{old}} - \eta\, (y_i - \hat{y}_i)\, x_i\, (-1)$$

and with all these values known, the new weight can be computed. Similarly the new bias is

$$b_{\text{new}} = b_{\text{old}} - \eta\, (y_i - \hat{y}_i)\, (-1)$$

[Note, not said in this part: the two minus signs combine, so these read $w_{\text{new}} = w_{\text{old}} + \eta (y_i - \hat{y}_i) x_i$ and $b_{\text{new}} = b_{\text{old}} + \eta (y_i - \hat{y}_i)$, the form written later on slide 9.]

[00:35:40] This is how the bias and the weight are updated. When the weight and bias are updated at every step, the equation of the model keeps changing, and at the point where the error $y_i - \hat{y}_i$ falls below a threshold, the model is the best fit.

### The analogy with a line, y = mx + c

[00:35:40] (Slide 4.) If the linear regression model has the form $y = mx + c$, the parameters being learned for the line are $m$, the slope, and $c$, the intercept. [00:36:41] The model $\hat{y} = \theta x + b$ is analogous: the weight $\theta$ corresponds to the slope and the bias $b$ to the intercept. (The instructor writes the weight as $\theta$ on this slide.) When $m$ and $c$ change, the orientation of the line changes. In the same way, when $\theta$ and $b$ change, the orientation of the model changes. The instructor draws a few data points and several lines through them: one line is the model for one particular value of the weight and bias; [00:37:43] changing $\theta$ and $b$ gives another model, and another, and another. Changing the weights and biases changes the model. The model for which $y_i - \hat{y}_i$ is smallest is chosen as the final model. This is how machine learning works.

[00:37:43] Why update at all? Because otherwise no new weights are found. The method is: take a loss function, try to optimise it, and take the partial derivatives of the loss with respect to the weight and the bias. [00:38:44] This algorithm, everything done so far, is the gradient descent algorithm; that is why "Gradient Descent Algorithm" was written on the slide at the start (slide 2). The instructor asks the class to go through the steps once more: what the error was, what the loss function was, how $\hat{y}$ was represented, the steps of the partial derivatives, why the derivative of the loss with respect to the weight could not be found directly, and why it took three steps: [00:39:46] the derivative of the loss with respect to the error, then of the error with respect to $\hat{y}$, then of $\hat{y}$ with respect to the weight, multiplied together by the chain rule to get the equation. The derivative of the loss with respect to the bias was found the same way. The objective is to find new weights and biases. These equations are the gradient descent update rules.

[00:40:46] Why are they called update rules? Because they are how the weights and biases are updated. The weights and biases are updated because the objective is to modify them to get the best model. They are initialised at random, and that may not be the best fit, because $y_i - \hat{y}_i$ is an error: there are errors between the predicted and actual values. So the weights and biases are modified again and again to get the model that best fits the data points. That is why the example showed different values of $\theta$ and $b$, the weight and bias, forming different lines through the data points. [00:41:50] The one for which $y_i - \hat{y}_i$ is smallest is the best fit. This is analogous to the line $y = mx + c$, whose orientation changes with the values of its slope and intercept: $m$ is analogous to the weight, and $c$, the intercept, is analogous to the bias.

### Gradient descent and the perceptron

[Q] [00:42:40] A student asks whether what was derived holds only for the perceptron, or in general.

[A] [00:42:45] It was derived for gradient descent, in general, for linear regression. The student confirms it applies generally, not only to the perceptron. [00:42:58] The instructor says the class will compare the single perceptron update with what was found for gradient descent, and then it will be clear. The perceptron update is just a special case [unclear: the captions read "there are no gradient descent involved"]. Gradient descent is the general form of how weights and biases are updated for linear regression, so it is valid for both machine learning and deep learning. The instructor asks if there are other questions.

The part ends here; the next part begins with a student's question about the loss function at 00:43:44.
