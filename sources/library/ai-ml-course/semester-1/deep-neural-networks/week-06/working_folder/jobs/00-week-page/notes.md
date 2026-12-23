D = /library/ai-ml-course/semester-1/deep-neural-networks (write links in full)
R = /library/ai-ml-course/semester-1/mid-sem-revision (write links in full)

## Around the week
- Week before: D/week-05/ : several classes, softmax, categorical cross-entropy, mini-batches. Still one layer of weights, no hidden layer.
- This week: hidden layers, with every weight learned from data. The lecture's subject: deep feedforward networks.
- First: what a hidden layer adds (learned features, and a bend between layers). Then one sigmoid neuron trained by hand. Then a network with two hidden layers, sizes 2-3-2-1: forward in one post, backward and the update in the next. Then activation functions and why gradients shrink. Last: choosing the size, starting weights and settings, and reading the loss curves.
- Assumes: the neuron and XOR (week 2), gradient descent with the chain rule (week 3), the sigmoid (week 4), the loss for each task (weeks 4 and 5).
- Same layout of weights in weeks 6 and 7: z = Wh + b, one row of W per neuron the weights go into. A batch has one row per example. The batch size is m this week; week 5 wrote B.
- Week after: D/week-07/ : a full training step of a 2-3-2 network with ReLU and binary cross-entropy, then the start of convolutional networks.
- Pages build on each other, read in order.

## What the reader can do
- say why layers without a bend collapse into one, and what learned features add over hand-made ones
- test whether a function is linear
- train one sigmoid neuron by hand: forward pass, the three local slopes, update, second forward pass to check
- run the forward pass of a 2-3-2-1 network, and write each layer as one matrix product with its shapes
- count the parameters of a fully connected network, with and without biases
- apply the three rules of backpropagation, find every gradient, update every weight; check a gradient by nudging
- read and write the training loop in NumPy
- say why backpropagation is fast compared with nudging each weight
- compare sigmoid, tanh, ReLU and leaky ReLU by their slopes; explain the vanishing gradient, the exploding gradient and the dying ReLU
- choose the output layer and loss for a task; choose depth and width, and size a network to its data
- say why equal starting weights fail
- read training and validation curves, stop early, and find the likely cause when training goes wrong

## Class notes differ
Post "What a hidden layer adds: learned features and the bend": D/week-06/01-what-a-hidden-layer-adds/
- A function is linear when the equation holds for every choice of numbers and inputs, and non-linear when it fails for at least one. The slide has "every" on the non-linear side.
- Polynomial features do bend in x. The model is linear in its weights. Class said they add no non-linearity.
- A hidden layer gives as many new coordinates as it has neurons, which can be fewer than the inputs. Nothing is projected back.
- Depth counts the hidden layers and the output layer. In speech many people count only the hidden layers, one less.
Post "One neuron trained by hand: the forward pass, the chain rule and the update": D/week-06/02-one-neuron-trained-by-hand/
- An epoch is one pass over all the training examples. Class said one forward and one backward pass; that is the same only when all the data goes through in one batch.
Post "A network with two hidden layers: the forward pass, the parameters, and predictions": D/week-06/03-a-2-3-2-1-network-forward/
- The 2-3-2-1 network has 20 parameters. Class counted 35, which counts each bias twice and gives weights to the bias nodes.
- The test set is held out before training. It is never taken from a training batch.
Post "Backpropagation through the network: three rules, the update, and why it is fast": D/week-06/04-backpropagation-by-three-rules/
- Divide by the batch size once. The slides divide twice, which makes every gradient too small, 32 times for a batch of 32.
- The third rule gives the gradient of every weight and bias in the network. Class described it as a rule for the input end.
- Speed-up over nudging, for P parameters: about P/2 in the class notes. Counting matrix products gives between P/3 and P/2.
Post "Choosing activation functions: slopes, the vanishing gradient and ReLU": D/week-06/05-activation-functions-and-the-vanishing-gradient/
- ReLU avoids the vanishing gradient because its slope is 1 for positive z. Being cheap to compute only makes it faster.
- Leaky ReLU is nearer to zero-centred than ReLU. The slides mark it as zero-centred.
- A ReLU neuron is dead when z is negative for every input. Off for one input is normal.
- Degradation (training error rising with depth) is not explained by vanishing gradients alone; it is seen with healthy gradients too.
Post "Depth, width and designing a network that trains well": D/week-06/06-depth-width-and-training-in-practice/
- For several classes with one correct, the output is softmax, not a sigmoid on each neuron.
- The universal approximation theorem is about one hidden layer. That deep networks need fewer parameters comes from practice and later results.
- More data does not cure underfitting. A bigger network or longer training does.
- Stop on a validation set, separate from the test set.
- The slides' parameter counts for the sizing examples have slips. The right ones: 109,386 for [784, 128, 64, 10]; 52,650 for [784, 64, 32, 10]; 12,730 for [784, 16, 10]; 677,381 for [1000, 512, 256, 128, 5].

