# Facts for "XOR, the limit of one line, and the activation function"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the perceptron, step function, $C_0$ and $C_1$, decision boundary, the demo with three sliders and an XOR button: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- AND, OR, NAND, NOR, NOT by one perceptron, the perceptron learning algorithm, convergence theorem, the program's XOR run, why the step blocks gradient descent: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- linearly separable named with a ring of points, first short look at why a neuron needs a bend: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- layers, hidden layer, a chain of functions, the $6x - 1$ question in its test: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- line, plane, hyperplane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/

Later posts, to be named as coming later:
- the next post, a network with two hidden neurons that splits XOR: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/
- one neuron for regression, identity activation: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- the sigmoid in full, for classification: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- choosing between activation functions, their slopes, the vanishing gradient: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/

## What problem this solves
- known (link, perceptron): $z = w_1 x_1 + w_2 x_2 + b$, output 1 if $z \ge 0$, else 0. border between the two answers = the straight line $z = 0$
- known (link, how a perceptron learns): right weights give AND, OR, NAND, NOR, NOT. it can also learn them from the truth tables
- XOR: a gate just as small, two inputs, four rows. no weights work. no straight line splits its two classes
- first idea, more layers of weighted sums: changes nothing
- what works: a function with a bend after each weighted sum = the activation function
- this post: why each of these three is so

## One line is enough when the data allows it. Figure `separable`
- AND, OR, NAND, NOR, NOT: rows with output 1 fit on one side of a straight line, rows with output 0 on the other. so one perceptron is enough
- OR: one row with output 0, (0, 0), three with output 1. line just past (0, 0) splits them. AND: the same at the opposite corner, (1, 1)
- **linearly separable**: two sets of points in $d$ dimensions, and a flat boundary of $d - 1$ dimensions has all of one set on one side, all of the other set on the other side. that flat boundary = a **hyperplane** (link, hyperplanes)

| Features $d$ | The hyperplane is |
| --- | --- |
| 1, as in NOT | a single point on the number line |
| 2 | a line |
| 3 | a plane |

- equation: $\mathbf{w}^\top \mathbf{x} + b = 0$, weights not all 0. that is a neuron's weighted sum set to zero. $\mathbf{w}^\top \mathbf{x}$ = dot product, $w_1 x_1 + \dots + w_d x_d$
- named before with a ring of points no line can split (link, week 1)
- one separating line exists: then infinitely many do. finite set of points, so there is some room: shift or turn the line a little, each class still on its own side
- trained perceptron ends on one of them. which one: depends on the starting weights, the order of the rows, and the learning rate when the start is not 0
- `separable`: two panels. left: triangles and squares, one solid line splits them, two dashed lines do too: many work. right: two arcs hooked into each other, not linearly separable, every straight line leaves some triangles and some squares on the same side, only a curve goes between
- why it matters for learning (link, how a perceptron learns): linearly separable: the algorithm stops after a finite number of updates (convergence theorem). otherwise: never stops. stopping needs a whole pass with every row right, and that would be a separating line

## XOR. Figure `xor`
- **XOR**, short for "exclusive or": 1 when the two inputs differ, 0 when they are the same
- question to the reader first, before the table: what are its four outputs?

| $x_1$ | $x_2$ | $x_1$ XOR $x_2$ |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

- each row = a corner of the unit square. output 0 = class $C_0$. output 1 = class $C_1$
- second question, before the figure: draw one straight line with (0, 0) and (1, 1) on one side, (0, 1) and (1, 0) on the other. can it be done? -> no
- `xor`: four small plots. squares = output 0, on one diagonal. triangles = output 1, on the other. first three plots: one line each, tinted side answers 1, a corner drawn as an outline = on the wrong side. fourth plot: the two diagonals, crossing at the centre, corners labelled
  - line 1: cuts (0, 0) off from the rest. (1, 1) stays with the triangles, wrong. 3 of 4 right
  - line 2: the opposite, cuts (1, 1) off, (0, 0) wrong. 3 of 4 right
  - line 3: upright through the middle, left and right half. one point of each class on each side. 2 of 4 right
- turning or shifting: swaps one wrong corner for another
- the demo with sliders (link, perceptron post): choose XOR, move all three. at least one corner always stays an outline = wrong
- so XOR is not linearly separable, no single perceptron computes it = the **XOR problem**
- best any line can do: 3 of 4
- 16 gates with two inputs exist. a single perceptron computes 14. the two it cannot: XOR and its opposite **XNOR**, 1 when the inputs are equal. every gate with one input can be computed. so these two are the smallest logic gates out of reach. claim is about logic gates only, not about all data

