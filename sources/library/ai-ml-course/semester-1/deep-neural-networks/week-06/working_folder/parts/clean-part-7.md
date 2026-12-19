## Part 7 of 7 (01:56:12 to 02:19:22)

This last part finishes the module 5 deck. The instructor ends the batch prediction example (M page 42), then covers network depth and width and the features each layer learns (M pages 44 and 45), overfitting and underfitting with the teaching-a-child analogy, the cost of too many layers, the universal approximation theorem (M page 46), the problems of very deep networks (M page 47), the design decisions for a DFNN and the output layer (M pages 49 to 51), hidden layer activations (M page 52), regularization, initialization, hyperparameters and feature preprocessing (M pages 53 to 57), monitoring training and early stopping (M page 58), diagnosing training issues (M page 59), and the summary (M page 63). The class closes with what comes next.

### Batch prediction, continued (M page 42)

[01:56:12] Continuing the example from the end of part 6 (1000 training instances, one batch of 250, and a test set of 20% of that batch, so 50 examples), the instructor says the network predicts for those 50 examples at once. The previous class already showed this in the demonstration, where a portion of the data, 20%, was held out as the test set. Predicting for a whole set of examples in one pass is batch prediction.

### Depth and width of a network (M page 44)

[01:56:12] The depth of a network is the number of hidden layers: as the number of hidden layers increases, the network becomes deeper. The width is the number of nodes (units) in a layer: more nodes in a particular layer means a wider network.

### What depth gives: hierarchical features (M page 45)

[01:56:12] Depth gives a hierarchical feature representation. Suppose the input is the image of a dog. [01:57:14] In the first hidden layer the network may learn very small details: the edges of the image, the corners, the colour. In the next hidden layer it may learn where the tail of the dog is and where the eye is. In the third layer it gets to more intricate features: where exactly the face of the dog is located and where the body is. So the network learns more and more features as the number of layers increases.

[01:57:14] Width determines the parallelism: how many basic pieces of information the network learns at one level. [01:58:15] For example, the first layer learns the corners and edges of the images. If the number of nodes in that layer is increased a lot, the network will almost memorize the picture. That is why a wide layer carries a risk of overfitting: the network learns too many intricate details about a particular feature.

### Overfitting and underfitting: the teaching-a-child analogy

[01:58:15] The instructor repeats the analogy from the last class. If you teach your child everything in the book, the child memorizes everything in the book and the notes, but if the question paper deviates a bit, the child fails, because the child has not generalized and has only memorized what was taught. [01:59:17] That child is overfitted. Underfitting is teaching the child too little: the child also fails, because they are not acquainted with all the concepts. A balance is needed between learning too much and learning too little. If a layer learns too much, it holds all the intricate information, the model tends to memorize, and there is a risk of overfitting.

[01:59:17] Back on M page 45: low-level features, the edges and textures, are learnt in the lower hidden layers. Mid-level features, parts and shapes, are learnt in the middle hidden layers. High-level features, objects or concepts, [02:00:21] are learnt in the topmost layers. The slide's example for image classification: layer 1 detects edges and colours, layer 2 combines them into textures and simple shapes, layer 3 recognizes object parts, and layer 4 identifies the complete object.

### Too many layers: overfitting and computational cost

[02:00:21] For a very simple image, giving the network a lot of layers again brings a risk of overfitting: the model memorizes everything. So there is a trade-off in how many layers to add. If the data set is simple, there is no need for a very deep network, because it will overfit. There is also a bottleneck in the number of parameters: when the number of layers increases, the number of parameters the system has to learn through backpropagation [02:01:23] increases many fold (the class has already seen how to count the total number of parameters in a network). Needlessly increasing the number of layers, or the number of nodes in a layer, increases the computational requirements and the risk of overfitting. So the architecture should be chosen from the complexity of the data set, not by blindly picking a particular network. These are the design issues.

### The universal approximation theorem (M page 46)

[02:01:23] On the slide on the universal approximation theorem (credited on the slide to Cybenko, 1989, and Hornik et al., 1989), the instructor reads that depth enables efficient learning of hierarchical structure. The aim is to achieve better performance with fewer parameters. [02:02:26] We always look for a smaller network, with fewer parameters to learn, because it is computationally efficient, still achieves better performance, and generalizes better to new data. The instructor says this is what the approximation theorem tells us.

