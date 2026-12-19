## Part 2 of 7 (00:20:29 to 00:40:31)

This part continues the worked numerical example of one full training step for a small feedforward network (2 inputs, 3 hidden ReLU neurons, 2 sigmoid outputs, binary cross-entropy loss). The instructor finishes the binary cross-entropy loss (0.560), states the goal of making it smaller by backpropagation, and works through the backward pass: the output layer error delta[2], the gradients of the loss with respect to W[2] and b[2], and the start of the hidden layer error delta[1] using rule 2. On the way the instructor gives an analogy for what backpropagation does, explains why the bias gradient is not multiplied by anything, and reads out the three backpropagation rules. "Slide N" here means a page of the week 6 numerical deck, `../../week-06/module5-dfnn-numerical.pdf` (Module 5, DFNN Numerical). "Class notes page N" means `../../week-06/dfnn-class-notes.pdf`, the PDF that holds rule 1, rule 2 and rule 3.

### Finishing the binary cross-entropy loss (slides 15 and 16)

[00:20:29] The instructor finishes the second term of the loss. For the second output the ideal output is 0, so the y log(a) part is multiplied by zero; for the first output the ideal output was 1, so that part was multiplied by one. The rest of the formula is the same for both. The losses from the positive class and the negative class are summed, and the total loss comes to 0.560. In full, from slide 15:

L = -(1/2) [1 log(0.646) + (1 - 1) log(1 - 0.646) + 0 log(0.495) + (1 - 0) log(1 - 0.495)]
  = -(1/2) [log(0.646) + log(0.505)]
  = -(1/2) [-0.437 + (-0.683)] = 0.560

The instructor asks whether anyone has questions on how the formula and its logic gave this loss, and moves on when there are none. Slide 16 repeats the network diagram with the loss, 0.56.

### The goal: make the loss smaller with backpropagation (slide 16)

[00:21:30] The objective now is to minimise the loss: a loss of 0.560 is not wanted. The way to make it smaller is to update the weights through backpropagation, using the three rules. The instructor assigns them to the layers: rule 1 at the output layer, rule 2 between the output layer and the hidden layer, and rule 3 between the hidden layer and the input layer. (The instructor first says "rule one" twice and then corrects the last one to rule 3. Going by the class notes, rule 1 gives the error of an output neuron, rule 2 the error of a hidden neuron, and rule 3 the gradient of any weight.)

### Output layer error delta[2] (slides 17 and 18)

[00:21:30] The first step of the backward pass is the output layer error, which is predicted minus actual:

delta[2] = dL/dz[2] = a[2] - y = [0.646, 0.495] - [1, 0] = [-0.354, 0.495]

[00:22:33] The instructor calls this the simple error at the output, asks the class not to stay silent, and says this material matters for the rest of their working lives and not only for the exam, so they should interrupt at any problem. There is no hurry and it will be done slowly. A student says it is understood.

[Q] [00:23:18] A student asks whether the number 2 written in brackets on the slide is for the hidden layer.

[A] [00:23:30] The instructor says it is delta[2] [heard: Z tuna], the error at the output layer, which is why the superscript is 2. The hidden layer will use a different notation, because this one is the error at the output layer.

[Q] [00:23:58] A student asks whether the earlier error was the error of the complete forward propagation, and now the individual errors are being calculated.

[A] [00:24:06] The instructor says exactly, and gives a simple way to remember it. Suppose the total error is 10 units and it comes from three people together. That total is known first, but not how much of it each person made. Backpropagation works out how much of the error each one contributed: how much comes from the output layer, how much from the hidden layers, and how much from the input weights. Each layer's weights are then updated in proportion to its share. [00:25:13] That is the basic idea of backpropagation: find out how much of the error each player contributed, then update the weights in that layer to match. [00:25:35] Put simply, every layer contributes some part of the total error, so its weights are increased or decreased so that the error from that layer goes down. Only if the error from each layer goes down can the total error be expected to go down.

[Q] [00:26:15] The student asks whether the error between layers is always found in this same simple way.

[A] [00:26:26] The instructor recalls that last class the error at a layer was found with partial derivatives of the loss function with respect to the layer before. That is why the chain rule was used: there is no direct connection between the output and the input layer, because hidden layers sit in between, so the derivative of the loss with respect to the first weights and biases cannot be found directly. The intermediate partial derivatives were found first and multiplied together with the chain rule. That is the theory. In practice the shortcut rules, rule 1, rule 2 and rule 3, give the gradients at each layer. For the output layer, the derivative of the loss with respect to the output is simply the difference between predicted and actual (the instructor says "actual and predicted"; the slide computes a[2] - y), and that is what was just done.

[00:27:41] With that, the class can see how much each output neuron contributes to the error. This is backpropagation.

### Gradients for the output layer, dL/dW[2] and dL/db[2] (slides 19 and 20)

[00:27:41] The next step, which the instructor calls very important, is the gradients for the output layer. It uses a[1], the hidden layer output after the activation function: a[1] = [0.7, 0.0, 0.2]. (The instructor says the negative value "was kept"; in fact ReLU turned the negative pre-activation -0.1 into 0.0, which is why the middle entry is 0.) The loss is differentiated with respect to W[2] first because W[2] is the weight connected directly to the loss. W[1] must be updated too, but it has no direct connection to the loss, so the partial derivatives with respect to W[2] and b[2] come first.