## Why no line can work
- trying lines shows only that those lines fail. two short proofs cover every line

### By the four conditions
- perceptron says 1 when $z \ge 0$. so one condition per row on $w_1$, $w_2$, $b$ (same method as for AND and OR, link)

| Row | $z$ | XOR needs |
| --- | --- | --- |
| (0, 0), 0 | $b$ | $b < 0$ |
| (0, 1), 1 | $w_2 + b$ | $w_2 + b \ge 0$ |
| (1, 0), 1 | $w_1 + b$ | $w_1 + b \ge 0$ |
| (1, 1), 0 | $w_1 + w_2 + b$ | $w_1 + w_2 + b < 0$ |

- add the two middle conditions, work towards the last row's $z$:

$$
\begin{aligned}
w_1 + w_2 + 2b &\ge 0 \\
w_1 + w_2 + b &\ge -b \\
w_1 + w_2 + b &> 0
\end{aligned}
$$

- line 1: rows (0, 1) and (1, 0) added. line 2: $b$ subtracted from both sides. line 3: row (0, 0) needs $b < 0$, so $-b > 0$
- result: $z$ of row (1, 1) is above 0, perceptron says 1. XOR needs 0. contradiction
- no $w_1$, $w_2$, $b$ meet all four. so no line separates the classes

### By geometry, fourth plot of `xor`
- one side of a line = a half-plane. two points in the same half-plane: the straight segment between them stays inside it
- diagonal from (0, 1) to (1, 0) and diagonal from (0, 0) to (1, 1): cross at the centre (0.5, 0.5)
- both triangles on one side: whole first diagonal on that side, centre too
- both squares on the other side: whole second diagonal there, centre too
- centre cannot be on both sides. no such line

### The experiment agrees
- the program of the post before (link, how a perceptron learns): XOR used all 100 epochs (passes over the four rows), ended with 1 row of 4 right
- 1 of 4 is below the best possible 3 of 4: the rule corrects one wrong row after another, stops wherever the last correction left it. it does not look for the best line
- history: limit of a single perceptron set out in 1969, Marvin Minsky and Seymour Papert, book *Perceptrons*

## Stacking linear layers does not help. Figure `stack`
- first idea: a hidden layer, between input and output (link, what deep learning is). each layer = a function of the layer before: $h = g_1(x)$, $\hat{y} = g_2(h)$, so $\hat{y} = g_2(g_1(x))$. $g_1$, $g_2$: one whole layer each, with its own weights
- smallest case: one input, one hidden node, one output, each only a weighted sum plus bias:

$$
\begin{aligned}
h &= w_1 x + b_1 \\
\hat{y} &= w_2 h + b_2
\end{aligned}
$$

- index now = the layer: $w_1, b_1$ of the hidden node, $w_2, b_2$ of the output. before, $w_1$ and $w_2$ were the weights of two inputs. say so
- question first: put the first into the second, write $\hat{y}$ with $x$ alone

$$
\begin{aligned}
\hat{y} &= w_2 (w_1 x + b_1) + b_2 \\
&= (w_2 w_1)\, x + (w_2 b_1 + b_2)
\end{aligned}
$$

- a number times $x$ plus a number = one linear neuron, weight $w_2 w_1$, bias $w_2 b_1 + b_2$. hidden layer added parameters, no new shapes
- numbers: $w_1 = 2$, $b_1 = 1$, $w_2 = 3$, $b_2 = -4$: $\hat{y} = 3(2x + 1) - 4 = 6x - 1$. check $x = 1$: chain $h = 3$, $\hat{y} = 5$. one step: $6 \times 1 - 1 = 5$
- same $6x - 1$ as in the test of an earlier post (link, what deep learning is)
- `stack`: the chain $x$, $h$, $\hat{y}$ with these weights and biases. below, three plots: $h = 2x + 1$, $\hat{y} = 3h - 4$, and the whole, $\hat{y} = 6x - 1$. all three straight lines. slope $6 = 3 \times 2$
- any number of inputs, nodes, layers. a layer: $\mathbf{h} = W_1 \mathbf{x} + \mathbf{b}_1$. $W_1$: matrix, one row of weights per node. $\mathbf{b}_1$: vector, one bias per node. next layer:

$$
\begin{aligned}
&W_2 (W_1 \mathbf{x} + \mathbf{b}_1) + \mathbf{b}_2 \\
&= (W_2 W_1)\, \mathbf{x} + (W_2 \mathbf{b}_1 + \mathbf{b}_2)
\end{aligned}
$$

- one matrix times $\mathbf{x}$ plus one vector = a single linear layer again. third layer: the same step once more
- so: any number of linear layers and one output cut at a threshold: decision boundary is one hyperplane (weights not all 0 after multiplying out). cannot solve XOR
- question worth asking: does making the network deeper alone bring in nonlinearity? -> no
- shorter version seen before (link, week 1 why deep learning)
- comparison for a programmer: HTML Canvas transforms. a `scale` then a `translate` are stored as one matrix. any number of them still one
- deeper: strictly, in mathematics "linear" has no added constant, weighted sum plus bias is called affine. in this field both are called linear

## The activation function. Figure `neuron`
- the fix: bend each neuron's weighted sum before passing it on

$$
\begin{aligned}
z &= \sum_{i=1}^{d} w_i x_i + b \\
\hat{y} &= f(z)
\end{aligned}
$$

- $d$: number of inputs. $x_i$: inputs. $w_i$: their weights. $b$: bias. $z$: weighted sum. $f$: activation function
- `neuron`: two stages. inputs 1, $x_1$, $x_2$ to $x_d$ into the sum, giving $z$. then the box $f$, highlighted, giving $\hat{y}$
- **activation function**: a fixed function applied to a neuron's weighted sum $z$. its result = the neuron's output, what the next layer reads
- fixed: chosen when the network is designed. training changes weights and biases, not $f$
- between layers it must be **nonlinear**: graph not one straight line. otherwise the layers collapse into one, as shown. **nonlinearity**: the property of not being linear. such an $f$ "adds nonlinearity" to the network
- exception, the output neuron: when it predicts a number it often uses the **identity**, $f(z) = z$, passes $z$ on unchanged. linear, and no harm there: the bend is needed between layers (link, later, regression)
- the perceptron already has one: the step, 1 when $z \ge 0$, 0 when $z < 0$. chosen because a gate answers 0 or 1. perceptron = neuron whose activation is the step
- one bent neuron alone does not solve XOR. step, sigmoid, tanh, ReLU: each rises with $z$ or stays level, never falls. so "output above some level" = "$z$ above some value". boundary still a straight line
- condition: true for functions that never fall as $z$ grows, as these four. deeper: a function that falls and rises, such as $|z|$, can do more: $z = x_1 - x_2$, then 1 when $|z| \ge 0.5$, gives 0, 1, 1, 0 = XOR. not one of the usual choices
- the bend pays off when a further layer reads the bent outputs of several neurons
- which $f$ at the output: depends on the range the problem needs. 0 to 1 to read it as a probability. $-1$ to 1. 0 and above. any number: identity

## Three common choices. Figure `curves`, then demo `activations`
- `curves`: four small plots, same axes, $z$ from $-4$ to 4. step: jumps from 0 to 1. sigmoid: same rise, smooth. tanh: smooth, from $-1$ to 1. ReLU: 0 for negative $z$, $z$ itself above 0

### Sigmoid

$$
\sigma(z) = \frac{1}{1 + e^{-z}}
$$

- any number in, a number between 0 and 1 out, never exactly 0 or 1. $e \approx 2.718$, base of the natural logarithm
- large positive $z$: $e^{-z}$ close to 0, $\sigma(z)$ close to 1. large negative $z$: $e^{-z}$ huge, $\sigma(z)$ close to 0
- $z = 0$: $e^0 = 1$, $\sigma(0) = 1/2$
- $z = 2$: $e^{-2} \approx 0.135$, $\sigma(2) \approx 1/1.135 \approx 0.881$
- between 0 and 1, like a probability, so can be read as one: 0.881 = an 88% chance that the answer is 1. how good that reading is depends on training
- a smooth step. slope above 0 everywhere, so gradient descent can use it. the step's slope is 0, or missing at the jump (link, how a perceptron learns)
- in full later (link, week 4)

### Tanh
- **tanh**, the hyperbolic tangent. same S shape, range $-1$ to 1, ends never reached

$$
\tanh z = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}
$$

