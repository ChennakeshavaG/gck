# Transcript: Deep Neural Networks, week 3

Lecture held 2026-11-15, about 00:00:20 to 02:19:38: linear neural networks for regression (gradient descent for one neuron derived with the chain rule, the matrix form, the loss and the learning rate, a worked step, the auto MPG notebook, metrics and practical tips). Made readable from `../transcript.vtt` in seven parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named, and the instructor is not given a pronoun. "Slide N" is `../slides.pptx` (pictures of the board), typed out in `slides.md`; "M page N" is `../module3-linear-nn-regression.pdf`, typed out in `materials.md` with the solution document and the notebook.


---

## Part 1 of 7 (00:00:20 to 00:19:38)

Deep Neural Networks, week 3, held 2026-11-15. This part opens the class on linear neural networks for regression. The instructor recaps the earlier sessions on the board: the perceptron's prediction y hat = theta^T x + b, the picture of a small network (input, hidden and output layers), how the sum over features turns into matrix form with theta transpose, and the perceptron learning rule for the weights and the bias. The instructor then begins the derivation of gradient descent for a single neuron: the error, the loss function (one half of the squared error), and step 1 of the chain of partial derivatives. The work is done on the board, not from the deck, so no slide numbers are given. The greeting and the check on the recording are left out.

### Course notes

- [00:01:44] A student asks for today's slides before the session. The instructor will use the slides later in the class and will share them at the break, which comes after the first hour of the two-hour class.

### Recap: the perceptron's prediction and the shape of a network

[00:01:03] The instructor asks whether students have gone through the first two lectures again, and whether anyone has questions on them. No one does.

[00:02:12] The instructor recaps what the class has covered so far: the basics of artificial neural networks, the perceptron, and the perceptron's limitation, that it cannot separate data that is not linearly separable. It can only build a decision boundary that separates linearly separable data.

[00:02:12] The perceptron's function, at the simplest level, is

    y_hat = theta x + b    [heard: "Y hat equal to. Peter. Plus."]

[00:03:15] Here x is the feature, b is the bias, y_hat is the predicted value, and y is the ground truth, the true value. [unclear: a stray word "GUDDI" in the captions, probably "good" or "right"]

[00:03:15] To connect this back to networks, the instructor draws a small one: two inputs, a hidden layer, and an output, with every node of one layer connected to every node of the next. These are the input layer, the hidden layer and the output layer, and the output predicts y_hat [heard: Y bar]. The inputs are labelled x1 and x2, or x0 and x1; the input x0 has the associated weight 1, and the other weights are theta [heard: T Tower]. [unclear: exactly which input carries which label in the drawing]

### Recap: from a sum to matrix form (theta transpose x)

[00:05:03] The second point of the recap is how the perceptron, a single neuron, updates or learns; this is called perceptron learning. Before the update rule, the instructor writes the prediction in two equivalent forms:

    y_hat_i = theta^T x_i + b = sum_{j=1}^{d} theta_j x_{ij} + b

[heard: "Theta transpose XI plus P. ... K equal to 1 to T. Peter G. Kicks off. Ai. G. plus B"]

[00:06:04] To see why these are the same, write y_hat out in full:

    y_hat = theta_0 x_0 + theta_1 x_1 + theta_2 x_2 + ... + theta_n x_n

[00:06:04] This can be put in matrix form. Theta is a column of weights, theta = [theta_0, theta_1, theta_2, ..., theta_n]^T, and x is a column of features in the same way, x = [x_0, x_1, ..., x_n]^T. The outputs form a column too: y_1, y_2, and so on, one for each record.

[00:07:47] Two columns cannot be multiplied as they stand. To multiply them, theta must be transposed, which turns it into a row: [theta_0, theta_1, ..., theta_n]. The row theta^T times the column x then multiplies term by term and adds up, giving back

    theta^T x = theta_0 x_0 + theta_1 x_1 + ... + theta_n x_n

[00:08:48] Now replace theta_0 x_0 by the bias term, because the bias is exactly theta_0 x_0 (with x_0 = 1). The expression becomes

    theta_1 x_1 + ... + theta_n x_n + b = sum_{i=1}^{n} theta_i x_i + b

