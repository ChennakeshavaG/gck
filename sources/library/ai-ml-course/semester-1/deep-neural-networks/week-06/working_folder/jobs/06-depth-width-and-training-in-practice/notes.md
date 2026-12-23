# Facts for "Depth, width and designing a network that trains well"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- depth, deep against shallow, features built layer by layer (faces): /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- multi-label tasks: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- choosing a learning rate by trying values and watching the loss: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- one linear neuron: zero start works, stopping rules, shorter debugging table, the four-part loop: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- binary cross-entropy (BCE): /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- batch sizes, stochastic and mini-batch: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- softmax, and its stable form: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- categorical cross-entropy (CCE): /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- underfitting, overfitting, the memorising child, regularization methods in one line each: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- settings and checks for one-layer classifiers, saturation from large inputs: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/
- what a hidden layer adds, the bend: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/
- the 2-3-2-1 network, counting parameters, shapes of the weight matrices: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/
- backpropagation, the three rules, error term, gradient checking: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- activation functions, vanishing and exploding gradients, clipping (the post before): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- training, validation and test sets: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- missing values: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- encoding categories: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- early stopping, overfitting in regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- ridge penalty: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/

Later post, to be named as coming later:
- networks built for images, which share weights: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/

## What problem this solves
- the week's network so far (link): shape given. 2 inputs, hidden layers of 3 and 2, one output
- a new problem comes with no shape. someone chooses: how many hidden layers, how many neurons in each, output layer and loss, starting weights, training settings. then watches training to see if it works
- few of these have a formula. what helps: some rules of thumb, a few limits that can be worked out, the shape of two loss curves

## Depth and width. Figure `dw`
- **depth**: number of layers that compute = hidden layers + output layer (reminder, link week 1). input layer not counted. in speech often only the hidden layers are counted, one less
- **deep**: more than one hidden layer. one hidden layer: shallow
- **width** of a layer: how many neurons it has
- `dw`: three networks, one scale, same 2 inputs and 1 output. deeper = longer, wider = taller
  - shallow: one hidden layer of 3. depth 2. 13 parameters
  - deep: three hidden layers of 3. depth 4. 37 parameters
  - wide: one hidden layer of 8. depth 2, so also shallow. 33 parameters
- parameters = the weights and biases that training sets. growing in either direction adds some
- **capacity**: the range of functions a network can fit. depth and width both add to it, in different ways
  - width: how many features a layer computes side by side, at the same level
  - depth: each layer computes its features from those of the layer before. later layers can hold more complex ones
- comparison, two short tables or one of three columns:

| | Deeper | Wider |
| --- | --- | --- |
| Learns | features step by step: edges, shapes, objects | more features at one level |
| Strength | often needs fewer parameters, often generalises better | high capacity |
| Risk | vanishing or exploding gradients, harder to train | overfitting, many parameters, needs more data |

- the gradient risks: from passing the error back through many layers (link, the post before)
- "often": what is seen in practice on data such as images. not a law for every data set

