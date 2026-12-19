## Part 6 of 6 (01:46:54 to 02:10:05)

The last part of the class. After a final call for questions, the instructor walks back through the module 2 deck (M pages 8 to 48) to check that everything on it has been covered: the biological neuron, weights and biases, the activation function, the comparison of biological and artificial neurons with its point about parallel computation, hidden layers, applications, the perceptron and the logic gates (with a warning about the deck writing the bias as w0), the XOR problem and curved decision boundaries, and the objective function. The instructor then gives a first look at how a perceptron learns: the weight update rule with a learning rate, sketched on the whiteboard (deck slide 7), and the idea of gradient descent down a bowl-shaped error curve. The class ends with what comes next and one student question about shared notes.

### Recap of the deck: the neuron, weights and the activation function (M pages 8 to 13)

[01:46:54] The instructor asks if there are any more questions, then says the class will check today's work against the slides so that everyone can relate the slides to what was covered, and anything missed will be covered now. The class began by drawing the analogy between the biological neuron and the perceptron, which is where the name "neural network" comes from: the structure of a biological neuron (M page 8), what a perceptron looks like, and what a neural network looks like.

[01:47:57] Then came weights and biases and how they are written, and the main topic of the day, the activation function and why it is needed. The comparison of biological and artificial neurons (M page 13) is very theoretical and the class should read it on their own. The one point the instructor stresses is parallel computation. A neural network also computes in parallel: it does not compute w1x1 first, then w2x2, then w3x3. All of these are computed at the same time, layer by layer, which is why the sum is written as a single expression, summation of w_i x_i plus b. This makes all the nodes of a layer learn at the same time [heard: "at the center"]. Until all of them are computed, the activation function cannot fire: the activation function is applied only once the sum of w_i x_i plus b is ready, so the nodes have to work simultaneously.

### Recap: hidden layers (M page 15)

[01:48:57] Hidden layers were covered today and in the last class. They are placed between input and output to bring in non-linearity. An activation function is applied on each hidden layer so that the inputs are projected into a higher dimensional space, and so that each hidden layer learns something meaningful from the input features. If the first hidden layer is H1, then H1 = f(x); H2 = f(H1); H3 = f(H2); and finally [01:50:01] y = f(H3). So every layer is indirectly related to all the others, because each layer depends on the layer before it.

### Recap: applications (M page 17)

[01:50:01] The deck lists applications such as image classification and financial prediction. The instructor does not dwell on them, because neural networks are used almost everywhere, and the class will see them later through code: how an image is classified and how a prediction is made. Financial prediction, for example the price of a given stock tomorrow, gives a continuous value, so it is [01:51:03] a regression problem, and neural networks can handle it. Image classification, deciding whether an input image shows a dog, a cat or a tiger, is a classification problem, and neural networks handle that too. Both are covered in detail later, because the handout has two separate lectures: neural networks for regression and neural networks for classification.

### Recap: the connectionist model and the perceptron (M pages 19 to 31)

[01:51:03] The connectionist model (M pages 19 and 20) is about how the neurons are connected to each other. Then comes the perceptron, the simplest form of artificial neuron, introduced in 1958 (M page 22). The truth table for the AND gate (M pages 26 and 27) was already taught in class and the class can check it.

[01:52:04] The deck picks different weights from the ones the instructor used. It does not matter which weights are chosen, because they start out random. That is why the deck says "one solution": there can be many solutions with different weights and biases. The deck writes the bias as w0. The instructor explains the convention: w0 is the same as b, a weight of its own, and its input x0 is always 1. The deck mixes the two notations, since its diagram shows an input of 1 with weight b while its equation uses w0 and x0, so the class may follow the instructor's examples to avoid confusion. In the term w0x0, w0 is the weight that plays the part of b, and x0 is 1.

