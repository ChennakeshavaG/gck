---
title: "Deep Neural Networks: what the mid-sem asks"
date: 2026-12-19
description: "The Deep Neural Networks topics that past mid-sem papers ask most often, and the CNN numericals the lecturer named for this exam, with a practice question and a worked answer for each, a code debugging exercise, and an order to practise them in."
edited: 2026-12-20
---

The Deep Neural Networks (DNN) mid-sem is on 27 December 2026. It covers lecture sessions 1 to 8, and anything taught in those sessions can be asked. The topics below are ranked by how often they came up in 7 past mid-sem papers, from 2022 to January 2026. A topic's count is the number of papers that asked it: "asked in 5 of 7" means five of the seven papers had at least one question part on it.

Convolutional networks (CNNs) were taught in sessions 7 and 8 this year, and no past paper asks about them. In the session 8 class the lecturer said that the CNN numericals are important for this exam, so they have a section of their own under "Must practise".

Some answer keys in circulation have errors. One key, for example, writes the derivative of $3p^3$ as $9p$, where it is $9p^2$. Work every answer yourself and check the arithmetic before trusting a key. The errors, and the places where keys disagree, that change a final answer are listed under "Answer-key traps" below.

## The paper changed shape in December 2025

The test is closed book and lasts 2 hours. The papers from 2022 to 2024 have 6 questions for 30 marks: short calculations and explanations, such as training a perceptron for one epoch, counting the units a network needs for a logic function, or drawing a computational graph.

The December 2025 and January 2026 papers have 5 questions of 20 marks each, 100 marks in all. Each question covers one model: the perceptron, linear regression with gradient descent, logistic regression with classification metrics, softmax regression with a confusion matrix, and a small deep feedforward network. Most questions have the same four kinds of part:

- a hand calculation of 5 to 8 marks, such as one update step, a softmax or a forward pass;
- NumPy code: in December 2025, five blanks to fill in each question; in January 2026, three planted errors to find and fix in each question, with what each error does to training;
- short questions on what a result means, such as whether an error is acceptable or what a confusion matrix shows;
- a deployment case: two models that differ in accuracy, recall, cost or speed, and you choose one with reasons, for 3 to 6 marks.

The 27 December paper is in the same slot as the December 2025 one, so it will most likely follow the new pattern, though nothing confirms it. Some topics, such as the code and the deployment cases, appear only in the two newest papers, so their count over all seven papers is 2. In those two papers they carry most of the marks: the code parts alone are worth 25 and 36 marks out of 100. For that reason a topic is under "Must practise" if 5 or more of the 7 papers ask it, or if both 2025-26 papers ask it.

Marks below are given out of 30 for the older papers (2022 to 2024) and out of 100 for the 2025-26 papers.

## Must practise

Fourteen topics: six were asked in 5 or more of the 7 papers, seven more were asked in both 2025-26 papers, and the last, CNN numericals, is here because the lecturer named it for this exam.

### The perceptron by hand

Asked in 6 of 7 papers, usually 2 to 5 marks out of 30 in the older papers, and 8 out of 100 in December 2025.

A perceptron computes $z = w_0 + w_1 x_1 + \dots + w_n x_n$ and outputs $\hat{y} = 1$ if $z \ge 0$ and 0 otherwise. This is the step function. $w_0$ is the bias; writing $x_0 = 1$ lets it be treated as one more weight. When the output is wrong, the learning rule changes each weight by $\Delta w_i = \eta (y - \hat{y}) x_i$, where $y$ is the true class and $\eta$ is the learning rate, a small positive number chosen before training. One pass over all the training rows is an epoch.

The usual questions:

- Train for one epoch from given weights, and show $z$, $\hat{y}$, $\Delta w$ and the new weights for each row in a table. Some papers use bipolar inputs, $-1$ and $1$ in place of 0 and 1.
- One update step for a single row.
- Find weights for a logic gate from its truth table, by writing one inequality for each row.
- Give weights that separate two given points.
- Say which input a trained perceptron relies on most: the one whose weight is largest in size.

Where to learn it: [The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) and [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/). Related: [Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/), since a perceptron's boundary $z = 0$ is a line, plane or hyperplane.

**Practice.** A garden controller decides whether to water (1) or not (0) from two sensors: $x_1 = 1$ when the soil is dry, and $x_2 = 1$ when rain is forecast. It should water only when the soil is dry and no rain is forecast. The columns are $x_1$, $x_2$ and the target $y$.

| Dry soil | Rain forecast | Water |
| --- | --- | --- |
| 1 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 1 | 0 |
| 0 | 0 | 0 |

Start from $w = [w_0, w_1, w_2] = [0, 0, 0]$ with $\eta = 1$, and output 1 when $z \ge 0$.

1. Train for one epoch, taking the rows in the order given. Show $z$, $\hat{y}$ and the weights after each row.
2. After this epoch, are all four rows classified correctly?
3. Training stops changing at $w = [-1, 1, -2]$. Check these weights on all four rows. Which input pushes towards watering, and which pushes against it?

> **Answers.**
>
> 1. Only the second row is wrong, so it is the only update: $\Delta w = -1 \cdot [1, 0, 1]$. Each row of the table gives $x_1, x_2, y$, then the sum $z$, the output $\hat{y}$ and the weights after that row.
>
> | Row | Sum | Output | New weights |
> | --- | --- | --- | --- |
> | 1, 0, 1 | 0 | 1 | $[0, 0, 0]$ |
> | 0, 1, 0 | 0 | 1 | $[-1, 0, -1]$ |
> | 1, 1, 0 | $-2$ | 0 | $[-1, 0, -1]$ |
> | 0, 0, 0 | $-1$ | 0 | $[-1, 0, -1]$ |
>
> 2. No. With $w = [-1, 0, -1]$ the first row gives $z = -1$, so $\hat{y} = 0$ where $y = 1$. Training goes on: this data needs updates in epochs 2 and 3, and epoch 4 changes nothing.
> 3. Now $z = -1 + x_1 - 2x_2$. The four rows give $z = 0, -3, -2, -1$, so the outputs are 1, 0, 0, 0: all correct. Dry soil ($w_1 = 1$) pushes towards watering. A rain forecast ($w_2 = -2$) pushes against it, more strongly, so a forecast always stops the watering.

### Linear separability and the limits of one perceptron

Asked in 5 of 7 papers, including both 2025-26 papers: usually 1 to 3 marks out of 30 in the older papers, and 4 and 12 out of 100 in the 2025-26 papers.

Two classes are linearly separable when one straight line (a plane or hyperplane in more dimensions) has all of one class on one side and all of the other class on the other side. A perceptron draws exactly one such boundary, $z = 0$. The perceptron convergence theorem says that on separable data the learning rule stops after a finite number of updates. On data that is not separable it never stops, and the accuracy stays below 100%. XOR, whose output is 1 when exactly one of its two inputs is 1, is the standard example of data that is not separable.

The usual questions:

- Explain why no straight line separates the XOR points.
- A perceptron's accuracy stops rising at some value, such as 75%: what does that say about the data?
- Why AND and OR converge and XOR does not, and why one gate converges in fewer epochs than another.
- Run the learning rule on XNOR (output 1 when both inputs are equal) and show that it cannot settle.
- How a hidden layer with a non-linear activation fixes the problem.

Where to learn it: [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) and [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/). Related: [Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/).

**Practice.** Four points: class 1 at $(1, 1)$ and $(3, 3)$, class 0 at $(1, 3)$ and $(3, 1)$.

1. Show that no line $w_0 + w_1 x_1 + w_2 x_2 = 0$ separates the classes, with class 1 where the left side is $\ge 0$.
2. A perceptron is trained on these points for 50 epochs. What is the best accuracy it can have, and do its weights settle?
3. Add a third input $x_3 = (x_1 - 2)(x_2 - 2)$. Find $x_3$ for each point, and give perceptron weights that classify all four.
4. A hidden layer of units with a step or ReLU activation fixes the problem. Why does a hidden layer with no activation not fix it?

