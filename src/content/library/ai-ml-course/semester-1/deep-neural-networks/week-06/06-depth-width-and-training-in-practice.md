---
title: "Depth, width and designing a network that trains well"
date: 2026-12-06
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How to choose the shape, starting weights, and training settings of a deep network, and how to tell from the loss curves whether it is working."
---

The [2-3-2-1 network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) from earlier this week had its shape given: 2 inputs, hidden layers of 3 and 2, one output. A new problem comes with no shape. Someone has to choose how many hidden layers, how many neurons in each, the output layer and loss, the starting weights, and the training settings. Then they watch training to see if it works.

Few of these choices have a formula. What helps: some rules of thumb, a few limits that can be worked out, and the shape of two loss curves.

## Depth and width

A quick reminder: the **depth** of a network is the number of layers that compute, meaning the [hidden layers plus the output layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/). The input layer is not counted because it only holds the raw values. In speech, people often count only the hidden layers, which is one less. A network is called **deep** when it has more than one hidden layer. One hidden layer makes it shallow. The **width** of a layer is how many neurons it has.

```figure
dw
Three networks drawn to one scale, all with 2 inputs and 1 output: shallow (one hidden layer of 3, 13 parameters), deep (three hidden layers of 3, 37 parameters), and wide (one hidden layer of 8, 33 parameters).
```

The shallow network has depth 2 (one hidden layer plus the output). The deep one has depth 4. The wide one also has depth 2, so it is shallow, but with 33 parameters it is close to the deep network's 37. Parameters are the weights and biases that training sets; growing a network in either direction adds more of them.

The range of functions a network can fit is called its **capacity**. Both depth and width add to it, but in different ways. Width sets how many features a layer computes side by side, at the same level. Depth lets each layer compute its features from those of the layer before, so later layers can hold more complex ones.

| Deeper | Wider |
|---|---|
| **Learns:** features step by step: edges, shapes, objects | **Learns:** more features at one level |
| **Strength:** often fewer parameters, often generalises better | **Strength:** high capacity |
| **Risk:** vanishing or exploding gradients, harder to train | **Risk:** overfitting, many parameters, needs more data |

The gradient risks come from passing the error back through many layers, as covered in [the previous post on activation functions and the vanishing gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/). The word "often" in the table reflects what is seen in practice on data such as images, not a law that holds for every data set.

## What depth buys: features built on features

Consider a network shown photos, whose job is to say whether there is a dog in each one.

```figure
levels
Four layers of a network, from low-level features up: layer 1 finds edges, corners and colour patches; layer 2 combines those into textures and simple shapes; layer 3 combines shapes into parts like an eye, ear and tail; layer 4 combines parts into the whole dog.
```

Layer 1 has only pixels to combine, so it can find small local patterns: edges at different angles, corners, patches of colour. These are **low-level features**. Layer 2 combines those into textures and simple shapes: **mid-level features**. Layer 3 combines shapes into parts (an eye, an ear, a tail), still mid-level. Layer 4 combines parts into the whole dog: a **high-level feature**.

