# Facts for "What a hidden layer adds: learned features and the bend"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- layers, hidden layer, representation, latent space, depth, deep and shallow, feedforward, chain of functions: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- the bias, a weight on an extra input that is always 1: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/
- XOR, linearly separable, stacked linear layers collapse ($6x - 1$ worked), activation function, sigmoid, tanh, ReLU, step: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- what a hidden layer does to XOR, worked in full with other weights, bent boundary in the input space, multi-layer perceptron, the bend and not the number of dimensions: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/
- code that trains one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- sigmoid, logistic regression as one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- softmax: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- polynomial regression, basis functions (powers, Gaussian, sigmoid), linear in the parameters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- mean, standard deviation, standardisation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- same point on another grid, coordinates in a basis: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/

Later posts, to be named as coming later:
- one sigmoid neuron trained by hand, both passes (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/
- forward pass of a network with two hidden layers: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/
- backpropagation through that network: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- choosing activation functions: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- the other thing called a kernel, a small grid of weights slid over an image: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/

## What problem this solves
- known: one neuron = weighted sum of its inputs, then an activation function. with the usual activations (step, sigmoid, tanh, ReLU, none ever falls as the sum grows): one straight boundary at most
- a hidden layer adds two things: features the network computes and learns for itself; a bend between one layer and the next
- easiest to see beside the features a person makes by hand in polynomial regression

## Where this week sits. Figure `course`
- `course`: list of the first six weeks. weeks 1 to 5 marked done, week 6 highlighted
- weeks 1 to 5: perceptron and how it learns. why it cannot compute XOR. code training one neuron (link)
- also loss and output activation for each task:

| Task | Output activation | Loss |
| --- | --- | --- |
| a number (regression) | identity (none) | squared error |
| two classes | sigmoid | binary cross-entropy |
| many classes | softmax (link) | categorical cross-entropy |

- none of the models trained so far had a hidden layer. week 5: several output neurons, still one layer of weights. week 2's XOR network had a hidden layer, weights set by hand, not learned
- this week: every weight of every layer found from data. worked by hand from the next post on (link)

## The deep feedforward network. Figure `dfnn`
- network with one or more hidden layers between input and output = multi-layer perceptron, MLP (link, week 2). a single perceptron has none
- each hidden and output node also adds a bias, drawn as a weight on an extra input always 1 (link)
- **deep feedforward network** (DFNN): neural network with one or more hidden layers between input and output, information flows forward through non-linear transformations
- feedforward: values move one way, input to output
- two uses of "deep". DFNN = name of the whole family, one hidden layer already fits. "deep" on its own = more than one hidden layer. one hidden layer = usually called shallow (link, week 1)
- depth, counted exactly = number of layers that compute, hidden layers and output layer (link, week 1). some sources, and many people in speech, count hidden layers only: one less
- `dfnn`: 3 inputs, two hidden layers of 4 nodes, 1 output. under each layer what it computes, at the bottom the whole chain. so 2 hidden layers, depth 3, deep
- first hidden layer reads only the input: $h_1 = f(x)$. second reads only the first: $h_2 = f(h_1)$. output reads the second: $\hat{y} = f(h_2)$. each put into the next:

$$
\hat{y} = f(f(f(x)))
$$

- here $x$, $h_1$, $h_2$ = lists of values, one per node. each $f$ = one layer's own weighted sums and activation. three different functions, one letter: loose shorthand. with numbers, $\hat{y} = f_3(f_2(f_1(x)))$ (link, week 1)

## Without a bend, layers collapse. Figure `check`
- two layers of weighted sums only = one layer. $h = 2x + 1$, $\hat{y} = 3h - 4$: $\hat{y} = 3(2x + 1) - 4 = 6x - 1$, a single neuron (link, week 2, worked there). brief reminder only
- any number of such layers: still at most one straight boundary (flat cut) for a two-class output
- many relationships are not straight: pixels to the object in an image, words to sentiment, symptoms to the chance of a disease. XOR = the smallest case
- non-linear activation between the layers stops the collapse
- a function $f$ is **linear** when this holds for every pair of numbers $a, b$ and every pair of inputs $x_1, x_2$:

$$
f(a x_1 + b x_2) = a f(x_1) + b f(x_2)
$$

- in this test only: $x_1$, $x_2$ = any two inputs to $f$, $a$, $b$ = any two plain numbers. $b$ here is not a bias
- **non-linear**: equality fails for at least one choice. one failing case is enough
- why not "fails for every choice": with $a = 1$, $b = 0$ both sides are $f(x_1)$ for any function. no function would count as non-linear
- quickest test: $a = b = 1$, $x_1 = x_2 = 1$. compare $f(1 + 1)$ with $f(1) + f(1)$. a failure proves non-linear. a pass proves nothing by itself
- `check`: two plots. straight line $0.5x$: both land on the same spot. sigmoid: $f(1) + f(1)$, the ring, is 0.581 above $f(2)$, the dot

| $f$ | One side | Other side | Verdict |
| --- | --- | --- | --- |
| $0.5x$ | $f(2) = 1$ | $f(1) + f(1) = 1$ | equal |
| sigmoid | $\sigma(2) = 0.881$ | $\sigma(1) + \sigma(1) = 1.462$ | non-linear |
| ReLU, inputs $-1$ and 1 | $f(0) = 0$ | $f(-1) + f(1) = 0 + 1 = 1$ | non-linear |

- $\sigma(1) = 0.731$. $\sigma(z) = 1/(1 + e^{-z})$. $\text{ReLU}(z) = \max(0, z)$
- ReLU passes the test at 1 and 1 ($2 = 1 + 1$): so the inputs $-1$ and 1 are needed, one on each side of its corner
- $0.5x$ is linear for every choice, not only this one:

$$
0.5(ax_1 + bx_2) = a(0.5x_1) + b(0.5x_2)
$$

- a weighted sum with a non-zero bias fails the test too: $f(x) = 2x + 1$: $f(2) = 5$, $f(1) + f(1) = 6$
- **affine** = a linear function plus a constant. graph of an affine function of $x$: still a straight line. affine layers in a chain collapse just the same, as $6x - 1$ showed. in networks they are still called linear
- so what stops the collapse: an activation whose graph is not one straight line. sigmoid, tanh, ReLU (link, later, choosing activation functions)

## The representational space. Figure `spaces`
- each hidden neuron: one number for every input. layer of $m$ neurons: every input gets $m$ new coordinates
- **hidden space** = **representational space** = latent space (link, week 1). three names, one thing: the space the new coordinates live in
- each further layer describes the input again, in another new space
- the hope, not a guarantee: in the last hidden layer's space one straight line (flat cut) splits the classes. output neuron draws it
- AND, OR: one line already splits their corners, no new space needed. XOR needs one (link, week 2)
- `spaces`: XOR corners before and after a hidden layer of two sigmoid neurons, one acting as OR, one as NAND. triangles = XOR gives 1, squares = XOR gives 0. hidden outputs rounded to 0 and 1
- from here $h_1$, $h_2$ = the outputs of the two neurons in one hidden layer, two single numbers. in the chain above they were whole layers
- weights of this network:

$$
\begin{aligned}
h_1 &= \sigma(20x_1 + 20x_2 - 10) \\
h_2 &= \sigma(-20x_1 - 20x_2 + 30) \\
\hat{y} &= \sigma(20h_1 + 20h_2 - 30)
\end{aligned}
$$

- each hidden neuron draws one straight line across the input space: $h_1$ (OR) at $x_1 + x_2 = 0.5$, $h_2$ (NAND) at $x_1 + x_2 = 1.5$. about 1 on one side, about 0 on the other (at the corners; close to the line the values lie between)
- large weights, 20: sigmoid close to a step at the corners

| Corner | Lands at $(h_1, h_2)$, rounded | XOR |
| --- | --- | --- |
| (0, 0) | (0, 1) | 0 |
| (0, 1) and (1, 0) | (1, 1) | 1 |
| (1, 1) | (1, 0) | 0 |

- both triangles on $(1, 1)$. output line $h_1 + h_2 = 1.5$, from $20h_1 + 20h_2 - 30 = 0$, separates them from the squares
- each hidden neuron = one line. output neuron combines them. here XOR = OR and NAND both true
- another hand-set XOR network: week 2 (link), step neurons, OR and AND, works all corners and shows the bent boundary in the input space. many weight settings compute XOR
- the arithmetic of the corner (1, 1) is a question in the test: do not work it here

### New description, same input
- week 2 says a hidden layer "moves" the points: way of speaking for new coordinates. the input itself stays as it was, its description changes
- $(1, 2)$ in a plane written as $(1, 2, 0)$ in three dimensions: same point, one more coordinate
- point measured on a different grid: keeps its place, coordinates change (link, basis)
- hidden layer goes further than either: two different inputs can get the same new coordinates, or nearly, as the two triangles do

### Space, not "more dimensions"
- dimensions of a layer's space = number of neurons in the layer. more than the input, as many (two in the figure), or fewer. so "a different space" is a better phrase than "more dimensions"
- without the bend no number of neurons helps (link, week 2)
- input space and output space are not the same. nothing is projected back to the input space: network runs forward only. output, a class or a number, lives in a space of its own, computed from the last hidden layer's coordinates (link, week 2)

## Hand-made features against learned ones. Figure `columns`
- polynomial regression gives each input new coordinates too: powers of $x$ as new columns. linear regression fits a weight to each column (link)
- **Gaussian** transformation: places each point by its distance from a centre:

$$
\phi(x) = e^{-(x - \mu)^2 / (2s^2)}
$$

- $\phi(x)$, "phi of x": the new column. $\mu$, "mu": the centre. $s$: width of the bump, above 0. letter $s$, since $\sigma$ is the sigmoid here
- centre and width: free choices. chosen here: $\mu$ = mean of the column, $s$ = its standard deviation (link, feature scaling)
- column 1, 2, 3, 4: $\mu = 2.5$, $s = 1.118$. population standard deviation, divides by 4, not 3: $\sqrt{(2.25 + 0.25 + 0.25 + 2.25)/4} = \sqrt{1.25}$
- standardisation, $(x - \mu)/s$: same two numbers, used differently
- Gaussian at $x = 1$: $(1 - 2.5)^2 = 2.25$, $2s^2 = 2.5$, $e^{-0.9} = 0.407$. at $x = 2$: $e^{-0.25/2.5} = e^{-0.1} = 0.905$

| $x$ | $x^2$ | $x^3$ | Gaussian | $(x - \mu)/s$ |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0.407 | $-1.342$ |
| 2 | 4 | 8 | 0.905 | $-0.447$ |
| 3 | 9 | 27 | 0.905 | 0.447 |
| 4 | 16 | 64 | 0.407 | 1.342 |

- `columns`: each new column plotted against $x$. squares and Gaussian bend. standardised column: a straight line through its four points
- Gaussian gives 1 and 4 the same value: both 1.5 from the centre
- standardisation only shifts and stretches: no bend
- question to the reader: how is a hidden layer different from these hand-made columns?
- powers above the first and the Gaussian share three properties. a hidden layer shares the first and differs on the last two:
  1. non-linear in $x$. a straight-line fit to these columns is a curve when drawn against $x$
  2. weights stay outside them. $\theta_0 + \theta_1 x + \theta_2 x^2$: each weight multiplies a number known once $x$ is known. **linear in the weights** (= linear in the parameters, link). so still fitted as linear regression, same closed form or same gradient descent
  3. a person chooses them before training: which powers, where the bump sits, how wide. using the mean and standard deviation is also a person's choice

### The hidden neuron's feature
- $\sigma(wx + b)$: also non-linear in $x$ (when $w$ is not 0). but its weights $w$, $b$ sit inside the bend, and training learns them
- **basis function**: a fixed function that makes a new column from $x$, as $x^2$ and the Gaussian do (link)
- same shape as the sigmoid basis function $\sigma((x - \mu)/s)$ of that post, for $w > 0$: $w = 1/s$, $b = -\mu/s$
- (deeper) negative $w$: falling step, $= 1 - \sigma(-wx - b)$, so a rising step turned over
- difference = who sets the numbers. basis-function regression: a person fixes $\mu$ and $s$. network: training finds $w$ and $b$ together with the output weights
- so a network with one hidden layer and a plain weighted sum at the output = a basis-function model that learns its own basis functions
- price: no longer linear in its weights. no closed form in general. gradients must be followed back through the bend = backpropagation (link, later)

| Transformation | Bends the curve in $x$? | Linear in the weights? | Who chooses it |
| --- | --- | --- | --- |
| Powers $x^2$, $x^3$ | yes | yes | a person |
| Gaussian bump | yes | yes | a person (here, the mean and spread) |
| Standardisation $(x - \mu)/s$ | no | yes | a person (here, the mean and spread) |
| Hidden neuron $\sigma(wx + b)$ | yes | no | training |

- question: could an activation function replace $x^2$ in polynomial regression? yes. two cases:
  - shape fixed in advance, as a column $\sigma(x - 2)$: no longer polynomial, still linear regression, with a sigmoid basis function
  - numbers inside learned: a network with one hidden layer

### Kernels (deeper, short)
- **kernel** here: a fixed function, chosen before training, that builds features from the input, usually by scoring how similar two inputs are. support vector machines use one
- RBF (radial basis function) kernel, built on the same Gaussian bump; Laplace kernel. formula fixed before training, hand-chosen like basis functions
- different thing with the same name: the small grid of weights a convolutional network slides over an image, learned in training (link, later)

## Is a layer a change of basis? Figure `grid`
- question worth asking: a layer contains a matrix operation, so is it only a change of basis?
- layer first computes $Wx + b$: weight matrix $W$, one row of weights per neuron, multiplies the input list $x$. bias list $b$ shifts the result. here $b$ is a list, one bias per neuron
- later post on two hidden layers writes the same product as $xW$: $x$ as a row, $W$ turned on its side (link)
- $W$ square and invertible: $Wx$ = the input written in the coordinates of another basis = a **change of basis** (link, basis)
- usually $W$ is not square, such as 3 inputs into 4 neurons: maps to a space with another number of dimensions
- either way straight lines stay straight (or, for some $W$, a line shrinks to a point). never curved
- `grid`: grid of inputs with one highlighted straight line. after the weights: tilted, stretched, every line straight. after a sigmoid on each coordinate: curved
- so classes no line splits before the weights cannot be split by a line after them: that line would be a line in the old coordinates too
- the activation function bends the grid. no change of basis can. the bend is what can make the new coordinates useful
- short answer: weights = at most a change of coordinates plus a shift. bend = the new part

## A neuron is linear regression plus a bend
- linear regression, two inputs: $\hat{y} = w_1x_1 + w_2x_2 + b$. the same through the sigmoid:

$$
\hat{y} = \frac{1}{1 + e^{-(w_1x_1 + w_2x_2 + b)}}
$$

- = logistic regression, the model for two classes (link, week 4)
- $w_1$, $w_2$: weights of the inputs $x_1$, $x_2$. $b$: the bias, one number. $\hat{y}$: the output, between 0 and 1
- one sigmoid neuron = linear regression's sum, then a bend. network = many of them, layer on layer, one layer's outputs = the next layer's inputs
- same form of sum only. logistic regression is trained with its own loss, binary cross-entropy
- data a straight line describes: linear regression is enough. network worth its cost when the data is non-linear
- network for real data: thousands or millions of weights, too many to set by hand, so learned. forward pass: output and loss. backward pass: how each weight should change
- next post: both passes for one sigmoid neuron (link). then a network with two hidden layers: forward (link), backward (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x$ | "x": the input, one number or a list |
| $h_1$, $h_2$ | "h one", "h two": in the chain, all the values of hidden layers 1 and 2. in the XOR network, the outputs of two neurons in one layer |
| $\hat{y}$ | "y hat": the network's output |
| $f$ | "f": any function. in the chain, one layer's sums and activation |
| $m$ | "m": number of neurons in a layer = number of new coordinates |
| $\sigma(z)$ | "sigma of z": the sigmoid of $z$ |
| $\phi(x)$ | "phi of x": a new column made from $x$ |
| $\mu$, $s$ | "mu", "s": centre and width of a basis function. here the column's mean and standard deviation |
| $\theta_0$, $\theta_1$ | "theta zero", "theta one": weights of a regression model |
| $W$ | "W": a layer's weights as a matrix, one row per neuron |
| $w$, $b$ | "w", "b": a neuron's weight and bias. in the test of linearity, $b$ is any number |

## To remember
- DFNN: one or more hidden layers, information flows forward through non-linear transformations. deep on its own = more than one hidden layer. each layer a function of the one before: $\hat{y} = f(f(f(x)))$ for two hidden layers
- linear: $f(ax_1 + bx_2) = af(x_1) + bf(x_2)$ for every choice. non-linear: fails for at least one. $\sigma(2) = 0.881$, $\sigma(1) + \sigma(1) = 1.462$
- layers of weighted sums collapse into one. a non-linear activation between them stops it
- hidden layer: new coordinates in a hidden (representational, latent) space, one dimension per neuron. the hope: one straight line splits the classes there
- polynomial, Gaussian features: bend in $x$, linear in the weights, chosen by a person. hidden neuron $\sigma(wx + b)$: weights inside the bend, learned
- weights keep straight lines straight. the activation function bends them

## Test yourself
1. test $f(a x_1 + b x_2)$ against $a f(x_1) + b f(x_2)$ with $a = b = 1$, $x_1 = 1$, $x_2 = 2$, for $f(x) = 3x$ and $f(x) = x^2$. which is linear? why does one passing case not prove it? -> $3x$: $f(3) = 9$, $f(1) + f(2) = 3 + 6 = 9$, equal. $x^2$: $f(3) = 9$, $f(1) + f(2) = 1 + 4 = 5$, non-linear, one failure is enough. $3x$ is linear because $3(ax_1 + bx_2) = a(3x_1) + b(3x_2)$ for every choice. one pass shows only that one case
2. which are linear in their trained weights? (a) $\theta_0 + \theta_1 x + \theta_2 x^3$. (b) $\theta_1 \sigma(x - 2) + \theta_2 \sigma(x - 4)$. (c) $v \sigma(wx + b)$, with $v$, $w$, $b$ all trained. (d) $\theta_1 e^{\theta_2 x}$ -> (a) yes, each weight multiplies a known number. (b) yes, two sigmoids of fixed shape = basis functions. (c) no, $w$ and $b$ inside the sigmoid. (d) no, $\theta_2$ inside the exponential
3. the XOR network of this post: $z_1 = 20x_1 + 20x_2 - 10$, $z_2 = -20x_1 - 20x_2 + 30$, $z = 20h_1 + 20h_2 - 30$, a sigmoid after each. trace (1, 1): $z_1$, $z_2$, $h_1$, $h_2$, $z$, output. where does it land in the hidden space? then the other three corners -> $z_1 = 20 + 20 - 10 = 30$, $h_1 = \sigma(30) \approx 1$. $z_2 = -20 - 20 + 30 = -10$, $h_2 = \sigma(-10) \approx 0.00005$, about 0. $z = 20 + 0 - 30 = -10$ (unrounded $h$ values: $-9.999$). output $\sigma(-10) \approx 0.00005$, about 0 = XOR of 1 and 1. lands at $(1, 0)$, a square, below the line $h_1 + h_2 = 1.5$. all corners, $z$ from rounded $h$:

| Corner | $z_1$, $z_2$ | $z$ | Output |
| --- | --- | --- | --- |
| (0, 0) | $-10$, 30 | $-10$ | about 0 |
| (0, 1) | 10, 10 | 10 | about 1 |
| (1, 0) | 10, 10 | 10 | about 1 |
| (1, 1) | 30, $-10$ | $-10$ | about 0 |

4. which could make XOR splittable by one straight line? (a) rotating the axes by 45 degrees. (b) standardising each input. (c) multiplying by an invertible 2 by 2 matrix and adding a vector. (d) two weighted sums of the inputs, each through ReLU -> only (d). a, b, c keep straight lines straight, corners stay unsplittable. ReLU bends. example: $h_1 = \text{ReLU}(x_1 + x_2)$, $h_2 = \text{ReLU}(x_1 + x_2 - 1)$ send (0, 0), (0, 1), (1, 0), (1, 1) to $(0, 0)$, $(1, 0)$, $(1, 0)$, $(2, 1)$. $h_1 - 2h_2$ there: 0, 1, 1, 0. line $h_1 - 2h_2 = 0.5$: both triangles on one side, both squares on the other. "could": not every choice of the two sums works
5. 2 inputs, one hidden layer of 3 sigmoid neurons, 1 output. a deep feedforward network by the definition here? deep? its depth? which week 4 model is left when the hidden layer is taken out and the output is a sigmoid? -> yes, one or more hidden layers is enough. not deep on its own: one hidden layer, called shallow. depth 2 = hidden and output layer. 1 if only hidden layers are counted. left: logistic regression, one sigmoid neuron
6. after training, a hidden neuron computes $\sigma(2x - 5)$. centre $\mu$ and width $s$ of the sigmoid basis function $\sigma((x - \mu)/s)$ of the same shape? what differs, if the curves are the same? -> $w = 1/s = 2$, so $s = 0.5$. $b = -\mu/s = -5$, so $\mu = 5 \times 0.5 = 2.5$. check: $(x - 2.5)/0.5 = 2x - 5$. differs: who set the numbers. a person fixes $\mu$ and $s$ before training, model stays linear in its weights. network found 2 and $-5$ by training, gradient followed back through the sigmoid