> **Answers.**
>
> 1. Class 1 needs $w_0 + w_1 + w_2 \ge 0$ and $w_0 + 3w_1 + 3w_2 \ge 0$. Class 0 needs $w_0 + w_1 + 3w_2 < 0$ and $w_0 + 3w_1 + w_2 < 0$. Adding the first two gives $2w_0 + 4w_1 + 4w_2 \ge 0$; adding the last two gives $2w_0 + 4w_1 + 4w_2 < 0$. Both cannot hold, so no line separates the classes.
> 2. 75%, three of the four points: a line can put any three on their correct sides, never all four. The weights never settle, because some point is always wrong, so every epoch makes at least one update.
> 3. $x_3 = 1$ for $(1, 1)$ and $(3, 3)$, and $x_3 = -1$ for $(1, 3)$ and $(3, 1)$. The weights $w = [0, 0, 0, 1]$ give $z = x_3$, which is $\ge 0$ for class 1 and $< 0$ for class 0.
> 4. Without an activation each layer is a linear function, and a linear function of a linear function is still linear: $W_2(W_1 x + b_1) + b_2$ has the form $Wx + b$. The network still draws one straight line. A non-linear activation lets the hidden layer build new features, as $x_3$ did by hand, in which one line does separate the classes.

### MLPs for Boolean functions and decision regions

Asked in 5 of 7 papers, usually 2 to 10 marks out of 30. All five older papers asked it; the two 2025-26 papers did not.

A multilayer perceptron (MLP) is perceptrons arranged in layers, each layer feeding the next. With step activations, one hidden layer is enough for any Boolean function: one hidden unit for each row of the truth table whose output is 1, each firing only on its own row, and an output unit that fires when any of them fires (an OR). This is the sum-of-products form. A convex region of the plane, such as a rectangle or a triangle, is built the same way: one hidden unit for each edge, firing on the inner side of that edge, and an output unit that fires only when all of them fire (an AND).

The usual questions:

- How many perceptrons and layers XOR or XNOR of $n$ inputs needs, with one hidden layer and with a deep network.
- Build an MLP from a truth table, and give its depth and width.
- Build an MLP whose output is 1 inside a given region.

Where to learn it: [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) solves XOR with one hidden layer. Counting the perceptrons for XOR of $n$ inputs, and building a network for a region, were not taught in this year's sessions 1 to 8. Past papers asked them only from 2022 to 2024, so practise them after the topics taught this year.

**Practice.** Every unit outputs 1 when $z \ge 0$.

1. XOR of 5 inputs has output 1 when an odd number of the inputs are 1. With one hidden layer, how many hidden perceptrons does it need, and how many perceptrons in all?
2. Build the same function as a deep network of 2-input XORs, each made of 3 perceptrons in 2 layers. How many perceptrons, and how many layers?
3. Build a network with one hidden layer whose output is 1 when exactly two of the three inputs $x_1, x_2, x_3$ are 1. Give every weight and bias.
4. Build a network whose output is 1 inside the triangle $x_1 \ge 0$, $x_2 \ge 0$, $x_1 + x_2 \le 4$, and 0 outside it.

> **Answers.**
>
> 1. One hidden unit for each input pattern with an odd number of 1s: $2^{n-1} = 2^4 = 16$. With the output unit, 17 perceptrons.
> 2. The 2-input XORs form a tree. Joining 5 inputs takes $n - 1 = 4$ of them, so $3 \times 4 = 12$ perceptrons. The tree has $\lceil \log_2 5 \rceil = 3$ levels of 2 layers each, so 6 layers.
> 3. The rows with output 1 are $(0, 1, 1)$, $(1, 0, 1)$ and $(1, 1, 0)$. Each hidden unit has weight 1 on the inputs that are 1 in its row, $-1$ on the input that is 0, and bias $-1.5$: weights $(-1, 1, 1)$, $(1, -1, 1)$ and $(1, 1, -1)$. Each gives $z = 0.5$ on its own row and $z \le -0.5$ on every other row. The output unit is an OR: weights $(1, 1, 1)$ and bias $-0.5$. Depth 2 (one hidden layer and the output), width 3.
> 4. Three hidden units, one per edge: $z_1 = x_1$, $z_2 = x_2$ and $z_3 = 4 - x_1 - x_2$ (weights $-1$ and $-1$, bias 4). Each outputs 1 on the inner side of its edge. The output unit is an AND: weights $(1, 1, 1)$ and bias $-2.5$, so it fires only when all three hidden units output 1.

### Hidden-layer activations

Asked in 5 of 7 papers, usually 1 to 2 marks out of 30 in the older papers, and 4 to 5 out of 100 in the 2025-26 papers.

An activation is the function a unit applies to its $z$. The sigmoid $\sigma(z) = 1/(1 + e^{-z})$ gives values between 0 and 1, tanh gives values between $-1$ and 1, and ReLU is $\max(0, z)$. Backpropagation, which works out the gradients from the loss back to the first layer by the chain rule, multiplies by the activation's derivative at every layer. The sigmoid's derivative, $\sigma(z)(1 - \sigma(z))$, is at most 0.25, and tanh's is close to 0 for large $|z|$. So in a deep network of sigmoid or tanh units the gradient that reaches the first layers is tiny, and those layers barely learn. This is the vanishing gradient problem. ReLU's derivative is 1 for every positive $z$, so it does not shrink the gradient.

The usual questions:

- Why sigmoid or tanh slow down a deep network, and why ReLU helps.
- ReLU and sigmoid of a few numbers, and which keeps information about negative inputs.
- Dead neurons: a ReLU unit whose $z$ is negative for every input outputs 0 and passes back a gradient of 0, so it stops learning.
- Justify ReLU in the hidden layers of a network you design.

Where to learn it: [Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) and [How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/). A ReLU unit that is off for one input, against one that is dead for every input, is in [A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/).

**Practice.** A layer has pre-activations $z = [-3, -0.5, 0, 2]$.

1. Find ReLU and sigmoid of each, to 3 decimals.
2. Which of the two keeps information about the negative inputs? What does ReLU lose?
3. Find the sigmoid's derivative at $z = 2$, and its largest possible value.
4. A gradient passes back through 5 sigmoid layers. At best, by what factor do the activation derivatives alone multiply it? What factor do ReLU layers give where $z$ is positive?
5. In a trained network one ReLU unit outputs 0 for every training example. Why does it never recover, and what is one fix?

> **Answers.**
>
> 1. ReLU: $[0, 0, 0, 2]$. Sigmoid: 0.047, 0.378, 0.5 and 0.881.
> 2. The sigmoid: $-3$ and $-0.5$ give different outputs. ReLU maps both to 0, so the next layer cannot tell them apart, and the gradient through those units is 0.
> 3. $\sigma(2)(1 - \sigma(2))$ is $0.881 \times 0.119$, which is 0.105. The largest value is 0.25, at $z = 0$.
> 4. At most $0.25^5 \approx 0.001$, about one thousandth. ReLU layers with positive $z$ multiply it by 1, so its size is kept.
> 5. The unit's gradient is 0 for every example, so the weights coming into it never change. One fix is Leaky ReLU, which gives a small slope such as $0.01z$ for negative $z$, so some gradient always flows. A smaller learning rate also makes it less likely that one large step pushes a unit into this state.

### Counting parameters

Asked in 5 of 7 papers, usually 1.5 to 2 marks out of 30 in the older papers, and 2 to 5 out of 100 in the 2025-26 papers.