This layering is called a **hierarchical representation**. It is the same idea as the [faces example from week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/#fig-features), where simple features built up to complex ones layer by layer. This is a simplified picture: real layers are not this tidy. Nobody assigns the levels; training finds them. But the principle holds, and it comes with a bonus: a feature found once serves everything after it. One "eye" detector can help recognise a dog, a cat, and a face.

## A network too big for its data overfits

A very wide first layer can learn so many small details of the training pictures that it nearly stores them. Then it fails on a new picture that differs even a little. A deep network on a simple data set does the same: it has room to memorise individual rows instead of finding the pattern. This is [overfitting, the memorising child](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/).

There is a cost, too. Every added layer brings parameters, and each parameter needs a gradient from [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) and an update at every step.

Take a network for MNIST, a set of $28 \times 28$ pictures of handwritten digits. The shape $[784, 256, 128, 10]$ has 235,146 parameters ([counted as before](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/)). Add one more hidden layer of 256 after the first, and that layer alone brings $256 \times 256 + 256 = 65{,}792$ more, for a total of 300,938.

So: a network's size should follow from how complex the data is and how much of it there is, not from habit. The rough limits worked out below help with a first guess.

## One hidden layer is enough, in principle

The **universal approximation theorem** (Cybenko, 1989; Hornik and others, 1989) says: a feedforward network with one hidden layer can approximate any continuous function as closely as wanted. The conditions, all of which are needed:

- Enough neurons in the hidden layer.
- A suitable activation function, such as the sigmoid. With no activation the theorem fails, because the layers collapse into one linear function.
- The function to be approximated is continuous: its curve has no jumps.
- The inputs lie in a bounded range, ends included (for example, 0 to 1).

To see why this is believable, think about a single input $x$.

```figure
uat
Three panels showing how sigmoid neurons can approximate a target curve. Top: one neuron with a large weight produces one sharp step. Middle: 4 neurons produce a coarse staircase that roughly follows a dashed target curve. Bottom: 20 neurons follow the target closely.
```

A sigmoid neuron with a large weight turns from 0 to 1 almost at once, like a step. The step sits where $wx + b = 0$, that is, at $x = -b/w$ (with $w$ not zero). How high the step reaches is set by the weight from this neuron to the output. The output neuron has no activation, so it simply adds the steps, plus its own bias. With 4 hidden neurons you get a coarse staircase. With 20 the staircase follows the dashed target curve closely. More neurons mean smaller steps and a closer fit.

The catch: the theorem says that enough neurons exist, but not how many, and not that training will find their weights.

How many can be a problem. In the step picture, suppose 10 steps for one input (a round number, between the figure's 4 and 20). Every combination of two inputs at that spacing is about $10 \times 10 = 100$ patches. With $d$ inputs, it is roughly $10^d$. This is only a rough picture of this one construction, not a proof that every function needs that many. But for some functions one hidden layer does need exponentially many neurons, while a deep network can get by with few, because each layer reuses the features of the one before.

In practice, deep networks often reach the same accuracy with far fewer parameters, and often generalise better. This comes from practice and from later theoretical results. The theorem itself says nothing about deep networks; it is only about one hidden layer.

## The five decisions, and the output layer

When you design a network, there are five decisions:

1. How many layers: depth.
2. How many neurons in each hidden layer: widths $n_1, n_2, \dots$
3. Which activation function in each layer.
4. The output layer: follows from the task.
5. How to keep from overfitting: regularization.

None of these has a universal answer. It depends on the problem, the data, and the computing power available. The output layer is the one with a fixed rule:

| Task | Output layer | Loss |
|---|---|---|
| Regression | one neuron per value, identity (none) | MSE |
| Two classes | 1 neuron, sigmoid | [BCE](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) |
| $C$ classes, one correct | $C$ neurons, [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) | [CCE](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) |

MSE is mean squared error. For $C$ classes where exactly one is correct, use softmax, not a sigmoid on each neuron. Separate sigmoids answer $C$ separate yes-or-no questions, which is right for [multi-label tasks](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/) where several labels can be true at once. Softmax makes the outputs add up to 1, giving one probability per class, which is right when exactly one class is correct.

For hidden layers, [ReLU is the usual default](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/).

For depth and width: start simple. Two or three hidden layers, 10 to 100 neurons each. Go bigger only if it underfits. More data can support a bigger network; less data means keeping it small. This is a starting point, not a law.

### Three common shapes

```figure
shapes
Three shapes of hidden layers, drawn as bars whose heights show each layer's width. Funnel: narrows layer by layer. Constant width: all bars the same. Hourglass: wide, narrow in the middle, wide again.
```

A **funnel** narrows layer by layer, with $n_1 > n_2 > \dots$, squeezing the input into fewer and fewer features. A **constant width** network gives every hidden layer the same size. An **hourglass** narrows and then widens again. The narrow middle holds only a few numbers, so whatever passes through it is a compressed description of the input. If the middle is too narrow, it loses what the task needs.

## Sizing a network to its data

Two rules of thumb give a first guess at how large a network should be.

The depth rule:

$$
\begin{aligned}
D &\le \log_2\!\left(
  \frac{N}{d \times C}
\right) + 1
\end{aligned}
$$

The parameter rule:

$$
P \le \frac{N}{5}
$$

Here $N$ is the number of training examples, $d$ is the number of features, $C$ is the number of classes, $P$ is the total number of parameters, and $D$ is the depth (layers with weights: hidden plus output). So $D = 2$ means one hidden layer. $D$ is a whole number, so round the limit down. $\log_2$ is the power 2 must be raised to: $\log_2 8 = 3$.

A note on the letter $d$: in this section it means the number of features. Later in this post, $d_o$ is the error term of the output neuron. The subscript always names the neuron.

The depth rule says: allow one more layer each time the examples per feature and class double. The parameter rule says: have at least five training examples per parameter. Both are rough guides, not laws, and they come with no proof. Example 3 below shows where they stop working.

A network can be written as a list of widths, input first: $[20, 40, 3]$ means 20 inputs, one hidden layer of 40, and 3 outputs. To [count the parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/): for each layer, the number of inputs to it times its number of neurons gives the weights, plus one bias per neuron.

### Example 1: a small table

Customer data with $d = 20$ features, $N = 800$ rows, and $C = 3$ customer segments.

$$
\begin{aligned}
D &\le \log_2(800 / 60) + 1 \\
  &= \log_2(13.33) + 1 \\
  &= 3.74 + 1 = 4.74 \\
P &\le 800 / 5 = 160
\end{aligned}
$$

So $D \le 4$: at most three hidden layers. At most 160 parameters. With little data, start with one hidden layer. First try $[20, 40, 3]$:

$$
\begin{aligned}
&20 \times 40 + 40 \\
&\quad + 40 \times 3 + 3 = 963
\end{aligned}
$$

That is six times the limit. The depth is allowed, but the parameter count is not. The hidden layer needs to be narrowed until the network fits.

```figure
budget
Parameter counts of four candidate networks as bars, with the limit of 160 marked. The networks [20, 40, 3] (963 parameters), [20, 20, 3] (483) and [20, 10, 3] (243) all exceed the limit. Only [20, 6, 3] (147 parameters) fits.
```

The network $[20, 6, 3]$ gives $120 + 6 + 18 + 3 = 147$ parameters. The widest single hidden layer that fits is 6, because $[20, 7, 3]$ has 171.

There is a quicker way. With $h$ hidden neurons the total is $20h + h + 3h + 3 = 24h + 3$. Setting $24h + 3 \le 160$ gives $h \le 6.54$, so $h = 6$.

At 147 parameters for 800 rows, the network is near the limit. Train it with [regularization](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/).

### Example 2: small images

Handwritten digits, $28 \times 28$ pixels, so $d = 784$. The set has $N = 5{,}000$ images and $C = 10$ classes.

$$
\begin{aligned}
D &\le \log_2(5000 / 7840) + 1 \\
  &= \log_2(0.638) + 1 \\
  &= -0.65 + 1 = 0.35 \\
P &\le 5000 / 5 = 1{,}000
\end{aligned}
$$

The depth rule gives less than one layer with weights: it allows no network at all. Even the output layer alone, $[784, 10]$, has 7,850 parameters.

| Network | Parameter count |
|---|---|
| $[784, 2352, 784, 10]$ | 3,698,922 |
| $[784, 128, 64, 10]$ | 109,386 |
| $[784, 64, 32, 10]$ | 52,650 |
| $[784, 32, 10]$ | 25,450 |
| $[784, 16, 10]$ | 12,730 |
| $[784, 10]$, no hidden layer | 7,850 |

Every one is over 1,000. No useful network meets the parameter limit. (A hidden layer of one neuron fits: $[784, 1, 10]$ has 805 parameters, but it squeezes the whole picture into a single number.)

The way out is a modest network, such as $[784, 32, 10]$, with strong regularization like dropout and weight decay. A better answer for images comes later in the course: [networks that share their weights across the picture](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/).

### Example 3: a large text set

Documents, each described by $d = 1{,}000$ word scores. $N = 50{,}000$ training examples and $C = 5$ sentiment classes.

$$
\begin{aligned}
D &\le \log_2(50000 / 5000) + 1 \\
  &= \log_2(10) + 1 \\
  &= 3.32 + 1 = 4.32 \\
P &\le 50000 / 5 = 10{,}000
\end{aligned}
$$

So $D \le 4$: at most three hidden layers. At most 10,000 parameters.

A first try with four layers, $[1000, 5000, 2000, 1000, 5]$, gives 17,013,005 parameters. A more reasonable shape, $[1000, 512, 256, 128, 5]$, gives 677,381, still 68 times the limit and about 13.5 parameters per training example.

Keeping strictly to the limit: one hidden layer of at most 9 neurons. $[1000, 9, 5]$ has 9,059 parameters and $[1000, 10, 5]$ has 10,065.

The usual choice all the same is something like $[1000, 512, 256, 128, 5]$, with batch normalization and dropout. Why can it work? Networks in use often have more parameters than training examples, and still generalise when they are regularized and [stopped early](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). They can, not must: you check it.

So the parameter rule is a cautious first guess. The real test is the validation loss, which is the subject of a later section.

## Starting weights: random, never all zero

Before the first forward pass, every weight needs a value. The rule is: small random weights. Biases may start at 0.

Starting all weights at zero works for [one linear neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/), but it fails with hidden layers. To see why, take the [2-3-2-1 network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) and start every weight and bias at 0.

The set-up: every neuron uses the sigmoid. Input $(0.5, 0.8)$, target $0.9$, learning rate $\eta = 0.5$, loss $\tfrac{1}{2}(o - t)^2$. Names as before: layer A is layer $[1]$ with neurons $a_1, a_2, a_3$. Layer B is layer $[2]$ with $b_1, b_2$. The output is $o$ in layer $[3]$. $W^{[l]}_{kj}$ is the weight into neuron $k$ of layer $l$, from neuron $j$ of the layer before. The error term of a neuron tells how much the loss changes when that neuron's weighted sum $z$ changes: $d_o$ for the output, $d_{b_1}$ for $b_1$, and so on. Training uses the [three rules of backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

Before reading on, try to predict: which of the 20 parameters change after step 1?

**Step 1, forward pass.** Every weighted sum is $z = 0$, so every neuron outputs $\sigma(0) = 0.5$, including $o$.

**Step 1, backward pass.** Rule 1 gives the output error term (output minus target, times the sigmoid slope):

$$
\begin{aligned}
d_o &= (0.5 - 0.9)
       \times 0.5 \times 0.5 \\
    &= -0.1
\end{aligned}
$$

Rule 2 says a hidden error term is a sum over outgoing weights times the next layer's error terms, multiplied by the neuron's own slope. All those weights are 0, so every hidden error term is 0.

Rule 3 says each gradient is the error term times the output coming in. For the two output weights, the gradient is $-0.1 \times 0.5 = -0.05$. The update:

$$
\begin{aligned}
W^{[3]}_{11} = W^{[3]}_{12}
  &= 0 - 0.5 \times (-0.05) \\
  &= 0.025
\end{aligned}
$$

The output bias becomes $0 - 0.5 \times (-0.1) = 0.05$. The other 17 parameters stay at 0.

```figure
zeros
The 2-3-2-1 network started with every weight and bias at 0. After step 1 only the two output weights have moved, both to 0.025. After step 2 the layer B weights have also moved, all to 0.000149, and the output weights to 0.0488. After 1,000 steps the output is 0.9000, but neurons of each hidden layer are still copies of one another.
```

**Step 2.** The output weights are no longer 0, so the error reaches layer B. The output is $o = 0.518741$ and $d_o = -0.095181$. The sigmoid slope at an output of 0.5 is 0.25. So each B neuron's error term is:

$$
\begin{aligned}
d_{b_1} = d_{b_2}
  &= -0.095181 \times 0.025 \\
  &\quad \times 0.25 \\
  &= -0.000595
\end{aligned}
$$

All six weights into layer B get the same gradient, $-0.000595 \times 0.5$, and move to 0.000149. The two output weights both move to 0.0488.

**Step 3.** Layer A starts to move, but only by a few hundred-millionths. And all three neurons $a_1, a_2, a_3$ get the same changes as one another. (Within one neuron the weight from $x_1$ and the one from $x_2$ do differ, because the inputs differ.)

**After 1,000 steps.** The output is $o = 0.9000$ and the loss is near 0. But $a_1, a_2, a_3$ all output 0.5009, and $b_1, b_2$ both output 0.5532. The 2-3-2-1 network can do no more than a 2-1-1-1 network. It fits this one example, but a pattern that needs different neurons within a layer is out of reach.

Why does no step ever separate them? Neurons of a layer start with the same weights and bias. They see the same inputs, so they produce the same output. They have the same outgoing weights, so they get the same error term. The same error term and same inputs give the same update. So they are equal again for the next step, and the cycle repeats for ever.

The condition is that, in every layer, all the weights are equal to one another, and so are all the biases. Zero is the common case, but setting every weight to 0.1 fails the same way.

With ReLU or tanh hidden layers, a zero start is worse. Both give a hidden output of 0 when $z = 0$, so all weights stay at 0 and only the output bias ever learns.

Random starting weights solve the problem: neurons of a layer differ from the first step, get different gradients, and can learn different features. This is called **symmetry breaking**.

Biases can start at 0 because the random weights already break the tie.

How wide the random values should spread depends on the layer's size. The aim is that signals neither shrink nor grow from layer to layer.

- **Xavier** (or Glorot) initialisation: for sigmoid and tanh layers. The spread comes from the number of inputs and outputs of the layer.
- **He** initialisation: for ReLU layers. The spread comes from the number of inputs to each neuron.

Both are named here only; the full formulas come later in the subject.

## Regularization, named

**Regularization** is any change to training that keeps a network from fitting its training rows too closely. The methods used with networks include [weight decay](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) (the ridge penalty applied to the weights), dropout, [early stopping](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/), and batch normalization (mainly for faster, steadier training, with a mild regularizing effect). Each was introduced in [one line earlier](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/). They are covered in full later in the subject. Early stopping is used below.

## The settings to tune

| Setting | Where to start | What it trades |
|---|---|---|
| Learning rate $\eta$ | 0.001, 0.01, 0.1 | too large: loss jumps or NaN; too small: crawls |
| Batch size $m$ | 32, 64, 128, 256 | larger: faster epochs, may generalise worse; smaller: slower, often generalises better |
| Epochs | 50 to 200 | too few underfits; too many overfits |

NaN stands for "not a number": what a computer gives for a result it cannot work out.

The optimiser Adam (named below) usually starts with a learning rate of 0.001. Batch size can go as large as the GPU's memory allows. The epoch range of 50 to 200 is for a moderate data set; you stop on the validation loss.

[One-layer classifiers](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/#settings-and-a-checklist-for-classifiers) started with higher rates and fewer epochs. Deep networks start lower and train longer. For the learning rate, [try values a power of ten apart and watch the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/). For [batch sizes](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/), smaller batches are slower but often generalise better.

A **learning-rate schedule** starts with a large rate for fast progress while the network is far from a minimum, then lowers it so the last steps do not overshoot. For example: halve it every 50 epochs.

An **adaptive learning rate** goes further. Methods such as AdaGrad, RMSProp, and Adam give every parameter its own step size, computed from that parameter's own past gradients. A parameter with large past gradients takes smaller steps; one with small past gradients takes larger steps. This is per parameter, not one rate per layer. These are covered in full later in the subject.

## Preparing the features

- **Scale:** standardise (the usual choice) or min-max. Learn the numbers (the mean and spread, or the min and max) on the training rows only. Apply the same numbers to validation and test rows. ([Feature scaling.](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/))
- **Missing values:** fill with the mean, median, or mode. Or the previous value, for rows in time order. Or add a 0/1 column that marks where a value was missing. ([Missing values.](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/))
- **Categories:** one-hot when they have no order. Ordinal numbers when they do. Class labels of the target are often stored as integers, which is label encoding. ([Encoding categories.](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/))

Why scaling helps a network: a rounder loss bowl, and no large inputs to push a sigmoid or tanh neuron [onto its flat ends](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/#settings-and-a-checklist-for-classifiers) where the gradient almost vanishes.

## Watching training, and stopping early

During training, track four things:

- **Training loss:** should fall steadily.
- **Validation loss:** should fall, then level off or rise.
- **Accuracy on both sets**, for a classifier.
- **Size of the gradients:** shows vanishing or exploding early.

```figure
curves
Made-up curves of loss against epoch, for a planned 200 epochs. The training loss falls the whole way. The validation loss falls to its lowest point at epoch 100, then rises. The region after epoch 100 is marked as overfitting.
```

Can training too long overfit a deep network? Yes, and the rising validation curve is how it shows. From epoch 100 onward the network is fitting noise in its training rows, not learning the pattern. The validation loss says when to stop. It is lowest at epoch 100, so keep the weights of epoch 100. This is [early stopping](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

The validation loss is noisy: one bad epoch proves nothing. The usual rule is to wait a set number of epochs with no new lowest value, such as 3 or 4, then stop. That number is called the **patience**. So the stop comes a little after the best epoch. If the best is at epoch 100 and patience is 4, and nothing lower appears in epochs 101 through 104, training ends after epoch 104 and goes back to the weights of epoch 100.

Here is a sketch in code. The functions `train_one_epoch`, `validation_loss`, `copy_weights` and `restore_weights` stand for your own.

```python
patience = 4                          # epochs to wait for a new lowest value
best, wait = float("inf"), 0
for epoch in range(200):
    train_one_epoch(model)
    v = validation_loss(model)
    if v < best:                      # a new lowest validation loss
        best, wait = v, 0
        saved = copy_weights(model)   # keep the best weights so far
    else:
        wait += 1
        if wait == patience:
            break
restore_weights(model, saved)
```

The function `copy_weights` must make a real copy: a reference would change as training goes on. The call to `restore_weights` runs either way, also when all 200 epochs are used.

This relies on [three separate sets of rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): a training set that learns the weights, a validation set that decides when to stop and which settings to use, and a test set that is scored once at the very end. If 100 rows are split into 80 training and 20 test with no validation set, stopping on the test rows picks the epoch that happens to suit them, so their score is no longer a fair estimate.

## Diagnosing training

What the loss and gradients do usually points at the cause.

| What you see | Likely cause, and what to do |
|---|---|
| Loss NaN or infinite | **overflow:** lower $\eta$, check gradients, scale inputs |
| Loss does not fall | **$\eta$ too small, or a bug:** raise $\eta$, check gradient code |
| Loss jumps up and down | **$\eta$ too large:** lower $\eta$, a schedule, mini-batches instead of single examples |
| Training loss down, validation up | **overfitting:** regularization, dropout, more data |
| Both losses stay high | **underfitting:** wider or deeper, train longer |
| Loss falls very slowly | **poor starting weights or features:** Xavier or He, scale features |
| Gradients near 0 in early layers | **vanishing gradients:** ReLU, better start, batch normalization |
| Gradients huge | **exploding gradients:** [clipping](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/), lower $\eta$ |

Underfitting is not cured by more data. The network is too small or has not trained long enough, so it needs more capacity or more epochs.

Gradient clipping caps the length of the gradient at a set limit before each update ([covered in the previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)).

How NaN comes about: overflow gives infinity. Then a step such as infinity minus infinity gives NaN. NaN spreads to every value computed from it. A calculation that breaks down like this is called **numerically unstable**.

An [earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/) had a shorter debugging table, for one neuron. New here, needing hidden layers, are vanishing and exploding gradients, and overfitting by a large network.

### A checklist

**Before training:**

- Features [scaled](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/).
- Data split into [training, validation, and test](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).
- Output layer and loss match the task.
- Weights random, not all zero.

**During training:**

- Training loss falls.
- Validation loss tracked separately.
- Gradients neither vanish nor explode.
- No NaN or infinity.
- Training accuracy improves (for a classifier).

**Sanity checks:**

- Every weight matrix has the shape it should: [neurons of the layer by neurons of the layer before](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/).
- Forward pass tested alone, before backpropagation is added. Then gradients [checked by nudging](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).
- Train on a tiny batch, say 10 examples, until it overfits. ([One-layer version.](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/#settings-and-a-checklist-for-classifiers))

Why the last one works: a network with thousands of parameters can memorise 10 examples and push the loss almost to 0. If it cannot, something is broken in the loss, the gradients, the data, or the settings. Training on the full set would only hide the problem. Two conditions: regularization must be switched off for the check, and no two of the examples should have the same inputs with different labels.

## The whole method on one page

```figure
loop
Four boxes in a loop. Data: scaled batches of rows. Model: stacked layers with activations. Objective: the loss (MSE, BCE, or CCE). Learning: backpropagation followed by an SGD update. Arrows connect them clockwise, and the loop repeats until early stopping ends it.
```

This is the [loop from week 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#fig-loop) with two changes. The model is now a stack of [hidden layers with non-linear activations](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/), ReLU by default. The learning step now gets every gradient from one [backward pass](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), then applies the update. SGD stands for stochastic gradient descent.

Random starting weights, scaled inputs, and regularization each make it more likely that the loop ends at a network that generalises. There is no guarantee.

Habits for the code:

- Process a whole batch at once, with matrix operations, never a loop over examples. This lets a GPU do the work.
- Keep the forward pass, loss, and backward pass in separate functions, each tested alone.
- Use numerically stable forms, such as the [stable softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#computing-it-safely). Clip gradients that grow too large.
- Set the random seeds and save the settings of every run, so a result can be repeated.

Libraries like PyTorch, TensorFlow, and JAX do backpropagation automatically. Knowing what they compute makes failures possible to debug.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $N$ | "N": number of training examples |
| $d$ | "d": number of features |
| $C$ | "C": number of classes |
| $D$ | "capital D": depth, layers with weights (hidden and output) |
| $P$ | "P": number of parameters |
| $n_1, n_2$ | "n 1, n 2": widths of the hidden layers |
| $[20, 6, 3]$ | "20, 6, 3": a network as its layer widths, input first |
| $\log_2$ | "log base 2": the power 2 must be raised to |
| $W^{[3]}_{12}$ | "W 1 2 of layer 3": weight into neuron 1 of layer 3, from neuron 2 of the layer before |
| $d_o$, $d_{b_1}$ | "d of o", "d of b 1": error term of a neuron |
| $o$, $t$ | "o", "t": the output, the target |
| $\sigma$ | "sigma": the sigmoid |
| $\eta$ | "eta": learning rate |
| $m$ | "m": batch size |

## What to remember

- Depth is the number of layers that compute (hidden and output). Deep means more than one hidden layer. Width is the number of neurons in a layer.
- Depth builds features on features (edges, parts, objects). Width adds features at one level. Too much of either for the data risks overfitting.
- One hidden layer with enough neurons and a suitable activation can approximate any continuous function on a bounded range, but may need exponentially many neurons. Deep networks often need far fewer parameters.
- Output layer by the task: identity with MSE, sigmoid with BCE, softmax with CCE.
- Start with 2 or 3 hidden layers of 10 to 100 neurons. Two rules for a cautious first size:

$$
\begin{aligned}
D &\le \log_2\!\left(
  \frac{N}{d \times C}
\right) + 1
\end{aligned}
$$

and $P \le N/5$.

- Starting weights must be random, never all equal: equal ones keep the neurons of a layer identical for ever. Biases may be 0.
- Scale the features. Keep training, validation, and test separate. Stop when the validation loss has not improved for a set patience, and go back to the best weights.
- Both losses high: underfitting (bigger network or longer training). Training loss down, validation loss up: overfitting (regularize).

## Test yourself

1. What output layer (number of neurons, activation) and loss would you use for: (a) predicting tomorrow's highest temperature, (b) classifying an email as spam or not, (c) recognising which of 10 digits a handwritten mark is?

2. Training loss falls from 1.0 to 0.05 over 120 epochs. Validation loss falls to 0.30 at epoch 40, then rises steadily to 0.60. What is happening? Which epoch's weights would you keep? With patience 5, when does training stop?

3. In one sentence: why does starting every weight at 0 fail with hidden layers? Would setting every weight to 0.1 (biases 0) fix it?

4. Two-class task, $d = 10$ features, $N = 2{,}000$ training rows, one sigmoid output. Use $C = 2$ in the depth rule. What is the largest $D$? The parameter limit? The widest single hidden layer within it?

5. Underfitting or overfitting, and what would you change? (a) Training loss 0.02, validation loss 0.9. (b) Training loss 0.8, validation loss 0.85, both flat.

6. Network $[50, 64, 32, 1]$: what is the depth? Deep or shallow? Which of the three common shapes? How many parameters?

> **Answers.**
>
> 1. (a) One neuron, identity (no activation), MSE. (b) One neuron, sigmoid, BCE. (c) Ten neurons, softmax, CCE.
>
> 2. The network overfits from epoch 40 onward: it fits its training rows better and better but does worse on new ones. Keep the weights of epoch 40. Epochs 41 through 45 bring no new lowest validation loss, so with patience 5 training stops after epoch 45 and restores epoch 40.
>
> 3. Neurons of a layer compute the same output, get the same error term, and receive the same update, so they stay identical and the layer acts as one neuron. Setting every weight to 0.1 does not fix it: they are still all equal, so the same problem applies. The weights must be random.
>
> 4. $2000 / 20 = 100$. $\log_2(100) + 1 = 7.64$, so $D \le 7$. Parameter limit: $2000 / 5 = 400$. With $h$ hidden neurons: $10h + h + h + 1 = 12h + 1$. Setting $12h + 1 \le 400$ gives $h \le 33.25$, so 33. $[10, 33, 1]$: 397 parameters. $[10, 34, 1]$: 409.
>
> 5. (a) Overfitting: add regularization or dropout, get more data, stop earlier. (b) Underfitting (both losses are high for this task): go wider or deeper, train longer. More data would not help in case (b).
>
> 6. Depth 3: two hidden layers and the output. Deep, because there is more than one hidden layer. Funnel shape: the hidden layers narrow, $64 > 32$. Parameters: $50 \times 64 + 64 = 3{,}264$, then $64 \times 32 + 32 = 2{,}080$, then $32 \times 1 + 1 = 33$. Total: 5,377.

## Figures

```html figure=dw
<svg viewBox="0 0 300 160" role="img" aria-label="Three small networks side by side, each with 2 inputs and 1 output, drawn to one scale. Shallow: one hidden layer of 3 neurons, 13 parameters. Deep: three hidden layers of 3 neurons, so it is longer, 37 parameters. Wide: one hidden layer of 8 neurons, so it is taller, 33 parameters. Hidden neurons are highlighted.">
  <style>.dw-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .dw-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .dw-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <text class="fig-text" x="50" y="16" text-anchor="middle">shallow</text>
  <path class="dw-wire" d="M34.3 62.7 L45.7 59.3 M34.3 65.3 L45.7 68.7 M33.3 67 L46.7 79 M33.3 73 L46.7 61 M34.3 74.7 L45.7 71.3 M34.3 77.3 L45.7 80.7 M53.9 60.3 L66.1 67.7 M54.5 70 L65.5 70 M53.9 79.7 L66.1 72.3"/>
  <circle class="dw-node" cx="30" cy="64" r="4.5"/>
  <circle class="dw-node" cx="30" cy="76" r="4.5"/>
  <circle class="dw-hid" cx="50" cy="58" r="4.5"/>
  <circle class="dw-hid" cx="50" cy="70" r="4.5"/>
  <circle class="dw-hid" cx="50" cy="82" r="4.5"/>
  <circle class="dw-node" cx="70" cy="70" r="4.5"/>
  <text class="fig-note" x="50" y="134" text-anchor="middle">1 layer of 3</text>
  <text class="fig-note" x="50" y="150" text-anchor="middle">13 parameters</text>
  <text class="fig-text" x="150" y="16" text-anchor="middle">deep</text>
  <path class="dw-wire" d="M114.3 62.7 L125.7 59.3 M114.3 65.3 L125.7 68.7 M113.3 67 L126.7 79 M113.3 73 L126.7 61 M114.3 74.7 L125.7 71.3 M114.3 77.3 L125.7 80.7 M134.5 58 L145.5 58 M133.9 60.3 L146.1 67.7 M132.9 61.5 L147.1 78.5 M133.9 67.7 L146.1 60.3 M134.5 70 L145.5 70 M133.9 72.3 L146.1 79.7 M132.9 78.5 L147.1 61.5 M133.9 79.7 L146.1 72.3 M134.5 82 L145.5 82 M154.5 58 L165.5 58 M153.9 60.3 L166.1 67.7 M152.9 61.5 L167.1 78.5 M153.9 67.7 L166.1 60.3 M154.5 70 L165.5 70 M153.9 72.3 L166.1 79.7 M152.9 78.5 L167.1 61.5 M153.9 79.7 L166.1 72.3 M154.5 82 L165.5 82 M173.9 60.3 L186.1 67.7 M174.5 70 L185.5 70 M173.9 79.7 L186.1 72.3"/>
  <circle class="dw-node" cx="110" cy="64" r="4.5"/>
  <circle class="dw-node" cx="110" cy="76" r="4.5"/>
  <circle class="dw-hid" cx="130" cy="58" r="4.5"/>
  <circle class="dw-hid" cx="130" cy="70" r="4.5"/>
  <circle class="dw-hid" cx="130" cy="82" r="4.5"/>
  <circle class="dw-hid" cx="150" cy="58" r="4.5"/>
  <circle class="dw-hid" cx="150" cy="70" r="4.5"/>
  <circle class="dw-hid" cx="150" cy="82" r="4.5"/>
  <circle class="dw-hid" cx="170" cy="58" r="4.5"/>
  <circle class="dw-hid" cx="170" cy="70" r="4.5"/>
  <circle class="dw-hid" cx="170" cy="82" r="4.5"/>
  <circle class="dw-node" cx="190" cy="70" r="4.5"/>
  <text class="fig-note" x="150" y="134" text-anchor="middle">3 layers of 3</text>
  <text class="fig-note" x="150" y="150" text-anchor="middle">37 parameters</text>
  <text class="fig-text" x="250" y="16" text-anchor="middle">wide</text>
  <path class="dw-wire" d="M232.2 60.1 L247.8 31.9 M232.9 60.5 L247.1 43.5 M233.9 61.7 L246.1 54.3 M234.5 64 L245.5 64 M233.9 66.3 L246.1 73.7 M232.9 67.5 L247.1 84.5 M232.2 67.9 L247.8 96.1 M231.7 68.2 L248.3 107.8 M231.7 71.8 L248.3 32.2 M232.2 72.1 L247.8 43.9 M232.9 72.5 L247.1 55.5 M233.9 73.7 L246.1 66.3 M234.5 76 L245.5 76 M233.9 78.3 L246.1 85.7 M232.9 79.5 L247.1 96.5 M232.2 79.9 L247.8 108.1 M251.9 32.1 L268.1 65.9 M252.5 43.7 L267.5 66.3 M253.3 55 L266.7 67 M254.3 65.3 L265.7 68.7 M254.3 74.7 L265.7 71.3 M253.3 85 L266.7 73 M252.5 96.3 L267.5 73.7 M251.9 107.9 L268.1 74.1"/>
  <circle class="dw-node" cx="230" cy="64" r="4.5"/>
  <circle class="dw-node" cx="230" cy="76" r="4.5"/>
  <circle class="dw-hid" cx="250" cy="28" r="4.5"/>
  <circle class="dw-hid" cx="250" cy="40" r="4.5"/>
  <circle class="dw-hid" cx="250" cy="52" r="4.5"/>
  <circle class="dw-hid" cx="250" cy="64" r="4.5"/>
  <circle class="dw-hid" cx="250" cy="76" r="4.5"/>
  <circle class="dw-hid" cx="250" cy="88" r="4.5"/>
  <circle class="dw-hid" cx="250" cy="100" r="4.5"/>
  <circle class="dw-hid" cx="250" cy="112" r="4.5"/>
  <circle class="dw-node" cx="270" cy="70" r="4.5"/>
  <text class="fig-note" x="250" y="134" text-anchor="middle">1 layer of 8</text>
  <text class="fig-note" x="250" y="150" text-anchor="middle">33 parameters</text>
</svg>
```

```html figure=levels
<svg viewBox="0 0 300 200" role="img" aria-label="Four boxes stacked from top to bottom, joined by arrows, each with a small drawing. Layer 1, low-level: short edges at different angles and a patch of colour. Layer 2, mid-level, textures and simple shapes: a corner, a curve and a striped texture. Layer 3, mid-level: an eye, an ear and a tail. Layer 4, high-level, highlighted: a whole dog's face.">
  <style>.levels-ink { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .levels-dog { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .levels-patch { fill: var(--fg); fill-opacity: 0.3; } .levels-dot { fill: var(--fg); } .levels-dogdot { fill: var(--accent); }</style>
  <defs><marker id="levels-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="levels-b1" x="8.5" y="8.5" width="64" height="40" rx="4"/>
  <rect class="fig-box" id="levels-b2" x="8.5" y="60.5" width="64" height="40" rx="4"/>
  <rect class="fig-box" id="levels-b3" x="8.5" y="112.5" width="64" height="40" rx="4"/>
  <rect class="fig-box fig-focus" id="levels-b4" x="8.5" y="164.5" width="64" height="32" rx="4"/>
  <path class="fig-line" d="M40.5 48.5 V60.5" marker-end="url(#levels-arrow)" data-to="levels-b2"/>
  <path class="fig-line" d="M40.5 100.5 V112.5" marker-end="url(#levels-arrow)" data-to="levels-b3"/>
  <path class="fig-line" d="M40.5 152.5 V164.5" marker-end="url(#levels-arrow)" data-to="levels-b4"/>
  <path class="levels-ink" d="M16 20 L28 20 M34 16 L34 28 M40 30 L48 18 M18 38 L28 32"/>
  <rect class="levels-patch" x="54" y="30" width="12" height="12"/>
  <path class="levels-ink" d="M16 70 L16 82 L28 82 M34 90 Q42 70 50 90 M56 70 L66 70 M56 76 L66 76 M56 82 L66 82 M56 88 L66 88"/>
  <path class="levels-ink" d="M14 132 Q22 124 30 132 Q22 140 14 132 Z"/>
  <circle class="levels-dot" cx="22" cy="132" r="2"/>
  <path class="levels-ink" d="M36 142 L42 122 L48 142 Z"/>
  <path class="levels-ink" d="M54 144 Q56 128 66 122"/>
  <ellipse class="levels-dog" cx="40.5" cy="181" rx="11" ry="10"/>
  <path class="levels-dog" d="M31 176 L27 167 L35 172 M50 176 L54 167 L46 172"/>
  <circle class="levels-dogdot" cx="36.5" cy="179" r="1.5"/>
  <circle class="levels-dogdot" cx="44.5" cy="179" r="1.5"/>
  <circle class="levels-dogdot" cx="40.5" cy="185" r="2"/>
  <text class="fig-text" x="88" y="25">layer 1</text>
  <text class="fig-note" x="88" y="41">low-level: edges, colour</text>
  <text class="fig-text" x="88" y="77">layer 2</text>
  <text class="fig-note" x="88" y="93">mid-level: textures, shapes</text>
  <text class="fig-text" x="88" y="129">layer 3</text>
  <text class="fig-note" x="88" y="145">mid-level: eye, ear, tail</text>
  <text class="fig-text" x="88" y="177">layer 4</text>
  <text class="fig-note" x="88" y="193">high-level: the whole dog</text>
</svg>
```

```html figure=uat
<svg viewBox="0 0 300 330" role="img" aria-label="Three panels stacked, one scale. Top: one hidden neuron with a steep sigmoid gives one step; its bias and weights set where the step is, and its weight into the output sets the height. Middle: 4 hidden neurons give 4 steps, a staircase that follows a wavy target curve roughly. Bottom: 20 hidden neurons give 20 small steps that follow the target closely.">
  <style>.uat-target { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .uat-fit { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1 neuron, 1 step</text>
  <path class="fig-line" d="M36 88 H288"/>
  <path class="uat-fit" d="M36 78.4 L121.1 78.4 L122.1 78.3 L126.3 78.3 L127.3 78.2 L128.4 78.2 L129.4 78.1 L130.5 78 L131.6 77.9 L132.6 77.8 L133.7 77.6 L134.7 77.4 L135.8 77.1 L136.8 76.7 L137.9 76.3 L138.9 75.7 L139.9 75 L141 74.2 L142.1 73.2 L143.1 72 L144.1 70.6 L145.2 68.9 L146.2 67.1 L147.3 65.1 L148.4 63 L149.4 60.8 L150.4 58.6 L151.5 56.5 L152.6 54.5 L153.6 52.7 L154.6 51 L155.7 49.6 L156.8 48.4 L157.8 47.4 L158.8 46.6 L159.9 45.9 L160.9 45.3 L162 44.9 L163.1 44.5 L164.1 44.2 L165.1 44 L166.2 43.8 L167.2 43.7 L168.3 43.6 L169.3 43.5 L170.4 43.4 L171.4 43.4 L172.5 43.3 L176.7 43.3 L177.8 43.2 L288 43.2"/>
  <text class="fig-note" x="149" y="102" text-anchor="middle">step at x = -b/w</text>
  <text class="fig-note" x="292" y="36" text-anchor="end">height: output weight</text>
  <text class="fig-text" x="8" y="126">4 neurons</text>
  <path class="fig-line" d="M36 198 H288"/>
  <path class="uat-target" d="M36 159.8 L37 158.6 L38.1 157.5 L39.1 156.3 L40.2 155.2 L41.2 154.2 L42.3 153.1 L43.4 152.1 L44.4 151.1 L45.5 150.2 L46.5 149.3 L47.5 148.5 L48.6 147.8 L49.6 147.1 L50.7 146.4 L51.8 145.8 L52.8 145.3 L53.8 144.9 L54.9 144.5 L56 144.2 L57 144 L58 143.9 L59.1 143.8 L61.2 143.8 L62.2 144 L63.3 144.2 L64.3 144.4 L65.4 144.7 L66.5 145.1 L67.5 145.5 L68.6 146 L69.6 146.5 L70.7 147.1 L71.7 147.7 L72.8 148.3 L73.8 149 L74.8 149.7 L75.9 150.4 L77 151.1 L78 151.8 L79.1 152.5 L80.1 153.2 L81.2 154 L82.2 154.7 L83.2 155.4 L84.3 156 L85.3 156.7 L86.4 157.3 L87.4 157.9 L88.5 158.5 L89.5 159 L90.6 159.5 L91.7 159.9 L92.7 160.3 L93.8 160.7 L94.8 161 L95.8 161.3 L96.9 161.5 L97.9 161.7 L99 161.8 L100 161.9 L101.1 162 L102.2 162 L103.2 161.9 L104.2 161.9 L105.3 161.8 L106.4 161.7 L107.4 161.5 L108.4 161.3 L109.5 161.1 L110.5 160.9 L111.6 160.7 L112.6 160.5 L113.7 160.2 L114.8 160 L115.8 159.8 L116.9 159.5 L117.9 159.3 L119 159.2 L120 159 L121.1 158.9 L122.1 158.8 L123.1 158.7 L126.3 158.7 L127.3 158.8 L128.4 159 L129.4 159.2 L130.5 159.5 L131.6 159.8 L132.6 160.1 L133.7 160.6 L134.7 161 L135.8 161.6 L136.8 162.2 L137.9 162.8 L138.9 163.5 L139.9 164.2 L141 165 L142.1 165.9 L143.1 166.7 L144.1 167.6 L145.2 168.6 L146.2 169.6 L147.3 170.6 L148.4 171.6 L149.4 172.6 L150.4 173.7 L151.5 174.7 L152.6 175.8 L153.6 176.9 L154.6 177.9 L155.7 179 L156.8 180 L157.8 181 L158.8 181.9 L159.9 182.9 L160.9 183.7 L162 184.6 L163.1 185.4 L164.1 186.1 L165.1 186.8 L166.2 187.5 L167.2 188 L168.3 188.5 L169.3 189 L170.4 189.3 L171.4 189.6 L172.5 189.9 L173.5 190 L174.6 190.1 L175.7 190.1 L176.7 190 L177.8 189.9 L178.8 189.7 L179.8 189.4 L180.9 189 L182 188.6 L183 188.1 L184.1 187.6 L185.1 187 L186.2 186.3 L187.2 185.7 L188.2 184.9 L189.3 184.1 L190.4 183.3 L191.4 182.5 L192.5 181.6 L193.5 180.7 L194.5 179.8 L195.6 178.9 L196.6 178 L197.7 177.1 L198.8 176.2 L199.8 175.3 L200.8 174.4 L201.9 173.6 L202.9 172.7 L204 171.9 L205 171.1 L206.1 170.4 L207.2 169.7 L208.2 169 L209.2 168.4 L210.3 167.8 L211.3 167.3 L212.4 166.8 L213.5 166.4 L214.5 166 L215.6 165.7 L216.6 165.4 L217.7 165.1 L218.7 164.9 L219.8 164.8 L220.8 164.7 L221.9 164.7 L222.9 164.6 L224 164.7 L225 164.7 L226 164.8 L227.1 164.9 L228.1 165.1 L229.2 165.2 L230.2 165.4 L231.3 165.6 L232.3 165.8 L233.4 166 L234.4 166.2 L235.5 166.4 L236.5 166.5 L237.6 166.7 L238.7 166.8 L239.7 167 L240.8 167 L241.8 167.1 L245 167.1 L246 167 L247.1 166.8 L248.1 166.7 L249.2 166.4 L250.2 166.1 L251.2 165.8 L252.3 165.4 L253.4 165 L254.4 164.5 L255.5 164 L256.5 163.4 L257.5 162.8 L258.6 162.2 L259.6 161.5 L260.7 160.7 L261.8 159.9 L262.8 159.1 L263.9 158.3 L264.9 157.4 L265.9 156.6 L267 155.7 L268 154.8 L269.1 153.9 L270.1 153 L271.2 152.1 L272.2 151.2 L273.3 150.3 L274.4 149.4 L275.4 148.6 L276.5 147.8 L277.5 147 L278.6 146.3 L279.6 145.6 L280.6 145 L281.7 144.4 L282.8 143.9 L283.8 143.4 L284.9 143 L285.9 142.6 L287 142.4 L288 142.1"/>
  <path class="uat-fit" d="M36 143.8 L74.3 143.8 L74.8 143.9 L78 143.9 L78.5 144 L79.1 144 L79.6 144.1 L80.1 144.1 L80.6 144.3 L81.2 144.4 L81.7 144.6 L82.2 144.9 L82.7 145.3 L83.2 145.8 L83.8 146.5 L84.3 147.4 L84.8 148.4 L85.3 149.6 L85.9 150.9 L86.4 152.3 L86.9 153.7 L87.4 155 L88 156.2 L88.5 157.2 L89 158 L89.5 158.7 L90.1 159.2 L90.6 159.6 L91.1 159.9 L91.7 160.1 L92.2 160.3 L92.7 160.4 L93.2 160.5 L93.8 160.5 L94.3 160.6 L95.8 160.6 L96.4 160.7 L127.3 160.7 L127.9 160.8 L128.9 160.8 L129.4 160.9 L130 161 L130.5 161.1 L131 161.3 L131.6 161.5 L132.1 161.8 L132.6 162.2 L133.1 162.8 L133.7 163.5 L134.2 164.5 L134.7 165.7 L135.2 167.1 L135.8 168.8 L136.3 170.7 L136.8 172.6 L137.3 174.6 L137.9 176.5 L138.4 178.2 L138.9 179.6 L139.4 180.8 L139.9 181.7 L140.5 182.5 L141 183 L141.5 183.5 L142.1 183.8 L142.6 184 L143.1 184.2 L143.6 184.3 L144.1 184.4 L144.7 184.4 L145.2 184.5 L146.2 184.5 L146.8 184.6 L177.2 184.6 L177.8 184.5 L179.3 184.5 L179.8 184.4 L180.4 184.4 L180.9 184.3 L181.4 184.1 L182 184 L182.5 183.7 L183 183.4 L183.5 183 L184.1 182.5 L184.6 181.8 L185.1 180.9 L185.6 179.8 L186.2 178.6 L186.7 177.2 L187.2 175.7 L187.7 174.2 L188.2 172.8 L188.8 171.6 L189.3 170.5 L189.8 169.6 L190.4 168.9 L190.9 168.4 L191.4 168 L191.9 167.6 L192.5 167.4 L193 167.2 L193.5 167.1 L194 167 L194.5 167 L195.1 166.9 L196.1 166.9 L196.6 166.8 L229.2 166.8 L229.7 166.7 L231.3 166.7 L231.8 166.6 L232.3 166.5 L232.9 166.4 L233.4 166.3 L233.9 166.1 L234.4 165.9 L235 165.6 L235.5 165.2 L236 164.7 L236.5 164.2 L237.1 163.6 L237.6 163 L238.1 162.3 L238.7 161.7 L239.2 161.2 L239.7 160.7 L240.2 160.4 L240.8 160 L241.3 159.8 L241.8 159.6 L242.3 159.5 L242.8 159.4 L243.4 159.3 L243.9 159.3 L244.4 159.2 L247.1 159.2 L247.6 159.1 L288 159.1"/>
  <text class="fig-text" x="8" y="236">20 neurons</text>
  <path class="fig-line" d="M36 308 H288"/>
  <path class="uat-target" d="M36 269.8 L37 268.6 L38.1 267.5 L39.1 266.3 L40.2 265.2 L41.2 264.2 L42.3 263.1 L43.4 262.1 L44.4 261.1 L45.5 260.2 L46.5 259.3 L47.5 258.5 L48.6 257.8 L49.6 257.1 L50.7 256.4 L51.8 255.8 L52.8 255.3 L53.8 254.9 L54.9 254.5 L56 254.2 L57 254 L58 253.9 L59.1 253.8 L61.2 253.8 L62.2 254 L63.3 254.2 L64.3 254.4 L65.4 254.7 L66.5 255.1 L67.5 255.5 L68.6 256 L69.6 256.5 L70.7 257.1 L71.7 257.7 L72.8 258.3 L73.8 259 L74.8 259.7 L75.9 260.4 L77 261.1 L78 261.8 L79.1 262.5 L80.1 263.2 L81.2 264 L82.2 264.7 L83.2 265.4 L84.3 266 L85.3 266.7 L86.4 267.3 L87.4 267.9 L88.5 268.5 L89.5 269 L90.6 269.5 L91.7 269.9 L92.7 270.3 L93.8 270.7 L94.8 271 L95.8 271.3 L96.9 271.5 L97.9 271.7 L99 271.8 L100 271.9 L101.1 272 L102.2 272 L103.2 271.9 L104.2 271.9 L105.3 271.8 L106.4 271.7 L107.4 271.5 L108.4 271.3 L109.5 271.1 L110.5 270.9 L111.6 270.7 L112.6 270.5 L113.7 270.2 L114.8 270 L115.8 269.8 L116.9 269.5 L117.9 269.3 L119 269.2 L120 269 L121.1 268.9 L122.1 268.8 L123.1 268.7 L126.3 268.7 L127.3 268.8 L128.4 269 L129.4 269.2 L130.5 269.5 L131.6 269.8 L132.6 270.1 L133.7 270.6 L134.7 271 L135.8 271.6 L136.8 272.2 L137.9 272.8 L138.9 273.5 L139.9 274.2 L141 275 L142.1 275.9 L143.1 276.7 L144.1 277.6 L145.2 278.6 L146.2 279.6 L147.3 280.6 L148.4 281.6 L149.4 282.6 L150.4 283.7 L151.5 284.7 L152.6 285.8 L153.6 286.9 L154.6 287.9 L155.7 289 L156.8 290 L157.8 291 L158.8 291.9 L159.9 292.9 L160.9 293.7 L162 294.6 L163.1 295.4 L164.1 296.1 L165.1 296.8 L166.2 297.5 L167.2 298 L168.3 298.5 L169.3 299 L170.4 299.3 L171.4 299.6 L172.5 299.9 L173.5 300 L174.6 300.1 L175.7 300.1 L176.7 300 L177.8 299.9 L178.8 299.7 L179.8 299.4 L180.9 299 L182 298.6 L183 298.1 L184.1 297.6 L185.1 297 L186.2 296.3 L187.2 295.7 L188.2 294.9 L189.3 294.1 L190.4 293.3 L191.4 292.5 L192.5 291.6 L193.5 290.7 L194.5 289.8 L195.6 288.9 L196.6 288 L197.7 287.1 L198.8 286.2 L199.8 285.3 L200.8 284.4 L201.9 283.6 L202.9 282.7 L204 281.9 L205 281.1 L206.1 280.4 L207.2 279.7 L208.2 279 L209.2 278.4 L210.3 277.8 L211.3 277.3 L212.4 276.8 L213.5 276.4 L214.5 276 L215.6 275.7 L216.6 275.4 L217.7 275.1 L218.7 274.9 L219.8 274.8 L220.8 274.7 L221.9 274.7 L222.9 274.6 L224 274.7 L225 274.7 L226 274.8 L227.1 274.9 L228.1 275.1 L229.2 275.2 L230.2 275.4 L231.3 275.6 L232.3 275.8 L233.4 276 L234.4 276.2 L235.5 276.4 L236.5 276.5 L237.6 276.7 L238.7 276.8 L239.7 277 L240.8 277 L241.8 277.1 L245 277.1 L246 277 L247.1 276.8 L248.1 276.7 L249.2 276.4 L250.2 276.1 L251.2 275.8 L252.3 275.4 L253.4 275 L254.4 274.5 L255.5 274 L256.5 273.4 L257.5 272.8 L258.6 272.2 L259.6 271.5 L260.7 270.7 L261.8 269.9 L262.8 269.1 L263.9 268.3 L264.9 267.4 L265.9 266.6 L267 265.7 L268 264.8 L269.1 263.9 L270.1 263 L271.2 262.1 L272.2 261.2 L273.3 260.3 L274.4 259.4 L275.4 258.6 L276.5 257.8 L277.5 257 L278.6 256.3 L279.6 255.6 L280.6 255 L281.7 254.4 L282.8 253.9 L283.8 253.4 L284.9 253 L285.9 252.6 L287 252.4 L288 252.1"/>
  <path class="uat-fit" d="M36 263.4 L39.7 263.4 L40.2 263.3 L41.2 263.3 L41.8 263.2 L42.3 263.2 L42.8 263.1 L43.4 263 L43.9 262.8 L44.4 262.6 L44.9 262.3 L45.5 262 L46 261.6 L46.5 261 L47 260.4 L47.5 259.7 L48.1 259 L48.6 258.3 L49.1 257.7 L49.6 257.1 L50.2 256.6 L50.7 256.2 L51.2 255.8 L51.8 255.6 L52.3 255.4 L52.8 255.2 L53.3 255.1 L53.8 255.1 L54.4 255 L54.9 255 L55.4 254.9 L62.8 254.9 L63.3 255 L65.4 255 L65.9 255.1 L66.5 255.1 L67 255.2 L67.5 255.3 L68 255.4 L68.6 255.6 L69.1 255.9 L69.6 256.2 L70.1 256.5 L70.7 257 L71.2 257.5 L71.7 258 L72.2 258.6 L72.8 259.2 L73.3 259.7 L73.8 260.1 L74.3 260.5 L74.8 260.8 L75.4 261.1 L75.9 261.3 L76.4 261.5 L77 261.6 L77.5 261.7 L78 261.8 L78.5 261.9 L79.1 262 L79.6 262.2 L80.1 262.3 L80.6 262.5 L81.2 262.8 L81.7 263.2 L82.2 263.6 L82.7 264.1 L83.2 264.6 L83.8 265.2 L84.3 265.8 L84.8 266.4 L85.3 267 L85.9 267.5 L86.4 267.9 L86.9 268.2 L87.4 268.5 L88 268.7 L88.5 268.8 L89 268.9 L89.5 269 L90.1 269.1 L90.6 269.2 L91.1 269.2 L91.7 269.3 L92.2 269.4 L92.7 269.5 L93.2 269.6 L93.8 269.7 L94.3 269.9 L94.8 270.1 L95.3 270.3 L95.8 270.5 L96.4 270.8 L96.9 271 L97.4 271.2 L97.9 271.3 L98.5 271.5 L99 271.6 L99.5 271.7 L100 271.8 L101.1 271.8 L101.6 271.9 L103.2 271.9 L103.7 271.8 L104.8 271.8 L105.3 271.7 L105.8 271.6 L106.4 271.5 L106.9 271.4 L107.4 271.2 L107.9 271.1 L108.4 270.9 L109 270.8 L109.5 270.7 L110 270.5 L110.5 270.4 L111.1 270.4 L111.6 270.3 L112.1 270.3 L112.6 270.2 L114.2 270.2 L114.8 270.1 L115.8 270.1 L116.3 270 L116.9 270 L117.4 269.9 L117.9 269.9 L118.4 269.8 L119 269.7 L119.5 269.6 L120 269.4 L120.5 269.3 L121.1 269.2 L121.6 269.1 L122.1 269 L122.6 269 L123.1 268.9 L123.7 268.9 L124.2 268.8 L126.3 268.8 L126.8 268.9 L127.3 268.9 L127.9 269 L128.4 269.1 L128.9 269.2 L129.4 269.4 L130 269.6 L130.5 269.9 L131 270.2 L131.6 270.5 L132.1 270.9 L132.6 271.2 L133.1 271.5 L133.7 271.8 L134.2 272.1 L134.7 272.3 L135.2 272.5 L135.8 272.6 L136.3 272.7 L136.8 272.8 L137.3 272.9 L137.9 273 L138.4 273.1 L138.9 273.2 L139.4 273.4 L139.9 273.6 L140.5 273.9 L141 274.2 L141.5 274.7 L142.1 275.2 L142.6 275.9 L143.1 276.6 L143.6 277.5 L144.1 278.3 L144.7 279.2 L145.2 280 L145.7 280.7 L146.2 281.3 L146.8 281.8 L147.3 282.1 L147.8 282.5 L148.4 282.7 L148.9 282.9 L149.4 283.1 L149.9 283.2 L150.4 283.4 L151 283.6 L151.5 283.8 L152 284 L152.6 284.3 L153.1 284.7 L153.6 285.2 L154.1 285.9 L154.6 286.6 L155.2 287.5 L155.7 288.4 L156.2 289.3 L156.8 290.2 L157.3 291.1 L157.8 291.9 L158.3 292.5 L158.8 293 L159.4 293.4 L159.9 293.7 L160.4 294 L160.9 294.2 L161.5 294.3 L162 294.5 L162.5 294.6 L163.1 294.7 L163.6 294.8 L164.1 295 L164.6 295.1 L165.1 295.3 L165.7 295.6 L166.2 295.9 L166.7 296.3 L167.2 296.7 L167.8 297.1 L168.3 297.6 L168.8 298 L169.3 298.4 L169.9 298.8 L170.4 299.1 L170.9 299.3 L171.4 299.5 L172 299.6 L172.5 299.7 L173 299.8 L173.5 299.8 L174.1 299.9 L174.6 299.9 L175.1 299.8 L175.7 299.8 L176.2 299.7 L176.7 299.6 L177.2 299.5 L177.8 299.3 L178.3 299.1 L178.8 298.9 L179.3 298.6 L179.8 298.3 L180.4 298 L180.9 297.7 L181.4 297.5 L182 297.2 L182.5 297 L183 296.9 L183.5 296.7 L184.1 296.6 L184.6 296.5 L185.1 296.5 L185.6 296.4 L186.2 296.3 L186.7 296.2 L187.2 296 L187.7 295.9 L188.2 295.6 L188.8 295.4 L189.3 295 L189.8 294.5 L190.4 294 L190.9 293.3 L191.4 292.5 L191.9 291.8 L192.5 291 L193 290.2 L193.5 289.5 L194 288.9 L194.5 288.4 L195.1 288 L195.6 287.7 L196.1 287.4 L196.6 287.2 L197.2 287.1 L197.7 286.9 L198.2 286.8 L198.8 286.7 L199.3 286.5 L199.8 286.3 L200.3 286.1 L200.8 285.8 L201.4 285.5 L201.9 285 L202.4 284.5 L202.9 283.8 L203.5 283.1 L204 282.4 L204.5 281.7 L205 281 L205.6 280.4 L206.1 279.8 L206.6 279.4 L207.2 279 L207.7 278.7 L208.2 278.5 L208.7 278.4 L209.2 278.2 L209.8 278.1 L210.3 278 L210.8 278 L211.3 277.9 L211.9 277.8 L212.4 277.7 L212.9 277.6 L213.5 277.4 L214 277.3 L214.5 277.1 L215 276.8 L215.6 276.6 L216.1 276.3 L216.6 276 L217.1 275.8 L217.7 275.5 L218.2 275.3 L218.7 275.2 L219.2 275 L219.8 274.9 L220.3 274.9 L220.8 274.8 L224.5 274.8 L225 274.9 L225.5 274.9 L226 275 L226.6 275.1 L227.1 275.2 L227.6 275.3 L228.1 275.4 L228.7 275.5 L229.2 275.6 L229.7 275.7 L230.2 275.8 L230.8 275.9 L231.3 275.9 L231.8 276 L232.9 276 L233.4 276.1 L236 276.1 L236.5 276.2 L237.6 276.2 L238.1 276.3 L238.7 276.4 L239.2 276.4 L239.7 276.5 L240.2 276.6 L240.8 276.6 L241.3 276.7 L241.8 276.8 L242.8 276.8 L243.4 276.9 L246 276.9 L246.5 276.8 L247.1 276.8 L247.6 276.7 L248.1 276.6 L248.6 276.5 L249.2 276.3 L249.7 276.1 L250.2 275.9 L250.7 275.6 L251.2 275.3 L251.8 274.9 L252.3 274.5 L252.8 274.2 L253.4 273.8 L253.9 273.6 L254.4 273.3 L254.9 273.1 L255.5 272.9 L256 272.8 L256.5 272.7 L257 272.6 L257.5 272.5 L258.1 272.4 L258.6 272.3 L259.1 272.2 L259.6 272 L260.2 271.8 L260.7 271.5 L261.2 271.2 L261.8 270.7 L262.3 270.2 L262.8 269.5 L263.3 268.8 L263.9 268 L264.4 267.3 L264.9 266.5 L265.4 265.8 L265.9 265.2 L266.5 264.7 L267 264.3 L267.5 264 L268 263.7 L268.6 263.5 L269.1 263.3 L269.6 263.2 L270.1 263.1 L270.7 262.9 L271.2 262.8 L271.7 262.6 L272.2 262.4 L272.8 262.1 L273.3 261.8 L273.8 261.3 L274.4 260.8 L274.9 260.2 L275.4 259.5 L275.9 258.8 L276.5 258 L277 257.3 L277.5 256.7 L278 256.2 L278.6 255.7 L279.1 255.3 L279.6 255.1 L280.1 254.8 L280.6 254.7 L281.2 254.6 L281.7 254.5 L282.2 254.4 L282.8 254.4 L283.3 254.3 L285.4 254.3 L285.9 254.2 L288 254.2"/>
  <text class="fig-note" x="292" y="126" text-anchor="end">dashed: the target</text>
  <text class="fig-note" x="292" y="324" text-anchor="end">input x</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 184" role="img" aria-label="Three shapes of network, each drawn as five hidden layers whose bar heights show their widths, on one scale. Funnel: widths fall from wide to narrow. Constant width: all five the same. Hourglass: wide, narrow in the middle, wide again.">
  <style>.shapes-bar { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="30">funnel</text>
  <text class="fig-note" x="8" y="46">wide to narrow</text>
  <rect class="shapes-bar" x="144.5" y="13.25" width="12" height="38.5" rx="2" data-value="40" data-dim="h"/>
  <rect class="shapes-bar" x="172.5" y="17.25" width="12" height="30.5" rx="2" data-value="32" data-dim="h"/>
  <rect class="shapes-bar" x="200.5" y="21.25" width="12" height="22.5" rx="2" data-value="24" data-dim="h"/>
  <rect class="shapes-bar" x="228.5" y="25.25" width="12" height="14.5" rx="2" data-value="16" data-dim="h"/>
  <rect class="shapes-bar" x="256.5" y="29.25" width="12" height="6.5" rx="2" data-value="8" data-dim="h"/>
  <text class="fig-text" x="8" y="90">constant width</text>
  <text class="fig-note" x="8" y="106">the same width</text>
  <rect class="shapes-bar" x="144.5" y="81.25" width="12" height="22.5" rx="2" data-value="24" data-dim="h"/>
  <rect class="shapes-bar" x="172.5" y="81.25" width="12" height="22.5" rx="2" data-value="24" data-dim="h"/>
  <rect class="shapes-bar" x="200.5" y="81.25" width="12" height="22.5" rx="2" data-value="24" data-dim="h"/>
  <rect class="shapes-bar" x="228.5" y="81.25" width="12" height="22.5" rx="2" data-value="24" data-dim="h"/>
  <rect class="shapes-bar" x="256.5" y="81.25" width="12" height="22.5" rx="2" data-value="24" data-dim="h"/>
  <text class="fig-text" x="8" y="150">hourglass</text>
  <text class="fig-note" x="8" y="166">narrow middle</text>
  <rect class="shapes-bar" x="144.5" y="133.25" width="12" height="38.5" rx="2" data-value="40" data-dim="h"/>
  <rect class="shapes-bar" x="172.5" y="141.25" width="12" height="22.5" rx="2" data-value="24" data-dim="h"/>
  <rect class="shapes-bar" x="200.5" y="149.25" width="12" height="6.5" rx="2" data-value="8" data-dim="h"/>
  <rect class="shapes-bar" x="228.5" y="141.25" width="12" height="22.5" rx="2" data-value="24" data-dim="h"/>
  <rect class="shapes-bar" x="256.5" y="133.25" width="12" height="38.5" rx="2" data-value="40" data-dim="h"/>
</svg>
```

```html figure=budget
<svg viewBox="0 0 300 150" role="img" aria-label="Parameter counts of four networks for 20 features and 3 classes, as bars on one scale, with the limit of 160 marked. 20, 40, 3 has 963 parameters; 20, 20, 3 has 483; 20, 10, 3 has 243; 20, 6, 3 has 147, the only one under the limit, highlighted.">
  <style>.budget-ok { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .budget-at { stroke-dasharray: 2 3; }</style>
  <text class="fig-note" x="88" y="42" text-anchor="end">[20, 40, 3]</text>
  <rect class="fig-box" x="96.5" y="30.5" width="170" height="16" data-value="963" data-dim="w"/>
  <text class="fig-note" x="274" y="42">963</text>
  <text class="fig-note" x="88" y="70" text-anchor="end">[20, 20, 3]</text>
  <rect class="fig-box" x="96.5" y="58.5" width="84.8" height="16" data-value="483" data-dim="w"/>
  <text class="fig-note" x="189.3" y="70">483</text>
  <text class="fig-note" x="88" y="98" text-anchor="end">[20, 10, 3]</text>
  <rect class="fig-box" x="96.5" y="86.5" width="42.2" height="16" data-value="243" data-dim="w"/>
  <text class="fig-note" x="146.9" y="98">243</text>
  <text class="fig-note" x="88" y="126" text-anchor="end">[20, 6, 3]</text>
  <rect class="budget-ok" x="96.75" y="114.5" width="24.6" height="16" data-value="147" data-dim="w"/>
  <text class="fig-text" x="130" y="126">147</text>
  <path class="fig-line budget-at" d="M124.4 22 V146"/>
  <text class="fig-text" x="124.4" y="16" text-anchor="middle">limit 160</text>
</svg>
```

```html figure=zeros
<svg viewBox="0 0 300 300" role="img" aria-label="Three panels of the 2-3-2-1 network started with every weight and bias at 0, input 0.5 and 0.8, target 0.9. After step 1 only the two output weights have moved, both to 0.025. After step 2 the six layer B weights have moved too, all to 0.000149, and the two output weights have moved again, to 0.0488. After 1,000 steps the output is 0.9000, but the three layer A neurons all output 0.5009 and the two layer B neurons both output 0.5532: each layer acts as one neuron.">
  <style>.zeros-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .zeros-zero { fill: none; stroke: var(--muted); stroke-opacity: 0.3; } .zeros-old { fill: none; stroke: var(--muted); stroke-opacity: 0.8; } .zeros-new { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">after step 1</text>
  <path class="zeros-zero" d="M45.9 41.2 L94.1 34.8 M45.9 42.8 L94.1 49.2 M45.6 44.2 L94.4 63.8 M45.6 55.8 L94.4 36.2 M45.9 57.2 L94.1 50.8 M45.9 58.8 L94.1 65.2"/>
  <path class="zeros-zero" d="M105.9 34.8 L154.1 41.2 M105.6 36.2 L154.4 55.8 M105.9 49.2 L154.1 42.8 M105.9 50.8 L154.1 57.2 M105.6 63.8 L154.4 44.2 M105.9 65.2 L154.1 58.8"/>
  <path class="zeros-new" d="M165.9 42.8 L214.1 49.2 M165.9 57.2 L214.1 50.8"/>
  <circle class="zeros-node" cx="40" cy="42" r="6"/>
  <circle class="zeros-node" cx="40" cy="58" r="6"/>
  <circle class="zeros-node" cx="100" cy="34" r="6"/>
  <circle class="zeros-node" cx="100" cy="50" r="6"/>
  <circle class="zeros-node" cx="100" cy="66" r="6"/>
  <circle class="zeros-node" cx="160" cy="42" r="6"/>
  <circle class="zeros-node" cx="160" cy="58" r="6"/>
  <circle class="zeros-node" cx="220" cy="50" r="6"/>
  <text class="fig-note" x="190" y="90" text-anchor="middle">0.025 each</text>
  <text class="fig-text" x="8" y="114">after step 2</text>
  <path class="zeros-zero" d="M45.9 139.2 L94.1 132.8 M45.9 140.8 L94.1 147.2 M45.6 142.2 L94.4 161.8 M45.6 153.8 L94.4 134.2 M45.9 155.2 L94.1 148.8 M45.9 156.8 L94.1 163.2"/>
  <path class="zeros-new" d="M105.9 132.8 L154.1 139.2 M105.6 134.2 L154.4 153.8 M105.9 147.2 L154.1 140.8 M105.9 148.8 L154.1 155.2 M105.6 161.8 L154.4 142.2 M105.9 163.2 L154.1 156.8"/>
  <path class="zeros-new" d="M165.9 140.8 L214.1 147.2 M165.9 155.2 L214.1 148.8"/>
  <circle class="zeros-node" cx="40" cy="140" r="6"/>
  <circle class="zeros-node" cx="40" cy="156" r="6"/>
  <circle class="zeros-node" cx="100" cy="132" r="6"/>
  <circle class="zeros-node" cx="100" cy="148" r="6"/>
  <circle class="zeros-node" cx="100" cy="164" r="6"/>
  <circle class="zeros-node" cx="160" cy="140" r="6"/>
  <circle class="zeros-node" cx="160" cy="156" r="6"/>
  <circle class="zeros-node" cx="220" cy="148" r="6"/>
  <text class="fig-note" x="124" y="188" text-anchor="middle">0.000149 each</text>
  <text class="fig-note" x="196" y="188" text-anchor="middle">0.0488</text>
  <text class="fig-text" x="8" y="212">after step 1,000</text>
  <path class="zeros-old" d="M45.9 237.2 L94.1 230.8 M45.9 238.8 L94.1 245.2 M45.6 240.2 L94.4 259.8 M45.6 251.8 L94.4 232.2 M45.9 253.2 L94.1 246.8 M45.9 254.8 L94.1 261.2"/>
  <path class="zeros-old" d="M105.9 230.8 L154.1 237.2 M105.6 232.2 L154.4 251.8 M105.9 245.2 L154.1 238.8 M105.9 246.8 L154.1 253.2 M105.6 259.8 L154.4 240.2 M105.9 261.2 L154.1 254.8"/>
  <path class="zeros-old" d="M165.9 238.8 L214.1 245.2 M165.9 253.2 L214.1 246.8"/>
  <circle class="zeros-node" cx="40" cy="238" r="6"/>
  <circle class="zeros-node" cx="40" cy="254" r="6"/>
  <circle class="zeros-node" cx="100" cy="230" r="6"/>
  <circle class="zeros-node" cx="100" cy="246" r="6"/>
  <circle class="zeros-node" cx="100" cy="262" r="6"/>
  <circle class="zeros-node" cx="160" cy="238" r="6"/>
  <circle class="zeros-node" cx="160" cy="254" r="6"/>
  <circle class="zeros-node" cx="220" cy="246" r="6"/>
  <text class="fig-note" x="100" y="286" text-anchor="middle">0.5009</text>
  <text class="fig-note" x="160" y="286" text-anchor="middle">0.5532</text>
  <text class="fig-note" x="220" y="286" text-anchor="middle">0.9000</text>
</svg>
```

```html figure=curves
<svg viewBox="0 0 300 190" role="img" aria-label="Loss against epoch over a planned 200 epochs, made-up curves. The training loss falls steadily the whole way. The validation loss falls until epoch 100, marked stop here, then rises again; the stretch after epoch 100 is marked overfitting.">
  <style>.curves-train { stroke-dasharray: 5 4; } .curves-at { stroke-dasharray: 2 3; } .curves-best { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M36 150 H284 M36 150 V18"/>
  <path class="fig-line" d="M36 150 V154"/>
  <text class="fig-note" x="36" y="166" text-anchor="middle">0</text>
  <path class="fig-line" d="M98 150 V154"/>
  <text class="fig-note" x="98" y="166" text-anchor="middle">50</text>
  <path class="fig-line" d="M160 150 V154"/>
  <text class="fig-note" x="160" y="166" text-anchor="middle">100</text>
  <path class="fig-line" d="M222 150 V154"/>
  <text class="fig-note" x="222" y="166" text-anchor="middle">150</text>
  <path class="fig-line" d="M284 150 V154"/>
  <text class="fig-note" x="284" y="166" text-anchor="middle">200</text>
  <text class="fig-note" x="42" y="14">loss</text>
  <text class="fig-note" x="284" y="182" text-anchor="end">epoch</text>
  <path class="fig-line curves-train" d="M36 40 L38.5 46.3 L41 52.1 L43.4 57.7 L45.9 62.8 L48.4 67.7 L50.9 72.3 L53.4 76.6 L55.8 80.6 L58.3 84.4 L60.8 87.9 L63.3 91.3 L65.8 94.4 L68.2 97.4 L70.7 100.2 L73.2 102.8 L75.7 105.2 L78.2 107.5 L80.6 109.7 L83.1 111.7 L85.6 113.6 L88.1 115.4 L90.6 117.1 L93 118.6 L95.5 120.1 L98 121.5 L100.5 122.8 L103 124.1 L105.4 125.2 L107.9 126.3 L110.4 127.3 L112.9 128.3 L115.4 129.2 L117.8 130 L120.3 130.8 L122.8 131.6 L125.3 132.3 L127.8 132.9 L130.2 133.5 L132.7 134.1 L135.2 134.7 L137.7 135.2 L140.2 135.7 L142.6 136.1 L145.1 136.5 L147.6 136.9 L150.1 137.3 L152.6 137.7 L155 138 L157.5 138.3 L160 138.6 L162.5 138.9 L165 139.1 L167.4 139.4 L169.9 139.6 L172.4 139.8 L174.9 140 L177.4 140.2 L179.8 140.4 L182.3 140.5 L184.8 140.7 L187.3 140.8 L189.8 141 L192.2 141.1 L194.7 141.2 L197.2 141.4 L199.7 141.5 L202.2 141.6 L204.6 141.7 L207.1 141.7 L209.6 141.8 L212.1 141.9 L214.6 142 L217 142.1 L219.5 142.1 L222 142.2 L224.5 142.2 L227 142.3 L229.4 142.3 L231.9 142.4 L234.4 142.4 L236.9 142.5 L239.4 142.5 L241.8 142.6 L244.3 142.6 L246.8 142.6 L249.3 142.6 L251.8 142.7 L254.2 142.7 L256.7 142.7 L259.2 142.8 L261.7 142.8 L264.2 142.8 L266.6 142.8 L269.1 142.8 L271.6 142.9 L274.1 142.9 L276.6 142.9 L279 142.9 L281.5 142.9 L284 142.9"/>
  <path class="fig-line fig-focus" d="M36 33.2 L38.5 40.2 L41 46.7 L43.4 52.7 L45.9 58.2 L48.4 63.3 L50.9 68 L53.4 72.4 L55.8 76.4 L58.3 80.1 L60.8 83.5 L63.3 86.6 L65.8 89.5 L68.2 92.2 L70.7 94.6 L73.2 96.9 L75.7 99 L78.2 100.9 L80.6 102.7 L83.1 104.3 L85.6 105.8 L88.1 107.1 L90.6 108.4 L93 109.5 L95.5 110.6 L98 111.6 L100.5 112.4 L103 113.3 L105.4 114 L107.9 114.7 L110.4 115.3 L112.9 115.8 L115.4 116.3 L117.8 116.8 L120.3 117.2 L122.8 117.6 L125.3 117.9 L127.8 118.2 L130.2 118.5 L132.7 118.7 L135.2 118.9 L137.7 119.1 L140.2 119.2 L142.6 119.4 L145.1 119.5 L147.6 119.6 L150.1 119.6 L152.6 119.7 L155 119.7 L157.5 119.8 L160 119.8 L162.5 119.8 L165 119.7 L167.4 119.7 L169.9 119.7 L172.4 119.6 L174.9 119.6 L177.4 119.5 L179.8 119.4 L182.3 119.3 L184.8 119.2 L187.3 119.1 L189.8 119 L192.2 118.9 L194.7 118.8 L197.2 118.6 L199.7 118.5 L202.2 118.3 L204.6 118.2 L207.1 118 L209.6 117.9 L212.1 117.7 L214.6 117.6 L217 117.4 L219.5 117.2 L222 117 L224.5 116.8 L227 116.6 L229.4 116.5 L231.9 116.3 L234.4 116.1 L236.9 115.8 L239.4 115.6 L241.8 115.4 L244.3 115.2 L246.8 115 L249.3 114.8 L251.8 114.6 L254.2 114.3 L256.7 114.1 L259.2 113.9 L261.7 113.6 L264.2 113.4 L266.6 113.1 L269.1 112.9 L271.6 112.6 L274.1 112.4 L276.6 112.1 L279 111.9 L281.5 111.6 L284 111.3"/>
  <path class="fig-line curves-at" d="M160 124.3 V150"/>
  <circle class="curves-best" cx="160" cy="119.8" r="4.5"/>
  <text class="fig-text" x="160" y="107.8" text-anchor="middle">stop here</text>
  <text class="fig-text" x="284" y="103.3" text-anchor="end">validation</text>
  <text class="fig-note" x="284" y="136.9" text-anchor="end">training</text>
  <path class="fig-line" d="M166 64.1 H284 M166 60.1 V68.1 M284 60.1 V68.1"/>
  <text class="fig-note" x="225" y="58.1" text-anchor="middle">overfitting</text>
</svg>
```

```html figure=loop
<svg viewBox="0 0 300 190" role="img" aria-label="Four boxes in a loop, clockwise. Data: batches of rows, scaled. Model: stacked layers with activations, weights started at random. Objective: the loss, MSE, BCE or CCE. Learning, highlighted: backpropagation and an SGD update. Arrows: forward from data to model, output from model to objective, loss from objective to learning, repeat from learning back to data.">
  <defs><marker id="loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="loop-data" x="8.5" y="8.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="64.5" y="29.5" text-anchor="middle">data</text>
  <text class="fig-note" x="64.5" y="47.5" text-anchor="middle">scaled batches</text>
  <rect class="fig-box" id="loop-model" x="179.5" y="8.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="235.5" y="29.5" text-anchor="middle">model</text>
  <text class="fig-note" x="235.5" y="47.5" text-anchor="middle">stacked layers</text>
  <rect class="fig-box" id="loop-obj" x="179.5" y="128.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="235.5" y="149.5" text-anchor="middle">objective</text>
  <text class="fig-note" x="235.5" y="167.5" text-anchor="middle">MSE, BCE or CCE</text>
  <rect class="fig-box fig-focus" id="loop-learn" x="8.5" y="128.5" width="112" height="52" rx="4"/>
  <text class="fig-text" x="64.5" y="149.5" text-anchor="middle">learning</text>
  <text class="fig-note" x="64.5" y="167.5" text-anchor="middle">backprop + SGD</text>
  <path class="fig-line" d="M120.5 34.5 H179.5" marker-end="url(#loop-arrow)" data-to="loop-model"/>
  <text class="fig-note" x="150" y="28" text-anchor="middle">forward</text>
  <path class="fig-line" d="M235.5 60.5 V128.5" marker-end="url(#loop-arrow)" data-to="loop-obj"/>
  <text class="fig-note" x="243" y="98">output</text>
  <path class="fig-line" d="M179.5 154.5 H120.5" marker-end="url(#loop-arrow)" data-to="loop-learn"/>
  <text class="fig-note" x="150" y="148" text-anchor="middle">loss</text>
  <path class="fig-line" d="M64.5 128.5 V60.5" marker-end="url(#loop-arrow)" data-to="loop-data"/>
  <text class="fig-note" x="57" y="98" text-anchor="end">repeat</text>
</svg>
```
