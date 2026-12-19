# Transcript: Deep Neural Networks, week 7

Lecture held 2026-12-13, about 00:00:03 to 02:20:33. The first hour works the deep feedforward numerical problem of the week 6 numerical deck (ReLU hidden layer, sigmoid output, binary cross-entropy, forward pass, backpropagation, the weight update, the vanishing gradient, the derivative tables); from about 01:10 the class starts convolutional neural networks (why fully connected layers fail on images, locality, kernels worked by hand, the CNN pipeline, parameter counts, pooling, hierarchical features). Made readable from `../transcript.vtt` in seven parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named, and the instructor is not given a pronoun. "Slide N" in the first hour is a page of `../../week-06/module5-dfnn-numerical.pdf` (typed out in `../../week-06/working_folder/materials.md`); no CNN deck was shared, so CNN slides are described by what they show.


---

## Part 1 of 7 (00:00:03 to 00:22:33)

The class opens with a note on practice questions and the plan for the day: one worked numerical on a deep feedforward network (a multi-layer perceptron) with ReLU in the hidden layer, sigmoid at the output and binary cross-entropy loss, then convolutional neural networks. The instructor sets up the problem and explains how the weight and bias matrices match the network drawing (slides 3 and 4), takes two student questions on the bias, then works the forward pass (slides 5 to 13), computes the binary cross-entropy loss (slides 14 to 16) and starts back-propagation with the output layer error (slide 17). "Slide N" here means a page of the week 6 deck `../../week-06/module5-dfnn-numerical.pdf` (Module 5, DFNN numerical), which the instructor shares on screen; the deck itself was not re-shared this week. The recording check and screen check are left out.

### Course notes

- [00:00:03] Many practice questions have been shared. There is not time to cover every numerical in the slides, because the concepts take most of the class time; the instructor will try to cover numericals over the next two days. Students should work through them and contact the instructor with any problem.
- [00:01:23] Convolutional neural networks are a harder topic and will get as much time as they need. If required there will be one extra class of one hour. The instructor will not rush, because rushing would harm the students' understanding.
- [00:03:12] Problems as big as today's are not very likely in the exam, but students should know how the computation happens. The rules for updating the weights in back-propagation (one for the output layer, one for the hidden layers, one for the layer next to the input) were shared earlier as a PDF "rule book"; students should go through it.

### Students' background

[00:00:59] The instructor asks two students whether they have any prior experience with deep learning. Neither has; one did some ordinary machine learning projects in college but nothing with deep neural networks. The instructor says that is no issue.

### The problem: what is different from last week (slides 3 and 4)

[00:03:12] The problem is a deep feedforward network, a multi-layer perceptron. In the previous class the instructor did a simpler problem that used sigmoid everywhere and mean squared error. This problem differs in two ways.

[00:04:13] First, the activation functions differ by layer. The hidden layer uses ReLU and the output layer uses sigmoid. ReLU takes max(0, z): every negative value becomes 0, and a neuron whose value is 0 is in effect dead, because it is not activated. Otherwise ReLU passes z through as it is. Sigmoid turns values into probabilities by squeezing them between 0 and 1.

[00:05:15] Second, the loss function differs. Mean squared error was used last time, which suits a regression problem, since mean squared error is the usual error function for regression. For classification a different loss is needed: binary cross-entropy (BCE) for binary classification, and categorical cross-entropy for multi-class classification. This problem is a binary classification, so it uses BCE loss.

### How the matrices match the architecture (slides 3 and 4)

[00:06:16] There are two inputs, so two input neurons, with values x = [1.0, 0.5]^T. The hidden layer has three neurons (the instructor says "three hidden layers" throughout, meaning three neurons in the one hidden layer), and the output layer has two neurons (likewise called "two output layers"). The given parameters are:

```text
W1 = [[-0.3,  0.8],      b1 = [ 0.1, -0.2, 0.3]^T
      [ 0.5,  0.2],
      [ 0.1, -0.4]]

W2 = [[ 0.4, -0.1,  0.6],   b2 = [0.2, -0.1]^T
      [ 0.2,  0.7, -0.3]]

target y = [1, 0]^T
```

[00:07:19] The drawing on slide 4 matches these exactly. Each of the two inputs is connected to each of the three hidden neurons, which is why W1 is 3 by 2 (one row per hidden neuron, one column per input). Each of the three hidden neurons is connected to each of the two output neurons, which is why W2 is 2 by 3. Bias b1 comes from the input side and feeds the hidden neurons; bias b2 comes from the hidden side and feeds the output neurons. The values are copied onto the slide so students do not have to look back at the problem.

[00:08:22] There are two output neurons and the task is to classify, with target values 1 or 0, so this is binary classification and the BCE loss is used.

[Q] [00:09:06] A student says the weight matrices are clear (x1 has three connections, to h1, h2 and h3) but asks how the bias matrix is represented.

[A] [00:09:17] The instructor explains that the bias sits above x1 in the drawing, like one more input. Call it x0. It is also connected to each of the three hidden neurons, so there are three different weight values for the bias.

[Q] [00:09:46] The student had thought there might be two sets of biases, one for x1 and one for x2, and asks whether there is only one.

[A] [00:09:54] There is only one. The bias is itself a kind of feature, x0; the only difference from the other features is that its value is always 1. The weights on it are 0.1, -0.2 and 0.3 [heard: 0.1, minus 0.2 and 0.1; slide 3 gives 0.3 for the third].

[Q] [00:10:19] Another student asks whether these are just the initial values the network starts from.

[A] [00:10:24] Yes. They are random weights assigned at the start. That is the purpose of training: through back-propagation the weights are updated and their values change, iteration after iteration, until the network has learned its final weights. The more the weights learn, the more feature information they extract from the input.

[Q] [00:11:02] The student asks whether there are only two features, x1 and x2, and whether 1.0 and 0.5 are their values.

[A] [00:11:08] Yes, those are the values of the input features.

[00:11:17] In the same way b2 = [0.2, -0.1]^T has two values because there are two output neurons. Picture a bias b2 above h1, h2 and h3, connected to output 1 and output 2 like the hidden neurons are, so it carries two weights. (The instructor calls its shape "two cross two cross two"; it is a 2 by 1 vector.) Earlier, b1 was connected to the three hidden neurons and so had three weights, one each for h1, h2 and h3.

[00:12:17] The instructor stresses that the rest is just formulas, but the architecture must be understood clearly: why W1 has its shape, why b1 has its shape, the same for W2 and b2, and how each matrix maps onto the network drawing. That should be understood first.

### Forward pass, hidden layer (slides 5 to 8)

[00:12:17] The pre-activation of the hidden layer is z1 = W1 x + b1. This is plain matrix multiplication and addition:

```text
z1 = W1 x + b1
   = [-0.3(1.0) + 0.8(0.5),  0.5(1.0) + 0.2(0.5),  0.1(1.0) + (-0.4)(0.5)]^T + [0.1, -0.2, 0.3]^T
   = [0.1, 0.6, -0.1]^T + [0.1, -0.2, 0.3]^T
   = [0.7, -0.1, 0.2]^T
```