[01:53:11] The AND gate is linearly separable (M page 28); the instructor showed this in class by drawing a line that separates the dots. The OR gate (M pages 29 to 31), which the instructor left to the class, works the same way: its data points are the mirror image of the AND gate's, since AND has three 0s and one 1 while OR has three 1s and one 0. So it is linearly separable too, and the dotted line in the figure, which is the model, separates the blue dots from the red dot. Again the deck gives one solution in terms of w0, w1 and w2. The instructor repeats: do not be confused, w0 and b are the same thing, and [01:54:14] x0 is always fixed at 1, so the bias term can be read as an input x0 whose value is always 1, with weight w0.

### Recap: the NOT gate (M pages 33 and 34)

[01:54:14] The deck then has "How does a perceptron learn?" (M page 33). The instructor will not teach that today, because perceptron learning needs the neural network learning process first, and it is not essential at this point since the perceptron here is not yet learning anything. Still, the instructor will give an idea of it before the end of the class, because it is on the slides. The NOT gate (M page 34) works the same way as the others. The deck calls the weighted sum h where the instructor used z: if z >= 0 the output is 1, and if z < 0 the output is 0. z and h are the same thing.

[01:55:16] The NOT gate is also linearly separable: the threshold line separates the blue dot from the red dot [heard: "Rapop"].

### Recap: XOR and curved decision boundaries (M pages 41 to 46)

[01:55:16] For XOR (M pages 41 and 42), no single straight line can separate the points. Different lines can be tried, and none of them separates the two kinds of points. The class also covered linearly and non-linearly separable data (M pages 45 and 46), and the instructor thinks the class now has a fair idea of what non-linearity is. [01:56:20] In the figure, one data set is linearly separable, and the other is not, so no straight line works and a curved line separates the red and blue points. This was possible because the data was separated in a higher dimensional space.

[01:56:20] The instructor adds one point forgotten earlier. Once the data points have been transformed into a higher dimensional space and made linearly separable there, they have to be projected back to the original space; they cannot be left there. [01:57:22] When the data is projected back, the separating line is no longer straight in the lower dimension: it becomes a curve [heard: "cut line"]. So the data is linearly separable in the higher dimension, and back in the original dimension the decision boundary that separates the red [01:58:27] and blue points is a curve.

### Recap: what has to be learned (M pages 47 and 48)

[01:58:27] The parameters w0, w1, w2 have to be learned (M page 47). For that there is an objective function, the loss function: the deviation of the desired output, or target, from the computed output. The deck calls the target t; it is the ground truth [heard: "ground proof"], which the instructor has been calling y. So the deviation between y and y-hat is what is minimised. The inputs x are the features, the columns, and the target output t (or y) is the required label, the ideal output. M page 48 repeats the same thing. That is what was learned today.

### A first look at how a perceptron learns: the update rule (deck slide 7)

[01:59:29] Before ending, the instructor gives a brief idea of learning, because it is on the slides. It will be covered in detail with neural network training, when the class solves the XOR problem and sees how hidden layers and activation functions solve it, and when gradient descent is taught, probably in the next class. That is why the instructor deliberately did not cover it yet. There is no need to understand it in detail now.

[01:59:29] The deck has something called the learning rate, eta [heard: "meter"], which will be taught in detail next class. Take the parameters to be updated: [02:00:31] b (which is the same as w0), w1 and w2. They start with random values; call the current value of w0 its old value. Then the new value is:

w0_new = w0_old + eta * (dE/dw0)

where eta is the learning rate and dE/dw0 is the partial derivative of the error with respect to w0. That is the formula for updating the weight.

[02:01:36] This must also be multiplied by x_i. For w0 the input is x0, and x0 = 1 because the bias input is 1. So the rule reads w0_old plus eta times the derivative with respect to w0, times x0. The error function is the objective function seen earlier; it can also be called the loss function. The instructor first says the derivative of the weight with respect to the error, then corrects it to the opposite: the partial derivative of the loss (error) function with respect to w0. In the same way:

w1_new = w1_old + eta * (dE/dw1) * x1