### Challenges with very deep networks (M page 47)

[02:02:26] The first challenge is the vanishing gradient, covered earlier. Exploding gradient is the opposite problem. The instructor explains that if the error direction is opposite, the gradient can grow too fast. The weights do not always decrease from one epoch to the next: after a particular iteration a weight may increase, and then go on decreasing again. Exploding gradient means the parameters move further and further away from the minimum.

[02:03:27] The degradation problem is related: the training error may increase with depth, because the network is not learning, owing to the vanishing gradient. The more hidden layers there are, the more the training error may go on increasing. The fix, residual connections, comes with ResNet [heard: resonate] and transfer learning, in later modules after the mid-semester.

### Key design decisions for a DFNN (M pages 49 and 50)

[02:03:27] The key decisions when designing a deep feedforward network: how many layers, how many hidden layers, how many units per hidden layer, which activation function, and the design of the output layer, including which activation to use there. [02:04:29] The output activation depends on whether the problem is regression or classification. Regression needs a continuous value, so the output is linear (identity) [heard: MAC]. Binary classification uses sigmoid. For multi-class classification the instructor says sigmoid, but M page 50 gives softmax, which is what was meant. The output activation must match the task.

### Regularization, briefly (M pages 49 and 53)

[02:04:29] Regularization, covered in more detail in the next class, prevents overfitting. There are several techniques to mitigate overfitting: regularization, dropout, early stopping. These will all be learnt in detail in the next class.

### General architecture guidelines (M page 51)

[02:05:31] The instructor skips most of this slide as already known, and names the common patterns: width decreasing from layer to layer, width staying the same, and the hourglass, where the network first becomes narrow and then wide again.

### Hidden layer activation functions (M page 52)

[02:05:31] The activation functions were covered earlier, with when to use and when to avoid each. ReLU is often the default choice because it is fast and has no vanishing gradient problem. It is fast because its derivative is very simple: 1 for positive inputs and 0 for negative or zero inputs, so the cost of computing the derivative is minimal. [02:06:35] That is also why it has no vanishing gradient problem.

[02:06:35] Leaky ReLU [heard: leaky they do, nicky] is used in deep networks because it fixes the dying ReLU problem. The instructor describes dying ReLU as the gradient not changing much. To fix it, some negative values are kept instead of only zero and positive values: leaky ReLU maps from minus infinity to plus infinity, allowing negative outputs.

[02:06:35] For small networks, tanh [heard: 10 H] is used; the instructor says it will not suffer from the vanishing gradient problem there (the slide lists very deep networks as where tanh should be avoided, because of vanishing gradients), and it gives a zero-centred activation. [02:07:38] Sigmoid is used mainly in the output layer rather than in hidden layers, for binary output. Softmax and sigmoid are used mainly in the output layer.

### Regularization techniques and parameter initialization (M pages 53 and 55)

[02:07:38] The regularization techniques on the slide are weight decay, dropout, early stopping and batch normalization, all for the next class. Initialization tricks are covered in more detail in modules 10 and 11. The main point: do not initialize all the weights to zero; that is bad practice. Use random initialization for the weights. Biases can be initialized to zero, but the weights should never all be zero; [02:08:39] use random initialization.

### Training hyperparameters (M page 56)

[02:08:39] Next is the choice of learning rate. Adaptive learning rate methods can be used; the instructor describes these as the learning rate changing for different layers, for example 0.001 for one layer and 0.01 for the next hidden layer. Batch size is chosen according to the computational resources available, such as the amount of GPU memory. The number of epochs must also be chosen: there is no need to continue training needlessly for 1000 epochs, because that brings a chance of overfitting. Use a definite number of epochs and monitor for overfitting, [02:09:40] checking continuously whether the model is learning too much, that is, memorizing.

### Feature preprocessing (M page 57)

