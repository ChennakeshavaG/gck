---
title: "Week 6"
description: "Hidden layers, backpropagation through a deep network, activation functions, and practical choices for depth and width."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/) ended with softmax, categorical cross-entropy and mini-batches, but every model trained so far has been a single layer of weights, with no hidden layer to learn features of its own. This week adds hidden layers, and with them the ability to learn representations from data. The subject is deep feedforward networks.

The week starts with what a hidden layer adds: learned features and the bend between layers that stops everything collapsing into one linear map. Then a single sigmoid neuron is trained by hand, step by step. After that, a network with two hidden layers (sizes 2-3-2-1) is worked in full: the forward pass in one post, backpropagation and the weight update in the next. Activation functions follow, with the vanishing gradient and what ReLU changes. The week closes with choosing depth, width, starting weights, and reading the loss curves. The posts build on each other, so read them in order.

Everything here assumes the neuron and XOR from week 2, gradient descent with the chain rule from week 3, the sigmoid from week 4, and the loss functions from weeks 4 and 5. A layer is written $z = Wh + b$, with one row of $W$ per neuron the weights go into. A batch has one row per example, and its size is $m$ (week 5 wrote $B$). The same layout carries on into [Week 7](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/), which works a full training step with ReLU and binary cross-entropy and then begins convolutional networks.

## By the end of this week

- Say why layers without a non-linear bend collapse into one, and what learned features add over hand-made ones
- Test whether a function is linear
- Train one sigmoid neuron by hand: forward pass, the three local slopes, update, second forward pass to check
- Run the forward pass of a 2-3-2-1 network, and write each layer as one matrix product with its shapes
- Count the parameters of a fully connected network, with and without biases
- Apply the three rules of backpropagation, find every gradient, update every weight; check a gradient by nudging
- Read and write the training loop in NumPy
- Say why backpropagation is fast compared with nudging each weight
- Compare sigmoid, tanh, ReLU and leaky ReLU by their slopes; explain the vanishing gradient, the exploding gradient and the dying ReLU
- Choose the output layer and loss for a task; choose depth and width, and size a network to its data
- Say why equal starting weights fail
- Read training and validation curves, stop early, and find the likely cause when training goes wrong

## If your class notes say something else

- A function is non-linear when the linearity equation fails for at least one choice of numbers and inputs, not for every choice. [What a hidden layer adds: learned features and the bend](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/)
- Polynomial features do bend in $x$; the model is linear in its weights. Class said they add no non-linearity. [What a hidden layer adds: learned features and the bend](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/)
- A hidden layer gives as many new coordinates as it has neurons, which can be fewer than the inputs. Nothing is projected back. [What a hidden layer adds: learned features and the bend](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/)
- Depth counts the hidden layers and the output layer. In speech many people count only the hidden layers, one less. [What a hidden layer adds: learned features and the bend](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/)
- An epoch is one pass over all the training examples, not one forward and one backward pass. Those are the same only when the entire dataset goes through in one batch. [One neuron trained by hand: the forward pass, the chain rule and the update](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/)
- The 2-3-2-1 network has 20 parameters, not 35. The higher count double-counts each bias and gives weights to the bias nodes. [A network with two hidden layers: the forward pass, the parameters, and predictions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/)
- The test set is held out before training. It is never taken from a training batch. [A network with two hidden layers: the forward pass, the parameters, and predictions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/)
- Divide by the batch size once. The slides divide twice, which makes every gradient too small (32 times too small for a batch of 32). [Backpropagation through the network: three rules, the update, and why it is fast](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/)
- The third rule gives the gradient of every weight and bias in the network. Class described it as a rule for the input end. [Backpropagation through the network: three rules, the update, and why it is fast](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/)
- The speed-up of backpropagation over nudging, for $P$ parameters, is about $P/2$ in the class notes. Counting the matrix products gives between $P/3$ and $P/2$. [Backpropagation through the network: three rules, the update, and why it is fast](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/)
- ReLU avoids the vanishing gradient because its slope is 1 for positive $z$. Being cheap to compute only makes it faster. [Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)
- Leaky ReLU is nearer to zero-centred than ReLU, but it is not zero-centred. [Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)
- A ReLU neuron is dead when $z$ is negative for every input. Off for one input is normal. [Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)
- Degradation (training error rising with depth) is not explained by vanishing gradients alone; it is seen with healthy gradients too. [Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)
- For several classes with one correct, the output is softmax, not a sigmoid on each neuron. [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)
- The universal approximation theorem is about one hidden layer. That deep networks need fewer parameters comes from practice and later results. [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)
- More data does not cure underfitting. A bigger network or longer training does. [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)
- Stop on a validation set, separate from the test set. [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)
- The slides' parameter counts for the sizing examples have slips. The right counts: 109,386 for $[784, 128, 64, 10]$; 52,650 for $[784, 64, 32, 10]$; 12,730 for $[784, 16, 10]$; 677,381 for $[1000, 512, 256, 128, 5]$. [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)