So the sum form and the matrix form are the same equation, and this is how it is written in matrix form.

[00:09:52] The instructor asks for doubts and says this part is very simple.

[Q] [00:09:52] A student asks about the first summation. The student expected only theta_j times x_j, summed from j = 1 to d. Where does the i come from, in sum_{j=1}^{d} theta_j x_{ij} + b?

[A] [00:10:37] The two indices count different things. One is the count of instances (how many records there are) and the other is the feature space (how many features there are). That is why the term is written x_{ij}. For example, x1 is feature one, but it appears in, say, 100 instances, so its values are written x11, x12, ..., up to x1,100. Think of one index as j and the other as i. The next feature is then written x21, x22, and so on. The student says this is understood.

[00:11:44] The instructor restates the main point: the sum sum_{i=1}^{n} theta_i x_i + b equals theta^T x_i + b, and one form can be swapped for the other. Matrix form is used because, in the same way, it can hold many weights for many features, and many instances. The outputs come out as y1, y2, and so on, because each instance (each record) has its own one ground truth value.

### Recap: the perceptron learning rule

[00:12:48] The instructor recalls the perceptron learning rule from the end of the previous class. The weight update is

    theta_j(new) = theta_j(old) + eta * e_i * x_i

where eta is the learning rate, e_i is the error for one particular instance, and x_i is the input. The error is

    e_i = y_i - y_hat_i

This is the weight update for one particular feature.

[00:13:51] For the bias, the update is

    b(new) = b(old) + eta * e_i

There is no x in the bias update because the bias always gets an input of 1: theta_0 x_0 = b with x_0 = 1, so theta_0 and b are the same thing [unclear: "theta 0 and BR and Analysis", probably "theta 0 and b are analogous"]. So the new bias is the old bias plus the learning rate times the error. The error can also be written delta e_i [unclear: "delta EI ... the A dot A dot"]: it is the ground truth minus the predicted value, e_i = y_i - y_hat_i.

[00:14:54] The instructor stresses that this is a special case of an update. There is no gradient descent in perceptron learning. The single neuron starts with a random weight and then simply applies this rule.

### Gradient descent for a single neuron: the error and the loss

[00:14:54] Now the class moves on to regression. The instructor will teach gradient descent in detail: how the weights and biases are actually updated for linear regression using a neural network. The instructor asks the class to follow the mathematical calculation very carefully and to interrupt with any confusion.

[00:16:31] Start with the error function:

    e_i = y_i - y_hat_i

and take the loss function

    L = (1/2) e_i^2

[heard: "The AIMLCZG laws. Amns. Apple. EI square"]. The objective of any machine learning algorithm is to optimise this loss function, that is, to minimise it: to make y - y_hat as small as possible.

[00:17:32] Students may ask why the error is squared and why it is multiplied by one half; the instructor says this will become clear shortly. Over the last two classes the loss was simply y - y_hat. Here the loss is half of e_i squared. The square is there because this is the squared error, as in mean squared error. The mean is not taken yet, because for now gradient descent is worked out for only one neuron (and one instance). The equation will be generalised step by step to n features and n instances, and the mean will come in then.

[00:18:34] To sum up so far: the error is e_i = y_i - y_hat_i, the loss is L = (1/2) e_i^2, and the prediction is

    y_hat_i = w x_i + b

where w is the weight and b is the bias.

### Step 1: the derivative of the loss with respect to the error

[00:18:34] The instructor says this derivation is so important that anyone working in machine learning and deep learning will need to remember it for the rest of their life, and asks the class to listen carefully and ask every question they have.

[00:18:34] Step 1 is the partial derivative of the loss with respect to the error:

    dL/de_i = d/de_i [ (1/2) e_i^2 ] = (1/2) * 2 e_i = e_i

The 2 from the square comes down and cancels the one half, leaving e_i. (This is the reason for the one half.)

[00:19:38] Step 2 will differentiate the residual (the error) with respect to the prediction. The part ends here, mid-sentence, as the instructor starts step 2: the derivative of e with respect to y_hat. Part 2 continues from this point.

---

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

---

## Part 3 of 7 (00:43:44 to 01:02:41)

