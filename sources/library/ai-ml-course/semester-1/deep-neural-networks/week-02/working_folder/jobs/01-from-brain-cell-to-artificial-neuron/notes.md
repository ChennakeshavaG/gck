# Facts for "From a brain cell to an artificial neuron: weights and the bias"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
Earlier posts:
- nodes, layers, hidden layers, feedforward: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- recurrent networks: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- ground truth, loss, mean squared error, training loop: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- when a deep network is worth it, one neuron in short, the bias as $w_0$: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- rules written by a person against rules learned from data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- intercept: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- weighted sum in a linear model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- features on different scales: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- a matrix times a column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/

Later posts, to be named as coming later:
- the perceptron, the next post: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- the activation function in full: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/

## What problem this solves
- known: a neural network = nodes, also called neurons, in layers (link). not yet looked at closely: one neuron. what it computes, which of its numbers training can change, why it needs a bias
- one neuron = simplified copy of a brain cell. so: brain cell first
- setting, reminder: supervised learning. data gives features $x$ and right answer $y$, the ground truth. model computes a guess $\hat{y}$. loss = how far $\hat{y}$ is from $y$. training changes the model's numbers to make the loss small (link)
- ordinary programming: person writes the rules, computer applies them to the input, output comes out. machine learning: computer given inputs with their outputs, learns the mapping from one to the other (link)
- deep learning: same ideas as the rest of machine learning, different architecture. many layers, finds useful patterns in the features by itself. used for very many features and complex data (link)
- people learn by association: linking things that occur together. example: a flame and the feeling of heat. happens in the brain, in its cells and the connections between them

## The biological neuron. Figure `cell`, then figure `reflex`
- brain receives and processes signals with cells called neurons. four main parts:
  - **dendrites**: short branches, receive signals from other neurons
  - **cell body**, or **soma**: combines the incoming signals
  - **axon**: long fibre, carries the neuron's output signal away
  - **synapse**: point where the end of one neuron's axon meets another neuron. signal passes from one to the next there. strength of a synapse = how much effect the signal has on the next neuron
- signal goes one way: in at the dendrites, through the cell body, out along the axon
- `cell`: one brain cell, left to right. dendrites, cell body with its nucleus, axon splitting into three ends, the synapses, the next neuron drawn faintly. arrow below: signal flows
- example, touching something hot. neurons in the palm send a signal towards the brain. brain works out: hot. signal goes back, hand pulls away. many neurons crossed on the way
- `reflex`: three boxes, palm (feels heat), brain (decides), hand (pulls away). arrow = a signal passed along a chain of neurons
- as blocks: each neuron takes an input, processes it, passes its output on. output of one = input of the next
- the picture is simplified. the fastest pull-away is a reflex: handled in the spinal cord, brain is told a moment later. the chain idea is the same: output of one neuron, input of the next
- other quick responses, also signals passed from neuron to neuron: moving out of the way of a vehicle, shutting the eyes when dust blows at them
- size of the brain: about 86 billion neurons, close to $10^{11}$. some older sources: $10^{10}$
- connections per neuron: often given as $10^4$ to $10^5$ = ten thousand to a hundred thousand. a rough figure, varies by kind of cell
- many neurons connect in to each neuron, each neuron connects out to many

## What a computing copy has to do
- four abilities to copy. table, three columns:

| Ability | In the brain | In a network |
| --- | --- | --- |
| Receive input | dendrites | connections bring the inputs |
| Process it | cell body | node computes one number |
| Store what it learned | strength of each synapse | weight on each connection |
| Pass it on | axon | output goes to the next layer |

- **neural network**: a model built from units that do these four things. named after the network of neurons in the brain
- nodes work together: find useful patterns in a complex input, pass them from layer to layer. at the end, an output the task can use: a price, a class

## The artificial neuron. Figure `compare`
- **artificial neuron**: a processing element modelled on the brain cell
- `compare`: brain cell above, artificial neuron below, matching parts at the same left-to-right position. connections under the dendrites, node under the cell body, output under the axon. inputs drawn $x_1$, $x_2$, dots, $x_d$
- inputs $x_1, x_2, \dots, x_d$. $d$ = number of inputs. many books, and later posts, write $n$
- in a neuron that reads the data directly: each input = one feature, so $d$ inputs = $d$ features. in a later layer: inputs = outputs of the layer before
- connections: part of the dendrites. node: part of the cell body, combines what arrives into one number. output edge: part of the axon, carries that number, $\hat{y}$, to wherever it is used
- each connection holds a number, its **weight**. weights: part of the synapse strengths. this is where a neuron keeps what it has learned
- knowledge of a network = numbers stored on its connections, called **parameters**
- full neuron also has an **activation function**: fixed function, applied to the combined number before it is passed on. rough parallel: a brain cell fires only when the combined signal is strong enough (link, later)
- in this post: no activation function yet. combined number passed on unchanged
- simplest neuron with an activation function: the perceptron, subject of the next post (link)
- network: one input per feature, can be a very large number. as many hidden layers as the task needs. hidden layers = layers between input and output (link)

