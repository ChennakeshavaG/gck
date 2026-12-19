## Part 6 of 7 (01:38:44 to 01:58:15)

This part goes back to the module PDF after the pen-and-paper worked example. The instructor runs through the four components of a DFNN, the data and mini-batch representation and the layer-wise computation (M pages 15 to 19), then counts the parameters of the 784, 256, 128, 10 network for handwritten digits and of the small network from the class example (M page 21). Next come the loss functions and the mini-batch SGD training algorithm, with a reminder of what the forward and backward passes do in plain terms (M pages 22 to 26), why the chain rule is needed (M pages 28 to 36), the derivatives of sigmoid, tanh and ReLU (M page 37), the cost of backpropagation and why it counts as dynamic programming (M page 38), making predictions for one example and for a batch (M pages 41 and 42), and depth against width (M pages 44 and 45). The part ends partway through the overfitting analogy.

### The four components, data and mini-batches (M pages 15 to 17)

[01:38:44] The instructor says the class already knows the four components (data, model, objective function and learning algorithm) and has met them many times. The input matrix was also seen in the previous class, along with how batch and mini-batch training work. Mini-batches are the common choice because there can be very many input instances, so a group of training instances is trained at one time. The batch size can be 32, 64 or 128, depending on how much GPU is available.

### Layer-wise computation (M pages 19 and 20)

[01:38:44] On M page 19 the instructor shows the layer-wise computation and says the class can follow this process from the slide or the one shown earlier on paper; both are fine.

[01:39:46] The class can follow the process explained earlier, since the module also has an example of computing backpropagation.

### Counting the parameters a network learns (M page 21)

[01:39:46] One thing to remember is how to compute the total number of parameters the network learns. Take a network with 784 inputs, 256 hidden nodes in the first hidden layer, 128 hidden nodes in the second hidden layer and 10 output neurons. Each of the 256 first-layer nodes has 784 incoming connections, so that layer has 784 x 256 weights, and the bias adds 256 more connections, one per node.

[01:40:47] So the parameters to learn are:

- layer 1: 784 x 256 + 256 = 200,960
- layer 2: 256 x 128 + 128 = 32,896
- layer 3: 128 x 10 + 10 = 1,290

The class has done this kind of count before. Summed together, the network has 235,146 parameters (the instructor says "2,35,146", in Indian digit grouping), all weights and biases, and that many updates are needed just to classify MNIST [heard: MNST] handwritten digits from 0 to 9. The input is a 784-value feature vector [heard: 7784], and each of the 10 output neurons uses softmax to predict which digit the image shows.

[01:41:51] The instructor goes back to the small network from the class example. Its parameter count is 3 x 4 + 4, plus 4 x 3 + 3, plus 3 x 1 + 1, that is 16 + 15 + 4 = 35 parameters. (From this count the network has 3 inputs, 4 units in the first hidden layer, 3 in the second and 1 output.)

[01:43:11] Back on the large network: 784 x 256 + 256, because the bias is connected to each of the 256 units; plus 128, because a bias is connected to each of the 128 units; plus 10, because each output neuron has its own bias. This is straightforward, because every unit in one layer connects to every unit in the next. So there are layer 1 parameters, layer 2 parameters and layer 3 parameters, with layer 3 the output layer, and their sum is the number to be learned. The general rule on M page 21 is

$$\text{Parameters}(\ell) = n_{\ell-1} \times n_\ell + n_\ell = n_\ell(n_{\ell-1} + 1), \qquad \text{Total} = \sum_{\ell=1}^{L} n_\ell (n_{\ell-1} + 1).$$

[Q] [01:43:50] A student asks whether all these parameters need to be learned on every pass.

[A] [01:43:53] Yes, exactly: on every pass this many parameters are updated. The instructor says this shows how powerful [heard: robust] the network is, and how many fine-grained features it learns, since so many weights and biases are updated in a single pass.

### Loss functions and the training algorithm (M pages 22 to 26)

[01:43:53] The only difference from the earlier examples is that those used mean squared error. The same process works with binary cross entropy loss and categorical cross entropy loss, the other loss functions already covered. The loss function changes with the task; the process stays the same. The class example used mean squared loss, but BCE and CCE can be used too. The numerical problems already shared with the class use categorical cross entropy

[01:44:57] or binary cross entropy as the loss. Those problems are uploaded on the Teams platform.

[01:44:57] On M page 24 is the weight update rule, already seen:

$$W^{(\ell)} \leftarrow W^{(\ell)} - \eta \frac{\partial J}{\partial W^{(\ell)}}, \qquad b^{(\ell)} \leftarrow b^{(\ell)} - \eta \frac{\partial J}{\partial b^{(\ell)}}.$$

M page 25 is the training algorithm, mini-batch SGD [heard: Minimap SGD], part 1, the forward pass. The instructor calls this a very complex way to write it, and gives a simple way to remember the forward pass: compute the output y, then find the loss with whichever loss function is in use. That is all the forward pass has been doing.

[01:45:59] The algorithm on the slide is the formal version; the instructor gave the informal one. Starting the class with this algorithm would have been overwhelming, which is why the instructor switched to pen and paper and showed with a very simple example how the forward pass works. Looking straight at the algorithm, one would not understand what happens in the forward pass; now the class does. In the forward pass the network computes y and then finds the error with the loss function. In the class example the loss was mean squared error, $\frac{1}{2}(y - t)^2$.

[01:47:01] The aim of the forward pass is to find the error. In the backward pass the weights and biases are adjusted to reduce the error [heard: data]. That is the summary. If the forward pass is done in batches, not all instances are used at once, only a part. With 1000 training examples and a batch size of 250, the computation is done for 250 training examples at a time.