This part closes the single-feature derivation and moves to the module PDF. Answering a student, the instructor makes clear that there is no hidden layer yet: the model is one input, one weight and one bias, with the squared-error loss, and the same loss averaged over N observations is the general form (slide 4, the hand-drawn single neuron). The instructor then revises from the module PDF: what regression is (M page 4), the linear model and its weights and bias (M page 7), three examples with one, two and three features (M page 8), the scatter plot with a fitted line and the true line (M page 9), and the matrix form of the data (M page 12). The part ends partway through a hand-worked example of the design matrix on a small table of five rows (slide 5).

### No hidden layer yet: one input, one weight, one bias (slide 4)

[Q] [00:43:44] A student asks whether this loss function is the one for every neural network, and then whether it is applied at every hidden layer.

[A] [00:43:49] The instructor says it is the standard loss function normally taken for linear regression. On hidden layers: the class has not come to the idea of a hidden layer yet. What has been done so far is only this: the inputs form the input layer, each input x_i is multiplied by its weight, and the products are summed together. On the basis of that sum, y is predicted. There is no hidden layer as of yet. The equation is for a single input whose terms are accumulated, and that is all that was done, to learn the concept for deep neural networks and regression without a hidden layer. If the number of features is small, the equation becomes even simpler.

[00:45:52] With one input x_1, there is one weight theta_1 associated with it, and a constant bias term b. So the model becomes

$$\hat{y} = \theta_1 x_1 + b$$

and that is the simple model worked on so far (on slide 4 it is drawn as a single neuron: x_1 goes in with weight theta_1, b feeds the same node, and the output is $\hat{y}$). The idea of dividing by N comes in only when more inputs are considered. For now it is a single input and a single output, with a single weight and a single bias. When there are multiple inputs, the equation becomes

$$\hat{y} = \sum_{i=1}^{N} \theta_i x_i + b$$

[heard: "ETA IXSPI will one"].

[00:47:45] The loss function in the single case was

$$L = \tfrac{1}{2} e_i^2 = \tfrac{1}{2}\left(y_i - \hat{y}_i\right)^2$$

When this is done over N observations, as explained earlier, it becomes

$$L = \frac{1}{2N} \sum_{i=1}^{N} \left(y^{(i)} - \hat{y}^{(i)}\right)^2$$

(The instructor says "N number of layers" at first and then "N number of observations"; the board on slide 4 shows the sum over i from 1 to N of the squared differences, divided by 2N.) That is the loss for N observations and N inputs; when there is a single input it is the simple form, because there is only one term.

[00:48:52] The instructor repeats that there is no hidden layer at this point. Later the class will see code, a demonstration of how this works in practice, and will learn more about the learning step. The instructor asks if there are questions on the derivation. The single-feature form can be turned into the general form without any issue: taking the sum and dividing by N is for more observations and features, and the class will come to that shortly. First the basic case must be understood: how it is done for a single feature without any hidden layer, how the single weight is updated, how the bias is updated, and what the architecture looks like when drawn as a diagram.

[Q] [00:50:41] A student asks whether the symbol in the weight and bias updates is the learning rate.

[A] [00:50:46] The instructor says yes, eta is the learning rate.

[Q] [00:50:55] The same student asks the instructor to show where in the slides these derivations can be found, so the class can match them with what was taught.

[A] [00:51:06] The instructor says yes, and goes back to the slides (the module PDF) to revise the concept from there.

### What regression is (M page 4)

[00:51:10] x is a feature vector that belongs to a d-dimensional real space, which is why it is written $x \in \mathbb{R}^d$: there can be several features x_1, x_2, x_3, all real values. The real-valued target y also belongs to $\mathbb{R}$. The idea is to learn a function $f : \mathbb{R}^d \to \mathbb{R}$, so the function maps into the real numbers, such that y is a function of x: y is nothing but a function of the input feature vector. That is why the goal is written $y \approx f(x)$.

[Instructor asks] [00:52:13] Why is the approximate sign there?