## Weights. Figure `weights`
- each input has a weight of its own: $x_1$ has $w_1$, $x_2$ has $w_2$, up to $x_d$ with $w_d$
- node multiplies each input by its weight, adds the results:

$$
z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d
$$

- $z$: the **weighted sum**. $x_i$: value of input $i$ for one row of data. $w_i$: weight on it
- letter: week 1 used $s$ for a neuron's sum. from here on $z$, the usual letter
- no activation function, no bias yet: $\hat{y} = z$
- same sum as in a linear model (link)
- worked example. inputs 2, 1, 3. weights 0.5, $-1$, 2. ask the reader to work out $z$ before the figure
- $0.5 \times 2 + (-1) \times 1 + 2 \times 3 = 1 - 1 + 6 = 6$, so $z = 6$
- `weights`: that neuron, three inputs, a weight on each connection, $z$ in the node. last line of the figure: the sum and its result, 6. caption must not give the 6
- what a weight says: how strongly $z$ responds to that input. $z$ changes by $w_i$ when $x_i$ goes up by 1 and the other inputs stay the same
  - weight large in size, positive or negative: its input moves $z$ a lot
  - weight near 0: input counts for little
  - negative weight, as $w_2 = -1$ here: $z$ goes down when the input goes up
- condition: comparing two weights to see which feature matters more is fair only when the features are on similar scales. area in square feet and number of rooms are not (link: feature scaling)
- inputs known: from the data, fixed for a given row. weights not known. finding good values for them = what training is for

## The bias. Figure `fans`, then demo `intercept`
- question to the reader, before the figure: $y = mx$ and $y = mx + c$. which one must pass through the origin, the point $(0, 0)$? figure caption must not give the answer
- `fans`: left, five lines of the form y = mx, different slopes, ring at the origin. right, five lines of the form y = mx + c, different slopes and different c, one highlighted, ring where it crosses the y axis, marked c
- $y = mx$: at $x = 0$, $y = 0$ for every slope $m$. every such line goes through the origin. changing $m$ only turns the line about that point
- $y = mx + c$: at $x = 0$, $y = c$. crosses the $y$ axis at height $c$. $c$ = the **intercept** (link)
- slope: which way the line points. intercept: moves the whole line up or down without turning it

### Demo `intercept`: a line with and without an intercept
- shows: three points, (1, 3), (2, 3.5), (3, 4), and one line $y = mx + c$. two sliders, $m$ and $c$. button "bias: on" / "bias: off". top left: equation of the line and its error. thin vertical lines = gaps between points and line. ring = where the line crosses the $y$ axis
- error = mean squared error: average of the squared gaps between points and line (link)
- starts at $m = 1$, $c = 0.5$, error 1.17
- to try first: move $m$ and $c$ until the error is 0
- to try next: tap "bias: on" to switch the intercept off, which pins $c$ at 0. now only $m$ can move. get the error as low as possible
- result, after the demo. intercept on: $m = 0.5$, $c = 2.5$, line through all three points, error 0
- intercept off: best slope about 1.6 (exactly $22/14 = 1.571\dots$), line still misses, error never below about 0.89. slider moves in steps of 0.1, so the lowest it shows is 0.90, at $m = 1.6$
- where $22/14$ comes from, deeper: best slope through the origin = sum of $x \times y$ over sum of $x^2$. $1 \times 3 + 2 \times 3.5 + 3 \times 4 = 22$, $1 + 4 + 9 = 14$
- reason: these three points lie on one line, but not one through the origin. slope can only turn the line. it needs to move up

### The same problem in a neuron
- weighted sum behaves like $y = mx$. every input 0: every product $w_i x_i$ is 0, so $z = 0$ whatever the weights
- changing the weights: turns the neuron's line (with two inputs a flat plane, with more its equivalent), which always still passes through the origin
- fix, same as for the line: add a number of the neuron's own, the **bias**, $b$:

$$
\begin{aligned}
\hat{y} = {} & w_1 x_1 + w_2 x_2 + \dots \\
& + w_d x_d + 1 \cdot b
\end{aligned}
$$

