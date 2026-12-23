# Facts for "Why deep learning, and how a deep network trains"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
Earlier posts:
- hidden layers, depth, the forward pass, what each layer learns (edges, parts, faces), weights, bias, fully connected: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- recurrent networks, long-term dependencies: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- pixels and tokens as features, bag-of-words table: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- the training loop, loss, parameters: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- decision boundary: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- a new column built by hand from old ones: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- linear regression, the hypothesis $h_\theta(x)$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- gradient descent, learning rate: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- partial derivatives and the gradient in the Machine Learning subject: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- the chain rule used there: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/
- a layer of neurons as a set of linear equations, the bend: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- matrix times a column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- dot product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/

Later posts, to be named as coming later:
- activation functions, why stacked linear layers do not help: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- backpropagation in a full network, by hand: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- vanishing and exploding gradients, and ways around them: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- why starting weights are random, worked: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- the chain rule in full: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- partial derivatives in full: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- chain rule when there are several paths: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/

## What problem this solves
- known: a model predicts, measures its error, changes its parameters to make the error smaller, repeats (link: training loop). a deep network learns the same way
- two questions left:
  - which data needs a deep network at all?
  - hidden layers = layers between input and output (link). data never says what their values should be. how does the correction reach weights buried there?

## Why deep learning is needed
- linear regression and similar models: work well on a table with up to a few hundred columns, when a simple rule fits the data
- three traits of data that call for more, one or several together: very many features. patterns spread across many features at once. classes no straight line can split
- the three are reasons to consider a deep network. not proof that nothing else would work

### Trait: very many features. Figure `count`
- image: each pixel a feature. text: each token (roughly a word) a feature. bag-of-words table: each distinct word a column (link: features)
- grey 224 by 224 image: $224 \times 224 = 50{,}176$ pixels. in colour, three numbers per pixel, so three times as many
- typical table for machine learning: tens to a few hundred columns, rarely more than 500
- `count`: two bars to one scale. 300 columns = a sliver, 50,176 pixels = whole width, about 170 times as long
- a single weighted sum of the pixels, one weight each = one straight-line rule over them. says little, because a single pixel says almost nothing on its own
- a network: many such sums, in layers, with a bend between layers. so it can respond to pixels in combination

### Trait: patterns made of many features. Figure `pattern`
- meaning in an image = a pattern: which pixels, taken together, make the tail of a cat or the eye of a dog
- `pattern`: same 7 by 7 grid of pixels twice. left: one dark pixel, part of anything. right: that pixel with its neighbours, an eye
- nobody tells the network which combinations matter. learned from its errors, as in any model
- learned patterns, given enough varied examples, can be recognised in photos the network has never seen
- in image networks this happens in stages: edges in early layers, whole parts in later ones (link: what each layer learns)

### Trait: no straight line splits the classes. Figure `boundary`
- `boundary`: two panels, triangles and squares. left: one straight line separates them. right: squares in the middle, ring of triangles around them. no straight line separates them, boundary has to bend, drawn as a circle
- ask the reader before the figure or its explanation: could a straight line ever separate a ring from its middle?
- **linearly separable**: data whose two classes one straight line can separate completely. more than two features: a flat plane, or its equivalent in more dimensions. then a straight decision boundary is enough (link: decision boundary)
- **not linearly separable**: no such line exists. real data is often like this
- **nonlinear** boundary: one that bends
- a deep network is one way to get a bent boundary, not the only way. ring example: a linear model works if someone adds a column for the distance from the centre (link: column built by hand). a person has to think of that column. a network learns such combinations itself
- a ring this simple does not need depth: one hidden layer with enough nodes and a bend can do it

## More data helps a bigger network. Figure `scale`
- `scale`: performance against amount of labelled data, four curves, made up, of the usual shape. traditional algorithm, small, medium, large network. little data: all about equal. more data: traditional levels off first and lowest, each larger network keeps improving for longer, large one highlighted, highest
- performance here = accuracy, share of answers that are right
- traditional algorithm, such as linear or logistic regression: few parameters, simple form. once that form has learned what it can hold, more examples add little
- neural network: far more parameters, so more examples keep helping. larger network = more layers, or more nodes per layer
- condition: the gain needs a lot of labelled data. with little, a network has no advantage, and which method wins depends on the problem and on how good its features are
- ideas of neural networks are decades old. deep learning took off when three things came together. table, two columns:

| What changed | How |
| --- | --- |
| Data and storage | large amounts of unstructured data (images, text, audio, video). cheap, good sensors. cheap storage |
| Computation | cheap computing: CPUs, GPUs (graphics chips that do many multiplications at once), clusters of machines |
| Algorithms | learning from examples, features generated by the network, better training methods that scale to large data, so advanced analytics can be applied to it |

## One neuron. Figure `neuron`
- network = many neurons (nodes). one neuron = a small calculation. with two inputs:

$$
\hat{y} = w_1 x_1 + w_2 x_2 + b
$$

- $x_1$, $x_2$: inputs. $w_1$, $w_2$: **weights**, one per connection. $b$: **bias**, a number the neuron adds on its own. $\hat{y}$: its output
- `neuron`: inputs 2 and 3, weights $w_1 = 0.5$, $w_2 = 2$, bias $b = 1$. $0.5 \times 2 + 2 \times 3 + 1 = 1 + 6 + 1 = 8$, so $\hat{y} = 8$
- with $d$ inputs:

$$
\begin{aligned}
\hat{y} &= \sum_{i=1}^{d} w_i x_i + b \\
&= \sum_{i=0}^{d} w_i x_i
\end{aligned}
$$

- second form: bias treated as one more weight, $w_0 = b$, on an extra input that is always $x_0 = 1$. sum then starts at 0. handy in code and in matrix form: one kind of number in place of two
- letter: many books, and later posts, write $n$ for the number of inputs. $d$ here, as in the posts on data and on learning from error
- **linear neuron**: a neuron that computes only this weighted sum plus bias, nothing after it
- same calculation as linear regression (link):

$$
h_\theta(x) = \theta_0 + \theta_1 x_1 + \dots + \theta_d x_d
$$

- only the names differ: $\theta_0$ is $b$, each $\theta_i$ is $w_i$
- network's parameters = all its weights and biases
- start of training: weights = small random values, biases often 0. training then changes them all to reduce the error
- why random, not all equal: two neurons of one layer with identical weights and biases, in and out, compute the same value, receive the same slopes, get the same update. stay copies of each other for ever. random values break the tie (link, later: worked)
- fully connected layer: each neuron reads every value of the layer before, through weights of its own

## Why a neuron needs a bend. Figure `collapse`
- heading must be exactly "Why a neuron needs a bend" (another post names this section)
- linear neuron with one input, output plotted against that input: a straight line, never bends. two inputs: a flat plane
- hope: stack more of them, get a curve. does not work
- ask the reader before the figure: $h = 3x + 1$ and $\hat{y} = 2h - 4$. what is $\hat{y}$ as a function of $x$?
- `collapse`: top, the two layers in a chain. bottom, highlighted, one layer $\hat{y} = 6x - 2$
- $2(3x + 1) - 4 = 6x + 2 - 4 = 6x - 2$. one straight line
- for any weights and biases:

$$
\begin{aligned}
&w_2 (w_1 x + b_1) + b_2 \\
&= (w_2 w_1)\, x + (w_2 b_1 + b_2)
\end{aligned}
$$

- again a constant times $x$ plus a constant. holds for any number of linear layers, and for layers of many neurons
- so a network of linear layers only, however deep = one linear function. its decision boundary is straight (flat with more inputs). cannot split the ring of triangles
- **activation function**: fixed function, not linear, applied to a neuron's weighted sum (bias included) before the value is passed on. "fixed" = chosen beforehand, training does not change it
- a common choice: $\max(0, s)$, $s$ = the weighted sum. negative sum becomes 0, others unchanged. $\max(0, -3) = 0$, $\max(0, 5) = 5$. graph: flat, then rising, with a corner at 0. (link: a layer as linear equations)
- with a bend in the neurons of the hidden layers, the layers no longer collapse into one. boundary can bend. with $\max(0, s)$ it is made of straight pieces joined at corners, with smooth activation functions it is a smooth curve
- the output neuron often stays linear when the network predicts a number. that does no harm: the bend is needed between layers
- full treatment later (link: activation functions)

