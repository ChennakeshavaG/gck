## Part 4 of 7 (00:58:38 to 01:17:05)

This part finishes the larger worked network the instructor has been building on the board (2 inputs, 3 neurons in layer A, 2 in layer B, 1 output, all sigmoid). The instructor adds the output weights and bias, asks how many weights and biases the network must learn, and then moves to the typed worked example in the class notes (`dfnn-class-notes.pdf`, pages 6 to 8): the forward pass layer by layer, the loss, and the three rules for backpropagation. The part ends partway through the backward pass for layer A. The worked values below were checked against class notes pages 6 to 8; where the captions give a different number, the notes' value is written and the heard one marked.

### Finishing the network on the board: output weights and bias

[00:58:38] The network now has many values and has become somewhat complex. The output neuron must be connected to layer B, so there are two output weights, one from B1 and one from B2. The instructor sets them to 0.6 and -0.3 [heard: minus 0.6; class notes page 6 give -0.3, and the instructor later says 0.3]. There is also one bias connected to the output neuron, so it too has a weight, set to 0.1. With this the whole network is complete, with a lot of weights and biases.

[00:58:38] The instructor asks the class to picture the shape of the network, layer by layer. As spoken, the layer sizes were given as 3, then 4, then 3, then 1 [unclear: the network on the board and in class notes page 6 is 2 inputs, 3 neurons in layer A, 2 in layer B and 1 output, so the instructor seems to have counted bias nodes in with the layers, or mis-spoke].

[Instructor asks] [00:59:44] How many weights and biases does the network need to learn? The instructor starts a rough count aloud (three plus four, then three, then one) without reaching a clear total, and stresses only that there are many weights and biases, and that all of them are to be updated. [For reference, from the network in class notes page 6: layer A has 2 x 3 = 6 weights and 3 biases, layer B has 3 x 2 = 6 weights and 2 biases, and the output has 2 weights and 1 bias, so 20 values in all. The instructor did not state this total.]

### The forward pass: what to compute, layer by layer

[01:00:50] To update all these values, the first step is to compute the z values coming into each neuron of layer A, then take the sigmoid of each. Then the same is done for layer B, and then for the output. Layer A is layer one, layer B is layer two.

[Instructor asks] [01:00:50] What is the calculation for layer one in the forward pass?

[01:01:59] The instructor answers: for each neuron in layer A,

z = x1 * w + x2 * w + bias

where each w is the weight connecting that input to that neuron [heard: "X1 into West plus X2 into West"]. This is done for each of A1, A2 and A3, because each has its own output, and the sigmoid is taken of each. For A1 the calculation is

z_A1 = 0.5 * 0.2 + 0.8 * 0.5 + 0.1 = 0.6

[01:03:08] A1's bias is 0.1. The weight connecting x1 to A1 and the weight connecting x2 to A1 are the ones taken, and the products are added together. The instructor says that working all of these out by hand would take most of the class time, so it is better to open the prepared notes.

### The worked example in the class notes (class notes pages 6 and 7)

[01:04:39] On screen are the given values and the forward pass (class notes pages 6 and 7). The network is the one built on the board; all neurons use sigmoid, and the loss is

L = 1/2 (o - t)^2

The given values, as on class notes page 6:

- Inputs: x1 = 0.5, x2 = 0.8. Target: t = 0.9. Learning rate: eta = 0.5.
- Layer A weights from x1: 0.2, -0.4, 0.3; from x2: 0.5, 0.1, -0.2. Layer A biases: 0.1, -0.1, 0.2.
- Layer B weights from a1: 0.3, -0.2; from a2: 0.1, 0.4; from a3: -0.5, 0.2. Layer B biases: 0.05, -0.05.
- Output weights from b1: 0.6; from b2: -0.3. Output bias: 0.1.

[01:04:39] For layer A, x1 times its weight plus x2 times its weight, plus the bias, gives z for A1, and likewise for A2 and A3. Then the sigmoid of each z is taken:

sigma(z) = 1 / (1 + e^(-z)), so for A1, sigma(0.6) = 1 / (1 + e^(-0.6)) = 0.645656.

From class notes page 7, layer A:

| Neuron | z | Output sigma(z) |
| --- | --- | --- |
| a1 | 0.5(0.2) + 0.8(0.5) + 0.1 = 0.6000 | 0.645656 |
| a2 | 0.5(-0.4) + 0.8(0.1) + (-0.1) = -0.2200 | 0.445221 |
| a3 | 0.5(0.3) + 0.8(-0.2) + 0.2 = 0.1900 | 0.547358 |

[01:05:42] Layer B is connected to A1, A2 and A3. The outputs of A1, A2 and A3 are already known, so they are multiplied by their weights to compute B1. B2 is connected to the same values, and the layer A outputs times their weights give B2. The output neuron is connected to B1 and B2, so their outputs are multiplied by the corresponding weights and the bias is added. From class notes page 7:

| Neuron | z | Output |
| --- | --- | --- |
| b1 | 0.6457(0.3) + 0.4452(0.1) + 0.5474(-0.5) + 0.05 = 0.01454 | 0.503635 |
| b2 | 0.6457(-0.2) + 0.4452(0.4) + 0.5474(0.2) + (-0.05) = 0.10843 | 0.527081 |
| o | 0.5036(0.6) + 0.5271(-0.3) + 0.1 = 0.24406 | 0.560713 |

[01:05:42] So the output is 0.560713. Up to this step (step 2 in the notes) is the forward pass. The target was 0.9, and this is the output the network actually gave.

[01:06:47] Then the loss is computed:

L = 1/2 (0.5607 - 0.9)^2 = 0.057558

### No shortcut for the forward pass