[00:13:17] The hidden layer uses ReLU, not a sigmoid. ReLU is max(0, z), so a1 = [max(0, 0.7), max(0, -0.1), max(0, 0.2)]^T = [0.7, 0, 0.2]^T. The one negative value of z is discarded by ReLU.

[00:14:19] On slide 8 the second hidden neuron's value is set to 0 because its z was below 0. It now has no value, so it is a dead neuron, an effect of the ReLU activation function.

### Forward pass, output layer (slides 9 to 12)

[00:14:19] The output pre-activation is z2 = W2 a1 + b2. Here W2 and b2 are used because z2 goes into the output layer, with a1 = [0.7, 0.0, 0.2]^T from the step before:

```text
z2 = W2 a1 + b2
   = [0.4(0.7) + (-0.1)(0.0) + 0.6(0.2),  0.2(0.7) + 0.7(0.0) + (-0.3)(0.2)]^T + [0.2, -0.1]^T
   = [0.28 + 0 + 0.12,  0.14 + 0 - 0.06]^T + [0.2, -0.1]^T
   = [0.4, 0.08]^T + [0.2, -0.1]^T
   = [0.6, -0.02]^T
```

[00:15:20] This is the output layer, so the activation function changes from ReLU to sigmoid, as the problem states. Sigmoid is sigma(z) = 1 / (1 + e^(-z)), so a2 = [1 / (1 + e^(-0.6)), 1 / (1 + e^(0.02))]^T = [0.646, 0.495]^T. The prediction is y_hat = [0.646, 0.495]^T.

### The computational graph of the forward pass (slide 13)

[00:16:21] The instructor walks through the computational graph. The input [1.0, 0.5] is multiplied by W1, the bias b1 is added (W1 x + b1) to give z1, ReLU gives a1. For layer 2, between the hidden layer and the output layer, a1 is multiplied by W2 and b2 is added to give z2, and the sigmoid at the output gives a2. That completes forward propagation. Next the error is found, so that back-propagation can update the initial weights. The error function is BCE, since this is a binary classification problem.

### The binary cross-entropy loss (slides 14 to 16)

[00:18:23] The output is [0.646, 0.495] and the ideal output is y = [1, 0]. The BCE loss formula is

L = -(1/n) sum_{i=1}^{n} [ y_i log(a2_i) + (1 - y_i) log(1 - a2_i) ]

Here n = 2. For the first output, y_1 = 1 and the prediction is 0.646, so the terms are 1 * log(0.646) + (1 - 1) * log(1 - 0.646). For the second output, y_2 = 0 and the prediction is 0.495, so the terms are 0 * log(0.495) + (1 - 0) * log(1 - 0.495). The rest of the formula is the same for both; only the ideal output changes. (The instructor briefly misstates the second term while reading it out; slide 15 has it as above.)

```text
L = -1/2 [ 1*log(0.646) + (1-1)*log(1-0.646) + 0*log(0.495) + (1-0)*log(1-0.495) ]
  = -1/2 [ log(0.646) + log(0.505) ]
  = -1/2 [ -0.437 + (-0.683) ]
  = 0.560
```

(The logs are natural logs.) [00:20:29] This is the total loss over the positive class and the negative class, summed. The instructor asks if there are questions on how the loss was computed; none are asked.

### Starting back-propagation: the output layer error (slide 17)

[00:21:30] The aim is to make the loss of 0.560 as small as possible, and the way to do that is to update the weights through back-propagation, using the rules from the rule book: one rule for the weights between the output layer and the hidden layer, another for the hidden layers, and a third for the weights between the hidden layer and the input layer. (The instructor mixes up the rule numbers while listing them: rule 1, rule 2 and then rule 1 again, corrected to rule 3.)

[00:21:30] The first step is the output layer error, which is predicted minus actual:

delta2 = dL/dz2 = a2 - y = [0.646, 0.495]^T - [1, 0]^T = [-0.354, 0.495]^T

[00:22:33] The instructor asks the class not to stay silent and to say whether they are following. This material matters for the rest of their working lives, not only for the exam, so anyone with a problem should interrupt; there is no hurry. Students respond that they are following.

Note: the input file for this part has two stray caption lines stamped 00:38:08 and 00:38:10 placed between 00:19:27 and 00:20:29 (about z1 and the ReLU derivative); they belong to part 2 and are left out here. The part ends at 00:22:33 after the output layer error; part 2's input begins with an overlap from 00:20:29.

---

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

---

## Part 3 of 7 (00:40:45 to 00:58:32)

This part finishes the worked backpropagation example from the module 5 numerical deck (the week 6 file `module5-dfnn-numerical.pdf`; "slide N" here is a page of that deck). The instructor computes the hidden layer gradients (slide 25), walks through the backward computational graph (slide 27), and updates all four parameters with learning rate 0.1 (slides 28 to 30), which completes one iteration. The instructor then says what the exam may ask about backpropagation, and why understanding it matters more than coding it. Next comes the gradient flow example that shows the vanishing gradient problem in a four-layer sigmoid network (slides 33 and 34). The part ends with a tour of the "Additional Reading" section (slides 42 onwards): derivatives of the activation functions, the softmax and cross-entropy solved problem, and the derivatives of the loss functions, which the instructor advises remembering for the closed-book mid-semester exam.

### Gradients of the hidden layer (slide 25)

[00:40:45] The instructor now calculates the gradients of the hidden layer. The value already obtained (the hidden layer error, which the instructor calls delta 1) is multiplied by the input, because this layer is connected to the input; the later layers have already been handled. To get the gradient for W1, the instructor applies rule 3 (any weight gradient equals the output of the neuron the weight comes from times the delta of the neuron it goes into). In matrix form this means multiplying delta 1 by x transpose, where the input is the two feature values 1 and 0.5:

$$\frac{\partial L}{\partial W^{[1]}} = \delta^{[1]} x^T = \begin{bmatrix} 0.000 \\ -0.043 \\ -0.361 \end{bmatrix} \begin{bmatrix} 1.0 & 0.5 \end{bmatrix} = \begin{bmatrix} 0.000 & 0.000 \\ -0.043 & -0.022 \\ -0.361 & -0.181 \end{bmatrix}$$

The instructor says delta 1 was "computed in step 2"; on the slides the hidden layer error is Step 4 (slides 21 to 24).

[00:41:51] For the bias the same rule applies, but there is no need to multiply by 1 and 0.5, because the input to a bias is always 1. So the same value comes through unchanged, with nothing multiplied:

$$\frac{\partial L}{\partial b^{[1]}} = \delta^{[1]} = \begin{bmatrix} 0.000 \\ -0.043 \\ -0.361 \end{bmatrix}$$

### Reading the backward computational graph (slide 27)

[00:41:51] The instructor then shows the whole of backpropagation as a computational graph. The picture puts the output layer first, so it looks like forward propagation, but it is backpropagation. (The instructor first says to read it left to right, then that it is "the other way" because the last layer is placed first.)

[00:42:53] Reading it in order: A2 is the prediction and Y the actual value. First comes the derivative of the loss function with respect to A2 (the BCE loss [heard: BC]), because A2 is connected to the output layer. Then the derivative of the sigmoid, because that is part of the delta. Then the layer 2 gradients: the derivative of the loss with respect to W2 and with respect to B2. Then W2 transpose is computed, then the ReLU derivative for the hidden layer [unclear: "we have again the value"; likely "ReLU"], and finally the layer 1 gradients.