## Training backwards: backpropagation. Figure `backprop`
- heading must be exactly "Training backwards: backpropagation" (another post links to it)
- training = the loop of any model, repeated until the loss is small enough or nearly stops falling
- learning algorithm: **gradient descent**. moves each weight against its slope: subtract slope times learning rate $\alpha$ (link)
  - slope of the loss with respect to a weight = how fast the loss changes as that weight alone changes
  - $\alpha$, "alpha", the **learning rate**: small positive number, chosen before training
- **gradient**: slopes of the loss with respect to all the weights and biases, taken together
- so what training needs = one slope per weight. problem: weights in hidden layers
- error measured only at the output. data holds only inputs $x$ and right answers $y$, nothing about what a hidden layer should hold. loss compares $\hat{y}$ with $y$. that one number = all there is to learn from
- **backpropagation**, short for backward propagation of the error: the backward pass that works out every weight's slope from it
- order: weights between the last hidden layer and the output first. then the weights one layer back. and so on, to the weights between the input and the first hidden layer
- why this order: each layer is a function of the layer before. effect of an early weight on the error passes through every later layer, so the slopes at the later layers are needed first, and are then reused
- `backprop`: input layer of 2, three hidden layers of 3, one output. dashed arrows, numbered 1 to 4 from the output end, order in which the slopes are worked out. solid arrow underneath, forward: compute $\hat{y}$. error measured under the output, $\hat{y}$ against $y$
- one round, as steps:
  1. forward pass: compute $\hat{y}$ from $x$, layer by layer (link)
  2. measure the loss at the output
  3. backward pass: work out all the slopes, last layer to first. nothing is changed yet
  4. gradient descent: change every weight and bias at once, using those slopes
  5. forward again, measure again
- two jobs, kept apart: backpropagation works out slopes. gradient descent changes the weights

### A hidden layer that is already right
- question: suppose the second of three hidden layers already gives exactly the right values, but the output is wrong. does training leave it alone?
- no. error measured only at the output, so training has no way to find out that this layer is right
- each weight moves by learning rate times its slope. output wrong: any weight that affects the output can have a slope that is not 0, and then it moves. weights of the "right" layer included
- output exactly right on every training row, with a squared error: error 0, every slope 0, nothing moves
- **black box**: name often given to a neural network, for the same reason. only its output can be checked against the data
  - values and weights of hidden layers can be looked at. in image networks people have found edge detectors there
  - but nothing in the data says whether they are right, and in most networks they are hard to name

## The maths it needs: the chain rule
- needed: partial derivatives and the chain rule. the rest = products of matrices and vectors
- both short enough to refresh here, both already used in the Machine Learning subject (two links). so no need to wait for calculus in the Mathematical Foundations subject, which teaches them in full later (two links)
- **chain rule**: rate of change through a middle step. error $E$ depends on $h$, $h$ depends on a weight $w$:

$$
\frac{dE}{dw} = \frac{dE}{dh} \cdot \frac{dh}{dw}
$$

- example: $E$ changes 3 times as fast as $h$, $h$ changes 2 times as fast as $w$. then $E$ changes $3 \times 2 = 6$ times as fast as $w$
- **partial derivative**: slope of a function along one input, others held fixed. written $\partial$ in place of $d$. $\partial E / \partial w_1$, said "partial E by partial w one"
- error depends on every weight and bias, so one partial derivative for each

### Backpropagation on the smallest network. Figure `grads`
- chain of two linear neurons, one weight each, no biases and no activation function, to keep it short: $h = w_1 x$, $\hat{y} = w_2 h$
- error for one example: $E = (\hat{y} - y)^2$
- values: $x = 1$, $y = 5$, $w_1 = 2$, $w_2 = 3$
- `grads`: panel 1, forward pass, each node's value on it: 1, 2, 6, and $E = 1$. panel 2, backward pass over the same chain, dashed arrows to the left. each node now shows the slope of $E$ with respect to it: 1 at $E$, 2 at $\hat{y}$, 6 at $h$. on the weights: 4 for $w_2$, 6 for $w_1$
- forward: $h = 2 \times 1 = 2$. $\hat{y} = 3 \times 2 = 6$. $E = (6 - 5)^2 = 1$
- backward, from the error, chain rule at each step:

