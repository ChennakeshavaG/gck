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