A layer of $a$ units fully connected to a layer of $b$ units has $a \times b$ weights and $b$ biases. The network's count is the sum over each pair of neighbouring layers. Dropout adds no parameters.

The usual questions:

- The count for a network given as layer sizes, such as 8-10-6-4, with or without biases.
- The count as a formula in the hidden size $n_h$, and the largest $n_h$ under a limit.
- Whether the count is reasonable for the number of training samples.

Where to learn it: [A network with two hidden layers: the forward pass, the parameters, and predictions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) and [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/), which compares the count with the number of training rows. The counts for convolutional layers are under "CNN numericals" below.

**Practice.**

1. Count the parameters of a 12-16-8-3 network, with biases and without.
2. A network has 64 inputs, one hidden layer of $n_h$ units and 4 outputs, with biases. It may have at most 5,000 parameters. Write the count as a formula in $n_h$ and find the largest $n_h$.
3. The training set has 3,000 samples. Is the network from part 2, at its largest size, a safe choice?

> **Answers.**
>
> 1. With biases, the three layers have $12 \cdot 16 + 16 = 208$, $16 \cdot 8 + 8 = 136$ and $8 \cdot 3 + 3 = 27$ parameters: 371 in all. Without biases: $192 + 128 + 24 = 344$.
> 2. The hidden layer has $64 n_h + n_h$ parameters and the output layer $4 n_h + 4$. So $69 n_h + 4 \le 5000$, which gives $n_h \le 72.4$. The largest is $n_h = 72$, with 4,972 parameters.
> 3. No. 4,972 parameters for 3,000 samples is fewer than one sample per parameter, so the network can memorise the training set and overfit. Use a much smaller $n_h$, add regularisation, or collect more data.

### Overfitting and regularisation

Asked in 5 of 7 papers, usually 3.5 to 5 marks out of 30 in the older papers, and 2.5 to 5 out of 100 in the 2025-26 papers.

A network overfits when it fits its training data closely but does much worse on new data: high training accuracy and low validation or test accuracy. Regularisation is any change that makes overfitting less likely. The ones taught are L2 regularisation (a penalty on large weights added to the loss), dropout (switching off a random share of the units at each training step), early stopping (ending training when the validation loss starts to rise) and more training data. The validation set is data held back to choose settings such as the number of epochs; the test set is used once, at the end, to measure the final model.

The usual questions:

- Recognise overfitting from training and test accuracy, and choose fixes.
- Short cases: a training set sorted by class, augmenting data (adding altered copies of it), many features and few samples.
- Choose between a model with a few chosen features and one with many, when both score the same in training.

Where to learn it: [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) and [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/). Related: [Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) and [Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/).

**Practice.** A network sorts 800 photos of leaves into 4 diseases. After 30 epochs its training accuracy is 99% and its validation accuracy is 71%.

1. What is happening?
2. Give three changes that should help.
3. The run is repeated with early stopping and a patience of 2: training stops after 2 epochs in a row with no new lowest validation loss. The validation losses are:

| Epoch | Validation loss |
| --- | --- |
| 1 | 0.90 |
| 2 | 0.62 |
| 3 | 0.48 |
| 4 | 0.41 |
| 5 | 0.39 |
| 6 | 0.40 |
| 7 | 0.44 |
| 8 | 0.51 |

After which epoch does training stop, and which epoch's weights should be kept?

4. A teammate picks the number of epochs by checking test accuracy after every epoch. What is wrong with that?
5. How many parameters does a dropout layer add? Is dropout applied when the trained network makes predictions?

> **Answers.**
>
> 1. Overfitting. The 28-point gap shows the network has memorised the 800 training photos and does not generalise.
> 2. Any three: dropout; L2 regularisation; early stopping; data augmentation (flipped, rotated or cropped copies of the training photos); a smaller network; more photos.
> 3. The lowest loss is at epoch 5 (0.39). Epochs 6 and 7 do not beat it, so training stops after epoch 7, and the weights from epoch 5 are kept.
> 4. The test set has been used to choose a setting, so its accuracy is no longer a fair measure of how the network does on unseen data: it will look better than it is. Choose the number of epochs with the validation set, and use the test set once at the end.
> 5. None: dropout has no weights. It is not applied at prediction time. Every unit is used, with outputs scaled so their average size matches what the next layer saw in training.

### Gradient descent steps by hand

Asked in 4 of 7 papers, and in both 2025-26 papers: usually 2 to 4 marks out of 30 in the older papers, and 6 out of 100 in each 2025-26 paper.

Gradient descent lowers a cost step by step: each step moves every weight against its slope, $w \leftarrow w - \eta \nabla J(w)$. A learning rate that is too small makes progress slow. One that is too large makes each step overshoot the lowest point, so the weights jump from side to side and can move further away each time, which is called diverging.

The usual questions:

- A few steps on a simple function of one or two variables.
- One update from a given gradient with a small and a large learning rate, and what goes wrong with the large one.
- One batch step for linear regression (see "Linear regression" below).

Where to learn it: [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) and [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/). Related: [Gradient descent, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/).

**Practice.** Minimise $f(w) = (w - 3)^2 + 1$, starting from $w = 0$.

1. Take three steps with $\eta = 0.25$.
2. Take three steps with $\eta = 1.1$. What happens?
3. Show that each step multiplies the distance from the minimum by $1 - 2\eta$. Which $\eta$ reaches the minimum in one step, and for which values of $\eta$ does gradient descent converge?

> **Answers.**
>
> 1. $f'(w) = 2(w - 3)$.
>
> $$
> \begin{aligned}
> w_1 &= 0 - 0.25(-6) = 1.5 \\
> w_2 &= 1.5 - 0.25(-3) = 2.25 \\
> w_3 &= 2.25 - 0.25(-1.5) = 2.625
> \end{aligned}
> $$
>
> Each step halves the distance to 3.
>
> 2. With $\eta = 1.1$:
>
> $$
> \begin{aligned}
> w_1 &= 0 - 1.1(-6) = 6.6 \\
> w_2 &= 6.6 - 1.1(7.2) = -1.32 \\
> w_3 &= -1.32 - 1.1(-8.64) = 8.184
> \end{aligned}
> $$
>
> The distance from 3 goes 3, 3.6, 4.32, 5.184: it grows by a factor of 1.2 each step, so the weights diverge and $f$ rises.
>
> 3. Each step sets $w - 3$ to $(w - 3) - 2\eta(w - 3)$, which is $(1 - 2\eta)(w - 3)$. With $\eta = 0.5$ the factor is 0, so one step lands on 3. Gradient descent converges when $|1 - 2\eta| < 1$, that is $0 < \eta < 1$. At $\eta = 1$ it jumps between 0 and 6 for ever.

### Softmax and cross-entropy from logits

Asked in 4 of 7 papers, and in both 2025-26 papers: usually 1 to 3 marks out of 30 in the older papers, and 6 and 8 out of 100 in the 2025-26 papers.

The logits are the raw scores $z_k$ of the output layer, one for each class. Softmax turns them into probabilities that add up to 1: $\hat{y}_k = e^{z_k} / \sum_j e^{z_j}$. The categorical cross-entropy (CCE) loss for one example is $-\ln \hat{y}_c$, where $c$ is the true class. It is 0 when the model gives the true class probability 1, and large when it gives the true class a small probability.

The usual questions:

- From 3 to 5 logits: each $e^{z_k}$, their sum, the probabilities and the predicted class.
- The loss for the true class, and whether the prediction is correct.
- What a large loss says about a confident wrong answer.

Where to learn it: [Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) and [Categorical cross-entropy: the loss for K classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/).

**Practice.** A model sorts photos of fruit into apple, banana, cherry and mango. For one photo its logits are $z = [2.0, 1.0, 0.0, 3.0]$, in that order. The photo shows a banana.