$$
\begin{aligned}
\frac{\partial E}{\partial \hat{y}} &= 2(\hat{y} - y) = 2 \\
\frac{\partial E}{\partial w_2} &= \frac{\partial E}{\partial \hat{y}} \cdot h = 2 \times 2 = 4 \\
\frac{\partial E}{\partial h} &= \frac{\partial E}{\partial \hat{y}} \cdot w_2 = 2 \times 3 = 6 \\
\frac{\partial E}{\partial w_1} &= \frac{\partial E}{\partial h} \cdot x = 6 \times 1 = 6
\end{aligned}
$$

- reason for each line:
  - 1: slope of a square, $(\hat{y} - y)^2$, by $\hat{y}$. = $2(6 - 5)$
  - 2: $\hat{y} = w_2 h$, so $\hat{y}$ changes $h$ times as fast as $w_2$
  - 3: same formula, seen from $h$: $\hat{y}$ changes $w_2$ times as fast as $h$
  - 4: $h = w_1 x$, so $h$ changes $x$ times as fast as $w_1$
- lines 2 and 3 both reuse line 1, line 4 reuses line 3. nothing worked out twice. slope of $w_1$, the weight furthest from the output, comes last
- update, both weights at once, $\alpha = 0.05$:
  - $w_2 = 3 - 0.05 \times 4 = 2.8$
  - $w_1 = 2 - 0.05 \times 6 = 1.7$
- "at once" matters: line 3 used the old $w_2 = 3$, not 2.8
- forward again: $h = 1.7$. $\hat{y} = 2.8 \times 1.7 = 4.76$. $E = (4.76 - 5)^2 = 0.0576$. error fell from 1 to about 0.06 in one round
- condition: falls because the step is small enough. too large a learning rate can overshoot and raise the error
- real network, what changes:
  - each activation function on the way adds one more factor, its own slope
  - each bias gets a slope too
  - deeper: a node that feeds several nodes affects the error along several paths. multiply along each path, then add over the paths (link: several paths)
- network with many neurons, full, by hand: later (link)

### A whole layer at once
- layer computes all its weighted sums in one matrix product: $h = Wx + b$, then the activation function on each entry
- $x$: column of inputs. $b$: column of biases, one per neuron. $h$: column of results, one per neuron. $W$: matrix of weights
- row $j$ of $W$ = weights into neuron $j$. entry $j$ of the result = dot product of row $j$ with $x$, plus $b_j$ (links: matrix times a column, dot product)
- backward pass written with matrices too

## When the slope fades: the vanishing gradient. Figure `vanish`
- slope passed back through a layer = multiplied by a factor. in a chain with one neuron per layer: that layer's weight times the slope of its activation function
- factors smaller than 1 in size at every layer: product shrinks quickly. factor 0.5 at each of ten layers: $0.5^{10} \approx 0.001$
- `vanish`: bars for ten hidden layers. layer 10, next to the output, 0.5. layer 9, 0.25. halving each time, down to 0.001 at layer 1, next to the input, too short to see
- effect: weights near the output get larger slopes, those near the input slopes close to 0. early layers barely learn
- **vanishing gradient**: this problem. one reason a very deep network is hard to train. slopes are still correct, only tiny
- happens when the factors are mostly below 1. not in every deep network
- deeper: factors mostly above 1, the opposite: slopes grow layer by layer, the exploding gradient (link, later)
- same shrinking makes long-term dependencies hard for recurrent networks. long-term dependency: an answer that depends on an item far back in a sequence. recurrent network passes the slope back through every step of the sequence, so a long sequence acts like many layers (link: tour)
- ways around it: later (link)

## Who does this in practice
- small networks by hand: to learn the method. real networks: millions of weights or more, impossible by hand
- done by a deep learning library, such as PyTorch or TensorFlow. person writes the forward pass. library records each step, works out every slope backward
- the chain from `grads`, in PyTorch. copy exactly:

```python
import torch
x, y = torch.tensor(1.0), torch.tensor(5.0)
w1 = torch.tensor(2.0, requires_grad=True)
w2 = torch.tensor(3.0, requires_grad=True)
E = (w2 * (w1 * x) - y) ** 2   # forward pass: E = 1
E.backward()                   # backward pass: every slope
print(w1.grad, w2.grad)        # tensor(6.) tensor(4.)
```