## What depth buys: features built on features. Figure `levels`
(keep this heading's words, "What depth buys: features built on features": another page links to it)
- example: network shown photos, must say if there is a dog
- `levels`: four layers, one small drawing each, from edges up to a whole dog
  - layer 1: only pixels to combine. small local patterns: edges, corners, patches of colour
  - layer 2: combines those into textures and simple shapes
  - layer 3: combines shapes into parts: eye, ear, tail
  - layer 4: combines parts into the whole dog
- **low-level features**: edges, corners, colour. lowest layers
- **mid-level features**: textures, simple shapes, parts. middle layers
- **high-level features**: whole objects. top layers
- this layering = **hierarchical representation**. same idea as the faces of week 1 (link)
- a simplified picture: real layers are not this tidy. nobody assigns the levels, training finds them
- reuse: a feature found once serves everything after it. one "eye" detector for dog, cat and face

## A network too big for its data overfits
- very wide first layer: can learn so many small details of the training pictures that it nearly stores them. then fails on a new picture that differs a little
- deep network on a simple data set: the same. room to memorise its rows instead of the pattern
- = overfitting, the memorising child (link, week 5)
- cost too: every added layer brings parameters. each needs a gradient from backpropagation and an update at every step
- example: network for MNIST, a set of $28 \times 28$ pictures of handwritten digits. $784 \to 256 \to 128 \to 10$: 235,146 parameters (counted, link week 6 post 03)
  - one more hidden layer of 256 after the first: $256 \times 256 + 256 = 65{,}792$ more. total 300,938
- so: size chosen from how complex the data is, and how much there is. not from habit. rough limits worked out below

## One hidden layer is enough, in principle. Figure `uat`
- **universal approximation theorem** (Cybenko, 1989. Hornik and others, 1989): a feedforward network with ONE hidden layer can approximate any continuous function as closely as wanted
- conditions, all needed:
  - enough neurons in the hidden layer
  - a suitable activation, such as the sigmoid. with no activation it fails: layers collapse into one
  - continuous function: its curve has no jumps
  - inputs in a bounded range, ends included: for example 0 to 1
- why believable, for one input. `uat`, three panels, input $x$:
  - sigmoid neuron with a large weight: turns from 0 to 1 almost at once = a step
  - where: $wx + b = 0$, so at $x = -b/w$ ($w$ not 0)
  - how high: the weight from this neuron to the output
  - output neuron, no activation: adds the steps, plus its own bias
  - 4 neurons: a coarse staircase. 20 neurons: follows the dashed target closely. more neurons: smaller steps, closer still
- the catch: the theorem says enough neurons EXIST. not how many. not that training will find their weights
- how many can be a problem. in the step picture, 10 steps for one input (a round number, between the figure's 4 and 20). every combination of two inputs at that spacing: about $10 \times 10 = 100$ patches. $d$ inputs: about $10^d$
  - a rough picture of this one construction, not a proof that every function needs that many
- for SOME functions one hidden layer does need exponentially many neurons, where a deep network needs few: each layer reuses the features of the one before
- in practice deep networks often reach the same accuracy with far fewer parameters, and often generalise better
- where that comes from: practice, and later results. the theorem itself is only about one hidden layer

## The five decisions, and the output layer
- decisions:
  1. how many layers: depth
  2. how many neurons in each hidden layer: widths $n_1, n_2, \dots$
  3. which activation in each layer
  4. the output layer: follows from the task
  5. how to keep from overfitting: regularization
- none has a universal answer. depends on problem, data, computing power. the output layer is the one with a fixed rule:

| Task | Output layer | Loss |
| --- | --- | --- |
| Regression | one neuron per value, identity (none) | MSE |
| Two classes | 1 neuron, sigmoid | BCE |
| $C$ classes, one correct | $C$ neurons, softmax | CCE |

- MSE = mean squared error. BCE, CCE: links. softmax: link
- $C$ classes: softmax, not a sigmoid on each neuron
  - separate sigmoids answer $C$ separate yes or no questions. right for multi-label tasks, several labels true at once (link)
  - softmax: outputs add up to 1, one probability per class. right when exactly one class is correct
- hidden layers: ReLU the usual default (link, the post before)
- depth and width: start simple. 2 or 3 hidden layers, 10 to 100 neurons each. bigger only if it underfits. more data can support a bigger network. less data: keep it small. a starting point, not a law

### Three common shapes. Figure `shapes`
- `shapes`: each bar one hidden layer, bar height = its width
- **funnel**: narrows layer by layer, $n_1 > n_2 > \dots$. squeezes the input into fewer and fewer features
- **constant width**: every hidden layer the same size
- **hourglass**: narrows, then widens again. narrow middle holds only a few numbers, so what passes through it is a compressed description of the input. too narrow: loses what the task needs

## Sizing a network to its data
- two rules of thumb for a first guess. each on its own line:

$$
D \le \log_2\!\left(\frac{N}{d \times C}\right) + 1
$$

$$
P \le \frac{N}{5}
$$

- $N$ = training examples. $d$ = features. $C$ = classes. $P$ = parameters. $D$ = depth, layers with weights: hidden + output. $D = 2$ = one hidden layer
- $D$ is a whole number: round the limit down
- $\log_2$: the power 2 must be raised to. $\log_2 8 = 3$
- $d$ here = number of features. the error term of a neuron, later in this post, always carries the neuron's name: $d_o$. say once
- rule 1: one more layer each time the examples per feature and class double
- rule 2: at least five training examples per parameter
- rough guides, not laws. they come with no proof. example 3 shows where they stop working
- a network as a list of widths, input first: $[20, 40, 3]$ = 20 inputs, one hidden layer of 40, 3 outputs
- counting (link): per layer, inputs times neurons for the weights, plus one bias per neuron

### Example 1: a small table. Figure `budget`
- customer data. $d = 20$ features, $N = 800$ rows, $C = 3$ customer segments

$$
\begin{aligned}
D &\le \log_2(800 / 60) + 1 \\
&= \log_2(13.33) + 1 \\
&= 3.74 + 1 = 4.74 \\
P &\le 800 / 5 = 160
\end{aligned}
$$

- so $D \le 4$, at most three hidden layers. at most 160 parameters
- little data, so start with one hidden layer. first try $[20, 40, 3]$:

$$
\begin{aligned}
&20 \times 40 + 40 \\
&\quad + 40 \times 3 + 3 = 963
\end{aligned}
$$

- six times the limit. the depth is allowed, the parameter count is not. so narrow the hidden layer until it fits
- `budget`: bars, limit 160 marked. $[20, 40, 3]$: 963. $[20, 20, 3]$: 483. $[20, 10, 3]$: 243. $[20, 6, 3]$: 147, the only one that fits
- $[20, 6, 3]$: $120 + 6 + 18 + 3 = 147$. widest single hidden layer that fits: $[20, 7, 3]$ has 171
- quicker way: $h$ hidden neurons give $20h + h + 3h + 3 = 24h + 3$. $24h + 3 \le 160$ gives $h \le 6.54$, so 6
- 147 parameters for 800 rows, near the limit: train it with regularization

### Example 2: small images
- handwritten digits, $28 \times 28$ pixels: $d = 784$. $N = 5{,}000$ images. $C = 10$

$$
\begin{aligned}
D &\le \log_2(5000 / 7840) + 1 \\
&= \log_2(0.638) + 1 \\
&= -0.65 + 1 = 0.35 \\
P &\le 5000 / 5 = 1{,}000
\end{aligned}
$$

- less than one layer with weights: the depth rule allows no network at all. even the output layer alone, $[784, 10]$: 7,850 parameters

| Network | Parameters |
| --- | --- |
| $[784, 2352, 784, 10]$ | 3,698,922 |
| $[784, 128, 64, 10]$ | 109,386 |
| $[784, 64, 32, 10]$ | 52,650 |
| $[784, 32, 10]$ | 25,450 |
| $[784, 16, 10]$ | 12,730 |
| $[784, 10]$, no hidden layer | 7,850 |

- every one over 1,000. no useful network meets the parameter limit. (a hidden layer of ONE neuron fits, $[784, 1, 10]$ with 805, but squeezes the whole picture into one number)
- way out: a modest network, such as $[784, 32, 10]$, with strong regularization such as dropout and weight decay
- better answer for images: networks that share their weights across the picture (link, week 7)

### Example 3: a large text set
- documents, each described by $d = 1{,}000$ word scores. $N = 50{,}000$. $C = 5$ sentiment classes

$$
\begin{aligned}
D &\le \log_2(50000 / 5000) + 1 \\
&= \log_2(10) + 1 \\
&= 3.32 + 1 = 4.32 \\
P &\le 50000 / 5 = 10{,}000
\end{aligned}
$$

- so $D \le 4$: at most three hidden layers. at most 10,000 parameters
- first try with four layers: $[1000, 5000, 2000, 1000, 5]$: 17,013,005 parameters
- more reasonable: $[1000, 512, 256, 128, 5]$: 677,381. still 68 times the limit. about 13.5 parameters per training example
- keeping to the limit: one hidden layer of at most 9 neurons. $[1000, 9, 5]$ has 9,059, $[1000, 10, 5]$ has 10,065
- usual choice all the same: $[1000, 512, 256, 128, 5]$, with batch normalization and dropout
- why it can work: networks in use often have more parameters than training examples, and still generalise when regularized and stopped early. can, not must: check it
- so the parameter rule = a cautious first guess. the real test = the validation loss, below

## Starting weights: random, never all zero. Figure `zeros`
(keep this heading's words, "Starting weights: random, never all zero": another page links to it)
- before the first forward pass every weight needs a value. rule: small random weights. biases may start at 0
- zeros work for one linear neuron (link, week 3), fail with hidden layers. why: the 2-3-2-1 network (link) from a zero start
- set-up: every neuron sigmoid. input $(0.5, 0.8)$, target 0.9, $\eta = 0.5$ (learning rate), loss $\tfrac{1}{2}(o - t)^2$. but every weight and bias 0. trained with the three rules (link)
- names as before: layer A = layer $[1]$, $a_1, a_2, a_3$. layer B = layer $[2]$, $b_1, b_2$. output $o$ = layer $[3]$. $W^{[l]}_{kj}$ = weight into neuron $k$ of layer $l$, from neuron $j$ of the layer before
- reminder: error term of a neuron = how much the loss changes when its weighted sum $z$ changes. $d_o$ for the output
- ask first: which of the 20 parameters change in step 1?
- step 1, forward: every $z = 0$, every neuron outputs $\sigma(0) = 0.5$. so $o = 0.5$
- step 1, Rule 1 (output minus target, times the slope):

$$
\begin{aligned}
d_o &= (0.5 - 0.9) \times 0.5 \times 0.5 \\
&= -0.1
\end{aligned}
$$

- Rule 2: a hidden error term is a sum over outgoing weights, all 0. so every hidden error term is 0
- Rule 3 (error term times the output coming in): each output weight has gradient $-0.1 \times 0.5 = -0.05$

$$
\begin{aligned}
W^{[3]}_{11} = W^{[3]}_{12} &= 0 - 0.5 \times (-0.05) \\
&= 0.025
\end{aligned}
$$

- output bias: $0 - 0.5 \times (-0.1) = 0.05$. the other 17 parameters stay 0
- step 2: output weights no longer 0, so the error reaches layer B. $o = 0.518741$, $d_o = -0.095181$. slope of each B neuron at output 0.5: 0.25

$$
\begin{aligned}
d_{b_1} = d_{b_2} &= -0.095181 \times 0.025 \\
&\quad \times 0.25 \\
&= -0.000595
\end{aligned}
$$

- all six weights into layer B: gradient $-0.000595 \times 0.5$, new value 0.000149. output weights move again, both to 0.0488
- step 3: layer A starts to move, by a few hundred-millionths. $a_1, a_2, a_3$ get the same changes as each other. (within one neuron the weight from $x_1$ and the one from $x_2$ differ: the inputs differ)
- after 1,000 steps: $o = 0.9000$, loss near 0. but $a_1, a_2, a_3$ all output 0.5009, $b_1, b_2$ both 0.5532
- so the 2-3-2-1 network can do no more than a 2-1-1-1 network. it fits this one example. a pattern that needs different neurons in a layer is out of reach
- why no step ever separates them: neurons of a layer start with the same weights and bias, see the same inputs: same output. same outgoing weights: same error term. same error term and same inputs: same update. so equal again for the next step
- condition: every weight of a layer equal, in all layers, and equal biases within a layer. zero is the common case. all 0.1 fails the same way
- deeper: zero start with ReLU or tanh hidden layers is worse. hidden outputs are $0$ at $z = 0$, so all weights stay 0 and only the output bias learns (ReLU slope at 0 taken as 0)
- `zeros`: three panels. after step 1 only the output weights have moved (0.025 each). after step 2 layer B's weights too (0.000149 each), output weights 0.0488. after 1,000 steps the neurons of each layer are still copies. thin pale lines = weights still 0
- random starting weights: neurons of a layer differ from the first step, get different gradients, can learn different features. = **symmetry breaking**
- biases can start at 0: the random weights already break the tie
- how wide the random values spread: depends on the layer's size. aim: signals neither shrink nor grow from layer to layer
  - **Xavier** (or Glorot) initialisation: sigmoid and tanh layers. spread from the number of inputs and outputs of the layer
  - **He** initialisation: ReLU layers. spread from the number of inputs to each neuron
  - named only, in full later in the subject

## Regularization, named
- **regularization**: any change to training that keeps a network from fitting its training rows too closely
- used with networks: weight decay (the ridge penalty on the weights, link), dropout, early stopping, batch normalization (mainly for faster, steadier training, mild regularizing effect). one line on each: link, week 5 post 05
- in full later in the subject. early stopping is used below

## The settings to tune
(keep this heading's words, "The settings to tune": another page links to it)

| Setting | Where to start | What it trades |
| --- | --- | --- |
| Learning rate $\eta$ | 0.001, 0.01, 0.1 | too large: loss jumps or turns NaN; too small: it crawls |
| Batch size $m$ | 32, 64, 128, 256 | larger: faster epochs, may generalise worse; smaller: slower, often generalises better |
| Epochs | 50 to 200 | too few underfits; too many overfits |

- NaN = "not a number", what a computer gives for a result it cannot work out
- Adam, an optimiser named below: usually 0.001
- batch size: as large as the GPU's memory allows at most
- epochs: for a moderate data set. stop on the validation loss
- one-layer classifiers (link, week 5 post 07) started with higher rates and fewer epochs. deep networks: start lower, train longer
- learning rate: try values a power of ten apart, watch the loss (link, week 3). batch sizes: link, week 4
- **learning-rate schedule**: large rate first, fast progress while far from a minimum. lowered later, so the last steps do not overshoot. example: halve it every 50 epochs
- **adaptive learning rate**: AdaGrad, RMSProp, Adam. every PARAMETER gets its own step size, from its own past gradients. large past gradients: smaller steps. small ones: larger steps. per parameter, not one rate per layer. later in the subject

## Preparing the features
A list, not a table (links are long):
- scale: standardise (usual choice) or min-max. learn the numbers (mean and spread, or min and max) on the training rows only. apply the same ones to validation and test rows (link)
- missing values: fill with mean, median or mode. or the previous value, for rows in time order. or add a 0 or 1 column that marks where a value was missing (link)
- categories: one-hot when they have no order. ordinal numbers when they have one. class labels of the target often stored as integers = label encoding (link)
- why scaling helps a network: rounder loss bowl. and no large inputs to push a sigmoid or tanh neuron onto its flat ends (link, week 5 post 07)

## Watching training, and stopping early. Figure `curves`
- track four things:
  - training loss: should fall steadily
  - validation loss: should fall, then level off or rise
  - accuracy on both sets, for a classifier
  - size of the gradients: shows vanishing or exploding early
- `curves`: made-up curves, planned 200 epochs. training loss falls all the way. validation loss falls to epoch 100, then rises: from there the network fits noise in its training rows
- the validation loss says when to stop. lowest at epoch 100: keep the weights of epoch 100. = early stopping (link)
- can training too long overfit a deep network? yes, and the rising validation curve is how it shows
- validation loss is noisy: one bad epoch proves nothing. usual rule: wait a set number of epochs with no new lowest value, such as 3 or 4, then stop. that number = the **patience**
- so the stop comes a little after the best epoch. best at 100, patience 4, nothing lower in 101 to 104: training ends after epoch 104, goes back to the weights of epoch 100
- code. a sketch: `train_one_epoch`, `validation_loss`, `copy_weights`, `restore_weights` stand for your own functions:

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

- `copy_weights` must make a real copy: a reference would change as training goes on
- `restore_weights` runs either way, also when all 200 epochs are used
- three separate sets of rows (link): training set, learns the weights. validation set, decides when to stop and which settings. test set, scored once, at the very end
- 100 rows split into 80 training and 20 test: no validation set. stopping on the test rows picks the epoch that happens to suit them, so their score is no longer a fair estimate

## Diagnosing training
(keep this heading's words, "Diagnosing training": another page links to it)
- what the loss and gradients do usually points at the cause:

| What you see | Likely cause | What to do |
| --- | --- | --- |
| Loss NaN or infinite | numbers overflow | lower $\eta$, check gradients, scale inputs |
| Loss does not fall | $\eta$ too small, or a bug | raise $\eta$, check gradient code |
| Loss jumps up and down | $\eta$ too large | lower $\eta$, a schedule, mini-batches instead of single examples |
| Training loss falls, validation rises | overfitting | regularization, dropout, more data |
| Both losses stay high | underfitting | wider or deeper, train longer |
| Loss falls very slowly | poor starting weights or features | Xavier or He, scale features |
| Gradients near 0 in early layers | vanishing gradients | ReLU, better start, batch normalization |
| Gradients huge | exploding gradients | clipping, lower $\eta$ |

- underfitting: not cured by more data. network too small or not trained long enough, so more capacity or more epochs
- gradient clipping: caps the length of the gradient at a set limit before each update (link, the post before)
- how NaN comes: overflow gives infinity. then a step such as infinity minus infinity gives NaN. NaN spreads to every value computed from it. a calculation that breaks down like this = **numerically unstable**
- week 3 (link) had a shorter table, for one neuron. new here, needing hidden layers: vanishing and exploding gradients, overfitting by a large network

### A checklist
- before training: features scaled. data split into training, validation, test. output layer and loss match the task. weights random, not all zero
- during: training loss falls. validation loss tracked separately. gradients neither vanish nor explode. no NaN or infinity. training accuracy improves (classifier)
- sanity checks:
  - every weight matrix has the shape it should: neurons of the layer by neurons of the layer before (link)
  - forward pass tested alone, before backpropagation is added. then gradients checked by nudging (link)
  - train on a tiny batch, say 10 examples, until it overfits. (one-layer version: link, week 5 post 07)
- why the last one works: a network with thousands of parameters can memorise 10 examples, loss almost 0. if it cannot: something broken in the loss, gradients, data or settings. training on the full set would only hide it
  - condition: regularization switched off for the check, and no two of the examples with the same inputs and different labels

## The whole method on one page. Figure `loop`
- `loop`: four parts in a circle. data (scaled batches), model (stacked layers), objective (MSE, BCE or CCE), learning (backpropagation, then an SGD update). repeated until early stopping ends it. SGD = stochastic gradient descent
- = the loop of week 3 (link) with two changes:
  - model: a stack of hidden layers with non-linear activations, ReLU by default (link, week 6 post 01)
  - learning: every gradient from one backward pass (link, post 04), then the update
- random starting weights, scaled inputs, regularization: each makes it more likely that the loop ends at a network that generalises. no guarantee
- habits for the code:
  - whole batch at once, with matrix operations, never a loop over examples. lets a GPU do the work
  - forward pass, loss, backward pass in separate functions, each tested alone
  - numerically stable forms, such as the stable softmax (link). clip gradients that grow too large
  - set the random seeds, save the settings of every run, so a result can be repeated
- PyTorch, TensorFlow, JAX: backpropagation done automatically. knowing what they compute makes failures possible to debug

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $N$ | "N": number of training examples |
| $d$ | "d": number of features |
| $C$ | "C": number of classes |
| $D$ | "capital D": depth, layers with weights, hidden and output |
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

## To remember
- depth = layers that compute, hidden and output. deep = more than one hidden layer. width = neurons in a layer
- depth builds features on features (edges, parts, objects). width adds features at one level. too much of either for the data: overfits
- one hidden layer with enough neurons can approximate any continuous function on a bounded range, but may need exponentially many. deep networks often need far fewer parameters
- output layer by the task: identity with MSE, sigmoid with BCE, softmax with CCE
- start: 2 or 3 hidden layers of 10 to 100 neurons. two rules, $D \le \log_2(N / (dC)) + 1$ and $P \le N/5$: a cautious first size (put the first on its own line)
- starting weights random, never all equal: equal ones keep the neurons of a layer identical for ever. biases may be 0
- scale the features. training, validation, test kept separate. stop when the validation loss has not improved for a set patience, go back to the best weights
- both losses high: underfitting, bigger network or longer training. training loss down, validation loss up: overfitting, regularize

## Test yourself
1. output layer (neurons, activation) and loss: (a) tomorrow's highest temperature. (b) is an email spam. (c) which of 10 digits a handwritten mark is -> (a) one neuron, identity, MSE. (b) one neuron, sigmoid, BCE. (c) ten neurons, softmax, CCE
2. training loss falls from 1.0 to 0.05 over 120 epochs. validation loss falls to 0.30 at epoch 40, then rises steadily to 0.60. what is happening? which epoch's weights? with patience 5, when does training stop? -> overfits from epoch 40: fits its training rows better, does worse on new ones. keep epoch 40. epochs 41 to 45 bring no new lowest value: stops after epoch 45, restores epoch 40
3. one sentence: why does starting every weight at 0 fail with hidden layers? would every weight at 0.1 (biases 0) fix it? -> neurons of a layer compute the same output, get the same error term, receive the same update, so they stay identical and the layer acts as one neuron. 0.1: no, still all equal. must be random
4. two-class task, $d = 10$ features, $N = 2{,}000$ training rows, one sigmoid output. use $C = 2$ in the depth rule. largest $D$? parameter limit? widest single hidden layer within it? -> $2000 / 20 = 100$. $\log_2(100) + 1 = 7.64$, so $D \le 7$. limit $2000 / 5 = 400$. $h$ hidden neurons: $10h + h + h + 1 = 12h + 1$. $12h + 1 \le 400$ gives $h \le 33.25$, so 33. $[10, 33, 1]$: 397 parameters. $[10, 34, 1]$: 409
5. underfitting or overfitting, and what to change? (a) training loss 0.02, validation loss 0.9. (b) training 0.8, validation 0.85, both flat -> (a) overfitting: regularization or dropout, more data, stop earlier. (b) underfitting (both high for this task): wider or deeper, train longer. more data would not help (b)
6. network $[50, 64, 32, 1]$: depth? deep or shallow? which of the three shapes? how many parameters? -> depth 3: two hidden layers and the output. deep: more than one hidden layer. funnel. $50 \times 64 + 64 = 3{,}264$, $64 \times 32 + 32 = 2{,}080$, $32 + 1 = 33$. total 5,377
