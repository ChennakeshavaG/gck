## Part 5 of 7 (01:18:14 to 01:37:36)

This part finishes the backward pass of the large worked example (2 inputs, 3 neurons in layer A, 2 in layer B, 1 output, all sigmoid; class notes pages 6 to 9), with a student question on how much of this the exam will ask. The instructor goes over where each of the three backpropagation rules is used, the weight update, and the count of 20 parameters. Then the instructor returns to the module PDF: the limits of a linear model and the XOR problem (M pages 4 to 8), the common activation functions and their formulas (M page 11), the table of their properties (M page 12), the vanishing gradient problem, using different activation functions in different layers, and why ReLU works well (M page 13), up to sparse activation.

### Course notes

- [01:18:41] Exam: a network as large as the worked example will not be set. A smaller one, or a portion of one problem (for example only the forward pass, or only the backward pass with the forward values given), can come.

### How much of this the exam will ask (class notes pages 6 to 9)

[Q] [01:18:14] A student asks whether the exam will really need this kind of calculation, with a forward pass and a backward pass.

[A] [01:18:19] The instructor says a network this complex, with so many layers and neurons and so many weights and biases to compute, will not be given. Simpler examples like the one shown at the beginning of the class can come. The question might ask for the computation only up to layer two, so the student stops there and does not solve the whole problem. It might ask only for the forward pass. Or the forward pass values might already be provided (for example the Z values of the output), so that only backpropagation is asked. A portion of a problem may be given, not the whole problem. The instructor teaches the whole problem so that the class knows the rule. It is not difficult, only time consuming.

### Recap of the backward pass through layer B and layer A (class notes page 8)

[01:19:25] The instructor says there is no real difficulty. For each neuron, the previous error is taken, and the question is how much of that error is contributed through B1 and B2; that is why the error is multiplied by the weights. The slope is very simple, because the output values are already known from the forward pass. The slope of a sigmoid neuron is out times (1 minus out). For B1, "out" is the output of B1; for B2, it is the output of B2. The outputs of B1 and B2, of A1, A2 and A3, and of the output neuron O were all obtained in the forward pass. So the slope of B2 is 0.527081 times (1 minus 0.527081), because that output is already the sigmoid of its Z.

[01:20:27] So there is no need to find the derivative again: the formula is used directly with values already obtained. The slope of each neuron is its output times (1 minus its output), for B1 and B2 and likewise for A1, A2 and A3. Multiplying the carried error by the slope gives the d (the error term) of that neuron. The carried error comes from the weights that connect B1 and B2 to A1: each weight times the amount of error coming from B1 or B2. This is a weighted error calculation.

[01:21:29] For A1, the weighted error comes back from B1 and B2: this is backpropagation, using the weighted error of layer B to find the error at A1. The error -0.012535 [heard: 0 minus 0.125] comes from B1, so it is multiplied by the weight connecting A1 to B1 (0.3). The error 0.00625 comes from B2, so it is multiplied by the weight connecting A1 to B2 (-0.2). The weighted sum is the total error from B1 and B2 that propagates to A1:

```text
carried error at a1 = (-0.01253)(0.3) + (0.00625)(-0.2) = -0.00501
slope at a1         = out_a1 (1 - out_a1) = 0.22878
d_a1                = -0.00501 x 0.22878 = -0.001146
```

The slope of A1 is found from the output of A1, and multiplying the two gives the error value for A1. (In part 4 the instructor noted that 0.006249 is rounded to 0.00625.)

### Where each rule is used, and the gradients (Rule 3)

[01:22:33] Only in the final step is Rule 3 used, on reaching the first position [unclear: "first mode", likely first node or first layer], the input layer, where the gradients of the weights and biases are calculated. The instructor sums up: in the output layer, Rule 1; in the hidden layers, Rule 2; and at the input end, where the gradient of each weight and bias is calculated directly, Rule 3. Rule 3 says: the gradient of a weight is the output of the neuron it comes from times the d of the neuron it goes into, and the gradient of a bias is the d of its neuron. The values computed in the earlier steps are read off and put into this formula; the work is only implementing the rules. (The class notes on page 8 apply Rule 3 to every weight in the network, output weights and layer B weights included, not only to the input layer weights.)