[00:52:13] The instructor answers: because the model can never be perfect. If it were $y = f(x)$, the ground truth and the predicted values would always be exactly the same, which is not possible. So the aim is to learn a line that approximates the data, covers most of the data points and gives a well-fitting model. It is never equal: if it were, $\hat{y}$ and y would always be the same. There will always be a small margin of error between the actual y and the predicted y, so the relation is approximately equal, not exactly the same.

### The linear model, and examples with one, two and three features (M pages 7 and 8)

[00:52:13] The original equation is

$$y = w_0 + w_1 x_1 + w_2 x_2 + \cdots + w_d x_d$$

[00:53:16] Here w_0 is the bias, the same thing as b in the earlier derivation. What is being learned are the weights w_0, w_1, w_2, up to w_d. x_1, x_2, up to x_d are the input features, w_1, w_2, up to w_d are the weights, and w_0 is the bias term, the one called b before.

The instructor goes through the examples on M page 8:

- Salary prediction: one feature, years of experience, predicts the salary. $\text{Salary} = w_0 + w_1 \times \text{Years of Experience}$.
- [00:54:17] Crop yield prediction: two features, rainfall and fertilizer. $\text{Yield} = w_0 + w_1 \times \text{Rainfall} + w_2 \times \text{Fertilizer}$.
- Energy consumption: three features, temperature, hour and day. $\text{Energy} = w_0 + w_1 \times \text{Temperature} + w_2 \times \text{Hour} + w_3 \times \text{Day}$.

In each case w_0 is the bias, and the bias is compulsory. With one feature, one weight has to be learned; with two features, two weights, w_1 and w_2; with three features (temperature, hour and day), three weights. In all cases w_0, the bias, has to be learned as well. That is the objective.

[Instructor asks] [00:54:17] Why is this called linear?

[00:54:17] The instructor answers: because the relationship between the input and the output is assumed to be linear. [00:55:17] The instructor adds that it is assumed the data are linearly separable (the term the instructor uses here; M page 8 says only that the relationship between inputs and output is assumed to be linear), and that the equation is a linear equation.

### The fitted line and the true line (M page 9)

[00:55:41] M page 9 shows a scatter plot of training data, years of experience against salary, with two lines. The green dashed line is the true relationship, the perfect y. The red line is $\hat{y}$, the fitted line (its legend reads y = 2.48 + 1.35x). There is always a difference between the red line and the green dashed line, because of the error, the difference between $\hat{y}$ and y. That difference may be in the positive or the negative direction. At some points the two coincide, but in most places $\hat{y}$ and y differ. The blue dots are the training data points, and from them the model tries to find a meaningful relationship by adjusting the weights and the bias [heard: "the axes"].

[00:56:45] This is the simple case: one feature, years of experience, used to predict the salary [heard: "seller"].

### The matrix form of the data (M page 12)

[00:57:13] The data are organised into matrices. The inputs are x_1, x_2, x_3 up to x_N for the N instances. Each row of the design matrix is one training example: for the first instance $x^{(1)}_1$ up to $x^{(1)}_d$, for the second $x^{(2)}_1$ up to $x^{(2)}_d$, and so on to the N-th. The bias goes with an extra input x_0, and x_0 is always 1, so the leftmost column is all ones. That is why the design matrix is written

$$X \in \mathbb{R}^{N \times (d+1)}, \qquad X = \begin{bmatrix} 1 & x^{(1)}_1 & \cdots & x^{(1)}_d \\ 1 & x^{(2)}_1 & \cdots & x^{(2)}_d \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x^{(N)}_1 & \cdots & x^{(N)}_d \end{bmatrix}$$

The plus one comes from the bias term, from x_0: the column could be written x_0, x_0, x_0, but x_0 is always one, so all its values are written as one.

The target vector is $y = [y^{(1)}, y^{(2)}, \ldots, y^{(N)}]^\top$: for N instances there are N values of y. y^(1) is the value of y for the first instance, y^(2) for the second, [00:58:16] and y^(N) for the N-th.

The weight vector is $w = [w_0, w_1, w_2, \ldots, w_d]^\top \in \mathbb{R}^{d+1}$. These are the values to be learned: w_0 is the bias, and w_1, w_2, up to w_d are the weights. With one feature, only w_0 and w_1 are learned. With two features, w_0, w_1 and w_2. With three, w_0, w_1, w_2 and w_3. With d features, w_0, w_1, w_2, up to w_d. The input values X and the target values y cannot be altered: the input feature values and the targets stay the same. [00:59:17] The only thing that can be changed in this equation is w, and that is what is learned.