1. Find each $e^{z_k}$, their sum and the four probabilities, to 3 decimals.
2. Which class does the model predict? Is it correct?
3. Find the CCE loss. What would the loss be if the photo showed a mango?
4. Add 5 to every logit. What happens to the probabilities? Why does softmax code usually subtract each row's largest logit first?

> **Answers.**
>
> 1. The four values of $e^{z_k}$ are 7.389, 2.718, 1.000 and 20.086, with sum 31.193. Dividing each by the sum gives the probabilities 0.237, 0.087, 0.032 and 0.644.
> 2. Mango, with 0.644. Wrong.
> 3. $-\ln 0.087 = 2.44$. For a mango it would be $-\ln 0.644 = 0.44$. The loss is more than five times larger because the model gave the true class little probability.
> 4. Nothing changes: $e^{z_k + 5} = e^5 e^{z_k}$, and $e^5$ cancels between the top and the bottom of the fraction. Subtracting the largest logit makes the largest exponent $e^0 = 1$, so `np.exp` cannot overflow, and the probabilities are the same.

### NumPy code for the five models

Asked in 2 of 7 papers, both of them the 2025-26 papers: 25 marks out of 100 in December 2025 and 36 out of 100 in January 2026. This is the largest block of marks in the new pattern.

Both papers give NumPy training code for each of the five models: the perceptron, linear regression with batch gradient descent, logistic regression, softmax regression, and the forward and backward pass of a network with one hidden layer. In December 2025 each question has 5 blanks to fill. In January 2026 each has 3 planted logical errors: you give the line, the fix, and what goes wrong in training if the error stays.

The usual places for an error or a blank:

- the comparison in a step function or a threshold (`>` against `>=`);
- the sign of an update (`w - lr * grad`) or of an error term (`y_pred - y`);
- `X.T` in a gradient;
- the axis of a sum or an argmax (`axis=1` gives one result per row);
- a loss with a missing term, square or minus sign;
- `argmax` against `argmin`.

Where to learn it: the lectures give the maths these loops compute, in matrix form: [All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), [Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/) and [Backpropagation through the network: three rules, the update, and why it is fast](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/). Their notebooks use TensorFlow, so the NumPy loops themselves are yours to practise. The habit to build: write each of the five training loops from memory, then check every line's shapes. With `X` of shape (N, D) and `W` of shape (D, K), `X @ W` has shape (N, K), one row per example.

**Practice.** This function trains softmax regression by batch gradient descent (each step uses every row). `X` has shape (N, D), and `y` holds integer labels from 0 to K - 1. The code runs, but it has three logical errors. For each one, give the line, the fix, and what happens in training if it stays.

```python
import numpy as np

def softmax(Z):
    # subtract each row's top score
    # so np.exp cannot overflow
    Z = Z - Z.max(axis=1, keepdims=True)
    E = np.exp(Z)
    return E / E.sum()

def train(X, y, K, lr=0.5, epochs=200):
    N, D = X.shape
    W = np.zeros((D, K))
    b = np.zeros(K)
    # one-hot: Y[i, y[i]] is 1, rest 0
    Y = np.eye(K)[y]
    history = []
    # class probabilities, shape (N, K)
    P = softmax(X @ W + b)
    for epoch in range(epochs):
        # mean cross-entropy
        loss = -np.mean(np.log(P))
        history.append(loss)
        # gradients of the loss
        dW = X.T @ (P - Y) / N
        db = (P - Y).mean(axis=0)
        W = W - lr * dW
        b = b - lr * db
    # predicted class: top score
    pred = np.argmax(X @ W + b, axis=1)
    acc = np.mean(pred == y)
    return W, b, history, acc
```

> **Answers.**
>
> 1. `return E / E.sum()` divides by the sum of the whole batch, so each row of `P` adds up to about $1/N$ in place of 1. Fix: `return E / E.sum(axis=1, keepdims=True)`. If it stays, the probabilities and the loss are wrong, and the loss can never fall below $\ln N$. `P - Y` stays close to `-Y`, so the gradient never shrinks and the weights keep growing.
> 2. `P = softmax(X @ W + b)` sits above the loop, so `P` is worked out once, from the starting weights. Fix: move it inside the loop, as its first line. If it stays, `P` never changes, so the gradients and the loss are the same in every epoch. The weights move by the same step for ever, and the recorded loss stays at $\ln K$.
> 3. `loss = -np.mean(np.log(P))` averages the log of every probability in `P`, where the loss should use only the true class's probability in each row. Fix: `loss = -np.mean(np.sum(Y * np.log(P), axis=1))`. If it stays, training itself is unchanged, because the gradients do not use `loss`. The recorded loss is wrong, though, and it rises as the model improves: the wrong-class probabilities go towards 0, and their logs go towards minus infinity. Anyone reading `history` would think training had failed.
>
> The bias and the zero starting weights are not errors: a model with no hidden layer can start from zeros. On easy data all three faulty versions can still reach full training accuracy, so check the loss history and the shapes as well as the accuracy.

### Classification metrics

Asked in 2 of 7 papers, both of them the 2025-26 papers: 12 and 14 marks out of 100.

A confusion matrix counts predictions against true classes; here the rows are the true classes and the columns the predicted ones. For one class, the true positives (TP) are its diagonal cell, the false positives (FP) are the rest of its column, and the false negatives (FN) are the rest of its row. Precision is $\text{TP}/(\text{TP} + \text{FP})$, the share of the class's predictions that are right. Recall is $\text{TP}/(\text{TP} + \text{FN})$, the share of the class's examples that the model finds. Accuracy is the diagonal total over the grand total.

The usual questions:

- Accuracy, precision and recall from a confusion matrix of 2 to 4 classes.
- Why a high accuracy means little when one class is most of the data, and the accuracy of a model that always predicts that class.
- How false positives and false negatives change when the threshold moves.
- What a pattern of confusion between two classes says.

Where to learn it: [Judging a classifier: the confusion matrix, precision, recall and F1](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) and [Scoring a multi-class model: per-class metrics, averages and top-K](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/). Related: the classification metrics practice in [Machine Learning: what the mid-sem asks](/library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/).

**Practice.** A model sorts customer messages into Billing, Orders and Refund. On 400 test messages, with the true class in each row and the predicted class in each column:

| True | Billing | Orders | Refund |
| --- | --- | --- | --- |
| Billing | 90 | 6 | 4 |
| Orders | 5 | 170 | 25 |
| Refund | 3 | 30 | 67 |

1. Find the accuracy.
2. Find the precision and recall for Refund, with its TP, FP and FN.
3. What do the 25 and the 30 suggest? Give one fix.
4. What accuracy would a model get that always predicts Orders? What does that say about the accuracy from part 1?

> **Answers.**
>
> 1. The diagonal holds $90 + 170 + 67 = 327$ of the 400 messages, so the accuracy is 81.75%.
> 2. TP = 67, FP = $4 + 25 = 29$, FN = $3 + 30 = 33$. Precision $= 67/96 = 0.698$. Recall $= 67/100 = 0.67$.
> 3. Orders and Refund are confused in both directions. Messages about a late or lost parcel that ask for money back fit both labels. Collect more labelled examples of such messages, or write a clearer rule for labelling them.
> 4. $200/400 = 50\%$, since half the messages are Orders. The model's 81.75% is well above that, but accuracy alone hides that it misses one Refund message in three.

### Choosing which model to deploy

Asked in 2 of 7 papers, both of them the 2025-26 papers: 12 and 16 marks out of 100, as three or four short cases of 3 to 6 marks each.

The usual questions:

- Two models that differ in accuracy, recall, cost, speed or memory: choose one, with reasons and a short calculation from the numbers given.
- The answers expected: recall over accuracy when a miss is costly (a disease, a fraud); the smaller, faster model on a phone; the explainable model when customers or regulators need reasons.