[01:06:47] The instructor asks whether everyone has followed how these values come out for a bigger network. For the forward pass there is no trick: the calculations have to be done, using the formula to compute each value and then taking the sigmoid. Only backpropagation has a trick. The principle is simple: the outputs of layer one are the inputs of layer two (layer B), and the output neuron is connected to layer B, so what is computed in one step is used in the next.

[01:07:47] Where do the weights such as 0.2, 0.5, 0.1, -0.4 come from? They are all given in the problem: the values of x1 and x2, the layer A weights and biases, the layer B weights and biases, and the output weights. Everything is given; the student only has to apply the formula to those values.

[01:08:49] Again: for the forward pass, substitute the values into the formula, and keep in mind that the output of the previous layer is the input to the next layer. That is the one principle used here. Then the loss is computed.

### The backward pass: three rules (class notes page 5)

[01:08:49] Now comes the backward pass. There is a very simple set of rules to apply for backpropagation, because taking so many derivatives by hand is not practical. The instructor recalls a student's earlier remark about linear regression: for each feature there is one formula, the gradient times the corresponding feature value. To find W1 the slope is multiplied by X1; to find theta 2, it is multiplied by the corresponding feature X2.

[01:09:52] Here too there is a pattern, though not one direct formula, and the instructor will teach a trick for using the values. The instructor will share these notes, but writes the rules out on the slide anyway, and calls this very important: remember it and the computations become easy; otherwise they become very difficult. The rules, as on class notes page 5:

[01:09:52] **Rule 1 (output neuron).** The error term d of the output neuron [heard: "derivative of the loss function with respect to T"]:

d_o = (o - t) x (slope of o)

[01:10:53] This is the final step: output minus target, times the slope of the output.

**Rule 2 (hidden neuron).** For a hidden neuron:

d = (sum over the next layer of d x connecting weight) x (slope of this neuron)

As in gradient descent, for whichever neuron is being updated, take the sum of the next layer's d times the connecting weight, then multiply by the slope of this neuron. The slope is multiplied every time.

[01:11:55] **Rule 3 (any weight).** For any weight, with any number of hidden layers:

gradient = (output of the neuron it comes from) x (d of the neuron it goes into)

and the bias gradient is d itself. The output of the neuron the weight comes from is already known from the forward pass. [unclear: the instructor then says to multiply "the heat with the bias of the neuron imposing", most likely a restatement of the same rule: the incoming output times the d of the neuron the weight goes into.]

[01:12:55] These three are what is needed: the gradient of a weight is the output of the neuron it comes from times the d of the neuron it goes into, and the d of a hidden neuron is the sum of the next layer's d times the connecting weights, times the slope of this neuron. With these three rules every value in backpropagation can be computed easily.

### Backward pass on the example: output neuron (class notes page 8)

[01:12:55] For the output neuron, Rule 1 applies.

[01:13:59] The slope of the sigmoid is output x (1 - output), written o(1 - o), because the output is a sigmoid. So

d_o = (o - t) x o x (1 - o) = (0.5607 - 0.9) x 0.5607 x 0.4393 = -0.083571

That is, the error times the slope of the final output gives d_o.

### Backward pass: layer B (class notes page 8)

[01:13:59] Layer B is the first hidden layer met going backward, so Rule 2 is used for each of its neurons: work out the carried error, meaning how much of the error reaches that neuron. For b1, the error -0.083571 carried from the output is multiplied by its weight, 0.6.

[01:14:59] For b2, the same error is multiplied by its weight to the output. That gives the total error reaching each neuron. Then the slope is out x (1 - out): the neuron's output times one minus its output, because this is again a sigmoid. The derivative of the sigmoid is the function itself times one minus the function [heard: "the derivative of the function itself into 1 minus its derivative"]: sigma'(z) = sigma(z)(1 - sigma(z)). Since out is sigma(z), the slope is written out x (1 - out).

[01:16:02] So d is computed this way: the error is carried back through the output weights 0.6 and -0.3 [heard: 0.6 and 0.3], then multiplied by each neuron's slope. From class notes page 8:

| Neuron | Carried error | Slope = out(1 - out) | d |
| --- | --- | --- | --- |
| b1 | -0.08357 x 0.6 = -0.05014 | 0.24999 | -0.012535 |
| b2 | -0.08357 x (-0.3) = 0.02507 | 0.24927 | 0.006249 |

[01:16:02] This is Rule 2, and this is why the three rules matter. For the output neuron: output minus target, times the slope of the output [heard: "slow POPPOPPU"], where that slope is the derivative of the sigmoid. For a hidden neuron: the sum of the next layer's d times the connecting weight (how much error comes from the layer after it, times the weight joining them), times the slope of this neuron, which again is the slope of the sigmoid activation. That is why Rule 2 is used here.

### Backward pass: layer A (class notes page 8)

[01:17:05] Layer A is another hidden layer, not the final layer, so Rule 2 is used again. The errors coming into it are the layer B d values, -0.012535 [heard: minus 0.112535] and 0.006249, which the instructor rounds to 0.00625. Each is multiplied by its connecting weight, the products are added, and the result is multiplied by the slope, out x (1 - out). From class notes page 8 (shown on screen; the instructor had not read out these rows when the part ends):

| Neuron | Carried error | Slope | d |
| --- | --- | --- | --- |
| a1 | -0.01253(0.3) + 0.00625(-0.2) = -0.00501 | 0.22878 | -0.001146 |
| a2 | -0.01253(0.1) + 0.00625(0.4) = 0.00125 | 0.24700 | 0.000308 |
| a3 | -0.01253(-0.5) + 0.00625(0.2) = 0.00752 | 0.24776 | 0.001862 |

The part ends here, partway through the layer A backward pass; part 5 opens with a student's question about whether this kind of problem comes in the exam.