[Q] [00:59:23] A student asks about the design matrix: does the initial column of ones, the plus one in d + 1, stand for the bias? Is that column of ones just in this sample, or is it always like that?

[A] [01:00:07] The instructor first checks whether the question is why the design matrix has dimension N by (d + 1), and the student says it is about the first column of ones. The instructor says it is always true, because x_0 goes with the bias and x_0 is always 1.

[Q] [01:00:24] Another student remarks that it starts with one. A third student asks whether the one is the bias parameter, constant in the matrix.

[A] [01:00:27] The instructor asks them to wait a second, then writes it out on the board (slide 5):

$$\hat{y} = f(x) = w_0 x_0 + w_1 x_1 + \cdots + w_n x_n$$

The objective is to find w_0, w_1, up to w_n. w_0 has to be found, but x_0 is always one, so this becomes

$$\hat{y} = w_0 + w_1 x_1 + \cdots + w_n x_n$$

Because of x_0, the whole first column of the feature matrix X is ones, one for each instance. [01:01:41] The next entries are the values of x_1 for each instance, then x_2 for each instance, and so on (the instructor first misspeaks the order and corrects it: x_2 for the first instance, x_2 for the second instance, and so on). There is one extra dimension, the plus one, for the ones column. (Here the instructor says the matrix is N by d, while M page 12 and the board give N by (d + 1).)

### A worked design matrix on a small table (slide 5)

[01:01:41] To visualise it, the instructor writes a small data set on the board with two features and one label, with the x_0 column of ones added in front:

| x_0 | x_1 | x_2 | y |
|---|---|---|---|
| 1 | 2 | 3 | -1 |
| 1 | 3 | 4 | 2 |
| 1 | 4 | 9 | 3 |
| 1 | 5 | 20 | 4 |
| 1 | 6 | 9 | 5 |

[01:02:41] The instructor reads values off the table with the instance number as a superscript:

- The first value of x_1, $x^{(1)}_1$, is 2.
- $x^{(3)}_1$ is the third value of x_1: first, second, third, so 4.
- $x^{(5)}_1$: counting one, two, three, four, five, it is 6.
- The column x_2 is 3, 4, 9, 20, 9. $x^{(4)}_2$ is the fourth value of x_2: one, two, three, four, so 20.

(The part ends here, mid-example; part 4 continues with how the y values are read off and how the full matrix X is written.)

---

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

---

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

---

## Part 6 of 7 (01:44:12 to 02:03:04)

