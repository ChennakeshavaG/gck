D = /library/ai-ml-course/semester-1/deep-neural-networks (write links in full)

## Around the week
- First week of the subject. No week before in this subject. Assumes the Machine Learning subject up to its week 5 (/library/ai-ml-course/semester-1/introduction-to-machine-learning/): supervised learning, linear regression, cost function, gradient descent, overfitting. Also the first weeks of Mathematical Foundations (/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/). Ideas from there get a short reminder and a link.
- This week: the overview. What deep learning is, the families of network the subject covers, what the data looks like, how any model learns from its error, why some data needs a deep network, how the error gets back to the hidden layers.
- A straight line and a deep network learn by the same loop: predict, measure the loss, change the parameters. What is new is the network.
- CNNs, RNNs, LSTMs and transformers are only introduced here; their details come in later weeks.
- Week after: D/week-02/ : one artificial neuron up close, the perceptron, why one line cannot solve XOR, hidden layers.
- Read the pages in order.

## What the reader can do
- place deep learning inside neural networks, machine learning and AI; say how data science overlaps them
- name the input, hidden and output layers; say why a hidden layer is called hidden
- say when a network is deep (more than one hidden layer), and count its depth (hidden layers plus the output layer)
- write a feedforward network as a chain of functions, one per layer
- say what a CNN, an RNN, an LSTM and a transformer are each built for, and what pooling, the memory cell and attention are for
- tell examples, features and labels apart in a table, a sentence and an image; count the features of a colour image
- tell supervised, unsupervised and reinforcement learning apart by what the data holds; regression from classification by what the output is
- name the four parts of a learning problem: data, model, objective, learning algorithm
- compute a mean squared error and a binary cross-entropy for a few rows; say which suits which task
- give three traits of data that call for a deep network
- say why stacked linear layers are still one linear function, and what an activation function changes
- work out the slopes of a two-weight chain by hand with the chain rule, and do one update
- say what the vanishing gradient is, and why it affects the early layers

## Class notes differ
Post "What deep learning is": D/week-01/01-what-deep-learning-is/
- The 50 in ResNet-50 counts layers with weights: 49 convolution layers and 1 fully connected output layer. Class said 50 hidden layers.
- The slide says deep means "three or more layers". That agrees with "more than one hidden layer" only when the input layer is not counted.
- Each layer has its own function: h_2 = f_2(f_1(x)). f(f(x)) is loose shorthand.
Post "A tour of the networks this course covers": D/week-01/02-a-tour-of-the-networks-in-this-course/
- A CNN kernel is small, often 3 by 3, and with stride 1 its positions overlap. Class drew it visiting 16 separate tiles, once each. Such tiles are how a vision transformer cuts up an image.
- ChatGPT is built on a transformer decoder. Class said encoders.
- An LSTM's memory passes from time step to time step, not from layer to layer. It never grows because its length is fixed before training.
- Long-term dependency and vanishing gradient are two things: the first is the problem in the data (the answer depends on an item far back), the second is why training does not solve it.
Post "Data, features and labels": D/week-01/03-data-features-and-labels/
- An ID column is not a feature. The slide counts it as one.
Post "How a model learns from its error": D/week-01/04-how-a-model-learns-from-its-error/
- Binary cross-entropy has a minus sign in front. The board left it out.
- Mean squared error has no square root. With the root it is RMSE.
- The learned function takes only the features: y-hat = f(x). The board wrote f(x_i, y_i).
- Once the parameters are tuned on a held-back row, that row is no longer a test.
Post "Why deep learning, and how a deep network trains": D/week-01/05-why-deep-learning-and-how-a-network-trains/
- Backpropagation works out every slope first, from the output backwards. Then gradient descent changes all the weights at once. Class described changing the last layer first.
- PyTorch and TensorFlow are the libraries for deep networks. Class named scikit-learn, which has only a small network.

## Exam
- Mid-semester exam: closed book, sessions 1 to 8. This is session 1.
- The seven past mid-sem papers looked at do not ask for this week's definitions on their own. They ask the ideas inside larger questions, and later weeks teach those in full.
- Counting parameters: in 5 of 7. A fully connected network has one weight per connection and one bias per node after the input layer. Example: 3 inputs, 4 hidden nodes, 1 output has 16 weights and 5 biases, 21 parameters. Some questions leave the biases out, so read the question.
- Hidden activations: in 5 of 7. Why sigmoid or tanh slow a deep network (their gradients become very small) and why ReLU, max(0, s), helps.
- Output activation and loss for a task: in 4 of 7. For two classes the loss is binary cross-entropy. One form asks whether a shallow or a deep network suits the task.
- Forward pass and an update by hand through a small network: in 3 of 7. The two-weight chain in the last post is the smallest case.
- Practise: count the parameters of one small network; one MSE and one binary cross-entropy; the two-weight chain from start to finish.