[01:47:46] M page 26 is part 2: backpropagation and the update, the same thing, ending with the weight update, which is the objective.

### Why backpropagation needs the chain rule (M pages 28 to 36)

[01:48:05] $z^{(1)}$ is a function of $h^{(0)}$ and the weights [heard: West]. Each $h$ comes from the layer before it, and $h^{(L)}$ comes from the previous layer; this chain is what makes backpropagation possible. The chain rule is needed because there is no direct access to the first layer from the loss. The derivative has to be taken with respect to the previous layer, then with respect to the layer before that, and so on back through the network. The derivative of the loss with respect to the input cannot be computed directly, because there is no direct connection between output and input: there are many hidden layers in between. The instructor notes the chain rule was shown earlier. The forward pass algorithm and the loss functions are repeated on the following pages (M pages 29 to 31).

[01:49:10] Which loss to use: for regression, MSE, discussed in detail already; for binary classification, binary cross entropy; for multi-class classification, categorical cross entropy. Backpropagation is explained on the following pages (M pages 33 to 36), and the instructor says it was already explained in class.

### Activation function derivatives (M page 37)

[01:49:10] The class needs to remember these derivatives. For sigmoid,

$$\sigma'(z) = \sigma(z)\,(1 - \sigma(z)).$$

That is why the class example used out x (1 - out) when computing the gradient and multiplied it by the error: the example used the sigmoid activation, whose derivative is simple. If tanh [heard: ten-age] is used,

[01:50:11] the formula is

$$\tanh'(z) = 1 - \tanh^2(z).$$

With ReLU [heard: RAHUL, RAO] it is very simple: the derivative is 1 if z is positive and 0 if z is negative or zero, which needs even less computation. With sigmoid one still has to compute the sigmoid and then 1 minus the sigmoid. If a question paper gives the ReLU activation, the derivative is even easier: 1 for positive values, 0 for negative values and zero.

### Computational efficiency of backpropagation (M page 38)

[01:50:11] The cost of backpropagation is of the order of the forward and backward passes together:

[01:51:14] in the forward pass the loss is computed, and in the backward pass the weight updates are computed. The backward pass costs about the same as the forward pass, because it too involves calculations with only the neighbouring layer: the forward pass goes layer by layer and so does the backward pass. So the total is approximately twice the forward cost:

$$O(C_{\text{forward}} + C_{\text{backward}}) \approx 2 \times O(C_{\text{forward}}).$$

### Backpropagation as dynamic programming (M page 38)

[Instructor asks] [01:52:06] The slide says backpropagation is dynamic programming via the chain rule. The chain rule has been covered; why is backpropagation a dynamic programming approach? What happens in dynamic programming?

[01:52:06] No one answers, and the instructor explains with factorial. Factorial and the Fibonacci sequence are the most common examples of dynamic programming. To find factorial 4, one does not calculate 1 x 2 x 3 x 4 afresh: the value of factorial 3 is already in memory, and one multiplies it by 4. To compute factorial 100,

[01:53:08] there is no need to calculate 1 x 2 x 3 x ... x 100 every time: factorial 99 is already in memory, and one multiplies it by 100. That is the advantage of dynamic programming: the previous value is kept and used to compute the new one. Backpropagation does the same. Values already computed are used to compute new ones. With the chain rule, the derivative of the loss with respect to the weights is found by multiplying the derivatives of the intermediate layers, so earlier results are reused and nothing is computed again and again.

[01:54:08] Hence backpropagation is a dynamic programming algorithm.

### Making predictions (M page 41)

[01:54:08] In the end the output y should be approximately equal to the target output. That is the purpose of training any machine learning model, and neural networks are no exception. How the output is read depends on the task:

- Regression: the network predicts a continuous value.
- Binary classification: a threshold is used. All outputs are mapped between 0 and 1, and the threshold is 0.5. If the value is greater than 0.5, the prediction is class 1; if it is less than or equal to 0.5, it is the other class. (The instructor says "class 2"; M page 41 calls it class 0.)

[01:55:10]

- Multi-class classification: the prediction is the class with the highest probability, the arg max of the probabilities. With five classes, each class gets its own probability and the predicted class is the one with the highest. The class has seen this in previous classes.

### Batch prediction (M page 42)

[01:55:10] Prediction can also be done for a batch. Say there are 1000 training instances, one batch of 250 is being trained, and the test set is 20% of these 250, that is 50. The test examples

[01:56:12] are those 50, and the network predicts for all 50 at once. The previous class showed this in a demonstration, taking 20% of the whole training data as the test set. That is batch prediction.

### Depth and width (M pages 44 and 45)

[01:56:12] Depth is the number of hidden layers: as it increases, the network becomes deeper. Width is the number of nodes per layer [heard: per unit]: more nodes in a layer means a wider network.

[01:56:12] Depth gives a hierarchical feature representation. Suppose the input is the image of a dog.

[01:57:14] The first hidden layer may learn [heard: planning] very small details: the edges of the image, its corners, its colours. The next hidden layer may learn where the dog's tail is and where its eyes are. A third layer learns more intricate features: where exactly the dog's face is, where its body is. So the network learns more and more features as layers are added. Width determines the parallelism: how many basic pieces of information the network learns at one level.

[01:58:15] For example, the first layer learns about the corners and edges of the image. If the number of nodes in that layer is increased too far, the network will almost memorise the picture, so there is a risk of overfitting: it learns too many intricate [heard: integrated] details about a particular feature. The instructor recalls the overfitting analogy from the last class: if you teach your child everything in the book, the child memorises everything in the book and the notes, but if the question paper deviates a little, the child fails, because the child has not generalised, only memorised.

(Part 6 ends here, mid-sentence, inside the overfitting analogy.)