[00:43:53] The derivative of the loss with respect to W1 is the last step. W1 and B1 connect to the input neurons; W2 connects to the hidden neurons [heard: hidden new ports].

### Updating the weights: one iteration complete (slides 28 to 30)

[00:43:53] One step remains: updating the weights. All the gradients are now known: the derivative of the loss with respect to W2, B2, W1 and B1. The old values of W2, B2, W1 and B1 are also known.

[00:44:53] The update uses the formula

$$W^{[2]}_{new} = W^{[2]}_{old} - \alpha \frac{\partial L}{\partial W^{[2]}}, \quad \alpha = 0.1$$

that is, W2 new equals W2 old minus 0.1 times the gradient matrix. All the values were computed individually earlier, and doing this gives the new W2. The same is done for B2, and then for W1 and B1. With all four updated, one iteration is complete. (Slide 29 shows the results: W2 new has rows 0.425, -0.100, 0.607 and 0.165, 0.700, -0.310; b2 new is 0.235, -0.150. Slide 30: W1 new has rows -0.300, 0.800; 0.504, 0.202; 0.136, -0.382; b1 new is 0.104, -0.200, 0.336.)

### What to concentrate on, and what the exam may ask

[00:45:53] The instructor says the place to concentrate is rule 2 and rule 3. Students should understand and practise these steps: how the calculations are done and why. The key points are how delta 1 is computed and how the gradient for the hidden layer is found, that is, slide 21 (the hidden layer error, the W2 transpose times delta 2 part) and slide 25 (the hidden layer weight gradients). To understand why those calculations come out as they do, students must understand rule 1, rule 2 and rule 3.

[00:46:54] Once rules 1, 2 and 3 are understood, the rest becomes easier. There are other ways to remember this, and this is one of them. Students can also compute the derivatives directly and will get the same values; whichever process they are comfortable with is fine. But to remember the formula, remember rule 1, rule 2 and rule 3.

[00:46:54] A problem this big, with so many derivatives and so many weight updates, is not expected in the exam. But students should understand how it happens. Conceptual questions may come: how to calculate the gradient in the hidden layer, the gradient of the input layer, the gradient of the output layer.

[00:47:56] Students would then have to explain rule 1, rule 2 and rule 3 in words, with an example. A full sum running to 24 or 25 pages is not expected. Other possible conceptual questions: how the gradient is computed, why it needs to be computed, why the chain rule is needed, and why the derivative of the loss function with respect to the input weights cannot be computed directly. The big calculation itself will not come.

[00:48:58] Students may be asked to do it for one neuron or two neurons. Or, of the four parameters updated here (W1, W2, B1 and B2), they may be asked to compute and update only one, for example only W1, only B1, only B2 or only W2. If it is W2, the work is simple: it lies between the output and the hidden layer, so they compute the layer 2 error and stop. If it is W1, they must do another step of backpropagation. The instructor says this is to give an intuition of the kind of questions to expect.

[00:49:59] If students understand this problem, they can do anything that comes: how the formula and the calculation work, and the basic idea behind them. Anyone who still does not understand the calculation should contact the instructor personally, who will give more short [heard: sort] examples. The instructor stresses this is not only about exams: backpropagation is a very important concept for the rest of their lives and for the rest of the course. All of machine learning and deep learning depends heavily on understanding backpropagation [heard: that propagation].

[00:51:01] If students understand this, the rest of the course [heard: codes] will be very easy. On coding: the instructor says coding is no longer a big deal, because language models can write several thousand lines of code from a prompt. What matters is whether one understands the theoretical basis, and that decides the quality of the code one writes [unclear: "what to prove"; likely "what to prompt"]. Everybody can write code, but very few understand how the code works, and that is where machine learning engineers have their edge [heard: age].

[00:52:01] The instructor asks for questions. [Class] [00:52:09] A student says there are none.

### Gradient flow and the vanishing gradient problem (slides 33 and 34)

[00:52:18] Before moving on to convolutional neural networks, the instructor says one idea is very important. The example (slide 33) is a network with four layers, counted as one output layer, two hidden layers [heard: "one white layer ... one hidden layer"] and one input layer, using sigmoid activations. Every weight matrix has spectral norm 0.8, the sigmoid derivative at each layer is taken as 0.25 (its maximum), and the gradient magnitude at the output is 1. The propagation formula is

$$|\delta^{[l-1]}| = |\delta^{[l]}| \cdot \|W^{[l]}\| \cdot |g'^{[l-1]}|$$

Looking carefully, the gradients shrink as one moves deeper into the network, back towards the input. At the output the error is 1.