- $z = 0$: top $1 - 1 = 0$, $\tanh 0 = 0$
- $z = 1$:

$$
\begin{aligned}
\tanh 1 &= \frac{2.718 - 0.368}{2.718 + 0.368} \\
&= \frac{2.350}{3.086} \approx 0.762
\end{aligned}
$$

- a sigmoid stretched to twice the height, moved down by 1, squeezed sideways to half the width: $\tanh z = 2\sigma(2z) - 1$. check $z = 1$: $2 \times 0.881 - 1 = 0.762$
- outputs centred on 0: negative for negative $z$, positive for positive $z$

### ReLU
- **ReLU**, rectified linear unit. negative numbers become 0, the rest unchanged

$$
\text{ReLU}(z) = \max(0, z)
$$

- two straight pieces, one bend at 0. enough to be nonlinear
- slope 0 where $z < 0$, slope 1 where $z > 0$. at $z = 0$ exactly: a corner, no slope. programs use 0 there
- no upper limit. does not keep its output in a fixed range, unlike sigmoid and tanh
- cheap to compute. a very common choice for hidden layers of deep networks
- how to choose between them: later (link, week 6)

### Values side by side

| $z$ | step | sigmoid | tanh | ReLU |
| --- | --- | --- | --- | --- |
| $-2$ | 0 | 0.119 | $-0.964$ | 0 |
| 0 | 1 | 0.5 | 0 | 0 |
| 1 | 1 | 0.731 | 0.762 | 1 |
| 2 | 1 | 0.881 | 0.964 | 2 |

### Demo `activations`
- one slider for $z$, from $-4$ to 4 in steps of 0.1, starts at 1. a dot on each of the four curves at that $z$, value printed above each plot. ReLU's dot leaves the plot when $z$ is large, its value is still printed
- to try: drag from $-4$ to 4. where do the outputs change fast, where hardly?
- then: find the first $z$ where the sigmoid passes 0.95. what does tanh give there?
- after the demo: sigmoid is 0.948 at $z = 2.9$, 0.953 at $z = 3$. tanh at 3 is 0.995
- beyond about $z = 3$, and below about $-3$: sigmoid and tanh almost flat. a large change in $z$ moves the output very little. ReLU keeps rising at the same rate for every positive $z$

## With a bend, the stack no longer collapses. Figure `bend`
- the same chain, ReLU on the hidden node, output still a plain weighted sum:

$$
\begin{aligned}
h &= \max(0,\, 2x + 1) \\
\hat{y} &= 3h - 4
\end{aligned}
$$

- two cases:
  - $2x + 1 < 0$, so $x < -0.5$: $h = 0$, $\hat{y} = -4$ whatever $x$ is
  - $x \ge -0.5$: $h = 2x + 1$, $\hat{y} = 6x - 1$ as before

| $x$ | Without ReLU | With ReLU |
| --- | --- | --- |
| $-1$ | $-7$ | $-4$ |
| $-0.5$ | $-4$ | $-4$ |
| 0 | $-1$ | $-1$ |
| 1 | 5 | 5 |