Where to learn it: no lecture covers these cases on their own; they test judgement with the numbers given. The trade-off between precision and recall that most of them rest on is in [Judging a classifier: the confusion matrix, precision, recall and F1](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/). Related: [Q9 and Q10: high demand, and whether to deploy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/07-high-demand-and-deployment/), a deployment decision worked through for a regression model.

**Practice.**

1. A phone company has 20,000 customers, and 1,000 of them will leave next month. Each flagged customer is sent an offer that costs 100 rupees, and each leaving customer who gets an offer stays, worth 1,500 rupees. Model A flags 1,200 customers and catches 600 of the leavers. Model B flags 2,400 and catches 800. Find each model's recall and net value. Which should the company use?
2. A phone app labels objects in live video at 30 frames per second. Model C is 3 MB, has 91% accuracy and takes 18 ms per frame on the phone. Model D is 250 MB, has 94% accuracy and takes 70 ms per frame. Which should the app ship?
3. A bank must tell every rejected loan applicant the main reasons for the decision. Model E is logistic regression on 8 features, with 86% accuracy. Model F is a deep network on 300 features, with 89%. Which should the bank use?

> **Answers.**
>
> 1. Recall: A $600/1000 = 60\%$, B $800/1000 = 80\%$. Model A keeps customers worth $600 \times 1500 = 900{,}000$ rupees and spends $1200 \times 100 = 120{,}000$ on offers, a net value of 780,000 rupees. Model B keeps $800 \times 1500 = 1{,}200{,}000$ and spends $2400 \times 100 = 240{,}000$, a net value of 960,000 rupees. Model B, by 180,000 rupees, even though it sends twice as many offers and its precision is lower (33% against 50%).
> 2. Model C. At 30 frames per second each frame has $1000/30 = 33$ ms. C fits; D manages only about $1000/70 = 14$ frames per second, so the video would stutter, and 250 MB is a large download for an app. Three points of accuracy do not make up for that.
> 3. Model E. Each of its weights shows how a feature moves the decision, so the bank can give reasons. Three points of accuracy do not outweigh a legal duty to explain.

### Linear regression

Asked in 2 of 7 papers, both of them the 2025-26 papers: 15 and 6 marks out of 100.

Linear regression predicts a number as $\hat{y} = w_0 + w_1 x_1 + \dots + w_n x_n$, or $\hat{y} = Xw$ with a first column of ones in $X$ for the bias. With the cost $J = \frac{1}{2N}\sum (\hat{y} - y)^2$ over $N$ rows, the gradient is $\frac{1}{N} X^\top (\hat{y} - y)$. The root mean squared error (RMSE) is the square root of the mean squared error, in the same unit as $y$.

The usual questions:

- One batch gradient descent step: the predictions, the cost, the gradient and the new weights.
- A prediction from given weights, and whether it is sensible.
- Whether an RMSE is acceptable for the values being predicted.
- Why scaling a feature to mean 0 and standard deviation 1 makes gradient descent converge in fewer steps.

Where to learn it: [One neuron for regression: the model and its symbols](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/), [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/) and [One step of gradient descent on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/), which also shows why unscaled features need care.

**Practice.** A courier predicts delivery time $y$, in minutes, from distance $x$, in km, with $\hat{y} = w_0 + w_1 x$. Two past deliveries: 2 km took 20 minutes, and 4 km took 30 minutes. Start at $w_0 = 10$, $w_1 = 4$ with $\eta = 0.05$, and use $J = \frac{1}{2N}\sum(\hat{y} - y)^2$.

1. Find the predictions and $J$.
2. Find the gradient and the new weights after one batch step.
3. Find $J$ after the step.
4. What would the gradient be with $J = \frac{1}{N}\sum(\hat{y} - y)^2$?
5. On a full test set, delivery times run from 20 to 60 minutes and the RMSE is 12 minutes. Is that acceptable?
6. If distance were recorded in metres (2,000 to 4,000), why would gradient descent need far more steps unless the feature is scaled?

> **Answers.**
>
> 1. The predictions are $10 + 4 \cdot 2 = 18$ and $10 + 4 \cdot 4 = 26$, so the errors $\hat{y} - y$ are $-2$ and $-4$, and $J = (4 + 16)/4 = 5$.
> 2. With rows $(1, 2)$ and $(1, 4)$:
>
> $$
> \begin{aligned}
> \nabla J &= \tfrac{1}{2}\left[(-2) + (-4),\ 2(-2) + 4(-4)\right] = [-3, -10] \\
> w_0 &= 10 - 0.05(-3) = 10.15 \\
> w_1 &= 4 - 0.05(-10) = 4.5
> \end{aligned}
> $$
>
> 3. The predictions are 19.15 and 28.15, the errors $-0.85$ and $-1.85$, their squares 0.7225 and 3.4225, and $J = 4.145/4 = 1.036$.
> 4. Twice as large, $[-6, -20]$. With the same $\eta$ every step would be twice as long.
> 5. Probably not. 12 minutes is between 20% and 60% of the times being predicted: a customer told 30 minutes could often wait anywhere from 18 to 42.
> 6. With $x$ in the thousands, the gradient for $w_1$ is about a thousand times larger than the one for $w_0$, and the cost surface becomes a long, narrow valley. A learning rate small enough to keep $w_1$ from diverging makes $w_0$ crawl. Scaled to mean 0 and standard deviation 1, both weights see gradients of similar size, the surface is rounder, and one learning rate suits both.

### Logistic regression

Asked in 2 of 7 papers, both of them the 2025-26 papers: 6 marks out of 100 in each.

Logistic regression gives the probability of class 1 as $\hat{y} = \sigma(z)$ with $z = w_0 + w_1 x_1 + \dots + w_n x_n$, and predicts class 1 when $\hat{y}$ is at least a threshold, often 0.5. Its loss is the binary cross-entropy (BCE), $-[y \ln \hat{y} + (1 - y)\ln(1 - \hat{y})]$, and the gradient for one example is $(\hat{y} - y)\,x$, with $x_0 = 1$ for the bias.

The usual questions:

- One update step: $z$, $\sigma(z)$, the gradient and the new weights.
- The class of a point at thresholds of 0.5 and 0.7.
- How false positives and false negatives change as the threshold rises.

Where to learn it: [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) and [Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).

**Practice.** A model predicts whether a machine will fail within a week (class 1) from $x_1$, its temperature in degrees above normal, and $x_2$, a vibration score. Its weights are $w_0 = -4$, $w_1 = 0.5$ and $w_2 = 1.0$, and $\eta = 0.1$.

1. A machine has $x_1 = 4$ and $x_2 = 1$. Find $z$, $\hat{y}$ and the class at a threshold of 0.5.
2. The machine did fail ($y = 1$). Find the gradient, the new weights after one step, and the new probability.
3. Another machine has $z = 0.9$. What is its class at a threshold of 0.5, and at 0.75?
4. What happens to false positives and false negatives if the threshold rises from 0.5 to 0.75? A missed failure stops a production line. Which threshold suits this case?

> **Answers.**
>
> 1. $z = -4 + 0.5(4) + 1.0(1)$, which is $-1$, and $\hat{y} = \sigma(-1) = 0.269$: class 0.
> 2. $\hat{y} - y = -0.731$. The gradient is $-0.731$ times $[1, 4, 1]$, which gives $-0.731$, $-2.924$ and $-0.731$.
>
> $$
> \begin{aligned}
> w_0 &= -4 - 0.1(-0.731) = -3.927 \\
> w_1 &= 0.5 - 0.1(-2.924) = 0.792 \\
> w_2 &= 1.0 - 0.1(-0.731) = 1.073
> \end{aligned}
> $$
>
> Now $z \approx 0.316$ and $\hat{y} = 0.578$. The BCE loss falls from $-\ln 0.269 = 1.313$ to $-\ln 0.578 = 0.548$.
>
> 3. $\sigma(0.9) = 0.711$: class 1 at 0.5, class 0 at 0.75.
> 4. Fewer machines are predicted to fail, so false positives fall and false negatives rise. A missed failure is costly here, so keep 0.5 (or go lower), not 0.75.