[00:53:18] In layer 3, the error is the error from layer 4, times W4, times the derivative of g (element-wise). So layer 3 gets 1 times 0.8 times 0.25, which is 0.2. Layer 2 gets 0.2 times 0.8 times 0.25, which is 0.04. Layer 1 gets 0.04 times 0.8 times 0.25, which is 0.008. (The instructor says "0.2 into 0.04" while reading; the slide's steps are as given here.) Each starting value comes from the layer before it in the backward pass: 1, then 0.2, then 0.04. In every case the weight factor and the sigmoid derivative are fixed, so the gradient magnitude falls by a factor of 0.8 times 0.25 = 0.2 per layer.

[00:54:21] So if there were 50 layers between output and input, with a factor of 0.2 per layer, the gradient at the 50th layer in backpropagation would be almost 0, a number like 0.0000 followed by more digits. Even here, with only a few layers, the gradient has dropped from 1 to 0.008. As a result, the early layers receive very weak signals, and the network does not learn much because the gradient gradually vanishes. This is the vanishing gradient problem: the gradient shrinks at each layer.

[00:55:24] At each layer it shrinks by a factor of 0.8 times 0.25. That is why the slide says the first layer receives an extremely weak learning signal.

[00:55:33] The example assumes the sigmoid activation function, and this is one negative effect of sigmoid: the gradient is lost. Just three backward steps reduce it to 0.8% of the original (the instructor says "by 0.8%"; slide 34 says "to 0.8% of original"). With 50 such layers, the reduction is easy to imagine. The class will learn more about this when it reaches convolutional neural networks.

### Additional reading: derivatives of activation functions (slides 42 to 56)

[00:56:34] The instructor shows the "Additional Reading" section and says it is not part of the course [heard: codes], but students can look at it: the properties of the activation functions and how their derivatives are found. For example, the class has been told the derivative of the sigmoid is the sigmoid times one minus the sigmoid, $\sigma'(z) = \sigma(z)(1 - \sigma(z))$; these slides show how that result is derived (slide 45). That kind of derivation will never come in the exam, but students interested in the mathematics can read it there. There are also some examples, such as how to calculate the softmax [heard: Software mix] (slides 47 and 48).

[00:57:30] The derivative of the tanh (hyperbolic tangent) function, $\tanh'(z) = 1 - \tanh^2(z)$, is derived (slide 51), followed by how to visualise tanh (slide 52), and the same for ReLU [heard: renewals] (slides 53 to 56). These are problems students can look into.

### Additional reading: cross-entropy and loss derivatives (slides 57 to 79)

[00:57:30] There is a solved problem on the cross-entropy loss (slides 57 to 61). In class they did binary cross-entropy but not (multi-class) cross-entropy, and this solved problem shows how to handle it. The gradient at the output is again predicted minus actual [heard: actual minus predicted minus actual]: the values predicted by the softmax minus the real class values (slide 61):

$$\frac{\partial L}{\partial z} = \begin{bmatrix} 0.638 \\ 0.235 \\ 0.096 \\ 0.032 \end{bmatrix} - \begin{bmatrix} 0 \\ 1 \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 0.638 \\ -0.765 \\ 0.096 \\ 0.032 \end{bmatrix}$$

[00:58:32] The gradient at the output is just the derivative of the loss function. For the mean squared error, the MSE [heard: MAC] loss derivative is given (slide 79: for $\frac{1}{2}(\hat{y} - y)^2$ the derivative is $\hat{y} - y$). If students remember these derivative values directly, it will help them solve problems.

(The part ends here, in the middle of the discussion of loss derivatives; part 4 continues with the BCE derivative.)

---

## Part 4 of 7 (00:59:23 to 01:18:26)

This part finishes the week 6 numerical deck (`../../week-06/module5-dfnn-numerical.pdf`, its slide numbers are the page numbers of that PDF). The instructor gives the ready-made derivatives of the BCE and cross-entropy losses to remember for the closed-book mid-semester exam, points to the comparison tables at the end of the deck, and takes a short break. After the break there is a talk about low attendance, then the instructor starts convolutional neural networks (CNNs) with the motivation: why a fully connected network is a poor fit for images. Two limitations are given: the number of weights explodes with image size, and a fully connected layer ignores the spatial relationship between neighbouring pixels. No slide is named for the CNN material; it seems to be explained by talking and writing before the CNN slides are opened.

### Loss derivatives to remember for the exam (slides 72, 75, 79)

[00:59:23] The instructor shows the derivative of the binary cross-entropy (BCE) loss [heard: Bsc loss] with respect to the prediction (slide 72, and the loss table on slide 79). For

$$\ell = -[\,y \log \hat{y} + (1-y)\log(1-\hat{y})\,]$$

the derivative is

$$\frac{\partial \ell}{\partial \hat{y}} = \frac{\hat{y} - y}{\hat{y}(1-\hat{y})}$$

that is, y predicted minus y actual, divided by y predicted times (1 minus y predicted). With a BCE loss in a problem, the derivative can be written down straight from this formula. There is no time in the exam to derive it, so the final value has to be remembered and used directly.

[01:00:11] In the same way, for the cross-entropy loss over C classes, $\ell = -\sum_c y_c \log \hat{y}_c$, the final derivative is

$$\frac{\partial \ell}{\partial \hat{y}_j} = -\frac{y_j}{\hat{y}_j}$$

(slide 75), and it is simply substituted into the formula for the gradient. Remembering these derivative values saves many computations in the exam. (The earlier part of the lecture gave the MSE derivative, $\hat{y} - y$, in the same way.)

### Activation and loss comparison tables (slides 78 and 79)

[01:00:11] The instructor says the deck then compares the three activation functions (slide 78: sigmoid, tanh and softmax, with formula, range, whether zero-centred, derivative, maximum derivative, output sum and use case), which the class has already discussed. That ends the deck. CNNs start after a break of two or three minutes; the class is asked to think of questions in the meantime.

### Course notes

- [01:00:11] The mid-semester exam is closed book: these derivative results must be remembered, and notes cannot be taken into the hall. The comprehensive (final) exam is open book, so notes can be taken then.
- [01:05:12] After the break the instructor remarks that attendance is low (only five to ten people) and asks the class to say if there is a problem. A student says people are busy; students add that all sections' lectures are open to everyone and many join the lead instructor's section, thinking that instructor sets the paper. The instructor answers that all the instructors of the course contribute to the question papers, so the lead instructor does not set it alone; choosing a section for the teaching style is fine.

### Motivation for CNNs: the parameter count of a fully connected network

[01:09:49] The instructor starts convolutional neural networks and says the motivation must be understood clearly before going into the slides.

[01:10:32] Take a small colour image of 32 by 32. Besides its 32 by 32 size, an image has a number of channels. [Instructor asks] How many channels does a colour image have? [Class] RGB, so three. So the image's dimension is written 32 x 32 x 3, where the x 3 is the channel count, and 32 x 32 x 3 = 3072 values.

[01:12:00] Now imagine a single neuron in the first layer of a fully connected network (leaving CNNs aside). [Instructor asks] How many weights does it need? 3072, one per input. Here the inputs are no longer a few numbers $x_1, x_2, \dots, x_n$: the whole 32 x 32 x 3 image is the input, and each of the 3072 pixel values is one feature, each contributing something to the characteristics of the image. With that many features, each node of a fully connected layer needs 3072 weights, and that is for a single neuron.

[01:14:13] Increase the image modestly to a 224 by 224 colour image. The number of inputs becomes 224 x 224 x 3, about 1,50,000 (150,000) features. So one neuron needs about 150,000 parameters to be learned. A model this large becomes slow, because all these parameters must be updated for every input image. Earlier in the course only a few weights and biases were updated, and even that was a bottleneck. And this is one neuron in one fully connected layer: with more hidden layers the total number of parameters becomes enormous. The instructor stresses that 224 x 224 is already a low resolution for an image.

### Motivation for CNNs: the spatial relationship between pixels

[01:16:14] The second problem. Take a pixel at position (10, 10) in the 32 by 32 or 224 by 224 image. The next pixel is at (10, 11); think of them as neighbouring points in a plane. A fully connected layer treats them as completely different features, even though they are very close. In reality, pixels close to each other have similar features. This is called the spatial relationship. A fully connected layer ignores it, because it treats each pixel independently: it does not see that the pixels at (10, 10) and (10, 11) are mostly alike. There is no need to learn separate parameters for position (10, 10) and position (10, 11); they share common features and common parameters, and can be squeezed into one feature map.

### Summary of the two limitations

[01:18:26] The instructor restates the two important limitations of a fully connected layer (a normal multilayer perceptron), which make it inadequate for images. First, it must learn a huge number of parameters even when the input grows only modestly to 224 x 224 x 3, already a small resolution. Second, it completely ignores the spatial relationship between adjacent pixels in an image, even though two adjacent pixels are mostly the same.

(The part ends mid-sentence here, at 01:18:26, as the instructor goes on about adjacent pixels.)

---

## Part 5 of 7 (01:18:22 to 01:40:33)

This part moves from the limits of fully connected layers to the idea behind convolutional neural networks (CNNs). The instructor restates the two limits (too many parameters, and no use of the spatial relationship between nearby pixels), explains locality and patches, and works a small example: a 1 cross 3 kernel sliding over a 5 cross 5 image. Two student questions follow, on who chooses the filter and where else the idea applies (the answer uses a document and word matrix from text processing). The instructor then turns to the deck on CNNs: image classification, face detection with black and white filters, and the start of object recognition. No deck for this module is in the week's folder, so slides are described by what is on them rather than by number. A short break in screen sharing is left out.

### The two limits of a fully connected layer

[01:18:22] The instructor sums up the two important limits of a fully connected layer covered just before. First, it has to learn a huge number of parameters, even when the input image grows only modestly, to 224 cross 224 cross 3. A resolution of 224 cross 224 is already very small for an image, so even for a very low resolution image the number of parameters the network learns is huge. For this reason a plain fully connected layer, the normal multilayer perceptron, is inadequate for images.

[01:18:26] Second, it completely ignores the spatial relationship between two adjacent pixels in an image. Two adjacent pixels are mostly the same: they do not differ widely in intensity or in features.

[01:19:30] For example, when predicting the ear of a dog in an image of a dog, the pixel map shows that adjacent pixels all point to the ear of the dog. This spatial relationship, or locality of reference, can be used to see that both pixels contribute to finding the ear of the dog [heard: "the ER of the dog", "the year of the talk"]. This is the main reason a convolutional neural network is needed: it addresses both issues. It learns far fewer parameters than fully connected layers, and it takes care of the spatial relationship.

[01:20:33] Both problems of the traditional fully connected network are solved by the convolutional neural network. That is the main intuition for why a CNN is needed and where the fully connected layer falls short [unclear: "Pornshot", probably "falls short"].

### Locality and patches

[01:21:06] In one line, a CNN rests on two important ideas. The first is locality: nearby pixels are strongly related, so each neuron looks only at a small patch. The instructor draws an image broken down into smaller patches, in the form of grids: the 224 cross 224 image is broken into smaller grids, and the network looks at one whole grid at a time instead of at individual pixels.

[01:22:09] This idea comes from the fact that nearby pixels have similar properties, known as the locality of reference or the spatial relationship: pixels close in space share similar features. So instead of looking at individual pixels, the original image is broken into patches and the network looks at patches. With a very big image, 224 cross 224, the number of features drops sharply once the network works on patches instead of individual pixels.

[01:23:11] That lowers the total number of parameters (the class will see that it does), and it also takes care of local pixels. Reducing the parameters means some parameters are shared. As said before, the pixels at positions (10, 10) and (10, 11) can be squeezed into one: all the pixels within a patch give rise to a common feature map. Earlier each individual pixel gave a feature; now the whole patch gives one feature map, so the number of parameters falls.

[01:24:14] For example, the 224 cross 224 image might be broken into patches of 32 cross 32, and the number of parameters falls accordingly. How this works in detail will come from the slides, but first the instructor works a small example.

### Worked example: a 1 cross 3 kernel on a 5 cross 5 image

[01:25:38] Take a 5 cross 5 input. Breaking the image into small patches means using a small grid of numbers called a filter, or a kernel [heard: "carnel"]. The instructor stresses this term: filter, or kernel.

[01:26:42] The instructor writes a 5 cross 5 image whose rows are 10, 10, 10, 0, 0 [heard: "Dean, Dean, Dean. 00", "Dnn, Dnn, Dnn. 00"]:

```text
10 10 10  0  0
10 10 10  0  0
10 10 10  0  0
10 10 10  0  0
10 10 10  0  0
```

One kernel will move across this image.

[01:27:56] The kernel takes three pixels at a time, so its size is 1 cross 3 [heard: "One plus three"]. Its values are 0, 1, -1. It moves along a row: first over the first three pixels, and an element-wise multiplication of those pixels with the kernel, summed, gives one single value.

- Window 10, 10, 10: 0 times 10 + 1 times 10 + (-1) times 10 = 0 + 10 - 10 = 0.
- Slide one step to 10, 10, 0: 0 + 10 - 0 = 10.
- Slide one more step to 10, 0, 0: 0 + 0 - 0 = 0.

[01:28:58] So each row of five values gives three values, 0, 10, 0. Doing this across all the rows reduces the 5 cross 5 image to 5 cross 3. [Instructor asks] Is that not right? [Class] A student agrees.

[01:29:26] This kernel is also known as the convolution filter. It is moved across the image. The reason: the three pixels it covers are assumed to be neighbouring pixels with similar properties, so why not take them as a single unit [unclear: "a single link"]? In this way the kernel squeezes the image, and the number of parameters is reduced before the result is passed through the fully connected layer. First the kernel reduces the number of parameters, then the result is connected to the fully connected layer.

[01:30:28] So the spatial relationship, the locality of reference, is taken care of, and the number of parameters the network learns goes down. Both are achieved through the convolution kernel [heard: "convolution card"].

### Who chooses the filter

[Q] [01:30:48] A student asks how the filter is decided, and who decides it.

[A] [01:30:57] The instructor says the person building the network decides the filter size and what kind of filter to use. There are several rules of thumb for choosing filters, which the class will learn step by step: which filter to use in which case. Filters fall into special categories, and the different types will come at a later stage. For now, remember that there is a filter, and its purpose is to reduce the number of parameters from the original image, based on the fact that similar pixels sit near each other.

### Where else the idea applies: text processing

[Q] [01:31:47] The same student asks what other application areas this has. Images are clear, but the student cannot think of another case where features can be squeezed or clubbed together to reduce the number of parameters.

[A] [01:32:05] The instructor says it can be done in text processing too, and mentions TF-IDF [heard: "TFIDF"] in passing. The example: a matrix with five documents, D1 to D5, as rows, and some words as columns: cricket, film [heard: "Fleam", "flim"], movie, soccer. Each entry records whether that word appears in that document.

[01:33:08] Suppose D1 contains only the word cricket, and not film, movie or soccer. D2 might contain none of the words, D3 three of them, D4 only one, and D5 two. Extend this to a very large corpus [heard: "or pass"]. A real document collection is not limited to four words: there are very many different words, and it is very unlikely that all of them, or even many of them, appear in many of the documents. So the matrix is very sparse: most of its values are 0.

[01:34:11] When most of the values are zero, the matrix has a needlessly high dimension while giving no useful feature information. In this case the size of the matrix may have to be squeezed.

[Q] [01:34:38] The student objects that there is no relationship here like the one in images: if a dog sits at pixels (10, 10) and (10, 11), the two pixels are related.

[A] [01:34:52] The instructor says text has relationships too, and they are found by what is known as embedding [heard: "embeddics"]. This is an NLP (natural language processing) concept, so the class will not go into detail. Embeddings capture how one word connects to another, or how any two words in the vocabulary space are connected. Just as images have the locality of reference, NLP has the distributional hypothesis: similar words tend to have similar vectors. Words are represented as vectors because text has to be converted into a mathematical form for machine learning algorithms to work.

[01:35:54] The word "cricket" cannot be kept as the string "cricket", since there is no mathematics in that; it has to be represented as a vector. The word "film" also has its own vector. If the two vectors are very similar, which can be measured with cosine similarity or a similar measure, then cricket and film are in some way related. As another example, "see" and "watch" are very similar words, so their vectors are likely to be similar, and the two words are related. In this way some relation can be established.

[01:36:58] As similar pixels share similar features in images, in NLP the distributional hypothesis says words with similar vector representations tend to be similar in nature. The instructor does not go further, since it is a different subject: the class will learn it next semester in NLP.

### Image classification (deck on CNNs)

[01:37:28] Having built the first intuition, the instructor returns to the course deck. The first slide shows input images. One is a cat: the task is whether the image is a cat or not, a binary classification with output 0 or 1. If the model is shown an image of a cat and it is indeed a cat, it outputs 1; otherwise it outputs 0. For multi-class classification there are three distinct types of image: a bird, a flower and an elephant, a three-class classification problem. This is how image classification works.

[01:38:30] It is much like what the class did before, where the inputs were zeros, ones and random values; now the inputs are actual images.

### Face detection and black and white filters

[01:38:30] The next slide, face detection, shows how the locality of reference works, since face detection depends mostly on convolutional filters. Facial features of one person are closely related: the instructor's left eye is closely related to the instructor's own right eye, but it will not match another person's right eye. Within one person's face, nearby facial features tend to be similar. The bounding box [heard: "bounded box"] on the slide marks the recognised face.

[01:39:32] This is why the biometric face lock on a phone works: if someone else tries to open your phone, it fails because their face does not match yours. The slide then shows different kinds of filters: rectangles of black and white, split horizontally, or alternating vertically. These filters set how much area of the face is covered at a time. The blacks can be read as zeros and the whites as ones, so one filter is like a 0, 1 filter: a 2 cross 1 filter (the instructor first said "1 + 2", then corrected it to 2 cross 1). Each of the other shapes is another filter, and depending on the filter, a different part of the face is covered.

[01:40:33] The part ends mid-sentence, as the instructor points out which part of the face each filter covers.

---

## Part 6 of 7 (01:40:41 to 02:02:41)

This part continues the introduction to convolutional neural networks (CNNs) through example images on the instructor's slides. It covers object recognition with confidence scores, the shape of a CNN that squeezes an image with convolution and pooling, pixel intensities in grayscale and RGB images, the semantic gap, a parameter count that shows why a fully connected layer does not suit images (about 150 million parameters for one layer against 1,792 for a convolution layer with 64 filters), a student's question on what 64 filters means, the formal definition of a CNN, and hierarchical features (low, mid and high level), shown with a hand-drawn second convolution. The week had no deck of its own and the CNN slides are not among the week 6 files, so slide numbers cannot be given; the slides are described by what is on them. The part starts at the end of a student's reply to the face detection example.

### Object recognition and confidence scores

[01:40:41] A student says the idea is now roughly clear. The instructor says it will become very clear as the class goes on.

[01:40:43] The slide shows object recognition: several objects detected within one image (a person, a dog, an umbrella), each in a box with a small number beside it, such as 0.910. The dog is found because of locality of reference: within the whole image, one area has pixels with similar features, and those features resemble a dog. That is how the model tells which portion of the image is the dog. The numbers are the confidence of the model's prediction, produced by softmax: how confident the model is that a box holds a person, a dog or an umbrella.

[01:41:47] Because this is detection of several objects, the instructor says, the model has to use the softmax activation function, and the amount of confidence the model has is displayed on the image. (Note: this is what was said. In common practice a detector gives a softmax score per box over the classes; the instructor did not go further.)

### The shape of a CNN: squeeze, then connect

[01:42:05] The next slide shows a network drawn as blocks. The input is a 3-channel image, drawn as three layers, because it is an RGB image: one block for R (red), one for G (green), one for B (blue). After the first convolution layer the size is smaller than the input image. Another convolution can follow, succeeded by a pooling layer, which reduces the dimensions of the image further. The drawing shows the image shrinking step by step.

[01:43:06] When the image has been reduced, the instructor says, it is scaled up again, because the predictions must be made at the original image size. So first the network squeezes the image with repeated convolution and pooling, then connects the result to a fully connected layer, then makes predictions. The reason for squeezing is that the model then has fewer and fewer parameters to learn. With the original dimensions the model would have to learn a great many parameters, and there would be no locality of reference. Once the image is squeezed and the model has learned all the essential features, it is connected to a fully connected layer.

[01:44:09] If the input was 224 x 224 x 3, the instructor says, the output should also be 224 x 224 x 3: the fully connected output layer should match the input dimensions, so a 32 x 32 input gives a 32 x 32 output. The output cannot be left in squeezed form; it is squeezed to keep the parameters few, then scaled up after the fully connected layers. That, the instructor says, is the architecture. (Note: this is what was said. It fits networks that output an image, such as segmentation; a classifier's output is a set of class scores, not an image of the input's size.)

### Pixel intensities: grayscale and RGB

[01:44:09] The next slide shows a handwritten digit 8 as a grid of pixel intensities. Where the image is white the numbers are high, close to the top of the range; where it is black they are close to 0. By the intensities alone one can tell the shape, and that the image is an 8. The instructor says this works this way only in a grayscale image, which has only black and white (the instructor says "two filters" here), not RGB.

[01:45:14] In a grayscale image the amount of white decides the shape. The instructor first says the values run from 0 to 256, then gives the exact range: with an 8-bit representation there are 2^8 = 256 values, from 0 to 255. The closer a value is to 255, the more white there is at that pixel. In the white part of the digit the numbers are close to 255.

[01:46:18] In the black portions the values are close to 0, or 0 themselves. Going through the white positions, one can easily detect the digit. This grid is the feature map of the image, holding only intensities, and it helps predict the shape: here, the digit eight [heard: numerical age]. The slide beside it shows the same thing for an RGB image.

[01:47:10] For RGB the model again works from intensities; in that picture the red [heard: rate] portions have higher intensities (in the red channel).

### Image classification and the semantic gap

[01:47:24] That, the instructor says, is the image classification task in computer vision. The next slide is on the semantic gap [heard: semantic GAAP]. An example image is 800 x 600 x 3: the resolution is 800 by 600, and the x 3 comes from the three channels, RGB. A grayscale image has intensities between 0 and 255. In an RGB image there are three intensity matrices, one for the red channel, one for the green and one for the blue, stacked one on another as a NumPy array [heard: numpy area].

[01:48:29] That, the instructor says, is how it is in practice. The semantic gap is that the relationship between two nearby pixels is not clear from the numbers: the raw matrix does not say whether two pixels belong together. That is why CNNs are needed. If the intensities of two nearby pixels are mostly the same, the network infers that they are part of the same portion of the image. As discussed earlier, a 50 x 50 image needs 2,500 input dimensions, and 7,500 counting the three channels. HD images are far larger: at 1920 x 1080 resolution,

[01:49:34] even without the channels, that is about two megapixels, about two million inputs. So the number of parameters to learn is huge, and that is why CNNs are needed. The instructor says the slide's detail will not be gone into, but the next example is important.

### Worked example: parameters of one fully connected layer

[01:49:34] The slide asks: a 224 x 224 x 3 colour image is flattened and fed to a fully connected layer with 1,000 neurons (the slide says "1000 inputs"; the working treats them as neurons). How many parameters does this one layer have?

The input size is 224 x 224 x 3 = 150,528. This is the example the instructor used earlier when speaking of about 150,000 parameters: that many weights for one neuron alone. There are 1,000 neurons,

[01:50:35] so the total is 150,528 x 1,000 weights, plus 1,000 for the biases, since each of the 1,000 neurons has its own bias:

    150,528 x 1,000 + 1,000 = 150,529,000, about 150 million parameters

for one single layer. So a fully connected layer is not feasible for this kind of problem.

[Q] [01:51:10] A student asks whether 1,000 means the first layer has 1,000 neurons, with each input connected to all 1,000 neurons through that many different weights.

[A] The instructor agrees. And, as in the numerical problem worked earlier, a bias goes to every one of the 1,000 neurons, which is where the plus 1,000 comes from.

[01:51:47] That is for one layer only; other layers have parameters to learn too. So image classification with fully connected layers is not feasible.

### Worked example: parameters of one convolution layer

[01:51:47] Now take a 3 x 3 convolution [heard: C cross C convolution] with 64 filters, each filter 3 x 3. Each filter covers the three channels, so it has 3 x 3 x 3 = 27 weights,

[01:52:47] plus 1 for its bias, and there are 64 filters:

    (3 x 3 x 3 + 1) x 64 = 28 x 64 = 1,792 parameters

The count drops from about 150,000 (per neuron in the fully connected layer) to as low as 1,792, even with 64 filters. That, the instructor says, is the power of a CNN [heard: TN]. It is possible because of local connectivity and parameter sharing.

[Q] [01:53:26] A student says that, from the earlier explanation, one filter is like a window that slides slowly over the whole image and drastically cuts the number of parameters, and that with 3 channels one filter over each channel would cut it. But what do 64 filters mean?

[A] The instructor says it is about how filters are chosen, and about speed. With only one filter the process is slow: it computes one position, then moves to the next, then the next, which takes a long time. With several filters the work happens at the same time and is faster.

[Q] [01:54:19] The student asks whether that means each filter takes a certain portion of the image and the other filters do not go over that portion.

[A] The instructor says the filters work simultaneously, which speeds up the process. The parameter count is already low, so the next aim is speed; even with 64 filters the parameters do not grow much and stay very few. (Note: this is the answer as given. In the usual account each of the 64 filters slides over the whole image and learns to detect a different pattern, giving 64 output feature maps; the instructor touches on different patterns at 01:56:15 below.)

[01:55:14] This reduction is possible, the instructor repeats, because of local connectivity (nearby pixels share similar features) and parameter sharing: the same filter is applied everywhere, taking element-wise products and summing them to one value, as shown earlier and to be seen again.

### Definition of a CNN

[01:55:14] The formal definition on the slide: a CNN is a specialised type of deep neural network designed to process data with a grid-like topology, such as images, where the spatial relationships between data points are important. CNNs mimic the visual cortex: they detect simple patterns, such as edges and corners, in early layers, and combine them into complex objects, such as faces and cars, in deeper layers.

[01:56:15] This will be covered in more detail later. Detecting an edge or a corner needs one filter; detecting eyes needs a different one. So the 64 filters are not necessarily the same filter replicated; sometimes different filters are needed. For a grayscale image a simple filter of zeros and ones is used, but for RGB images different filters can detect different kinds of patterns. Which types of filters detect which features in an image will be learned gradually.

### Why CNNs: invariance, local patterns, hierarchical features

[01:56:15] The slide lists why CNNs are needed, gone through quickly:

- Translation invariance: an object is recognised regardless of its position.
- Local patterns: these matter.
- Hierarchical features:

[01:57:15] the network first learns low-level features, then mid-level features, and finally high-level features. This is intuitive. The layers close to the input learn the low-level features; then come mid-level features, and when the high-level features are understood the whole object is detected. The whole image cannot be learned at once. The kernel moves over a small portion at a time, so the first layer learns only low-level features. A second convolution layer combines what was learned from the first kernel's computations with new kernel computations, joining them into mid-level features. Joining mid-level features gives high-level features.

### Hand-drawn example: a second convolution on the first one's output

[01:58:19] The instructor tries to change the pen colour in the drawing tool and cannot; the class confirms the screen is visible.

[01:58:34] The instructor writes a made-up output of the first convolution layer, with values such as 0, 10, 0 (hypothetical, not calculated) [unclear: "5 + 3 something", possibly the size of that output]. A second 2 x 2 kernel is passed over it, with filter values 1 0 / 0 1. Again each step is an element-wise multiplication and a sum, squeezing four values into one. For one 2 x 2 patch the instructor writes a sum of the form 0 x 1 + 10 x 0 + 10 x 0 + 0 x 1, which gives one value.

[01:59:37] Each group of four gives one value. With stride 1 the kernel moves one step right, then one step lower, and each position gives one value, so the matrix shrinks again. The features learned before are combined to give more advanced features, and the matrix is smaller after the second filter. The first filter was 0 1 -1 (from the earlier example); now the filter has been changed to 1 0 0 1. Step by step the input size is reduced and more and more features are put together.

[02:00:39] At the first level, perhaps, the low-level features were learned; at the second, mid-level features; then high-level features, reducing further. After all the features are learned, the instructor says, the result is scaled up again: passed to the fully connected layer and brought back to the original image dimension, which here was 5 x 5 [heard: 5 + 5].

[02:01:09] Hence low level, mid level and high level. The main advantage is learning far fewer parameters than a fully connected network. And, as said before, more filters means the convolutions run in parallel, which also gives computational efficiency. On the bird example (from an earlier slide), the network takes only a small patch, the portion with the beak, applies its activations, and detects where exactly the beak is. It learns the beak, learns the tail, and joins them to understand the whole image.

[Q] [02:02:23] A student puts it simply: instead of taking the whole image at once for whatever the objective is, the network breaks it into smaller and smaller tasks and does those.

[A] The instructor agrees: the network breaks the whole image into [the part ends here, mid-sentence; part 7 continues the answer].

---

## Part 7 of 7 (02:02:23 to 02:20:33)

This last part finishes the class's first look at convolutional neural networks (CNNs). A student checks the idea of breaking an image into patches. The instructor then lays out the whole CNN architecture: convolution and max pooling repeated several times, the trade-off between fewer parameters and lost information, flattening, and the fully connected network with a softmax or sigmoid output. The instructor goes through three properties of images that make a CNN work, explains max and average pooling, answers a question on filter sizes with examples from a human face and a cat, covers hierarchical feature learning, walks through a worked architecture (32 x 32 x 3 input, then 28 x 28 x 6 after the first convolution), answers a question on how convolution differs from pooling, and describes receptive fields and the fully connected layer. The class ends 20 minutes late and the topic continues next lecture. No deck for this material is among the week's files, so slide numbers cannot be given; the instructor is sharing a CNN deck and drawing by hand on screen.

### Breaking the image into patches

[Q] [02:02:23] A student checks the idea in simple terms: instead of taking the whole image at once for whatever the objective is, the network breaks it into smaller and smaller tasks and does those.

[A] [02:02:41] The instructor agrees. The whole image is broken into patches, and a convolution filter learns from those patches. In this way the network does a sub-sampling: it learns separately from the different detectors and then joins what they found together.

### The whole CNN architecture: repeat convolution and pooling, then flatten

[02:02:57] The instructor describes the whole architecture. A convolution is followed by max pooling, then another convolution and another max pooling, and this pair is repeated many times. How many times depends on the designer: on how much compression is wanted, that is, how few parameters are to be learned while keeping the integrity of the actual image.

[02:03:58] There is a bottleneck here. Each round of convolution and pooling shrinks the image, and with it there is a chance of losing information. Whether the image was 5 x 5 at the start or 224 x 224, and however effective the convolution filters are, the image is broken into smaller patches and its dimension is reduced. Dimensionality reduction always comes with information loss. The instructor points to principal component analysis (PCA), which the class will meet in the machine learning course: there too, reducing the dimension loses some information.

[02:04:58] So the designer has to make a trade-off between how much information is lost and still being able to recognise what is in the image. Convolution and pooling can be repeated many times, but only up to a limit; past it, too much information is gone and the system can no longer identify the object. If the image is very simple and convolution and pooling are still repeated many times, information can be lost. How many convolution and max pooling operations to use is therefore an architectural decision.

[02:04:58] Once the designer is satisfied, the result is flattened and passed to a fully connected layer. Everything after flattening is what the class has already been doing: a fully connected feedforward network, every neuron connected to the next hidden layer, then the output layer. The only new part is reducing the dimension of the image beforehand.

[02:06:00] The instructor draws what flattening means. After several convolutions and max poolings, the result is a small grid of numbers. Flattening turns it into a single row, a 1 x n vector [heard: one cross line], for example 0.5, 0.75, 0.1 and so on. These values become the input features. The hidden layers follow, as many as the designer chooses, and then the output layer: softmax for multi-class classification, sigmoid for binary classification. Before this traditional feedforward part come the convolution, pooling, convolution, pooling stages [heard: cooling], repeated perhaps two or three times; then the result is flattened, and after flattening the familiar rules hold, with each input connected to the next layer and so on. Flattening plus the fully connected part gives the full architecture.

### Three properties of images that a CNN relies on

[02:09:13] The instructor reads three properties from the screen.

1. Some patterns are much smaller than the whole image. This is clear because the network is already reducing the size.
2. The same patterns appear in different regions of the image.
3. The most important one: sub-sampling the pixels does not change the object. It is called sub-sampling because the network takes only a portion of the image at a time, one grid or patch, rather than the whole image. Since this does not change the object, a CNN can be used without any problem.

[02:10:08] The first two properties are tied to convolution: the patterns are smaller than the image because the network scales the image down, and the same pattern appearing in different regions is what the instructor calls the spatial relationship (or temporal relationship). The third property, that sub-sampling does not change the object, is the basic idea behind max pooling.

### Max pooling and average pooling

[02:10:08] The instructor explains how pooling is used. Suppose the convolution gave some result [unclear: values read out as "1000 - 1 zero"]. Pooling looks at these values in one of two or three ways: take the maximum of the values, or take the average of the values, of whatever came from the convolution layer. Either way the size shrinks again. Pooling reduces the size further by a fixed rule, the max or the mean of the values. Max pooling means taking the maximum. Taking the maximum does not change anything that matters, because it is just a sub-sampling and does not change the object as such.

### Filter sizes across the network

[Q] [02:11:33] A student asks whether the filter size changes between two different convolutions.

[A] [02:11:40] The instructor says it depends on the architecture. For simple images the same filter size can be kept; there is no problem. For complex problems, different filter sizes can be used, because using the same filter throughout can sometimes make the model overfit. The instructor says that normally bigger filters are used at the beginning and the filters get smaller further up, because the later layers look for more intricate features and so use smaller filters; when the designer is sure the image is not that complex, a bigger filter will do. (Later in this part, at 02:17:21, the instructor says the opposite about the early layers: small filters there, to catch edges and corners precisely, and larger receptive fields in the deeper layers.)

[02:12:38] Examples. To detect the eyebrow in a picture of a human face, very small filters are needed, because the eyebrow is only a very small part of the whole face. The same goes for detecting a single nostril, or the black part of the eye, the pupil: these are intricate, so the filter must be small and precise, or the black part of the eye cannot be detected within the image.

[02:13:41] With the cat image on screen: if the goal is to check for the whole cat, the filter can be bigger. But to pick out only the small red part on the cat's nose, the filter has to be more precise, or the convolution will tend to miss that small region. The same holds for detecting the cat's eye.

### Hierarchical feature learning

[02:14:34] The instructor returns to hierarchical feature learning. Low-level features are edges [heard: ages]; mid-level features are textures and patterns; high-level features are the objects themselves. In a convolutional network the lower layers at first detect only edges. Then they detect textures, by combining edges. Then, combining textures, patterns and edges, the network detects the whole object. As one student said earlier, the image is broken into smaller parts and these are put together to understand the bigger picture. So layer one gives low-level features, layer two mid-level features, and the later layers high-level features.

### A worked architecture: 32 x 32 x 3 to 28 x 28 x 6

[02:15:37] The instructor walks through the architecture on screen: input, convolution 1, pooling, convolution 2, pooling, fully connected layer, output. The input is 32 x 32 with three channels (32 x 32 x 3). After the first convolution it becomes 28 x 28 x 6. The pooling layer reduces it further: with max pooling it is possible the network takes the maximum of two (a 2 x 2 window), so the whole thing is halved (to 14 x 14 x 6). Another convolution reduces it further, then another pooling, and then the result is passed to the fully connected layer.

### How convolution differs from pooling

[Q] [02:16:47] A student asks what pooling means exactly, and how it differs from convolution.

[A] [02:16:52] The instructor says convolution means moving the kernel over the input. Pooling means taking the values that came out of the convolution (convolution 1) and keeping the maximum of them, a simple operation to reduce the dimension further. The class will see examples later that make this clear.

[02:17:21] The instructor adds that pooling does no mathematical operation as such (meaning no learned multiplication like convolution's); it only reduces the dimension using the maximum value or the average value of what the previous convolution layer produced. The idea is to reduce the dimension even further.

[02:17:21] On screen the pattern is written in square brackets [heard: second bracket] and multiplied by N, because the block of convolution, activation and pooling can be repeated N times. Written out, this is input, then [convolution, activation, pooling] x N, then the fully connected network [heard: FP]. Once the designer is satisfied with the reduction, the result goes to the fully connected network.

### Receptive fields and the fully connected layer

[02:17:21] The instructor reads the table on screen. Filters in the early layers are small, because edges, corners and lines are very precise features: to find the edges of an image, small filters are needed. In the middle layers the filters can be a little bigger, which the slide describes as a larger receptive field. In the early layers [heard: ID layers] the receptive field is very small, because the corners and edges of the image must be found precisely, so small filters are used. In the deep layers the receptive field is a large region of the image, because the low-level features are already learned and the network can use larger receptive fields [heard: deceptive fields].

[02:18:26] The fully connected layer's purpose is the final classification decision. Its input is the feature vector from the convolution layers: the output of the convolution layers is flattened into the full feature vector. Its output is the class probability scores, as shown earlier in the deck.

[02:19:28] Spatial reduction is done by the pooling layers [unclear: the instructor calls this part of the slide "CVP"]. Pooling layers reduce the spatial dimensions while keeping the important information. That is what pooling does.

### Course notes

- [02:19:28] The class ran about 20 minutes over time; the instructor stops here because of another class at 1:30. The CNN material continues in the next lecture, with an extra class if needed, though the aim is to finish it in the next lecture.

[02:20:28] The lecture ends here with goodbyes; this is the end of the transcript, with no cut mid-sentence.