[00:28:43] By rule 1 (the instructor's numbering; in the class notes this is rule 3, weight gradient = output of the neuron it comes from times the error of the neuron it goes into), the error delta[2] = [-0.354, 0.495] is multiplied by the previous layer's output:

dL/dW[2] = delta[2] (a[1])^T = [-0.354, 0.495]^T [0.7, 0.0, 0.2]
  row 1: -0.354 x 0.7, -0.354 x 0.0, -0.354 x 0.2 = -0.248, 0.000, -0.071
  row 2: 0.495 x 0.7, 0.495 x 0.0, 0.495 x 0.2 = 0.347, 0.000, 0.099

The instructor asks the class to keep open the PDF with rule 1, rule 2 and rule 3 from the last class, because the steps are clearer with it in front of them.

[00:29:44] The bias gradient is delta[2] itself:

dL/db[2] = delta[2] = [-0.354, 0.495]

For the bias the input is always 1, so the gradient is the error unchanged; it is not multiplied by 0.7 and 0.2. (The captions give the second value as "0.05"; the slide shows 0.495.) This is the gradient for the output layer: how much of the error is contributed from the output layer. The second part is the gradient for the hidden layer.

[Q] [00:30:45] A student asks the instructor to explain again why nothing is multiplied for the bias, when the weight gradients are multiplied with the error.

[A] [00:31:00] The instructor explains that the bias can be seen as a weight on an extra input x0, and x0 is a constant input of 1. The other inputs take values like 0.2 or 0.5, but this input is always 1; only its weight changes. The student says that is why x1 and x2 were multiplied. [00:31:56] The instructor gives another intuition from linear regression in the machine learning course: in gradient descent the partial derivative is multiplied by each feature. To update theta0 it is multiplied by x0, and to update theta1 by x1. Since x0 was 1, no feature value was multiplied in. The same happens here, and x0 is the counterpart of the bias. [00:32:40] The instructor asks the class to remember this and compare it with linear regression. The weights are multiplied by the hidden outputs because those outputs, after the ReLU [heard: RITU] activation, are what feed into those weights; nothing feeds into the bias, so its gradient is multiplied by 1.

### Hidden layer error delta[1] with rule 2 (slides 21 to 23, class notes page 5)

[00:33:18] Next, and very important, is the hidden layer error, which uses rule 2. Back to the analogy: the total error is known to come from three people, but not each one's share. The share from the output layer has been found; now comes the share from the hidden layer, and after that from the input layer. This is a three-layer network, so the error is found for each. The notation changes: delta[2] was the error at the output, and delta[1] is the error at the hidden layer.

[00:34:20] The calculation uses W[2], the initial output weights, and the error just found. The instructor opens the class notes PDF to rule 2. [00:35:32] Reading from it (class notes page 5):

- Rule 1, for an output neuron: delta = (predicted - actual) x slope of the output. This has already been applied.
- Rule 2, for a hidden neuron: delta = (sum of next-layer delta x connecting weight) x slope of this neuron.
- Rule 3, for the input layer, or any weight: gradient of a weight = output of the neuron it comes from x delta of the neuron it goes into.

These are the three rules to remember for backpropagation, and with the PDF handy [heard: hand B] the hidden layer calculation is easy to follow.

[00:37:01] From the output layer the class has delta[2] = [-0.354, 0.495], which the instructor here calls the losses from W[2], dL/dW[2] and dL/db[2] (both are built from delta[2]; dL/db[2] equals it). The hidden error is

delta[1] = (W[2])^T delta[2] ⊙ g'[1](z[1])

W[2] is taken as a transpose so that it and delta[2] can be multiplied. The second factor, g'[1](z[1]), is the slope of the activation at z[1], the layer before. [00:38:10] The left part, (W[2])^T delta[2], is worked out first. From slide 21, with W[2] = [[-0.1, 0.4, 0.6], [0.7, 0.2, -0.3]]:

(W[2])^T delta[2] = [-0.1(-0.354) + 0.7(0.495), 0.4(-0.354) + 0.2(0.495), 0.6(-0.354) + (-0.3)(0.495)]
  = [0.035 + 0.347, -0.142 + 0.099, -0.212 - 0.149]
  = [0.382, -0.043, -0.361]

[00:38:10] Then the right part. From the forward pass, z[1] = [0.7, -0.1, 0.2]. After ReLU the middle value was already 0. [00:39:13] Since 0.7 > 0 its slope is 1, and since 0.2 > 0 its slope is 1, so g'[1](z[1]) = [1, 0, 1]. The instructor explains this as: anything above 0 becomes 1 and anything less than or equal to 0 becomes 0, and connects it to this being a binary classification problem. (This is the derivative of ReLU, which is 1 for a positive input and 0 otherwise; it does not depend on the task being binary classification. Slide 24 notes that the dead neuron gets a gradient of 0, so no update.)

Combining the two parts gives delta[1]. The symbol ⊙ means element-wise multiplication. [00:40:13] This matches rule 2 exactly: the error of the next layer times the connecting weight, which measures how much that neuron contributed, times the slope at this neuron. (Using the order on slide 21, delta[1] = [0.382, -0.043, -0.361] ⊙ [1, 0, 1] = [0.382, 0.000, -0.361]. Slide 23 lists the first vector as [-0.043, 0.382, -0.361] and the result as [-0.043, 0.000, -0.361], which does not match the order on slide 21 or the ReLU slopes; the instructor does not read the numbers out in this part.)

[Instructor asks] [00:40:13] Any questions?

[Class] [00:40:31] A student says no.

(The part ends here, just after delta[1] is formed and before the hidden layer gradients.)
