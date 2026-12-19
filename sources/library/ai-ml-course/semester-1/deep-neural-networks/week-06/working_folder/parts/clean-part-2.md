## Part 2 of 7 (00:22:20 to 00:38:30)

This part opens in the middle of the instructor's answer to a student's question about polynomial regression and nonlinearity (begun at the end of part 1). The instructor finishes the point that a neural network is linear regression plus a nonlinear activation, then turns to how a network is trained. The rest of the part works through the one-neuron example from the document `neural-modelling.docx` (section "Simplified Math Example: One Neuron"): the forward pass in full, the update rule for the weight and the bias, the problem that the loss contains no weight or bias directly, and the first step of the backward pass, the derivative of the loss with respect to the output. There are no slides in this part; the instructor works on the document and writes on screen.

### Neural networks as linear regression plus a nonlinearity (end of the answer from part 1)

[00:22:20] The instructor continues the example from part 1. For a two-input system, linear regression gives y = w1 x1 + w2 x2 + b. The question is what transformation is applied to it. For a sigmoidal transformation the output becomes

$$y = \frac{1}{1 + e^{-(w_1 x_1 + w_2 x_2 + b)}}.$$

This is what the class was already doing: linear regression, after a nonlinear sigmoid transformation, becomes logistic regression, that is, binary classification. So linear regression plus a nonlinearity is a neural network.

[00:22:20] This is why there is no point in putting a nonlinear activation function into plain polynomial regression: there are other methods for that. When the data points are nonlinear, that is when advanced models such as neural networks are worth using. [Class] [00:23:34] A student says okay.

### Setting up the training example: one neuron, one input (neural-modelling.docx)

[00:23:38] The instructor says the class will now see how training works, and opens a note (the document `neural-modelling.docx`) to explain it. The instructor checks that the page is readable on the black background; students say it is.

[00:25:03] The instructor plans two examples to formulate the problem: one with a single input and one with two inputs. The first is the single-input case. Consider a single neuron with one input, one weight, one bias and a sigmoid activation function:

- input x = 2
- weight w = 0.5
- bias b = 0.1
- activation function: the sigmoid, $\sigma(z) = \frac{1}{1 + e^{-z}}$
- target output t = 0.8
- loss function: the mean squared error, $L = \frac{1}{2}(y - t)^2$ [heard: "POPPOPPU into" for "half into"]

[00:26:06] The loss is written as (y minus t) squared because y is the predicted value and t is the actual value, and the difference between them is squared.

### Training has two parts: the forward pass and the backward pass

[00:26:06] The instructor asks the class to listen very carefully: training a neural network is broken into two parts, the forward pass and the backward pass. In the forward pass the network only predicts the output. The instructor copies the given values (x = 2, w = 0.5, b = 0.1, the sigmoid, t = 0.8 and the loss function) into a working area on screen to make the steps easier to follow.

[00:28:13] The purpose of the forward pass is to calculate the predicted value and compute the loss. Every neural network's training is made of these two things, the forward pass and the backward pass. The backward pass is done through what is known as back propagation, and back propagation is achieved through something the class already knows: gradient descent. For the moment the instructor concentrates on the forward pass, how the value of y is predicted.

### The forward pass, worked

[00:29:15] Step 1, the weighted sum. There is only one input, so

$$z = wx + b = 0.5 \times 2 + 0.1 = 1.1.$$

[00:29:15] Step 2, the sigmoid transformation of z:

$$y = \sigma(z) = \frac{1}{1 + e^{-1.1}} \approx 0.75.$$

[00:30:15] This y is the predicted value. The actual value, the target, was 0.8. Step 3, the loss, from the loss function:

$$L = \frac{1}{2}(0.75 - 0.8)^2 = \frac{1}{2}(-0.05)^2 = 0.00125.$$

So there is a loss: the actual value should have been 0.8, but the network predicted 0.75.

[00:31:16] The question is how to minimise this loss: the error must go down from 0.00125 to some new, lower value. That is where back propagation comes in. In the forward pass the class has calculated y and computed the loss, and here the forward pass is complete.

### The only way to reduce the loss: change the parameters

[Instructor asks] [00:31:16] What is the only way to reduce this loss?

[00:31:16] The instructor answers: the only way is to modify the parameters taken at the start, because there is nothing else to change. Those parameters were two: the weight on the input x, initialised to 0.5, and the bias, initialised to 0.1 (the instructor calls the bias "the weight associated with the bias"). Back propagation adjusts this weight and this bias, modifying the parameters of the network so that the error goes down. (The instructor said "goes up" here, a slip: the aim stated throughout is to reduce the error.)

[00:32:20] To do that, one must find the derivative of the loss function with respect to the weight, and the derivative of the loss function with respect to the bias. Then these gradients are used to compute the new weight and bias (the instructor said "the new loss"; the formulas that follow are for the new weight and bias). This is the gradient descent update:

$$w_{\text{new}} = w_{\text{old}} - \eta \frac{\partial L}{\partial w}, \qquad b_{\text{new}} = b_{\text{old}} - \eta \frac{\partial L}{\partial b},$$

where $\eta$ is the learning rate.

[00:33:26] The old weight and the old bias are known (0.5 and 0.1), and a learning rate will be given, so those values can be filled in. The only work that remains is to find the gradient of the loss with respect to the weight and the gradient of the loss with respect to the bias. Back propagation is what gives these: how to find the derivative of the loss function with respect to the weight, and with respect to the bias [heard: "bikes"].

### The loss has no w or b in it directly

[00:34:27] The instructor says there is a very important thing to note here [heard: "to MOHITE share"].

[Instructor asks] [00:34:27] Does the loss function have any w in it? Does it have any b [heard: "beta"]?

[00:34:27] Looking at the equation $L = \frac{1}{2}(y - t)^2$ closely, there is no direct connection to w or b. So how can the derivative be taken, when this equation does not contain w or b directly? That is the problem faced when taking the partial derivative of this loss function: the aim is its partial derivative with respect to the weight and with respect to the bias, but the loss has no w and no b in it.

[00:35:28] So instead, the first thing computed is the derivative of the loss function with respect to y.

### The first backward step: the derivative of the loss with respect to y

[Instructor asks] [00:35:28] When the partial derivative of the loss function with respect to y is taken, what does it become?

[00:36:44] The instructor waits for an answer and repeats that the class is only finding the partial derivative of this loss function. No answer from the class is recorded. From about 00:36:44 to 00:38:30 the instructor works on screen in near silence (only a few words are captured), bringing the expression into the working area.

[00:38:30] The instructor restates the point: as can be seen, there is no direct relationship between the loss function and the weight and bias. The loss equation contains only $\frac{1}{2}(y - t)^2$, so the class finds $\frac{\partial L}{\partial y}$ first; why this is done will become clear soon. The derivative of the loss with respect to y is simply y minus t. The instructor begins writing out the derivative of $\frac{1}{2}(y - t)^2$ with respect to y step by step.

The part ends here, in the middle of that derivation; part 3 continues it.
