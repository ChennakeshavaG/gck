---
title: "Week 1"
description: "What deep learning is, the families of network, how any model learns from its error, and why some data needs a deep network."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

This is the first week of Deep Neural Networks. It assumes the [Machine Learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/) subject up to its week 5, where you worked with supervised learning, linear regression, cost functions, gradient descent and overfitting. It also assumes the early weeks of [Mathematical Foundations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/); ideas from both subjects get a short reminder and a link when they come up.

The week is an overview. It starts with what deep learning is and where it sits inside machine learning and AI, and then meets the families of network the subject covers: CNNs, RNNs, LSTMs and transformers. These are only introduced here; their details come in later weeks. After that it looks at how data is laid out in examples, features and labels.

Every model learns from its error by the same loop: predict, measure the loss, change the parameters. You used that loop for linear regression, and a deep network uses it too. What is new is the network. The week closes with why some data needs a deep network, how backpropagation carries the error back to the hidden layers, and the vanishing gradient problem.

Read the pages in order. [Week 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/) looks at one artificial neuron up close, the perceptron, why a single line cannot solve XOR, and hidden layers.

## By the end of this week

- Place deep learning inside neural networks, machine learning and AI, and say how data science overlaps them.
- Name the input, hidden and output layers, and say why a hidden layer is called hidden.
- Say when a network is deep (more than one hidden layer) and count its depth (hidden layers plus the output layer).
- Write a feedforward network as a chain of functions, one per layer.
- Say what a CNN, an RNN, an LSTM and a transformer are each built for, and what pooling, the memory cell and attention are for.
- Tell examples, features and labels apart in a table, a sentence and an image, and count the features of a colour image.
- Tell supervised, unsupervised and reinforcement learning apart by what the data holds, and regression from classification by what the output is.
- Name the four parts of a learning problem: data, model, objective, learning algorithm.
- Compute a mean squared error and a binary cross-entropy for a few rows, and say which suits which task.
- Give three traits of data that call for a deep network.
- Say why stacked linear layers are still one linear function, and what an activation function changes.
- Work out the slopes of a two-weight chain by hand with the chain rule, and do one update.
- Say what the vanishing gradient is, and why it affects the early layers.

## If your class notes say something else

- The 50 in ResNet-50 counts layers with weights (49 convolution layers and 1 fully connected output layer). Class said 50 hidden layers. See [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).
- The slide calls a network deep when it has "three or more layers". That agrees with "more than one hidden layer" only when the input layer is not counted. See [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).
- Each layer has its own function: $h_2 = f_2(f_1(x))$. Writing $f(f(x))$ is loose shorthand. See [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).
- A CNN kernel is small (often 3 by 3) and with stride 1 its positions overlap. Class drew it visiting 16 separate tiles, once each; such tiles are how a vision transformer cuts up an image. See [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).
- ChatGPT is built on a transformer decoder. Class said encoders. See [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).
- An LSTM's memory passes from time step to time step, not from layer to layer. It never grows because its length is fixed before training. See [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).
- Long-term dependency and vanishing gradient are two things: the first is the problem in the data (the answer depends on an item far back), the second is why training does not solve it. See [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).
- An ID column is not a feature. The slide counts it as one. See [Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/).
- Binary cross-entropy has a minus sign in front. The board left it out. See [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/).
- Mean squared error has no square root. With the root it is RMSE. See [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/).
- The learned function takes only the features: $\hat{y} = f(x)$. The board wrote $f(x_i, y_i)$. See [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/).
- Once the parameters are tuned on a held-back row, that row is no longer a test. See [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/).
- Backpropagation works out every slope first, from the output backwards, and then gradient descent changes all the weights at once. Class described changing the last layer first. See [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).
- PyTorch and TensorFlow are the libraries for deep networks. Class named scikit-learn, which has only a small network. See [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

## For the exam

The mid-semester exam is closed book and covers sessions 1 to 8. This is session 1. The seven past papers looked at do not ask for this week's definitions on their own; they fold the ideas into larger questions whose full detail comes in later weeks.

- **Counting parameters** (5 of 7 papers). A fully connected network has one weight per connection and one bias per node after the input layer. A network with 3 inputs, 4 hidden nodes and 1 output has 16 weights and 5 biases, so 21 parameters. Some questions leave the biases out, so read the question.
- **Hidden activations** (5 of 7). Why sigmoid or tanh slow a deep network (their gradients become very small) and why ReLU, $\max(0, s)$, helps.
- **Output activation and loss for a task** (4 of 7). For two classes the loss is binary cross-entropy. Some questions ask whether a shallow or a deep network suits the task.
- **Forward pass and an update by hand** (3 of 7). The two-weight chain in the last post of this week is the smallest case.

Practise: count the parameters of one small network; compute one MSE and one binary cross-entropy; work through the two-weight chain from start to finish.
