# Facts for "One neuron trained by hand: the forward pass, the chain rule and the update"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- forward and backward pass in outline, backpropagation, chain rule and partial derivative refreshed, chain of two linear neurons, adding over several paths: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- epoch, first defined: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- same derivation for a neuron with no activation function, why the loss needs a chain, local derivative, the half that cancels the 2: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- computational graph, first explained: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- learning rate too small, too large, diverging: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- sigmoid, its slope derived: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- binary cross-entropy, why not squared error with a sigmoid, slope at $z$ is output minus target: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- counting updates in an epoch: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- what a hidden layer adds (the post before this one): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/
- gradient descent and its update rule, for linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/

Later posts, to be named as coming later:
- forward pass of a network with two hidden layers (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/
- backpropagation through that network, three rules: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- overfitting, and training in practice: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/

## What problem this solves
- post before: a hidden layer's weights sit inside a bend (an activation function), so they are found by training, by following slopes back through the bend (link)
- how training does that, on the smallest case: one neuron, one input, sigmoid activation, one example
- already known: the method in outline (link, week 1), and the full derivation for a neuron with no activation (link, week 3)
- new here: one more link in the chain, the sigmoid. every number worked by hand. a second pass, to see that the loss fell
- network with hidden layers: same steps, longer chains. so this is the pattern for the rest of the week

## Training is two passes, then an update. Figure `graph`
- computational graph: a calculation drawn as a chain of values, each computed from the ones before it (link)
- here: $x$ times weight $w$, plus bias $b$, gives the weighted sum $z$. sigmoid turns $z$ into output $y$. loss $L$ compares $y$ with target $t$
- **forward pass**: output from the input, then loss from the output. predicts and measures. changes nothing
- **backward pass**: starts at the loss, works back to $w$ and $b$, finds the slope of the loss for each. = backpropagation (link). it only finds slopes
- update: gradient descent uses the slopes to change $w$ and $b$
- one training step = one forward pass, one backward pass, one update
- `graph`: the neuron as a computational graph. solid arrow above, left to right: forward. dashed arrow below, right to left: backward, slopes of $L$. highlighted circles $w$ and $b$ = the only things training changes

## The example: one input, one target

| Item | Value |
| --- | --- |
| Input | $x = 2$ |
| Weight at the start | $w = 0.5$ |
| Bias at the start | $b = 0.1$ |
| Activation | sigmoid |
| Target | $t = 0.8$ |
| Learning rate | $\eta = 0.1$ |

$$
\sigma(z) = \frac{1}{1 + e^{-z}}, \qquad L = \tfrac{1}{2}(y - t)^2
$$

- letters here: $y$ = the neuron's output, $t$ = the target. most other posts: output $\hat{y}$, target $y$
- sigmoid: squeezes any number to between 0 and 1 (link)
- loss: half the squared error on this one example. half = convenience, cancels the 2 that differentiating the square brings down (link, week 3). lowest point stays where it was
- $\eta$, Greek letter eta: learning rate, scales each step. the Machine Learning posts write $\alpha$ for it
- a sigmoid output is usually trained with binary cross-entropy (link: why not squared error). squared error here: short arithmetic. same method for either loss, only the first link of the chain changes. a question at the end works the cross-entropy version

## The forward pass. Figure `forward`
- three steps, each uses only values already found:

$$
\begin{aligned}
z &= wx + b \\
  &= 0.5 \times 2 + 0.1 = 1.1 \\
y &= \sigma(1.1) = \frac{1}{1 + e^{-1.1}} \approx 0.75 \\
L &= \tfrac{1}{2}(0.75 - 0.8)^2 \\
  &= \tfrac{1}{2}(-0.05)^2 = 0.00125
\end{aligned}
$$

- output 0.75, target 0.8: 0.05 too low. loss 0.00125
- $\sigma(1.1) = 0.7503$ to four places. rounded to 0.75 and the rounded value carried on, as by hand. unrounded values given after the backward pass
- loss measured: forward pass complete
- `forward`: three panels, one per step, one new value highlighted in each: $z$, then $y$, then $L$

## Only the weight and the bias can change
- question to the reader: the loss should be lower. what in the calculation may be changed?
- $x = 2$, $t = 0.8$: data, what the neuron learns from, fixed. left: $w$ and $b$, the **parameters**
- gradient descent update (link):

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}} - \eta \, \frac{\partial L}{\partial w} \\
b_{\text{new}} &= b_{\text{old}} - \eta \, \frac{\partial L}{\partial b}
\end{aligned}
$$

