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