### CNN numericals

Asked in 0 of 7 papers. Convolutional networks joined the course this year, in sessions 7 and 8. In the session 8 class the lecturer said that everything covered on CNNs is important for the mid-sem, that numericals like the ones worked in class will come, and that the filter values will be given in the question. How a CNN question fits the five-question paper of 2025-26 is not known.

A convolutional layer slides a small grid of weights, the kernel or filter, over its input and adds up the products at each position. Each position gives one value of the output, which is called a feature map. A pooling layer then replaces each window of the feature map, usually 2 by 2, with its largest value (max pooling) or its mean (average pooling), and learns nothing. At the end, flatten lays the last feature maps out as one long row for a fully connected layer. These are the rules the numericals use.

The output size of a convolution or a pooling layer:

$$
O = \left\lfloor \frac{n + 2p - k}{s} \right\rfloor + 1
$$

Here $n$ is the input's height or width, $k$ the kernel size, $p$ the padding (rings of zeros added round the input) and $s$ the stride (how many pixels the kernel moves at each step). The brackets $\lfloor\ \rfloor$ round down. The $+ 1$ counts the kernel's first position. Pooling usually has $p = 0$, and it keeps the number of channels.

- **Padding.** Same padding keeps the size at stride 1, with $p = (k - 1)/2$: 1 for a 3 by 3 kernel, 2 for a 5 by 5. Valid padding means no padding.
- **Parameters.** A convolutional layer learns $(k \times k \times C_{in} + 1) \times C_{out}$ numbers, where $C_{in}$ is the number of input channels and $C_{out}$ the number of filters. Each filter has one $k$ by $k$ slice per input channel and one bias. The count does not depend on the image size. Pooling, flatten and ReLU learn nothing. A fully connected layer learns $n_{in} \times n_{out} + n_{out}$.
- **Receptive field.** The receptive field of a value is the patch of the input it depends on. Start from $RF_0 = 1$ and $J_0 = 1$, where the jump $J$ is the distance in input pixels between neighbouring values of a layer. Each layer $l$ then gives the two values below. At stride 1 a layer adds $k - 1$. After any layer with a stride above 1, such as 2 by 2 pooling at stride 2, every later layer adds more.

$$
\begin{aligned}
RF_l &= RF_{l-1} + (k_l - 1) \times J_{l-1} \\
J_l &= J_{l-1} \times s_l
\end{aligned}
$$

- **Dilation.** A dilated convolution with rate $r$ spreads the kernel's weights $r$ pixels apart. Its effective size is $k_{eff} = 1 + (k - 1)r$, which takes the place of $k$ in the formulas for the output size and the receptive field. It has the same number of weights as the plain kernel.
- **Memory.** A layer's output holds height × width × channels values.

The lecturer set the priorities in this order: first parameter counts, how pooling changes the size, and the output-size formula; then one gradient descent step on a kernel, from the solved problem; then the receptive field. The usual questions:

- Convolve a small input with a given filter, apply ReLU, then max or average pooling.
- Find the output size of each layer of a network, with stride and padding, and the padding that keeps the size.
- Count the parameters of each layer and of the whole network, and say which layer holds most of them.
- Give the input size, the $k$, $p$ and $s$, and the output size of the first layer of a well-known network. The lecturer marked these three traces as very important: LeNet-5, an early CNN for handwritten digits, takes 32 to 28 with a 5 by 5 kernel and no padding. AlexNet takes 227 to 55 with an 11 by 11 kernel at stride 4. ResNet takes 224 to 112 with a 7 by 7 kernel, padding 3 and stride 2.
- Update a kernel's weights by one gradient descent step, and send the gradient back through max pooling. This is asked less often.
- Trace the receptive field through a stack of layers, with and without pooling.
- Find the effective size and the output size of a dilated convolution.

The lecturer said that the details of LeNet and AlexNet are not needed beyond an overview, but asked the class to know roughly how many layers and parameters each well-known network has: LeNet, AlexNet, VGG, ResNet-50 and ResNet-152.

No mid-sem paper has asked about CNNs, but every one of the 7 end-sem papers from 2022 to March 2026 did, with a question of 5 to 20 marks in papers marked out of 30 to 120. Their questions show how a CNN numerical tends to be set:

- A table to fill for a network written as layer codes, such as INPUT 128 × 128 × 3, CONV-9-32, POOL-2, FC-64: the output size, the weights and the biases of every row, one mark a row. Give weights and biases separately when the table asks for both.
- A network given as PyTorch or Keras code, such as `Conv2d(1, 5, 3, 1, 1)` (input channels, filters, kernel, stride, padding): the size after each layer, the counts, and the input size that the first `Linear` layer needs. One paper's code had that size wrong on purpose.
- A design change: an extra input channel, a fully connected end replaced by global average pooling or a 1 by 1 convolution, a pre-trained network's last layer replaced for a new task. Say which counts change and by how much.
- A short reason: what pooling gives, max against average, why a CNN suits images, why ReLU is preferred.

Where to learn it: [Convolution by hand: a kernel, its feature map, and why it needs so few weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) and [How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/), then week 8: [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), [Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/), [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/), [The receptive field: how much of the image one value sees](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/), [Dilated convolution: a wider view for the same weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/), [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) and [How a CNN learns its kernels: backpropagation through convolution and pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/). The problems shared in class are worked in the week 8 pages, each in the page whose idea it tests. The well-known networks, with their sizes, are in [Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).

**Practice.**

1. Convolve the 4 by 4 input $X$ below with the 3 by 3 filter $F$, at stride 1 with no padding and a bias of 0. Apply ReLU to the feature map, then pool it with one 2 by 2 window, once by max and once by average.

$$
X = \begin{bmatrix} 2 & 0 & 1 & 3 \\ 1 & 3 & 0 & 1 \\ 0 & 2 & 2 & 0 \\ 1 & 1 & 0 & 2 \end{bmatrix}
$$

$$
F = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ -1 & -1 & -1 \end{bmatrix}
$$

2. A network takes a 64 by 64 colour image, with 3 channels, through these layers in order:
   - conv1: 12 filters of 5 by 5, stride 1, padding 2
   - pool1: max pooling, 2 by 2, stride 2
   - conv2: 24 filters of 3 by 3, stride 1, no padding
   - pool2: max pooling, 2 by 2, stride 2
   - flatten, then a fully connected layer with 10 outputs

   Find the output size of every layer.
3. Count the parameters of every layer and the total. Which layer holds most of them?
4. Find the receptive field of one value after conv2, and after pool2.
5. A 5 by 5 kernel with dilation rate 2 runs over a 64 by 64 input at stride 1 with no padding. Find its effective size and its output size. What padding would keep the output at 64? Compare its weights with those of a plain kernel of the same effective size.
6. This PyTorch model takes a 32 by 32 grayscale image. Find the size after each layer, the number that replaces `?`, and the parameters of each layer with weights. `Conv2d(a, b, k)` has `a` input channels, `b` filters, a `k` by `k` kernel, stride 1 and no padding, and `MaxPool2d(2)` is 2 by 2 pooling at stride 2.

   ```text
   Conv2d(1, 6, 5)
   ReLU
   MaxPool2d(2)
   Conv2d(6, 16, 5)
   ReLU
   MaxPool2d(2)
   Flatten
   Linear(?, 10)
   ```

7. A network for 224 by 224 colour photos starts with 32 filters of 5 by 5. An infrared channel is added, so each image has 4 channels. How many parameters does the first layer have before and after, and by what percentage does it grow? Does any later layer change?