## Exam
- Mid-semester exam: closed book, sessions 1 to 8. This is session 6. Seven past mid-sem papers looked at. In the two newest (December 2025, January 2026, 100 marks each), one of the five 20-mark questions is on the deep network. The older five have 30 marks.
- Said in class: a network as large as 2-3-2-1 will not be set in full. A smaller one can be, or a part: only the forward pass, only the backward pass with the forward values given, or up to layer two. Use the activation function the question names, and its derivative.
- Designing a network: 5 of 7. Choose layers, activations, loss and batch method from the numbers of features, classes and rows, one mark each with its reason (December 2025). Read a short Keras model. Small or large network on a device: check each against the limit first, then weigh accuracy; both marked answers chose the small one. One-hot labels take categorical cross-entropy, whole-number labels the sparse version. Trap: a sigmoid with one output for a 5-class task.
- Counting parameters: 5 of 7. For given layers (twice "without biases"), or the largest hidden layer within a budget: 784 inputs, 10 outputs and at most 20,000 parameters give 795n + 10 <= 20,000, so n = 25 (round down). State whether biases are counted, and compare the count with the number of rows if asked.
- Activation functions: 4 of 7. Why ReLU inside and softmax or sigmoid at the output; why ReLU trains faster than tanh in a deep network (tanh flattens, slopes below 1 multiply, ReLU's slope is 1 for positive z); ReLU and sigmoid of three values, and which keeps information about negative inputs (the sigmoid).
- Backpropagation: 4 of 7. By hand only chosen weights: three weights, or one first-layer weight that reaches the loss through two outputs (add the two paths). In the two newest papers only as code. Every gradient of a network by hand has not been asked.
- Overfitting and data: 4 of 7, mostly 1-mark parts. Name the problem and a remedy; early stopping with patience; dropout adds no parameters.
- Forward pass: 3 of 7. Small networks, 1-2-1, 2-2-2, 2-2-1, with ReLU or sigmoid, then the loss. Write every z and every activation. The December 2025 paper did not say how its weight matrix was laid out, and the two readings give different outputs (0.799 and 0.874): state your reading.
- Code: both newest papers, 5 and 6 marks for a two-layer network in NumPy with a ReLU hidden layer. Fill blanks, or find three errors. Planted errors include a plus in the update, `A2 + Y` for `A2 - Y`, and ReLU's slope written `Z >= 0` for `Z > 0`. The papers write `np.dot(X, W1)`, so their W is the transpose of this week's. That code is worked in "Backpropagation by hand: errors, gradients and one update" D/week-07/02-backpropagation-through-the-2-3-2-network/
- Asked only in end-semester papers so far: vanishing gradients with cause, effect and two fixes; the dying ReLU and leaky ReLU; why equal starting weights stay equal; naming overfitting or underfitting from two curves.
- Revision by topic, with practice questions: "Deep Neural Networks: mid-sem revision" R/02-deep-neural-networks/ (Block 5 is this week). A full paper with answers: "Deep Neural Networks: practice paper for the mid-sem" R/06-deep-neural-networks-practice-paper/
- Practise: a 2-2-1 network forward and backward by hand, with ReLU inside and a sigmoid output; the parameters of 8-10-6-4 without biases (164); the three rules from memory; the NumPy training loop from memory; a design for 1,000 features and 5 classes with a reason for each choice.