[02:02:40] w2_new = w2_old + eta * (dE/dw2) * x2

This is how each weight is updated. w0 is the bias, so the first rule updates b, the second updates w1 and the third updates w2. w0, w1 and w2 start as randomly initialised weights, and during neural network training they are updated. The objective is to update the weights and biases until the model is [02:03:43] right.

[02:03:43] The instructor goes over it again. The new weight is the old (initialised) weight plus eta, a constant called the learning rate, for example 0.001 (the whiteboard reads 0.01 or 0.001 [unclear: 0.001 as spoken]). What the learning rate is will be taught later; this is an overview. The learning rate multiplies the partial derivative of the loss (error) function with respect to w0, because w0 is the parameter being found, and that is multiplied by the input that goes with w0, which is x0. For w1_new it is w1_old plus eta times the derivative of the error function with respect to w1, multiplied by x1. [02:04:44] The same is repeated up to the last weight:

wn_new = wn_old + eta * (dE/dwn) * xn

These are the fundamentals of how weights and biases are learned, and the class will learn them in more detail later.

(Note for the writer: as spoken and written on the whiteboard, the rule has a plus sign and multiplies the derivative by x_i. Gradient descent proper subtracts the gradient, w_new = w_old - eta * dE/dw, and the input x_i is already inside dE/dw. The perceptron rule on M page 33 is w_i_new = w_i_old + eta (t - y-hat) x_i, which is where the plus sign and the x_i come from. The instructor's mid-sentence "this should be opposite" may refer to the sign, or to the order of "weight with respect to error". Check against the next lecture before writing it up.)

### Gradient descent and the learning rate (deck slide 7)

[02:04:44] Think of the error function as a convex bowl. If the error starts high up on the side of the bowl, it descends step by step until it reaches the bottom, the minimum (the instructor first says the local minimum [heard: "local meaning"], then just the minimum). The error converges at that point. If the starting point is the top of a hill and the minimum is the bottom of the hill, [02:05:46] the error gradually descends and converges. This algorithm is called gradient descent. The partial derivative is the slope, and the algorithm uses the slope to decide how to move. The learning rate is the step size: how big a step is taken each time on the way down to the minimum, the rate at which the curve is descended, or the proportion of the slope used to slide down. The learning rate is an important hyperparameter: [02:06:51] it sets how fast or how slow the descent is. If the learning rate is too high, the minimum may be missed: the steps are so large that the point never reaches the bottom and the error jumps from one side to the other. If it is too low, the descent crawls and barely moves, so training becomes very slow. So the learning rate has to be chosen carefully, to give the right step towards the minimum. That is why the learning rate is needed. There is the old value, the new value, and the gradient of the error used to update it. The gradient is the partial derivative of the loss function with respect to the weights and biases.

[02:07:52] One example of a loss function, seen earlier, is:

E = (1/n) * sum_{i=1}^{n} (y-hat_i - y_i)^2

(the instructor says y-bar [heard: "Y bar"] but means y-hat, as the whiteboard shows). The partial derivative of this is taken with respect to each weight. y-hat is w0x0 + w1x1 + w2x2, and y is known for each instance. So it is possible to take the partial derivative with respect to w0, w1 and w2: there is no unknown in the equation, because y-hat is written out in terms of the weights and the inputs, and y is given.

### Course notes

[02:08:53] Next class: gradient descent, then regression and classification. Meanwhile the class should go through the lecture recording and the notes.

[02:08:53] The instructor will upload the annotations used in class for anyone who finds them useful.

### Closing question

[Q] [02:09:34] A student asks, as the class ends, why the shared section in Teams has only the recording for the previous lecture and no notes or slides [heard: "BPE"; unclear: likely "PPT"].

[A] [02:09:47] The instructor did not share them because very little was covered in that class, and will share them today.

[02:10:05] The class ends here; the transcript ends with the goodbyes, so nothing is cut at the end of this part.