- `bend`: top, no activation: one straight line $6x - 1$. bottom, ReLU between: flat at $-4$ until $x = -0.5$, then slope 6. dot at the bend. dashed = the line without the ReLU
- straight line: same slope everywhere. this one has slope 0, then 6. so no single weight and bias give it. two layers no longer collapse into one neuron
- one hidden ReLU node: one bend, at the input where its $z$ crosses 0 (needs its weight and its outgoing weight not 0)
- several hidden nodes: a bend each, in different places when their weights and biases differ. next layer adds them with its own weights. result: many straight pieces joined, can follow a curve
- two inputs: same thing for the decision boundary, it can turn corners and go around a class
- next post: a network with two hidden neurons that splits XOR (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $z$ | "z": a neuron's weighted sum, bias included |
| $d$ | "d": the number of inputs |
| $\mathbf{w}^\top \mathbf{x}$ | "w transpose x": the dot product of the weights with the inputs |
| $f$ | "f": the activation function |
| $\hat{y}$ | "y hat": the output |
| $h$ | "h": the value of a hidden node |
| $w_1, b_1$ and $w_2, b_2$ | in a chain: weight and bias of the first layer, and of the second |
| $W_1$, $\mathbf{b}_1$ | "capital W one", "b one": the weight matrix and the biases of a whole layer |
| $\sigma(z)$ | "sigma of z": the sigmoid |
| $\tanh z$ | "tanch z" or "tan h z": the hyperbolic tangent |
| $e$ | "e": the number 2.718..., base of the natural logarithm |
| $\max(0, z)$ | "max of zero and z": the larger of the two |

## To remember
- linearly separable: a hyperplane of $d - 1$ dimensions splits the two classes, a line in 2D, a plane in 3D. then infinitely many do, a single perceptron is enough, and its learning rule finds one
- XOR: 1 when the inputs differ. classes on the two diagonals of the square. the four conditions on $w_1$, $w_2$, $b$ cannot all hold. best line: 3 of 4 right
- linear layers in a chain = one linear layer. $w_2(w_1 x + b_1) + b_2 = (w_2 w_1)x + (w_2 b_1 + b_2)$
- activation function: fixed function on the weighted sum, $\hat{y} = f(z)$. nonlinear between layers
- ranges: step 0 or 1. sigmoid 0 to 1. tanh $-1$ to 1. ReLU, $\max(0, z)$: 0 and above, no upper limit
- a bend between layers: the network no longer collapses. a bend in one single neuron (step, sigmoid, tanh, ReLU): boundary still straight

## Test yourself
1. chain $h = -x + 2$, $\hat{y} = 4h + 1$ as one function of $x$. then a ReLU on the hidden node, $\hat{y} = 4\max(0, -x + 2) + 1$: where is the bend? $\hat{y}$ at $x = 0$ and $x = 3$? -> $4(-x + 2) + 1 = -4x + 9$, a straight line. with the ReLU: $-x + 2 < 0$ when $x > 2$, bend at $x = 2$. $x \le 2$: $\hat{y} = -4x + 9$. $x > 2$: $\hat{y} = 1$. at 0: 9. at 3: $h = 0$, $\hat{y} = 1$, linear chain gives $-3$
2. $\sigma(-1)$, $\tanh 0$, $\text{ReLU}(-0.5)$, $\text{ReLU}(1.5)$, the step at $z = 0$ -> $1/(1 + e) \approx 1/3.718 \approx 0.269$. 0. 0. 1.5. 1, because the rule is $z \ge 0$
3. perceptron with the OR weights $w_1 = w_2 = 1$, $b = -0.5$, on the XOR table. which of the four conditions fails, for which row? -> $z = -0.5, 0.5, 0.5, 1.5$, outputs 0, 1, 1, 1. first three rows right. row (1, 1) needs $w_1 + w_2 + b < 0$, but $1 + 1 - 0.5 = 1.5$. the fourth fails
4. linearly separable or not? (a) NOR with three inputs, 1 only when all three are 0. (b) number line, class A at 1 and 2, class B at 4 and 5. (c) number line, class A at 1 and 5, class B at 3. (d) XOR table with a third input $x_3 = x_1$ AND $x_2$: points (0, 0, 0), (0, 1, 0), (1, 0, 0), (1, 1, 1), outputs 0, 1, 1, 0 -> (a) yes: $w_1 = w_2 = w_3 = -1$, $b = 0.5$: $z = 0.5$ for (0, 0, 0), $z \le -0.5$ for every row with a 1. (b) yes: the point 3. (c) no: one point cuts the line into two sides, class A has a member on each side of B. XOR on one axis. (d) yes: $w_1 = w_2 = 1$, $w_3 = -2$, $b = -0.5$: $z = -0.5, 0.5, 0.5, -0.5$, outputs 0, 1, 1, 0. new input lifts the corner (1, 1) away from the others, then a plane splits the classes. a hidden neuron can compute an input like $x_3$: how a hidden layer gets past XOR
5. claim: "a single neuron with a sigmoid in place of the step can compute XOR, because the sigmoid is nonlinear". what is wrong? -> sigmoid rises with $z$, so $\sigma(z) \ge 0.5$ exactly when $z \ge 0$. class 1 from 0.5 up: boundary $z = 0$, the same straight line as the step. another cut-off: a parallel straight line. bend helps only when another layer combines the bent outputs of several neurons
6. draw from memory a neuron with its two stages, mark $z$, $f$, $\hat{y}$. then the four XOR corners and a line that gets three right -> inputs joined to a sum node giving $z$, arrow to a box $f$, arrow to $\hat{y}$. XOR: a line just past one corner, such as $x_1 + x_2 = 0.5$, three right, the opposite corner on the wrong side