- bias = intercept of the neuron's equation. all inputs 0: output is $b$, no longer forced to 0
- why $1 \cdot b$: bias drawn as a weight on one extra input that is always 1, never another value, so that exactly $b$ is added
- from here on $z$ includes the bias: $z = w_1 x_1 + \dots + w_d x_d + b$. the sum in figure `weights` had no bias = the case $b = 0$

### Questions about the bias
- is the bias there because data may lean in one direction, or count for more along one feature, and the bias balances that? two halves, two answers:
  - how much each feature counts: job of the weights. training sets them
  - data shifted as a whole away from the origin: job of the bias. it moves the line by the amount needed, as $c = 2.5$ did in the demo
- what is wrong with a line through the origin? nothing, when the data lies along one. problem = being forced through it when the data does not
- best line does pass through the origin: training can end at, or very near, $b = 0$. $c = 0$ likewise turns $y = mx + c$ back into $y = mx$
- without $b$: no choice of weights moves the line off the origin
- so the form with a bias contains the form without. covers both cases, training decides
- does the bias matter only where the inputs are 0? no. moves the whole line, changes $\hat{y}$ by the same amount for every input. in the demo, switching it off spoiled the fit at $x = 1$, 2 and 3

## The general form. Figure `general`
- `general`: one neuron, inputs drawn as circles: constant 1, $x_1$, $x_2$, dots, $x_d$. on their connections, highlighted: $b$, $w_1$, $w_2$, $w_d$. output $\hat{y}$. inputs come from the data, except the constant 1. weights and bias = parameters, learned

$$
\hat{y} = \sum_{i=1}^{d} w_i x_i + b
$$

- $\sum_{i=1}^{d}$: add up the term after it for $i = 1, 2, \dots, d$. $b$ is added once, outside the sum. same formula as the long sum, written short
- **parameters** of the neuron: all its weights and its bias. $d + 1$ numbers for $d$ inputs
- inputs fixed by the data. so parameters = the only numbers learning can change. every way of training a network = a way of choosing them
- reminder: bias also written as one more weight, $w_0 = b$, on an input $x_0 = 1$ (link: week 1, one neuron). the input marked 1 in the figure is that $x_0$. both ways give the same number
- open question: how should the weights and the bias change, so that $\hat{y}$ comes close to $y$? next post starts there: each setting of the parameters = one line drawn through the data (link)

## Many neurons at once. Figure `parallel`
- argument that the brain works in parallel:
  - one neuron: about a thousandth of a second (1 ms) to switch
  - recognising a familiar face: about a tenth of a second (0.1 s)
  - $0.1 / 0.001 = 100$. steps done strictly one after another: only about a hundred would fit. far too few for a task that size
  - deeper: some texts allow a full second for recognising a scene. still only about 1,000 steps
  - so very many neurons must work at the same time = **parallel computation**
- artificial network, same idea:
  - inside one neuron: products $w_1 x_1, \dots, w_d x_d$ do not depend on each other. can be computed at the same time, then added
  - neurons of one layer: do not depend on each other. each reads the same inputs through its own weights. whole layer can be computed at once
  - must wait: next layer, needs the outputs of this one. (fully connected layers: all of them)
  - must wait inside a neuron: activation function, needs the whole sum, bias included
- `parallel`: timeline, left to right. three neurons of layer 1 computing at the same time. dashed line, wait for all. then two neurons of layer 2
- in a computer: weighted sums of a whole layer = one matrix product, one row of weights per neuron, then the biases added (link)
- graphics card (GPU): thousands of small cores, does very many of these products at the same time
- Java comparison: a layer = a fork-join. each neuron an independent task given to a thread pool. next layer starts only after `CompletableFuture.allOf(...)` completes for the whole layer

### How far the copy goes
- artificial neuron much simpler than a brain cell. table, three columns:

| | Brain cell | Artificial neuron |
| --- | --- | --- |
| How it works | complex chemistry | a simple formula |
| Signals | analogue, vary continuously | digital, numbers in a computer |
| Learning changes | synapse strengths | weights |
| Parallel work | many cells at once | a layer at once |
| Learns | from experience | by an algorithm |

- two more properties, one on each side:
  - brain is **fault tolerant**: keeps working when some of its cells die
  - artificial network is **deterministic**: same weights, same input, same output every time. condition: no random step switched on while it computes the answer. some networks add one on purpose

## Knowledge lives in the connections. Figure `links`
- **connectionism**: the idea behind all this
  - intelligence comes from very many simple units joined together
  - knowledge stored in the weights of the connections
  - learning changes those weights
  - units work in parallel