> **Answers.**
>
> 1. The output is $(4 - 3)/1 + 1 = 2$ values on a side. The filter adds the top row of each 3 by 3 patch and subtracts the bottom row. The four patches, top left, top right, bottom left and bottom right, give:
>
> $$
> \begin{aligned}
> (2 + 0 + 1) - (0 + 2 + 2) &= -1 \\
> (0 + 1 + 3) - (2 + 2 + 0) &= 0 \\
> (1 + 3 + 0) - (1 + 1 + 0) &= 2 \\
> (3 + 0 + 1) - (1 + 0 + 2) &= 1
> \end{aligned}
> $$
>
> ReLU turns the $-1$ into 0:
>
> $$
> \begin{bmatrix} -1 & 0 \\ 2 & 1 \end{bmatrix}
> \;\xrightarrow{\text{ReLU}}\;
> \begin{bmatrix} 0 & 0 \\ 2 & 1 \end{bmatrix}
> $$
>
> Max pooling gives 2, and average pooling gives $3/4 = 0.75$.
>
> 2. and 3. Each size comes from the output-size formula, and each count from the parameter rules:
>
> | Layer | Size | Parameters |
> | --- | --- | --- |
> | conv1 | 64 × 64 × 12 | 912 |
> | pool1 | 32 × 32 × 12 | 0 |
> | conv2 | 30 × 30 × 24 | 2,616 |
> | pool2 | 15 × 15 × 24 | 0 |
> | flatten | 5,400 | 0 |
> | fully connected | 10 | 54,010 |
>
> The sizes: conv1 gives $(64 + 4 - 5)/1 + 1 = 64$, pool1 gives $(64 - 2)/2 + 1 = 32$, conv2 gives $(32 - 3)/1 + 1 = 30$, pool2 gives $(30 - 2)/2 + 1 = 15$, and flatten gives $15 \times 15 \times 24 = 5{,}400$ values.
>
> The counts: conv1 has $(5 \times 5 \times 3 + 1) \times 12$, which is $76 \times 12 = 912$. conv2 has $(3 \times 3 \times 12 + 1) \times 24$, which is $109 \times 24 = 2{,}616$. The fully connected layer has $5{,}400 \times 10 + 10$, which is 54,010. The total is 57,538, and the fully connected layer holds about 94% of it. In a CNN that ends in fully connected layers, most of the parameters sit in that end.
>
> 4. Start from $RF_0 = 1$ and $J_0 = 1$. Only the two pooling layers have stride 2, so the jump after conv1, pool1, conv2 and pool2 is 1, 2, 2 and 4. Layer by layer, with $RF_1$ to $RF_4$ in that order:
>
> $$
> \begin{aligned}
> RF_1 &= 1 + (5 - 1) \times 1 = 5 \\
> RF_2 &= 5 + (2 - 1) \times 1 = 6 \\
> RF_3 &= 6 + (3 - 1) \times 2 = 10 \\
> RF_4 &= 10 + (2 - 1) \times 2 = 12
> \end{aligned}
> $$
>
> One value after conv2 sees a 10 by 10 patch of the image, and one after pool2 sees 12 by 12. conv2 added 4 pixels to the width, not 2, because pool1 had already doubled the jump.
>
> 5. $k_{eff} = 1 + 4 \times 2 = 9$, so the output is $(64 - 9)/1 + 1 = 56$. Same padding for an effective size of 9 is $p = (9 - 1)/2 = 4$. The dilated kernel sees a 9 by 9 patch with 25 weights per input channel, where a plain 9 by 9 kernel needs 81.
>
> 6. The sizes go 28 × 28 × 6 after the first convolution ($32 - 5 + 1$), 14 × 14 × 6 after pooling, 10 × 10 × 16 after the second convolution ($14 - 5 + 1$) and 5 × 5 × 16 after pooling. Flatten gives $5 \times 5 \times 16 = 400$ values, so `?` is 400. The first convolution has $(5 \times 5 \times 1 + 1) \times 6 = 156$ parameters, the second $(5 \times 5 \times 6 + 1) \times 16 = 2{,}416$, and the fully connected layer $400 \times 10 + 10 = 4{,}010$: 6,582 in all.
>
> 7. Before: $(5 \times 5 \times 3 + 1) \times 32 = 2{,}432$. After: $(5 \times 5 \times 4 + 1) \times 32 = 3{,}232$. That is 800 more, about 33%. No later layer changes: the second layer still sees 32 channels, one per filter of the first, whatever the image had.

## Likely

Three topics were asked in 4 of the 7 papers, but not in both 2025-26 papers.

### Computational graphs

Asked in 4 of 7 papers, usually 3 to 6 marks out of 30. None of them was a 2025-26 paper.

A computational graph breaks a function into small operations, one per node. Going forward, each node's value is worked out from its inputs. Going back, the output starts with gradient 1, and each node's gradient is the gradient arriving from above times the node's local derivative: the chain rule, one node at a time. Backpropagation in a network is this same process.

The usual questions:

- Draw the graph of a function such as a ReLU of a weighted sum, or the sigmoid, and write the value and the gradient at each node.
- Once, the same for a function of a matrix and a vector.

Where to learn it: [One neuron trained by hand: the forward pass, the chain rule and the update](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/), then [A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/) and [Backpropagation by hand: errors, gradients and one update](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/), which draw each pass as a computational graph.

**Practice.** Take $f(x, y, z) = \left(\max(0,\ xy + z)\right)^2$ at $x = 2$, $y = -1$, $z = 5$.

1. Break $f$ into the nodes $q = xy$, $r = q + z$, $s = \max(0, r)$ and $f = s^2$. Find each value going forward.
2. Find $\partial f/\partial x$, $\partial f/\partial y$ and $\partial f/\partial z$ going back.
3. Repeat at $z = 1$. What does the ReLU node do to the gradients?

> **Answers.**
>
> 1. $q = -2$, $r = 3$, $s = 3$, $f = 9$.
> 2. $\partial f/\partial s = 2s = 6$. The ReLU node passes it on unchanged because $r > 0$, so $\partial f/\partial r = 6$. The plus node passes it to both inputs: $\partial f/\partial q = 6$ and $\partial f/\partial z = 6$. The multiply node gives each input the other input's value times 6: $\partial f/\partial x = 6y = -6$ and $\partial f/\partial y = 6x = 12$.
> 3. Now $r = -1$, so $s = 0$ and $f = 0$. The ReLU's local derivative is 0 for $r < 0$, so all three gradients are 0: no learning signal flows back through a unit that is off.

### Output activation and loss for a task

Asked in 4 of 7 papers, usually 3 to 6 marks out of 30 in the older papers, and 4 out of 100 in December 2025.

The output layer and the loss go together:

| Task | Output layer | Loss |
| --- | --- | --- |
| Two classes | 1 unit, sigmoid | Binary cross-entropy |
| $K$ classes, labels one-hot | $K$ units, softmax | Categorical cross-entropy |
| $K$ classes, labels as integers | $K$ units, softmax | Sparse categorical cross-entropy |
| A number | 1 unit, no activation | Mean squared error |

The usual questions:

- The output layer and loss for a described task.
- Categorical against sparse categorical cross-entropy.
- Whether a shallow or a deep network suits a task.
- The output layer, loss and hidden activations as part of designing a whole network.

