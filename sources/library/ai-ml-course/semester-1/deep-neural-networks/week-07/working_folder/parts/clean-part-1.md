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