## For the exam

This is session 6 of a closed-book mid-semester exam covering sessions 1 to 8. In the two newest past papers (December 2025, January 2026, 100 marks each), one of the five 20-mark questions is on the deep network. The counts below come from seven past mid-semester papers; the five older ones have 30 marks each.

Said in class: a network as large as 2-3-2-1 will not be set in full. A smaller one can be, or a part: only the forward pass, only the backward pass with the forward values given, or up to layer two. Use the activation function the question names, and its derivative.

**Forward pass (3 of 7 papers).** Small networks (1-2-1, 2-2-2, 2-2-1) with ReLU or sigmoid, then the loss. Write every $z$ and every activation. The December 2025 paper did not say how its weight matrix was laid out, and the two readings give different outputs (0.799 and 0.874), so state your reading.

**Backpropagation (4 of 7 papers).** By hand, only chosen weights: three weights, or one first-layer weight that reaches the loss through two outputs (add the two paths). In the two newest papers, backpropagation is asked only as code. Every gradient of a network by hand has not been asked.

**Counting parameters (5 of 7 papers).** For given layers (twice "without biases"), or the largest hidden layer within a budget. Example: 784 inputs, 10 outputs and at most 20,000 parameters give $795n + 10 \leq 20{,}000$, so $n = 25$ (round down). State whether biases are counted, and compare the count with the number of rows if asked.

**Designing a network (5 of 7 papers).** Choose layers, activations, loss and batch method from the number of features, classes and rows, one mark each with a reason. Read a short Keras model. Small or large network on a device: check each against the limit first, then weigh accuracy; both marked answers chose the small one. One-hot labels take categorical cross-entropy, whole-number labels take the sparse version. Trap: a sigmoid with one output for a 5-class task.

**Activation functions (4 of 7 papers).** Why ReLU inside and softmax or sigmoid at the output. Why ReLU trains faster than tanh in a deep network: tanh flattens, slopes below 1 multiply, ReLU's slope is 1 for positive $z$. ReLU and sigmoid of three values, and which keeps information about negative inputs (the sigmoid).

**Code (both newest papers, 5 and 6 marks).** A two-layer network in NumPy with a ReLU hidden layer. Fill blanks, or find three errors. Planted errors include a plus in the update, `A2 + Y` for `A2 - Y`, and ReLU's slope written `Z >= 0` for `Z > 0`. The papers write `np.dot(X, W1)`, so their $W$ is the transpose of this week's layout. That code is worked in [Backpropagation by hand: errors, gradients and one update](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/).

**Overfitting and data (4 of 7 papers, mostly 1-mark parts).** Name the problem and a remedy. Early stopping with patience. Dropout adds no parameters.

Asked only in end-semester papers so far: vanishing gradients with cause, effect and two fixes; the dying ReLU and leaky ReLU; why equal starting weights stay equal; naming overfitting or underfitting from two curves.

**Practise.** A 2-2-1 network forward and backward by hand, with ReLU inside and a sigmoid output. The parameters of $[8, 10, 6, 4]$ without biases (164). The three rules from memory. The NumPy training loop from memory. A design for 1,000 features and 5 classes with a reason for each choice. Revision by topic with practice questions is in [Deep Neural Networks: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/) (Block 5 is this week). A full paper with answers is in [Deep Neural Networks: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/).