This part sets the perceptron update rule beside the gradient descent update and calls gradient descent the general form (on the instructor's handwritten slides, most likely slide 10). The instructor then walks through the notebook `module3_auto_mpg_regression.ipynb`: a single neuron trained by batch gradient descent on the Auto MPG data set. The steps are loading the data, the train and test split, scaling, the model, the mean squared error loss, the training loop with `tf.GradientTape`, the loss printed every 20 epochs, the test error and the two plots. Two students ask what an epoch is, how learning rates are chosen and whether `tape.gradient` is built in. The part ends by going back to the week 2 perceptron notebook (AND, OR and XOR) to show again that the perceptron rule is not gradient descent.

### The perceptron update rule against the gradient descent update (slide 10, likely)

[01:44:12] Carrying on from the end of part 5, the instructor has just written the perceptron update rule and now writes the gradient descent update below it as the most general case. The captions here are mostly lost [unclear: the instructor appears to write the loss as L = 1/2 (y - y hat)^2 and then the update for a weight w_i, w_i new = w_i old - eta dL/dw_i, which for this loss works out to w_i new = w_i old + eta (y - y hat) x_i].

[01:44:49] The bias term has no x_i beside it. The reason is that x_0 is always 1, so multiplying by it changes nothing and the term stays as it is. The instructor says this is the most general form: gradient descent is the general rule, and the perceptron update is a specific case of it [unclear: "where we have only one", possibly meaning the case with a single input or a single sample]. One line is the perceptron update and the other is the gradient descent update, and in both the weights are what is being updated. The instructor then moves to the code, to show how these equations work in practice.

### The notebook: single-neuron linear regression with batch gradient descent

[01:45:52] The notebook demonstrates single-neuron linear regression with batch gradient descent, which links to the hand calculation just done. It downloads the data set automatically from the UCI repository, from a URL in the notebook. The columns are MPG, cylinders, displacement, horsepower, weight, acceleration, model year and origin. The instructor counts seven features plus one label and says that for this problem MPG will be used to predict horsepower, so horsepower is the target label [unclear: the notebook does the reverse. Its code takes horsepower as the single input x and MPG as the target y, and its plot puts horsepower on the x axis and MPG on the y axis. The instructor swaps the two all through this part (see 01:47:56). The notebook's version is used below where the code is quoted].

[01:46:56] The data set has many features, but here only one feature is used as input, to predict the other. The instructor runs the import cell.

The cell that starts `import numpy as np`:

```python
import numpy as np
import pandas as pd
import tensorflow as tf
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
```

The next cell downloads the data set from the URL. The cell that starts `# Auto MPG dataset is downloaded automatically from the UCI repository.`:

```python
URL = "https://archive.ics.uci.edu/ml/machine-learning-databases/auto-mpg/auto-mpg.data"
column_names = ["mpg", "cylinders", "displacement", "horsepower", "weight",
                "acceleration", "model_year", "origin"]
df = pd.read_csv(URL, names=column_names, na_values="?", comment="\t",
                 sep=" ", skipinitialspace=True)
df = df.dropna().reset_index(drop=True)
df.head()
```

[01:47:56] The instructor shows the first few records: MPG values 18, 15, 18, 16, and horsepower values 130, 165. All the other features are dropped and only the one pair is kept. The instructor says X, the feature vector, is horsepower and Y, the target variable, is MPG [heard: "Npcl"], which matches the notebook, even though it is the opposite of what was said a minute earlier. The test set is 20% of the data. With 1,000 records, for example, 800 would be used for training and 200 for testing, to see how well the model performs.

The cell that starts `# Use horsepower as the single input feature and MPG as the target.`:

```python
X = df[["horsepower"]].values.astype("float32")
y = df[["mpg"]].values.astype("float32")
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

x_scaler = StandardScaler()
y_scaler = StandardScaler()
X_train_s = x_scaler.fit_transform(X_train)
X_test_s = x_scaler.transform(X_test)
y_train_s = y_scaler.fit_transform(y_train)
y_test_s = y_scaler.transform(y_test)

X_train_tf = tf.constant(X_train_s, dtype=tf.float32)
y_train_tf = tf.constant(y_train_s, dtype=tf.float32)
print("Training samples:", X_train_tf.shape[0])
print("Test samples:", X_test.shape[0])
```

[01:48:56] The data is scaled with the standard scaler [heard: "standard scalar"]. The instructor says the reason scaling is needed will come later. The output shows 313 training samples and 79 test samples, so the data set has 313 + 79 = 392 records in all, split 80% for training and 20% for testing. Because there is a single neuron, the model is y hat = w x + b, with one input feature x used to predict y hat. (The instructor again names MPG as x and horsepower as y hat here; in the notebook x is horsepower and y hat is the predicted MPG.)

The cell that starts `# Single neuron: y_hat = w * x + b`:

```python
w = tf.Variable(tf.random.normal([1, 1], stddev=0.01), dtype=tf.float32, name="weight")
b = tf.Variable(tf.zeros([1], dtype=tf.float32), name="bias")

def forward(X):
    return X @ w + b

def mse_loss(y_true, y_pred):
    return tf.reduce_mean(tf.square(y_true - y_pred))
```

### The loss, the learning rate and the training loop

[01:50:00] The loss is the mean squared error. `tf.square(y_true - y_pred)` is (y_i - y hat_i) squared, and taking the mean gives the MSE. There are 313 training instances. For each of the 313 samples you find y_i - y hat_i, square each error, add them all up and divide by 313:

MSE = (1/313) * sum_{i=1}^{313} (y_i - y hat_i)^2

The learning rate is 0.05 and the number of epochs is 200: the number of times the gradient will be used to update the parameters.

[01:51:04] So the update is applied 200 times. The instructor points out that in the hand calculation the update was done only once; here it is done 200 times with a learning rate of 0.05, while watching that the loss goes down over time. The update uses the same formula as before:

parameter new = parameter old - eta * gradient

where eta is the learning rate and the gradient is the derivative of the loss with respect to the weight and the bias. That is why the code finds `dw` and `db`, the gradients for the weight and the bias, through `tape.gradient(loss, [w, b])`.

[01:52:08] The gradient of the loss with respect to the weight is computed and stored as `dw`. Then `db` is found as the derivative of the loss with respect to the bias.

The cell that starts `eta = 0.05`:

```python
eta = 0.05
epochs = 200
loss_history = []

for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        y_pred = forward(X_train_tf)
        loss = mse_loss(y_train_tf, y_pred)

    # parameter_new = parameter_old - eta * gradient
    dw, db = tape.gradient(loss, [w, b])
    w.assign_sub(eta * dw)
    b.assign_sub(eta * db)

    loss_history.append(float(loss))
    if epoch == 1 or epoch % 20 == 0:
        print(f"Epoch {epoch:3d} | MSE: {float(loss):.6f}")
```

### What an epoch is

[Q] [01:52:26] A student asks for an example to explain epochs.

[A] [01:52:31] The instructor asks how many epochs were done in the hand calculation. [Class] The student agrees it was one. The epoch count there was 1, because the weight was updated only once. An epoch count of 200 means the loss function is worked out again with new weights and biases 200 times, so the gradient update happens 200 times. Doing 200 updates by hand is not possible, which is why the worked example showed only one: w new and b new were found once, so the epoch count was 1. In a program the process can run 200 times, updating the weights and biases each time and checking that the loss goes down.

[Q] [01:53:49] The student checks their understanding: say they try eta = 0.1 and update the weights 200 times, then try eta = 0.5. Do the epochs start again, so that they run another 200 for that learning rate?

[A] [01:54:06] The instructor says yes, that is exactly the point. You run each learning rate for 200 epochs and compare them to see which works best. The student says they have got it.

### How the learning rate is chosen

[Q] [01:54:31] Another student recalls that the instructor mentioned something like industry standards for learning rates, values shown to work better, and asks about them.

[A] [01:54:37] The instructor would not call them industry standards. Many people have done a lot of research on learning rates, which is why values like these are common. The rule of thumb the instructor gives: this data set is small and uses only one feature, and with too large a learning rate the training may not converge and may overshoot [unclear: "shoot out of the bubble card", probably overshoot the bowl-shaped loss curve]. That is why the learning rate here is small. If the data set is large and complex, a learning rate of 0.1 can be used. For example, with 100,000 records and 100 features the data matrix is 100,000 by 101 [heard: "1,00, 000 cross 1001"], a very big matrix.

[01:55:37] In that case a somewhat higher learning rate is used, because with a very small one training takes a long time to converge. So it depends on the problem.

### Is tape.gradient built in?

[Q] [01:55:58] The same student asks whether `tape.gradient` is a built-in function that works out the derivatives.

[A] [01:56:10] Yes. In practice, functions take care of the derivatives and the updates. The instructor worked one problem by hand to show what happens under the hood: finding the derivative, finding the gradient and computing one iteration (one epoch) by hand. Students should know how these functions work, because only running the program does not teach how gradient descent works or how the gradient update happens. That is why the class did the derivation first and the program second.

[01:57:11] In the update lines the new weights are simply assigned: eta times `dw` is subtracted from the weight and eta times `db` from the bias. Both gradients are multiplied by the learning rate.

### Watching the loss fall, and the test error

[01:57:46] The error is printed every 20 epochs (`epoch % 20 == 0`). With 200 epochs that gives 10 printouts, since 200 / 20 = 10 [heard: "200 modulo 20 is 10"]. (The code also prints epoch 1, so there are 11 lines in all.) At epoch 1 the MSE [heard: "MAC"] is 1.020. By epoch 20 it has fallen to about 0.399, and it settles at 0.387 [unclear: the instructor reads 0.387 as the epoch 20 value; the notebook output shows 0.399 at epoch 20 and 0.388 at epoch 40, reaching 0.387881 from epoch 60 on]. That is a large reduction.

Training output:

```text
Epoch   1 | MSE: 1.020252
Epoch  20 | MSE: 0.399420
Epoch  40 | MSE: 0.388051
Epoch  60 | MSE: 0.387883
Epoch  80 | MSE: 0.387881
...
Epoch 200 | MSE: 0.387881
```

Next comes the prediction on the test set. The test MSE is 22.15 [heard: "222.15"].

The cell that starts `X_test_tf = tf.constant(X_test_s, dtype=tf.float32)`:

```python
X_test_tf = tf.constant(X_test_s, dtype=tf.float32)
y_pred_test_s = forward(X_test_tf).numpy()
y_pred_test = y_scaler.inverse_transform(y_pred_test_s)   # back to the original MPG scale
test_mse = np.mean((y_test - y_pred_test) ** 2)
print(f"Test MSE on original MPG scale: {test_mse:.4f}")   # 22.1532
```

[01:58:52] The test data was not used in training, and on it the mean squared error is 22.15. (The training MSE of about 0.39 is on the standardised scale, while the test MSE of 22.15 is in the original MPG units, so the two numbers cannot be compared directly. The instructor did not mention this; the notebook's comments show it.)

### The plots: loss curve and fitted line

[01:58:52] The first plot shows how the loss falls over the epochs. After about 75 epochs the error has mostly converged: there is no real further reduction, only marginal changes, so training could be stopped there. Because the data set is very small, this many epochs is not needed. Looking at the graph, the error has mostly converged after 40 or 50 epochs. After that it falls only by tiny amounts that show in the numbers but not on the plot.

[01:59:57] The error is now steady. The second plot shows the data points and the model's predictions. The bold red line is the model learned after 200 iterations. The instructor reads the notebook's interpretation cell: the loss curve should fall as batch gradient descent updates w and b, and the red line shows the learned linear relationship between horsepower and MPG. The instructor puts it as what information horsepower takes from MPG, so that horsepower can be predicted from MPG alone [unclear: again reversed; in the notebook MPG is predicted from horsepower]. This is a single-neuron regression model. There are no hidden layers, as a student pointed out earlier, and there is no nonlinear activation function.

The plotting cell (starts `plt.figure(figsize=(10, 4))`) draws the training MSE against the epoch on the left and, on the right, the test points (horsepower on the x axis, MPG on the y axis) with the predicted line in red.

### The perceptron rule is not gradient descent: back to the week 2 notebook

[02:01:00] The update uses the gradient descent rule, not the perceptron update rule. The instructor compares this with the perceptron update rule from the previous class, where no gradient descent was done:

w new = w old + eta (y - y hat) x
b new = b old + eta (y - y hat)

The bias rule has no x in it. There is no derivative anywhere in the rule.

[02:01:00] The instructor opens the week 2 notebook (`module2_perceptron_xor.ipynb`, AND, OR and XOR gates) to recall the results. [02:02:01] OR converged after 5 epochs and AND after 7 (the instructor first said it the other way round, then corrected it). XOR never converged. Its targets were 0 1 1 0, but the prediction did not match [unclear: the instructor reads the prediction as 1 0 0 1; the notebook output shows 1 0 0 0, accuracy 0.25]. So the simple perceptron could not learn the XOR gate. For the OR gate the decision boundary is plotted cleanly: the perceptron finds a clear line that separates the two classes. For XOR this never happens.

[02:03:04] Even after many trials, the XOR decision boundary the perceptron comes up with still leaves some red dots on the wrong side; it cannot separate the classes. So a single perceptron is not enough to compute XOR. The instructor sums up that the perceptron update rule is different: it does not do gradient descent or take any derivative. It is only a special case. What the class learned today is the general case, gradient descent, which takes the derivative of the loss function with respect to the weights and the bias. The instructor asks for questions.

(The part ends here. Part 7 begins at 02:03:57 with a student's question about how this topic is examined.)

---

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