- $\partial L / \partial w$: slope of the loss with respect to $w$ = how fast $L$ changes when $w$ changes, everything else held still. same for $b$
- minus sign: moves each parameter against its slope, downhill. loss goes down, provided $\eta$ is small enough (link, learning rate)
- known: 0.5, 0.1, $\eta = 0.1$. missing: the two slopes. backward pass finds them

## The loss holds no $w$
- question to the reader: where is $w$ in $L = \tfrac{1}{2}(y - t)^2$?
- nowhere. $L$ holds only $y$ (and the fixed $t$). $y = \sigma(z)$ holds only $z$. only $z = wx + b$ holds $w$ and $b$
- so: slope of each link on its own (its **local derivative**), then multiply = chain rule (link, week 3: same argument with no activation)
- sigmoid = one extra link between $z$ and the output:

$$
\frac{\partial L}{\partial w} = \frac{\partial L}{\partial y} \cdot \frac{\partial y}{\partial z} \cdot \frac{\partial z}{\partial w}
$$

- bias: same chain, last link $\partial z / \partial b$
- $\partial y$ and $\partial z$ above and below, as if they cancel, leaving $\partial L / \partial w$: memory aid and check that the chain is joined up. not ordinary fractions, so not a proof (link, week 3)

## The three links, worked. Figure `backward`
- question to the reader, before the answer: differentiate $\tfrac{1}{2}(y - t)^2$ with respect to $y$, $t$ a fixed number
- link 1, loss against output. the 2 from the square cancels the half. inside $y - t$ has slope 1 ($y$ gives 1, constant $t$ gives 0). result = the error, output minus target:

$$
\frac{\partial L}{\partial y} = y - t = 0.75 - 0.8 = -0.05
$$

- link 2, output against $z$ = slope of the sigmoid = sigmoid times one minus itself (link, derived there):

$$
\begin{aligned}
\frac{\partial y}{\partial z} &= \sigma(z)\,(1 - \sigma(z)) = y(1 - y) \\
  &= 0.75 \times 0.25 = 0.1875
\end{aligned}
$$

- $y$ already known from the forward pass: no new exponential
- link 3, from $z = wx + b$. for $w$: $wx$ gives $x$, $b$ constant gives 0. for $b$: $wx$ gives 0, $b$ gives 1. same as the neuron without activation:

$$
\frac{\partial z}{\partial w} = x = 2, \qquad \frac{\partial z}{\partial b} = 1
$$

- multiplied:

$$
\begin{aligned}
\frac{\partial L}{\partial w} &= -0.05 \times 0.1875 \times 2 \\
  &= -0.01875 \\
\frac{\partial L}{\partial b} &= -0.05 \times 0.1875 \times 1 \\
  &= -0.009375
\end{aligned}
$$

- first two factors shared: multiply once. $-0.05 \times 0.1875 = -0.009375$ = slope of $L$ at $z$. weight: that times $x$. bias: that times 1
- slope at $z$ gets a name later, the neuron's error term, and three rules are built on it (link, later)
- `backward`: from $L$ at the bottom, where the slope of $L$ with respect to itself is 1, upwards. each dashed arrow multiplies by the local derivative beside it. each box: slope of $L$ there: 1 at $L$, $-0.05$ at $y$, $-0.009375$ at $z$, $-0.01875$ at $w$, $-0.009375$ at $b$

### Unrounded values