```text
Rule 1 (output neuron): d = (o - t) x slope of o
Rule 2 (hidden neuron): d = (sum over next layer of d x connecting weight) x slope of this neuron
Rule 3 (any weight):    gradient = (output of the neuron it comes from) x (d of the neuron it goes into)
                        bias gradient = d
slope of a sigmoid neuron = out x (1 - out)
```

### The weight update and the 20 parameters (class notes page 9)

[01:23:36] After the gradients are found, the weights are updated. The table shows the old weights and the new weights, using the known formula:

$$w_{\text{new}} = w_{\text{old}} - \eta \times \text{gradient}$$

In this way all the parameters are revised. The instructor counts them: 1, 2, 3, up to 20 (6 weights and 3 biases into layer A, 6 weights and 2 biases into layer B, 2 weights and 1 bias into the output). A problem this big will never come in the exam, the instructor assures the class, but the class must know how the values are calculated: how the forward pass is calculated and how the backward pass is calculated.

[01:24:38] Earlier a student had pointed out that taking the derivative for so many values by hand is not practical, and asked if there is a formula. That is why the instructor came up with these formulas, which can be applied directly if this kind of problem comes. It is simple mathematics. The class should remember the three rules and compare the solved problem (everything has been shared) against them, to see when Rule 1, Rule 2 and Rule 3 are used. Every rule has a formula, and the work is replacing the symbols in the formulas with the values.

[01:25:38] The instructor asks where the class finds it overwhelming, and offers to explain. Both methods have been shown: the derivative method, and the direct formula method.

[Q] [01:26:21] A student checks an understanding: in the backward pass there is an error for each and every hidden layer and every neuron, and the biases are updated in the backward pass too, for all of them.

[A] [01:26:32] The instructor says yes, obviously: there is an error at every neuron, and the biases are updated too, because the weights and biases are both parameters.

### Back to the module: linear models and the XOR problem (M pages 4 to 8)

[01:26:40] The instructor goes back to the slides [unclear: "bit slide"] of the module PDF.

[01:27:07] This is what the class has done so far (M page 4). A linear model is a single neuron: $\hat{y} = f(w^T x + b)$. But many real-world relationships are non-linear, as discussed earlier. The XOR problem (M pages 5 and 6) has no linear boundary that separates the two classes. Non-linear activation functions were introduced to allow non-linear boundaries (M page 7): stack multiple neurons, in layers, with non-linear activations. The input representation is projected by the hidden layer into a separate representational space where the points become linearly separable. That was the idea behind introducing hidden layers [heard: seed and layers].

[01:28:08] On M page 8 the two panels are labelled "Input Space" and "Hidden Space". In the input space the XOR points are not linearly separable. After the hidden layer with units H1 and H2 is introduced, the points become linearly separable in the new space. The slide calls it hidden space; it can also be called representational space or latent space. There are many names for it.

### Common activation functions and their formulas (M page 11)

[01:29:09] The class already knows the different activation functions. One is the sigmoid; another is the hyperbolic tangent, tanh [heard: 10 hyperbolic]. Tanh gives values between -1 and +1. Sigmoid gives values between 0 and 1. ReLU gives 0 for negative values of Z and Z itself for positive values: it is max(0, Z). These three are different activation functions with different properties.

[01:30:12] How to compute them:

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

$$\tanh(z) = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}$$

$$\text{ReLU}(z) = \max(0, z)$$

If the question paper says the activation function is tanh, Z must be transformed with the tanh formula. Which formula to use depends on the activation function given in the question. If it says ReLU, take max(0, Z). With ReLU every negative value becomes 0, so there are no negative outputs; ReLU is used when negative values are not wanted. Positive values stay as Z itself.

### The properties of activation functions (M page 12)

[01:31:17] There is another activation function, leaky ReLU [heard: leaky renew], whose range is minus infinity to plus infinity. The instructor then goes through the properties table:

- **Range:** sigmoid (0, 1); tanh (-1, 1); ReLU [0, infinity); leaky ReLU (minus infinity, infinity).
- **Zero-centred:** sigmoid is not zero-centred. Tanh is zero-centred: it is symmetric about 0 because it ranges from -1 to 1. ReLU is not symmetric about 0, so it is not zero-centred. Leaky ReLU, ranging from minus infinity to infinity, passes through zero and is zero-centred [heard: zero syntax]. (The instructor said "ReLU" here, but the range and the table on M page 12 show leaky ReLU is meant.)

[01:32:18]

- **Differentiable:** sigmoid and tanh are differentiable at every point. ReLU and leaky ReLU are not differentiable at 0.
- **Vanishing gradient:** highest for sigmoid, moderate for tanh. ReLU and leaky ReLU are used mainly because of the vanishing gradient problem: they do not have it. That is why very deep neural networks switch to ReLU and leaky ReLU.

### The vanishing gradient problem

[01:32:18] Now the class can see what a vanishing gradient [heard: vanishing granny] is, from the worked example: each hidden layer gets the error propagated from the layer after it. If the number of layers is very large, say 40 or 50 hidden layers, the gradients will hardly change.

[01:33:18] The example had only two hidden layers, and already the error values were down in the fourth or fifth decimal place. With 50 hidden layers the change in the weights and biases will be very small, because the gradient will not change much. When the gradient does not change, the parameters are not updated. That is the vanishing gradient problem: in spite of many iterations the gradient does not change, so the parameters stay unchanged. The bottleneck is that the network does not learn. Learning stops, and the error stays fixed and does not reduce further. That is why the vanishing gradient problem is a very important problem in neural networks.

[01:34:23] Sigmoid and tanh suffer from the vanishing gradient problem. With one or two hidden layers, sigmoid and tanh are fine. In a very deep network with a very large number of hidden layers, the activation function is switched to ReLU [heard: redu] or leaky ReLU.

### Computational cost and typical use (M page 12)

[01:34:23] Computational cost is high for sigmoid and tanh and low for ReLU and leaky ReLU [heard: Ricky ReLU, Nicky ReLU]. It is low for ReLU because the value is got by a simple check at a point; for sigmoid and tanh [heard: TENNY] it is high because of the exponentials and the derivatives to compute.

[01:35:23] Typical use: sigmoid is normally used in the output layer; tanh in the hidden layers; ReLU and leaky ReLU in the hidden layers.

### Different activation functions in different layers

[01:35:23] Different layers can use different activation functions. In the output layer, softmax can be used for multi-class classification, and sigmoid for binary classification. The hidden layers may use a different activation function, such as ReLU, leaky ReLU [heard: RITIKA, Liquid] or tanh. All the layers need not use the same activation function: using sigmoid in the output layer does not mean every hidden layer must use sigmoid too. It is quite possible for sigmoid or softmax to be used in the output layer while the hidden layers use ReLU or leaky ReLU.

### Why ReLU works well (M page 13)

[01:36:32] The instructor goes through the reasons on M page 13.

- **It avoids the vanishing gradient.** The gradient is 1 for Z greater than 0, so it flows unchanged through the network. For positive values max(0, Z) is Z itself, so the flow is unchanged, and the vanishing gradient is reduced.
- **Computational efficiency.** There is no exponential in the function, only a simple max(0, Z), so its derivative is also easy. Sigmoid has an exponential, and tanh has the hyperbolic tangent; ReLU has only max(0, Z), so ReLU computes faster.

[01:37:36]

- **Sparse activation.** Many neurons output exactly 0. The weights and biases of a neuron can be negative, so the computed Z can be negative too, and any negative Z is replaced by 0. Since many negative values can come up, many neurons output exactly 0. Many neurons giving 0 creates sparsity: sparsity means the matrix (the instructor said "weight vector") has many entries that are zero.

(Part 5 ends here, at 01:37:36, after the sparse activation point. The next part starts at 01:38:44 with the four components of a DFNN, M page 15; nothing in this part covers the "dying ReLU" caveat at the foot of M page 13.)