[02:09:40] Feature scaling, covered before, uses normalization, standardization or min-max scaling, to bring all input values to the same scale. Missing values are handled by imputation, which the class probably learnt in machine learning: replace a missing value with the mean, median or mode, or with the previous value. Categorical values are encoded with one-hot [heard: one-horse] encoding, [02:10:44] or label encoding for the target classes.

### Monitoring training and early stopping (M page 58)

[02:10:44] If the validation loss increases over time, that is a sign of overfitting: the model is not generalizing well. On the training data the loss was stable and decreasing, but when the model was checked on held-out data, after a certain number of epochs the validation loss started increasing. The fix is early stopping [heard: RTDs topic]: stop training at the point where the error starts increasing again.

[02:11:45] For example, if training was planned for 200 epochs but after 100 epochs the validation loss starts to increase, stop at epoch 100, since up to then the loss was steadily decreasing. This can be done in code: if the error keeps increasing for three or four consecutive rounds, treat the model as overfitted, truncate training, and keep the model from the epoch up to which the error decreased steadily. That is early stopping.

[02:11:45] The training loss and validation loss are computed on different parts of the data. [02:12:47] With 100 instances in total, 80 examples are used for training and the remaining 20 for testing.

### Diagnosing training issues (M page 59)

[02:12:47] The instructor calls this slide theoretical and says it will come up again in the next class before starting convolutional neural networks. The symptoms and what they mean:

- Training loss decreasing but validation loss increasing: overfitting.
- Both losses very high: the model has not learned enough, so it is underfitting.
- Gradients not moving: vanishing gradient. [02:13:50] Gradients very, very high: exploding gradient.
- Loss oscillating: the learning rate is too large.
- Loss not decreasing: the learning rate is too small, so the parameters are not moving.
- Loss almost zero or infinite (the slide says NaN or Inf): numerical instability.

[02:13:50] The solutions: for numerical instability, decrease the learning rate [heard: running rate], check the gradients, and normalize the inputs. If the loss is not decreasing, increase the learning rate and verify the gradient computation. If the loss oscillates, switch from SGD to mini-batch, decrease eta (the learning rate) [heard: N], and use a learning rate schedule: the learning rate is high for the first epochs and becomes smaller as the epochs go on. [02:14:50] That is learning rate scheduling.

[02:14:50] For overfitting, add regularization, dropout and more data. For underfitting, the instructor says you need more data, or you need to train for longer because the model is not learning (the slide gives increasing capacity, wider or deeper, and training longer). For poor initialization or slow convergence, use proper initialization and normalize the features. If gradients tend to 0 (vanishing gradient), switch to a different activation such as ReLU, which solves the vanishing gradient problem. For exploding gradients, use gradient clipping and decrease the learning rate. Gradient clipping means setting a threshold on the gradient and not letting it grow past it. These make up the debugging checklist (M page 60).

### Summary of the module (M pages 61 and 63)

[02:15:55] The instructor skips the implementation best practices (M page 61). What was learnt today: non-linearity is essential for complex patterns, and a deep feedforward network gets it through stacked hidden layers with non-linear activations. There are four components: the data (the input data set), the model (the architecture chosen), the objective (the loss function, chosen by the problem: regression, binary or multi-class classification), and learning, done through backpropagation and SGD.

[02:15:55] The worked example used SGD [heard: Sgt] because it used only one training instance, a single input (x1, x2). [02:16:55] Taking a batch of the training data would have made it mini-batch gradient descent; taking the whole data set would have made it batch gradient descent. The class also covered backpropagation, the significance of depth and width, how to initialize the weights, and the use of normalization, meaning normalizing or scaling the inputs. Of the regularization techniques, early stopping was seen; others such as batch normalization come later in the course with convolutional neural networks. The default activation for hidden layers is ReLU, because it is fast, its derivative is simple, and it solves the vanishing gradient problem.

### Course notes

- [02:17:58] All the materials used in this lecture, with the numericals, are shared on the Teams platform.
- [02:17:58] The next class starts convolutional neural networks; lectures 7 and 8 cover CNNs. Students should go through the notes and recordings in between.
- [02:17:58] Students can raise problems with the teaching or the material by e-mail, on Teams, or in class.

[02:19:00] The class ends with thanks and goodbyes. This is the end of the transcript.