Where to learn it: [Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/), with the losses in [Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) and [Categorical cross-entropy: the loss for K classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/). Shallow against deep is in [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

**Practice.** Give the output layer and the loss for each task.

1. Is a card payment fraudulent?
2. Which of 12 bird species is in a photo, with labels stored as the integers 0 to 11?
3. The same task, with labels stored as one-hot vectors.
4. Tomorrow's peak electricity demand, in megawatts.
5. A table of 400 customers with 6 numeric columns: a shallow or a deep network?

> **Answers.**
>
> 1. One sigmoid unit, binary cross-entropy.
> 2. 12 softmax units, sparse categorical cross-entropy.
> 3. 12 softmax units, categorical cross-entropy. The network is the same; only the label format differs.
> 4. One unit with no activation, mean squared error. A sigmoid would limit the output to between 0 and 1.
> 5. Shallow. With 6 features and 400 rows a deep network has far more parameters than the data can support and would overfit. Depth pays off with large datasets of raw inputs, such as images, audio or text, where the layers can build their own features.

### Optimizers and gradient descent variants

Asked in 4 of 7 papers, usually 1 to 5 marks out of 30 in the older papers, and 4 out of 100 in December 2025.

Batch gradient descent uses all $N$ rows for each update, stochastic gradient descent (SGD) uses one row, and mini-batch gradient descent uses a small batch, such as 32 to 256 rows. Momentum keeps a running velocity, a weighted sum of past steps, so the weights speed up along a direction where the gradients agree. RMSprop gives each weight its own step size, smaller where its recent gradients were large. Adam combines the two. A learning-rate schedule lowers $\eta$ as training goes on.

The usual questions:

- Compare batch, stochastic and mini-batch gradient descent.
- What momentum does; why Adam or RMSprop; one learning-rate schedule.
- Why weights need careful initialisation.
- Name the optimizer from the shape of its path on a contour plot.

Where to learn it: [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/), and [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) for learning-rate schedules and initialisation. Momentum, RMSprop and Adam were only named this year, so know what each does in a sentence or two.

**Practice.**

1. A training set has 60,000 rows. How many weight updates does one epoch make with batch gradient descent, with SGD, and with mini-batches of 100?
2. Momentum updates $v \leftarrow \beta v - \eta g$ and then $w \leftarrow w + v$, with $\beta = 0.9$ and $\eta = 0.1$. Start at $w = 1$, $v = 0$. The gradient $g$ is 2 at each of the first two steps. Find $w$ after each step, and compare with plain gradient descent.
3. $\eta$ is 0.1 for epochs 1 to 10 and halves at the start of epochs 11, 21, 31 and so on. What is $\eta$ in epoch 25?
4. Why should the weights of a network with hidden layers not all start at 0?

> **Answers.**
>
> 1. 1, 60,000 and 600.
> 2. Step 1: $v = -0.2$, $w = 0.8$. Step 2: $v = 0.9(-0.2) - 0.1(2)$, which is $-0.38$, and $w = 0.42$. Plain gradient descent gives 0.8 and then 0.6. Momentum moves further because the two gradients point the same way. The other common form, $v \leftarrow \beta v + g$ and $w \leftarrow w - \eta v$, gives the same numbers here.
> 3. 0.025: it halves twice, at epochs 11 and 21.
> 4. Every unit in a hidden layer would compute the same output and receive the same gradient, so the units stay identical for ever and the layer acts as one unit. Small random starting weights, such as Xavier or He initialisation, make the units differ. A model with no hidden layer, such as the softmax code above, can start from zeros.

## Answer-key traps

These come from keys that circulate for the past papers. Each one changes an answer.

- **XOR of $n$ inputs with one hidden layer** needs $2^{n-1}$ hidden units, one for each input pattern with an odd number of 1s. One key gives $2^n$, which is 64 for 6 inputs where the answer is 32.
- **Deep XOR networks** are counted in two ways. Building each 2-input XOR from 3 perceptrons gives $3(n - 1)$ perceptrons in $2\lceil \log_2 n \rceil$ layers. Another key merges a unit into the next layer and gets one fewer (5 for XNOR of 3 inputs, against 6). Both networks work; draw the one you count.
- **The MSE convention.** With $J = \frac{1}{2N}\sum(\hat{y} - y)^2$ the gradient is $\frac{1}{N}X^\top(\hat{y} - y)$, which is what the December 2025 key uses. With $J = \frac{1}{N}\sum$ the gradient doubles. Write down which one you use.
- **The weight-matrix convention.** $W^\top x$ and $Wx$ give different numbers in a forward pass. One key uses $W^\top x$, which matches code like `Z1 = X @ W1`, where `W1` has one row per input. Say which one you use.
- **The softmax gradient.** For softmax with categorical cross-entropy, $\partial L/\partial z_k = \hat{y}_k - y_k$. One key keeps only one term of the softmax derivative and ends with a different formula.
- **Stationary points.** Where the gradient is 0, check the Hessian (the matrix of second derivatives) before calling the point a minimum. One older question's only stationary point is a saddle point (a minimum along one direction and a maximum along another), so its error has no minimum.
- **High training loss on few samples** means the model is too simple (underfitting). More data does not lower the training loss, though one key says it does.
- **Samples per parameter.** One key uses a rough guide of 5 to 10 training samples per parameter; another calls 15,910 parameters reasonable for 10,000 samples. Give the ratio and the overfitting risk whatever size you choose.
- **A printed number that does not match.** One question prints a probability that its own weights do not give. Use the number the question gives, and note the mismatch if there is time.

## Occasional

These were asked in 2 or 3 of the 7 papers. No practice questions here; read them once, and practise them if time is left.

| Topic | Papers | The usual question |
| --- | --- | --- |
| Forward pass and backpropagation by hand | 3 of 7 | Push one input through a 2-2-1 or 2-2-2 network with ReLU and sigmoid, find the loss, and update one weight by the chain rule or with momentum. It is the hand calculation of the network question in the new pattern, so practise it with the must-practise topics |
| Error surfaces and learning-rate limits | 3 of 7 | Set the gradient to 0 to find a stationary point, use the Hessian to say whether it is a minimum, a maximum or a saddle, and find the best and the largest learning rate. Not asked since 2023 |
| Reading Keras code | 3 of 7 | Describe a `Sequential` model: its layers, activations, optimizer line and `EarlyStopping` callback. Not asked since the papers moved to NumPy |
| Deriving the loss gradient | 2 of 7 | Show that the gradient of the loss with respect to $z$ is $\hat{y} - y$ for a sigmoid with binary cross-entropy, or for softmax with categorical cross-entropy. Only asked in 2023, but every code question uses the result |

## A practice order

1. The perceptron: the epoch table above, one more epoch with bipolar inputs, weights for a gate from one inequality per row, and the argument that no line separates XOR.
2. MLPs: XOR and XNOR counts for $n$ from 3 to 7, with one hidden layer and deep; one network from a truth table; one network for a region.
3. Gradient descent and linear regression: three steps on a one-variable function at a small and a large $\eta$; one batch step with the cost before and after; say which MSE convention you used.
4. Logistic regression and metrics: one update step, two thresholds, and one binary and one 3-class confusion matrix.
5. Softmax: logits to probabilities to loss, once with 3 classes and once with 5.
6. The network question: a forward pass through a 2-2-1 network with ReLU and sigmoid, the BCE loss, one weight update by the chain rule, a parameter count, and ReLU against sigmoid.
7. CNN numericals, in the lecturer's order: output sizes and parameter counts through the practice network above, the three first-layer traces (LeNet-5, AlexNet, ResNet), one gradient step on a kernel, then the receptive field. Then the problems shared in class, worked in the week 8 pages.
8. NumPy code: write the five training loops from memory and check every line's shape. Then do the debugging practice above, and for each line of your own loops ask what a wrong sign, axis or missing term would do.
9. Concepts and cases: overfitting and its fixes, the optimizers, the output layer and loss for a task, and two or three deployment cases with a calculation.
10. If time is left: a computational graph, an error surface with the Hessian, the BCE gradient derivation, and reading a Keras model.
11. In the last two days, sit the two 2025-26 papers in 2 hours each, and check every answer by working it out, not from the key.