- `requires_grad=True`: marks the numbers whose slopes are wanted. `backward()`: fills in each one's `grad`
- 6 and 4 = the slopes worked out by hand
- `backward()` changes no weight. the update is a separate step, as above

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_i$ | "x i": input number $i$ of a neuron |
| $w_i$ | "w i": the weight on input $i$ |
| $w_1, w_2$ in the chain | "w one", "w two": the weight of the first and of the second neuron |
| $b$ | "b": the bias |
| $d$ | "d": the number of inputs |
| $\hat{y}$ | "y hat": the output, the prediction |
| $y$ | "y": the right answer |
| $h$ | "h": the value of a hidden neuron, or the column of values of a hidden layer |
| $s$ | "s": a neuron's weighted sum, bias included |
| $E$ | "E": the error for one example |
| $\alpha$ | "alpha": the learning rate |
| $\partial E / \partial w$ | "partial E by partial w": slope of $E$ along $w$, all else held fixed |
| $W$ | "capital W": the weights of a layer, one row per neuron |

## To remember
- deep learning: for very many features, patterns spread across many features, boundaries that bend. pays off when there is a lot of labelled data
- neuron: $\sum w_i x_i + b$, same form as linear regression. weights start small and random, biases often at 0, training changes them
- linear layers stacked = still one linear function. activation function adds the bend
- error measured only at the output. backpropagation: slopes from the output backwards, with the chain rule. gradient descent: then changes all the weights at once
- each layer passed back multiplies the slope by a factor. factors below 1: slope vanishes in the early layers of a very deep network

## Test yourself
1. two linear layers, $h = 2x + 3$ and $\hat{y} = -h + 1$. write $\hat{y}$ as one function of $x$. would a third linear layer let it split the ring of triangles? -> $\hat{y} = -(2x + 3) + 1 = -2x - 2$, a straight line. third linear layer: another straight line, so no. an activation function between the layers is what would let it
2. redo the worked chain with $y = 8$ in place of 5. $x = 1$, $w_1 = 2$, $w_2 = 3$, $\alpha = 0.05$. give $E$, the four slopes, the two new weights, the new error -> $\hat{y} = 6$, $E = (6 - 8)^2 = 4$. slopes: $\partial E / \partial \hat{y} = 2(6 - 8) = -4$. $\partial E / \partial w_2 = -4 \times 2 = -8$. $\partial E / \partial h = -4 \times 3 = -12$. $\partial E / \partial w_1 = -12 \times 1 = -12$. new weights: $w_2 = 3 + 0.4 = 3.4$, $w_1 = 2 + 0.6 = 2.6$. forward again: $h = 2.6$, $\hat{y} = 8.84$, $E = 0.7056$, down from 4. slopes negative because $\hat{y}$ was too low, so both weights went up
3. for each, is a deep network likely to do better than linear or logistic regression, and why? (a) house prices from 5 columns and 200 rows. (b) finding cats in a million labelled photos. (c) a table with two classes, one surrounding the other -> (a) probably not: few features, little data, where the curves of the chart start together. (b) yes: very many features, patterns across many pixels, plenty of labelled data. (c) a network with activation functions can draw the bent boundary, a linear model on the two columns cannot. one hidden layer may be enough. a linear model could too, given a column such as the distance from the centre, but someone has to think of that column
4. a hidden layer already holds the best possible values, the output is still wrong. does training change that layer's weights? why can it not tell that the layer is good? -> it can change them. each weight moves in proportion to the slope of the output's error with respect to it, and with a wrong output those slopes are usually not 0. data holds only $x$ and $y$, so there is nothing to compare a hidden layer with
5. each layer multiplies the slope it passes back by 0.8. what reaches the first of 20 hidden layers, counting 20 factors? -> $0.8^{20} \approx 0.012$, about a hundredth of the slope
6. draw from memory a network with two hidden layers. add the forward arrow, and the dashed backward arrows numbered in the order the slopes are worked out -> four columns: input, hidden 1, hidden 2, output, each node joined to every node of the next. solid arrow under the network, pointing forward. three dashed arrows over it, pointing backward: 1 between hidden 2 and the output, 2 between hidden 1 and hidden 2, 3 between the input and hidden 1