| Quantity | Rounded $y$ | Unrounded |
| --- | --- | --- |
| $y$ | 0.75 | 0.750260 |
| $L$ | 0.00125 | 0.001237 |
| $\partial L / \partial y$ | $-0.05$ | $-0.04974$ |
| $\partial y / \partial z$ | 0.1875 | 0.18737 |
| $\partial L / \partial w$ | $-0.01875$ | $-0.018640$ |
| $\partial L / \partial b$ | $-0.009375$ | $-0.009320$ |

- slopes differ by about 0.6%. no conclusion below depends on it

### What the signs say
- both negative: raising the parameter a little lowers the loss. so the update raises $w$ and $b$
- raising them raises $z$, raises $y$ towards 0.8. for $w$ this needs $x$ positive, as here
- sign comes from link 1: output below target, $y - t$ negative. other two links positive here: sigmoid's slope always positive, $x = 2$ positive. a negative $x$ would turn the weight's sign round (question at the end)

## The update. Figure `update`

$$
\begin{aligned}
w &= 0.5 - 0.1 \times (-0.01875) \\
  &= 0.5 + 0.001875 = 0.501875 \\
b &= 0.1 - 0.1 \times (-0.009375) \\
  &= 0.1 + 0.0009375 = 0.1009375
\end{aligned}
$$

