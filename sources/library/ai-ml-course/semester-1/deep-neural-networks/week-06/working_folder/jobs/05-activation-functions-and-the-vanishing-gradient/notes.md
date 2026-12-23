# Facts for "Choosing activation functions: slopes, the vanishing gradient and ReLU"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- backpropagation, the three rules, error term $d$, the worked 2-3-2-1 network (the post before): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- why a network needs a bend; sigmoid, tanh, ReLU: formulas, curves, values: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- vanishing gradient, first sketch: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- sigmoid's slope derived, why at most 0.25, slope read off the output: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- softmax: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- "saturates" first met, for a classifier: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/
- residual connections first mentioned: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/

Later posts, to be named as coming later:
- output activation paired with its loss; ways to choose starting weights; diagnosing training, normalization, numerical instability (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- a ReLU neuron switched off for one input, in numbers: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- tanh's slope derived; error size followed layer by layer with whole weight matrices: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/
- residual connections in full, with ResNet: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/

## What problem this solves
- backpropagation (link): error carried from the output back to every weight, one layer at a time. at each hidden neuron: error coming back times a weight, times the slope of that neuron's activation function
- so the activation function decides two things:
  - the bend that lets a network fit curves (link, week 2)
  - how much of the error survives each layer on the way back
- the second can decide whether a deep network learns. plain deep network, sigmoid in every hidden layer: first layers barely learn. ReLU: they usually do. ReLU = usual choice for hidden layers today

## Four functions compared. Figure `slopes`
- `slopes`: four panels, each function on top, its slope underneath, all slopes on one scale 0 to 1. sigmoid's slope never above 0.25. tanh's reaches 1 only at $z = 0$. ReLU and leaky ReLU: slope 1 for every positive $z$. leaky ReLU's negative side drawn with 0.1 so it can be seen
- $z$ = a neuron's weighted sum plus bias, what goes into the activation function
- three already met (link): sigmoid squeezes $z$ into 0 to 1. tanh into $-1$ to 1. ReLU $\max(0, z)$ keeps positive values, turns negative ones into 0
- new, **leaky ReLU**: ReLU with a small slope on the negative side:

$$
\begin{aligned}
&\text{LeakyReLU}(z) \\
&= \begin{cases} z & \text{if } z > 0 \\ \alpha z & \text{if } z \le 0 \end{cases}
\end{aligned}
$$

- $\alpha$: small positive fixed number, usually 0.01. at $z = -2$: $-0.02$, where ReLU gives 0
- comparison. two tables of three columns (five columns are too wide):

| Property | Sigmoid | Tanh |
| --- | --- | --- |
| Range | 0 to 1 | $-1$ to 1 |
| Zero-centred | no | yes |
| Differentiable | everywhere | everywhere |
| Vanishing gradient | strong | moderate |
| Cost | high | high |
| Typical use | output layer | hidden layers |

| Property | ReLU | Leaky ReLU |
| --- | --- | --- |
| Range | 0 and up | any value |
| Zero-centred | no | nearer than ReLU |
| Differentiable | not at 0 | not at 0 |
| Vanishing gradient | no, for $z > 0$ | no, for $z > 0$ |
| Cost | low | low |
| Typical use | hidden layers | hidden layers |

- sigmoid and tanh: ends of the range never reached
- "no" in the vanishing row: about the slope only, 1 on the positive side. weights can still shrink the error. leaky ReLU on its negative side: slope $\alpha$, small but never 0

### Zero-centred, and why it matters
- **zero-centred**: outputs spread on both sides of 0 (tanh), not all positive (sigmoid)
- effect on the next layer's weights. reminder (link): each neuron has an error term $d$ = how much the loss changes when its $z$ changes. Rule 3: gradient of a weight = the output it multiplies times the $d$ of the neuron it goes into
- one example, all outputs of the layer before positive: every weight into one neuron gets a gradient of the same sign as that neuron's $d$. so in that step they all rise together or all fall together (the ones fed by a 0, possible with ReLU, stay)
- when some should rise and others fall: training gets there in a zig-zag of steps, slower
- condition: exactly true for one example. averaged over a mini-batch, $d$ can differ in sign between examples, so gradients can differ in sign too. effect weaker, not gone
- tanh: outputs of both signs, so weights into one neuron can move in different directions in one step
- leaky ReLU: positive side can be large, negative side tiny. so between ReLU and tanh. sometimes marked zero-centred, because its range runs below 0

### The other rows
- ReLU, leaky ReLU: corner at $z = 0$, no slope at that one point. code picks one by convention: 0 for ReLU, $\alpha$ here for leaky ReLU. exact 0 is rare in practice
- cost: sigmoid and tanh need an exponential, many machine operations. ReLU: one comparison. leaky ReLU: a comparison and at most one multiplication
- vanishing gradient row: comes from the slopes, next

## The slopes backpropagation multiplies
(keep this heading's words, "The slopes backpropagation multiplies": another page links to it)
- slope of a function $f$ at $z$, written $f'(z)$:

$$
\begin{aligned}
\sigma'(z) &= \sigma(z)\,\bigl(1 - \sigma(z)\bigr) \\
\tanh'(z) &= 1 - \tanh^2(z)
\end{aligned}
$$

$$
\text{ReLU}'(z) = \begin{cases} 1 & \text{if } z > 0 \\ 0 & \text{if } z \le 0 \end{cases}
$$

- leaky ReLU: the same with $\alpha$ in place of 0
- $\sigma(z)$ = sigmoid's output. $\tanh^2(z)$ = $\tanh(z)$ squared. value at $z = 0$ for ReLU and leaky ReLU = the convention
- sigmoid's derived (link, week 4). tanh's (link, week 7)
- first two use the function's own output, already computed in the forward pass. output $h$: sigmoid neuron $h(1 - h)$, tanh neuron $1 - h^2$. no new exponential. ReLU: only the sign of $z$
- each layer uses the slope of its OWN activation. tanh hidden layers with sigmoid output $o$: hidden neurons $1 - h^2$, output neuron $o(1 - o)$
- values. two tables, three columns at most:

| $z$ | $\sigma'(z)$ | $\tanh'(z)$ |
| --- | --- | --- |
| $-2$ | 0.105 | 0.071 |
| 0 | 0.25 | 1 |
| 1 | 0.197 | 0.420 |
| 2 | 0.105 | 0.071 |

- ReLU at the same four $z$: 0, 0 (by convention), 1, 1
- sigmoid: at most 0.25, at $z = 0$. tanh: at most 1, at $z = 0$, falls fast. at $z = 2$ already smaller than the sigmoid's (they cross at about $z = 1.7$, same at $-1.7$). ReLU: exactly 1 for every positive $z$, however large

## The vanishing gradient in the worked network. Figure `shrink`
- 2-3-2-1 network of the post before (link), sigmoid everywhere. 3 neurons in layer A (layer $[1]$, $a_1, a_2, a_3$), 2 in layer B (layer $[2]$, $b_1, b_2$), output $o$ (layer $[3]$)
- `shrink`: size of $d$ at every neuron, log scale. output 0.0836. layer B 0.0125, 0.0062. layer A 0.0011, 0.0003, 0.0019. roughly ten times smaller per layer back
- only two hidden layers, and the effect already shows
- where from: Rule 2. hidden neuron's $d$ = carried error (each next-layer $d$ times the weight that joins it to this neuron, added up) times own slope
- $b_1$, one outgoing connection, weight $W^{[3]}_{11} = 0.6$ (into $o$, from $b_1$), output 0.504:

$$
\begin{aligned}
\text{carried} &= -0.0836 \times 0.6 \\
&= -0.0501 \\
\text{slope} &= 0.504 \times 0.496 \\
&= 0.250 \\
d_{b_1} &= -0.0501 \times 0.250 \\
&= -0.0125
\end{aligned}
$$

- one step back cost a factor $0.6 \times 0.25 = 0.15$
- here every weight is at most 0.6 in size, every sigmoid slope at most 0.25, few neurons per layer: every step back shrinks $d$ well below its size before. layer A: again roughly ten times
- condition: large weights, or sums over many neurons, can offset the slope. sigmoid slope of 0.25 needs a factor of 4 from the weights to break even
- Rule 3: gradient = $d$ times the number the weight multiplies. small $d$: small gradient, small update. layer A's weight gradients all below 0.0015 in size. the two output weights: 0.042 and 0.044
- **vanishing gradient** (sketched before, link week 1): gradient so small in the early layers that their weights barely change
- the gradient is still computed at every step, and correct. only too small. after many epochs the first layers are still near their random starting values
- effect on the loss: falls very slowly or stops falling, because the layers that should turn the raw input into useful features are not learning

## Many layers: a product of slopes. Figure `ten`, demo `signal`
- simplest deep case: a chain with one neuron per layer. each step back = one weight times one slope. $n$ steps back: $n$ such factors multiplied. (a wide layer adds up many paths, each a product like this. week 7, link, handles whole matrices)
- set every weight to 1, to see the slopes alone
- sigmoid at its steepest, every neuron at $z = 0$: $0.25^n$ left after $n$ steps back

| Steps back | $0.25^n$ |
| --- | --- |
| 5 | 0.001 |
| 10 | $9.5 \times 10^{-7}$ |
| 20 | $9.1 \times 10^{-13}$ |
| 40 | $8.3 \times 10^{-25}$ |

- = the sigmoid's best case for these weights. away from $z = 0$ slopes are smaller, faster still
- `ten`: ten steps back, every neuron at $z = 1$, every weight 1, log scale, first layer on the left and highlighted. first layer receives: sigmoid $0.197^{10} = 8.6 \times 10^{-8}$. tanh $0.420^{10} = 1.7 \times 10^{-4}$. ReLU $1^{10} = 1$, all of it. (in the figure 8.6e-8 means $8.6 \times 10^{-8}$)
- tanh keeps about 2,000 times as much as the sigmoid here
- tanh near $z = 0$: shrinks less, slope up to four times larger. still shrinks at any $z$ other than 0. beyond about $z = 1.7$ (either sign) its slope is below the sigmoid's. = the "moderate" in the table
- ReLU, active side: times exactly 1. slopes take nothing away

### Live demo `signal`
- same calculation for any depth and any $z$. every weight 1, every neuron at the same $z$. three rows of bars, log scale, first layer on the left (orange), output side on the right. number for the first layer on each row
- sliders: layers back, 1 to 20 (starts at 10). $z$ of every neuron, 0 to 3 (starts at 1)
- $z$ slider moves sigmoid and tanh only. ReLU is taken on its active side, $z > 0$, slope always 1
- ask BEFORE the demo: how many sigmoid layers at $z = 0$ until the first layer gets less than a millionth? then try: $z = 0$, compare tanh with ReLU. then $z$ up to 2, watch tanh
- answers AFTER the demo: 10 layers, $9.5 \times 10^{-7}$ (9 leave $3.8 \times 10^{-6}$). at $z = 0$ tanh's slope is 1, matches active ReLU. at $z = 2$ slope 0.071, after ten layers $3.1 \times 10^{-12}$
- real weights matter too: below 1 in size shrink the signal further, above 1 can make it grow (exploding gradient, below)
- week 7 (link): same kind of product with the sizes of whole weight matrices. 0.8 from the weights, 0.25 from the sigmoid, 0.2 per layer, through a network of four layers with weights. its demo fixes the slopes and varies the weights, this one the other way round

### Three standard remedies
- ReLU (next). careful starting weights (with the exploding gradient, below). normalization: rescales the values passed between layers during training, named only, in the next post's table of training problems (link)
- each reduces the problem. none is a guarantee at every depth

## Why ReLU helps. Figure `sparse`
- active side $z > 0$: slope exactly 1. the neuron passes its carried error on unchanged. so the activation shrinks nothing. = the reason it avoids the vanishing gradient. weights still multiply
- cheap: function and slope both one comparison, no exponential. makes training faster. has nothing to do with the vanishing gradient
- **sparse activation**: for a given input, many ReLU neurons output exactly 0
  - why: weights and bias can be negative, so $z$ is often negative, and ReLU turns every negative $z$ into 0
  - the zeros are in the activations (a layer's outputs), not in the weights. which neurons are 0 changes with the input
  - thought to give a more efficient representation. loose comparison: only some brain neurons fire for a given stimulus
- `sparse`: one ReLU layer of six, one input. $z$: 1.3, $-0.4$, 0.7, $-2.1$, $-0.2$, 0.9. outputs 1.3, 0, 0.7, 0, 0, 0.9. slopes 1, 0, 1, 0, 0, 1. three highlighted ones active
- the same figure shows ReLU's limit: negative $z$, slope 0: for that input no error passes back through the neuron
- for one input harmless: other inputs switch it on, its weights learn from those

## The dying ReLU, and leaky ReLU. Figure `dead`
- stuck neuron: off for EVERY input
- example: ReLU neuron, weights 0.5 and 0.5, bias $-3$, both inputs between 0 and 1. largest possible $z$: $0.5 + 0.5 - 3 = -2$. smallest: $-3$. negative for every input
- so output 0, slope 0, $d = 0$ (Rule 2), gradient of every weight and of the bias 0 (Rule 3), on every example. gradient descent never changes them
- `dead`: shaded band = every $z$ this neuron gets, $-3$ to $-2$. on ReLU the band lies where the slope is 0. on leaky ReLU the curve still slopes there (drawn as 0.1, labelled with its real value 0.01)
- = the **dying ReLU** problem. such a neuron: dead. output 0 as well, so it also adds nothing to the network
- condition for "never recovers": its inputs do not change. true in the first hidden layer, whose inputs are the data. in a later layer the inputs are outputs of a layer that is still learning, so $z$ can become positive again, with no guarantee
- how it can happen: one large update, often from a learning rate that is too high, pushes the bias far negative
- fix, leaky ReLU: $\alpha = 0.01$, same neuron has slope 0.01 on every input. $d$ = one hundredth of the carried error. small, not 0. weights still move, $z$ can climb back above 0
- deeper, two relatives, for the same reason:
  - **PReLU** (parametric ReLU): leaky ReLU with $\alpha$ learned in training, like a weight
  - **ELU** (exponential linear unit): $z$ for $z > 0$, $\alpha(e^z - 1)$ for $z \le 0$. levels off at $-\alpha$. usual $\alpha = 1$: no corner at 0
- week 7 (link): a ReLU neuron switched off for one input, in numbers. off for one input is not dead

## Different layers, different functions. Figure `mix`
- chosen per layer. hidden layers and output layer for different reasons. sigmoid or softmax at the output does not mean the hidden layers must use it
- `mix`: 3 inputs, two hidden layers of 4 with ReLU, output of 3 with softmax, highlighted
- output layer: by the task, because the output must have the right form
  - identity (no activation, output = $z$): a number, regression
  - sigmoid: probability of one class, two-class problem
  - softmax (link): probabilities over several classes, adding to 1
  - each paired with its loss: next post (link)
- hidden layers: by how well the gradient passes. two tables or a list, not one wide table:

| Hidden layers | When to use |
| --- | --- |
| ReLU | the default: fast, slope 1 when active |
| Leaky ReLU | deep networks; no dead neurons |
| Tanh | small networks; zero-centred |
| Sigmoid | seldom; keep it for a two-class output |

| Hidden layers | Be careful when |
| --- | --- |
| ReLU | very deep: neurons can die |
| Leaky ReLU | rarely a problem; a safe choice |
| Tanh | very deep: gradient vanishes |
| Sigmoid | any deep network: it saturates |

- ReLU's caution = dying, not vanishing. very deep network: more neurons that can die. leaky ReLU or ELU lowers that risk
- tanh fine with one or two hidden layers: a product of two slopes is seldom tiny. deep: slopes multiply as in the demo
- **saturates** (met for a classifier, link): $z$ far from 0, curve flat at 0 or 1 (tanh: at $-1$ or 1), slope close to 0. sigmoid at $z = 4$: slope 0.018
- sigmoid in hidden layers, three faults: saturates, slope at most 0.25 even at its steepest, outputs all positive
- usual advice: ReLU in hidden layers. leaky ReLU or ELU in very deep ones. sigmoid or tanh in hidden layers only for a specific reason

## When gradients grow instead. Figure `grow`
(keep this heading's words, "When gradients grow instead": another page links to it. another page also links to the figure `grow`)
- the product of many factors can also grow. factor above 1 in size at each step back: error grows exponentially. happens with large weights. active ReLU neuron, weight 1.5: factor $1 \times 1.5$. 20 steps: $1.5^{20} \approx 3{,}325$
- sigmoid needs weights above 4 to do this in a one-neuron chain ($4 \times 0.25 = 1$)
- `grow`: signal over 20 layers, log scale, three factors. 0.5: $9.5 \times 10^{-7}$, about a millionth. 1: unchanged. 1.5, highlighted: 3,325
- **exploding gradient**: early layers get enormous gradients. one update throws their weights far off. loss jumps instead of falling. soon numbers overflow to infinity or become NaN ("not a number"). a calculation that breaks down like this = numerically unstable (link, next post)
- fix 1, **gradient clipping**: caps the length of the gradient before each update. $g$ = the gradient, all its numbers as one vector, $|g|$ its length, $c$ the chosen limit:

$$
g \leftarrow \frac{c}{|g|}\, g \quad \text{if } |g| > c
$$

  - direction kept, length becomes $c$. at or under the limit: unchanged
  - example: $g = (3, 4)$, length 5, limit 1: becomes $(0.6, 0.8)$, length 1
- fix 2, careful starting weights: size chosen so that each layer's factor stays close to 1. helps against both vanishing and exploding, at the start of training. usual ways: next post (link)

### Degradation: a third problem of very deep networks
- **degradation**: past some depth, adding layers to a plain network can make the TRAINING error higher
- not overfitting: overfitting = low training error, high error on new data
- very deep plain networks are harder to optimise. sometimes put down to vanishing gradients, but seen even when the gradients keep a healthy size
- fix: **residual connections**, also skip connections (mentioned before, link week 1): shortcuts that add a block's input to its output, so the block can pass its input through unchanged. in full with ResNet, later (link, week 8)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $z$ | "z": a neuron's weighted sum plus bias, the input of its activation |
| $f'(z)$ | "f prime of z": slope of the activation function at $z$ |
| $\sigma(z)$, $\sigma'(z)$ | "sigma of z", "sigma prime of z": the sigmoid, its slope |
| $h$, $o$ | "h", "o": output of a hidden neuron, of the output neuron |
| $\alpha$ | "alpha": the small slope of leaky ReLU for negative $z$ |
| $d$, $d_{b_1}$ | "d", "d of b 1": error term of a neuron, slope of the loss by its $z$ |
| $W^{[3]}_{11}$ | "W 1 1 of layer 3": the weight into neuron 1 of layer 3, from neuron 1 of the layer before |
| $n$ | "n": the number of steps back |
| $g$, $c$ | "g", "c": the whole gradient as one vector, the limit used in clipping |

## To remember
- backpropagation multiplies the error by weights and an activation slope at every layer it passes back through
- slopes: sigmoid $\sigma(1 - \sigma)$, at most 0.25. tanh $1 - \tanh^2$, at most 1, only at $z = 0$. ReLU 1 for $z > 0$, else 0. leaky ReLU 1 or a small $\alpha$
- vanishing gradient: many factors below 1, early layers' gradients tiny, those layers barely learn. worked network: roughly ten times per layer
- ReLU avoids it because its slope is exactly 1 on the active side. cheapness = speed only
- dead ReLU: $z$ negative for every input, so output, slope, gradients all 0. leaky ReLU keeps a small slope, so it can recover
- hidden layers: ReLU by default, leaky ReLU in deep networks, tanh in small ones, not the sigmoid. output: identity, sigmoid or softmax by the task
- factors above 1: gradients can explode. fixes: clipping, careful starting weights. very deep plain networks also degrade. fix: residual connections

## Test yourself
1. at $z = -1$ and $z = 2$: $\sigma$, $\sigma'$, $\tanh'$, ReLU, ReLU's slope? -> $z = -1$: $\sigma = 0.269$. $\sigma' = 0.269 \times 0.731 = 0.197$. $\tanh(-1) = -0.762$, $\tanh' = 1 - 0.580 = 0.420$. ReLU 0, slope 0. $z = 2$: $\sigma = 0.881$. $\sigma' = 0.881 \times 0.119 = 0.105$. $\tanh 2 = 0.964$, $\tanh' = 1 - 0.929 = 0.071$. ReLU 2, slope 1
2. signal back through 5 sigmoid layers, one neuron each, every one at its steepest, every weight 1. fraction left? with ReLU on the active side? -> $0.25^5 = 0.00098$, about a thousandth. $1^5 = 1$, all of it
3. activation for each: (a) hidden layers of a 30-layer network. (b) output, 3 classes, one correct per example. (c) output, house price. (d) hidden layer of a network with one hidden layer -> (a) ReLU, or leaky ReLU if many neurons die. not sigmoid or tanh: slopes multiply over 30 layers. (b) softmax: three probabilities adding to 1. (c) identity: any number. (d) tanh or ReLU, both work. one hidden layer: vanishing is little concern
4. "ReLU avoids the vanishing gradient because its derivative is cheap to compute." what is wrong? -> reason = slope exactly 1 for $z > 0$, error passed back unchanged. cheap is true too, and makes training faster. but a cheap slope of 0.25 would still shrink the gradient
5. ReLU neuron, weights 1 and $-2$, bias $-0.5$, inputs can be anything from 0 to 1. dead? what gradient do its weights get? what changes with leaky ReLU, $\alpha = 0.01$? -> $z = x_1 - 2x_2 - 0.5$. largest at $x_1 = 1, x_2 = 0$: 0.5. so $z > 0$ for some inputs: not dead. there slope 1, weights learn. where $z \le 0$: gradient 0 for that input. (dead only if the data holds no input with $x_1 - 2x_2 > 0.5$.) leaky ReLU: slope 0.01 in place of 0 on those inputs, so a small gradient from them too
6. sigmoid neuron, output 0.9, carried error 0.02. slope and $d$, without an exponential? -> $0.9 \times (1 - 0.9) = 0.09$. $d = 0.02 \times 0.09 = 0.0018$. slope read off the output (link, week 4)
7. sketch from memory the slopes of the sigmoid and of ReLU, one scale from 0 to 1, highest value of each -> sigmoid: low bell centred on $z = 0$, peak 0.25, near 0 by $z = \pm 4$ (0.018). ReLU: 0 for every negative $z$, jumps to 1 for every positive $z$