- **connectionist machine**: a system built on this idea. a neural network is one
- usually no single neuron holds a fact. what a network knows is spread across many weights
- connections can run three ways: forward to a later neuron, back to an earlier one, a loop from a neuron to itself
- `links`: three small drawings, forward, back, self loop. arrow = direction a value moves
- feedforward network: only the first kind, values move only from input towards output (link: what deep learning is)
- networks with backward connections or loops: can keep something of what they saw a moment before. recurrent networks (link: tour)
- not to be confused with backpropagation: there slopes are sent back during training, in a feedforward network too. the connections still run forward

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_i$ | "x i": the value of input number $i$ |
| $w_i$ | "w i": the weight on input $i$ |
| $d$ | "d": the number of inputs |
| $z$ | "z": the weighted sum, with the bias once there is one |
| $b$ | "b": the bias |
| $\hat{y}$ | "y hat": the neuron's output, the prediction |
| $y$ | "y": the right answer. in the line $y = mx + c$, the height of the line |
| $m$, $c$ | "m", "c": slope and intercept of a straight line |
| $w_0$, $x_0$ | "w zero", "x zero": the bias written as a weight, and its input, always 1 |
| $\sum_{i=1}^{d}$ | "sum over i from 1 to d": add up the term for each $i$ |

## To remember
- brain cell: signals in through dendrites, combined in the cell body (soma), out along the axon. synapses join it to the next cells
- artificial neuron: same shape. inputs along connections, each with a weight. node adds up, one number goes out
- weighted sum $w_1 x_1 + \dots + w_d x_d$. weight = how strongly the output responds to its input. negative weight pulls the sum down as its input goes up
- no bias: line must pass through the origin. bias $b$ = intercept, moves the line without turning it. training can still choose $b = 0$
- general form: weighted sum plus $b$. inputs fixed by the data. $d$ weights and one bias = the parameters, the only numbers training changes
- products of a neuron, and neurons of a layer: can be computed at the same time. next layer waits for the whole layer
- connectionism: knowledge in the connection weights, learning changes them

## Test yourself
1. neuron with inputs $x = (1, 0, 4)$, weights $w = (3, 5, -0.5)$, bias $b = 2$. output? which weight has no effect on this row, and why? -> $3 \times 1 + 5 \times 0 + (-0.5) \times 4 + 2 = 3 + 0 - 2 + 2 = 3$. $w_2 = 5$ has no effect: its input is 0, $5 \times 0 = 0$. for another row with $x_2$ not 0 it would count
2. neuron with one input should give $\hat{y} = 1$ at $x = 1$ and $\hat{y} = 3$ at $x = 2$. find $w$ and $b$. then show that without a bias no weight gives both -> $w + b = 1$ and $2w + b = 3$. subtract the first from the second: $w = 2$. then $b = 1 - 2 = -1$. $\hat{y} = 2x - 1$. check: $2 \times 1 - 1 = 1$, $2 \times 2 - 1 = 3$. without a bias $\hat{y} = wx$: first needs $w = 1$, second needs $w = 1.5$. one weight cannot be both. the two points are not on one line through the origin
3. one neuron predicts a house price from size, number of rooms, age. name every number in its formula, say which are fixed by the data and which learned, count the parameters. how many with 10 features? -> $\hat{y} = w_1 x_1 + w_2 x_2 + w_3 x_3 + b$. $x_1$ size, $x_2$ rooms, $x_3$ age: fixed by the data. $w_1, w_2, w_3, b$: learned, 4 parameters. with 10 features: 10 weights + 1 bias = 11
4. for each part of an artificial neuron, the part of a brain cell it takes the place of: connections the inputs arrive on, weights, node, output edge -> dendrites. synapse strengths. cell body. axon
5. layer of 4 neurons, each reads the same 3 inputs. how many multiplications for one row of data? which can run at the same time? what has to wait? -> $4 \times 3 = 12$. all 12 at the same time, none needs the result of another. each neuron's sum, plus its bias, waits for its own three products. its activation function waits for the sum. next layer waits for all four outputs. (multiplying the bias by 1 not counted)
6. draw from memory a neuron with two inputs and a bias, bias written as $w_0$ on an input $x_0$. write its output as a sum. mark which numbers are fixed, which learned -> three input circles, $x_0 = 1$, $x_1$, $x_2$, each joined to one node by a connection with its weight $w_0$, $w_1$, $w_2$. one output edge to $\hat{y}$. $\hat{y} = w_0 x_0 + w_1 x_1 + w_2 x_2$, the same as $\sum_{i=0}^{2} w_i x_i$. $x_1$, $x_2$ from the data, $x_0$ always 1: all three fixed. $w_0$, $w_1$, $w_2$ learned