- subtracting a negative step = adding: both rise
- both slopes come from the old $w$ and $b$, then both parameters change together
- weight moves twice as far as the bias: extra factor $x = 2$
- both changes under 0.002: learning rate 0.1 times a slope that is itself small (error only 0.05, sigmoid's slope 0.1875)
- `update`: two columns, $w$ and $b$. old value, slope, step $= 0.1 \times$ slope, new value $=$ old $-$ step

## Pass 2: did the loss fall?
- question to the reader: predict whether $y$ goes up or down, then compute
- forward again with the new values:

$$
\begin{aligned}
z_2 &= 0.501875 \times 2 + 0.1009375 \\
    &= 1.1046875 \\
y_2 &= \sigma(1.1046875) = 0.751137 \\
L_2 &= \tfrac{1}{2}(0.751137 - 0.8)^2 \\
    &= 0.001194
\end{aligned}
$$

- $z_2$, $y_2$, $L_2$: values in the second pass, not of a second neuron
- loss 0.00125 to 0.001194 (from 0.001237 unrounded: the fair comparison, since $y_2$ is not rounded to two places). output 0.7503 to 0.7511, towards 0.8. small step, right direction

## Epochs
- **epoch**: one pass over all the training examples (links, week 2 and week 5)
- here one example only, so one epoch = one forward pass, one backward pass, one update. true only when all the data goes through in one batch
- 1,000 examples ($N = 1000$ rows) in batches of 250: 4 batches, so 4 forward passes, 4 backward passes, 4 updates per epoch
- training for 300 epochs = the whole data gone through 300 times. here: 300 updates
- each repeat starts from the $w$ and $b$ the last update left: forward, backward, update

## When to stop
- **stopping threshold**: a loss chosen in advance, such as 0.0001. training stops once the loss falls below it. output then close to target
- $L = \tfrac{1}{2}(y - t)^2$ below 0.0001 means $y$ within $\sqrt{2 \times 0.0001} = 0.0141$ of the target. coming from below: $y$ above 0.7859
- at $\eta = 0.1$: 81 updates. sigmoid unrounded:

| Updates | $w$, $b$ | $y$ | $L$ |
| --- | --- | --- | --- |
| 0 | 0.500000, 0.100000 | 0.750260 | 0.001237 |
| 1 | 0.501864, 0.100932 | 0.751132 | 0.001194 |
| 2 | 0.503691, 0.101845 | 0.751985 | 0.001153 |
| 10 | 0.517084, 0.108542 | 0.758177 | 0.000875 |
| 81 | 0.580210, 0.140105 | 0.785923 | 0.000099 |

- layout: post's tables have at most three narrow columns, so drop $w$, $b$ into their own small table, or give $y$ and $L$ in one and $w$ and $b$ in another. keep every number
- table unrounded: after one update $w = 0.501864$, $y = 0.751132$. rounded hand working: 0.501875, 0.751137
- each step a little smaller than the one before: as $y$ nears 0.8 the error shrinks. sigmoid's slope hardly changes, 0.187 down to 0.168

## Demo `trainer`: train one neuron
- the same training, live. buttons "1 step", "10 steps", "reset". slider for the learning rate, 0.1 to 5
- each step = one forward pass, one backward pass, one update. numbers at the top ($w$, $b$, $y$, $L$), the dot for $y$ on a short line with the target marked, and the loss curve all follow
- dashed line on the chart = the threshold 0.0001. it says after how many updates the loss first went below
- before pressing anything: guess how many updates a learning rate of 1 needs. then slider to 1, reset, count
- the page must make sense without the demo
- after the demo, the answers:

| Learning rate | Updates to get below 0.0001 |
| --- | --- |
| 0.1 | 81 |
| 0.5 | 16 |
| 1 | 8 |
| 2 | 4 |
| 5 | 1 |

- why: step = rate times slope. larger rate, longer steps
- larger is not always better (link). for this neuron, just past the slider's end:
  - from about 6.2 the first step carries $y$ past 0.8. at 10: 0.750, 0.827, 0.798, then settles at 0.8. overshooting alone does no harm here
  - above about 15.6 it never settles at 0.8. at 20: first step takes $y$ from 0.750 to 0.884, then it keeps jumping between about 0.75 and 0.89
- these limits belong to this neuron and this example. other data, other limits

## Why this is backpropagation. Figure `longer`
- each quantity = function of the one before: $L$ of $y$, $y$ of $z$, $z$ of $w$ and $b$. so the chain rule applies
- found backwards: link next to the loss first, each step back multiplies by one more local derivative. backpropagation in its smallest form
- network with hidden layers: each layer = function of the layer before. weight in an earlier layer reaches the loss through every later layer: longer chain
- one neuron in each layer: one path, slope = product of all its links
- several neurons in a layer: several paths from the weight to the loss. multiply along each path, then add over the paths (link, week 1). backpropagation does this adding layer by layer (link, later)
- `longer`: neuron here, $w \to z \to y \to L$, three links. below it, a weight one layer further back, one neuron per layer: $w_1 \to z_1 \to h \to z_2 \to y \to L$, five links. $h$ = the earlier neuron's output. in this figure $z_2$ = the second neuron's weighted sum, not the second pass

## A formula without the calculus
- question worth asking: must the calculus be redone every time? no. worked once in symbols, the chain is a formula. sigmoid neuron, half the squared error:

$$
\begin{aligned}
\frac{\partial L}{\partial w} &= (y - t)\,y(1 - y)\,x \\
\frac{\partial L}{\partial b} &= (y - t)\,y(1 - y)
\end{aligned}
$$

- everything on the right comes from the forward pass
- update rule = the one linear regression uses: new = old minus learning rate times slope (link, ML). the thetas there play the part of $w$ and $b$. only the slope differs from model to model: each model and loss has its own chain
- large network: far too many weights for one hand-made formula each. chain rule worked once for any neuron in any layer gives three rules, every slope from the forward values (link, later). libraries such as PyTorch and TensorFlow apply the chain rule automatically
- many epochs, a worry: a large network trained too long can fit its training data too closely, then do worse on new data = overfitting. happens in deep learning too (link, later)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x$ | "x": the input |
| $w$, $b$ | "w", "b": the weight and the bias, the two parameters |
| $z$ | "z": the weighted sum, $wx + b$ |
| $\sigma(z)$ | "sigma of z": the sigmoid of $z$ |
| $y$ | "y": the neuron's output, $\sigma(z)$. $\hat{y}$ in most other posts |
| $t$ | "t": the target |
| $L$ | "L": the loss, half the squared error here |
| $\eta$ | "eta": the learning rate |
| $\partial L / \partial w$ | "partial L by partial w": slope of the loss with respect to $w$, everything else held still |
| $z_2$, $y_2$, $L_2$ | "z two", "y two", "L two": the values in the second pass |
| $N$ | "N": number of training examples (rows) |

## To remember
- one training step: forward pass (predict, measure the loss), backward pass (slope of the loss for each parameter), update (each parameter against its slope)
- only the parameters change. input and target are data
- loss holds no $w$: slope found link by link, product of three local derivatives, $(y - t) \cdot y(1 - y) \cdot x$. bias: last factor 1
- $x = 2$, $w = 0.5$, $b = 0.1$, $t = 0.8$: $y \approx 0.75$, $L = 0.00125$, slopes $-0.01875$ and $-0.009375$. with $\eta = 0.1$: $w = 0.501875$, $b = 0.1009375$. second pass $L = 0.001194$
- negative slope: raising the parameter a little lowers the loss
- epoch = one pass over all the training examples. repeat until the loss is below a threshold

## Test yourself
1. same kind of neuron, $w = 0$, $b = 0$, one example $x = 1$, $t = 1$, $\eta = 1$. forward pass, both slopes, new $w$ and $b$, then check that the loss fell -> $z = 0$, $y = 0.5$, $L = \tfrac{1}{2}(0.5 - 1)^2 = 0.125$. links $-0.5$, $0.5 \times 0.5 = 0.25$, 1. both slopes $-0.125$. new $w = 0 - 1 \times (-0.125) = 0.125$, $b = 0.125$. again: $z = 0.25$, $y = 0.5622$, $L = 0.0958$, down from 0.125
2. sigmoid neuron, half the squared error, $x = 3$, forward pass gave $y = 0.6$, target 1. find both slopes without redoing the forward pass -> $0.6 - 1 = -0.4$. $0.6 \times 0.4 = 0.24$. slope at $z$: $-0.096$. $\partial L / \partial w = -0.096 \times 3 = -0.288$. $\partial L / \partial b = -0.096$. forward values are enough
3. worked example with only the input changed, $x = -2$. which way does $w$ move, which way $b$, why do they differ? then numbers -> $z = -0.9$, $y = 0.2891$, still below the target, so slope at $z$ still negative, $b$ rises. weight's slope = that times $x$, $x$ negative, so positive, $w$ falls. with a negative input, lowering $w$ raises $wx$, so raises $y$. numbers: $-0.5109 \times 0.2055 = -0.1050$ at $z$. $\partial L / \partial b = -0.1050$, $\partial L / \partial w = +0.2100$
4. binary cross-entropy with a sigmoid output: slope of the loss at $z$ is simply $y - t$ (link). redo both slopes of the worked example ($y = 0.75$, $t = 0.8$, $x = 2$) and compare -> slope at $z$: $-0.05$. $\partial L / \partial w = -0.05 \times 2 = -0.1$, $\partial L / \partial b = -0.05$. both $1/0.1875 \approx 5.3$ times the squared-error slopes: the sigmoid's slope no longer multiplies them. same learning rate, first step about 5.3 times longer
5. 1,000 examples, batches of 250. someone says one epoch is one forward and one backward pass. what is wrong, how many updates? -> epoch = one pass over all 1,000 examples. $1000 / 250 = 4$ batches: 4 forward, 4 backward, 4 updates. one of each only when all the data is one batch, as with the single example here
6. draw the computational graph of the neuron from memory. forward value on each part, then the slope of $L$ at each part -> $x$ and $w$ into a multiply, $b$ added gives $z$, sigmoid gives $y$, $y$ and $t$ into the loss. values: $x = 2$, $w = 0.5$, $b = 0.1$, $z = 1.1$, $y = 0.75$, $t = 0.8$, $L = 0.00125$. slopes: 1 at $L$, $-0.05$ at $y$, $-0.009375$ at $z$, $-0.01875$ at $w$, $-0.009375$ at $b$
