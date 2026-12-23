# Facts for "How gradients shrink with depth, and the derivatives to remember"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the backward pass by hand, errors $\delta$, the three rules in this notation, worked numbers: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- the three rules derived; the network that pairs a sigmoid output with squared error: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- activation functions: ranges, zero-centring, typical use, slope curves; vanishing gradient defined and seen in a worked network; exploding gradient and its fixes; a demo that varies $z$: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- the sigmoid, its slope derived, why at most 0.25: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- binary cross-entropy, its derivative worked out; numbers showing why squared error is a poor match for a sigmoid: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- softmax, its matrix of slopes, computing it safely: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- categorical cross-entropy, one-hot targets: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- softmax with cross-entropy: error = probability minus target, worked in a full step: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- mean squared error, without the half: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- mean absolute error: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- length (norm) of a vector: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- symmetric matrices, eigenvalues, spectral theorem: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- the spectral norm in full, equal to the largest singular value: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/05-low-rank-approximation-and-the-spectral-norm/

## What problem this solves
- backward pass: error goes from the output back to the first layer, one layer at a time (link, by hand)
- the error that reaches a layer is what its weights learn from. its size decides how much that layer learns
- one number per layer is enough to follow the size. vanishing gradient then worked out by hand, any depth
- second half: backward passes by hand need the derivatives of the activations and of the losses. short, few, worth knowing by heart

## How big the error is in each layer. Figure `flow`
- the problem: 4 layers with weights = 3 hidden + the output, layer 4. input layer holds $x$, computes nothing, has no error, not counted. layer 1 = first hidden layer
- given: sigmoid in every layer. every weight matrix has spectral norm 0.8 (defined below). every sigmoid slope 0.25. size of the output's error = 1
- wanted: size of the error in layers 3, 2, 1
- `flow`: 2 inputs, three hidden layers of 3, one output. dashed arrows backward, each "x 0.2". sizes under the layers: 1 (layer 4), 0.2, 0.04, 0.008 (layer 1, highlighted). input: no error
- reminder: $\delta^{[l]}$ = slope of the loss with respect to layer $l$'s sums $z^{[l]}$, one number per neuron (link). $[l]$ = layer number, not a power
- rule 2 (link for the derivation), layer $l-1$ from layer $l$:

$$
\begin{aligned}
c &= (W^{[l]})^\top \delta^{[l]} \\
\delta^{[l-1]} &= c \odot g'(z^{[l-1]})
\end{aligned}
$$

- $c$ = the carried error. $W^{[l]}$ = weights into layer $l$. transpose: carries errors back along the same connections. $g'$ = slope of layer $l-1$'s activation. $\odot$ = entry by entry
- so each step back = times a matrix, then scaled by slopes

### Size of a vector, size of a matrix
- size of a vector = its length (link), written $|\delta|$
- **spectral norm** = largest factor by which a matrix stretches any vector:

$$
\|W\| = \max_{v \neq 0} \frac{|Wv|}{|v|}
$$

- example: $W$ with 0.8 and 0.4 on the diagonal, 0 elsewhere. $(1, 0)$ stretched by 0.8. $(0, 1)$ by 0.4. every other vector by a factor from 0.4 to 0.8. so $\|W\| = 0.8$
- how to find it. symmetric matrix: largest eigenvalue, ignoring the sign (link)
- weight matrices: seldom symmetric, mostly not square ($W^{[1]}$ in the figure is 3 by 2). non-square: no eigenvalues at all
- any real matrix: square root of the largest eigenvalue of $W^\top W$, always square and symmetric. same number = the largest singular value (link, spectral norm post)
- $W$ and $W^\top$ have the same spectral norm. so the transpose in rule 2 stretches by at most $\|W^{[l]}\|$

### Rule 2 in sizes
$$
|\delta^{[l-1]}| \le |\delta^{[l]}| \cdot \|W^{[l]}\| \cdot s
$$

- $s$ = slope of layer $l-1$'s activation, the same for every neuron in this problem. slopes that differ from neuron to neuron: use the largest in size, the bound still holds
- condition: activation applied to each neuron on its own (sigmoid, tanh, ReLU in the hidden layers)
- $\le$: an upper bound, for two reasons
  - a matrix stretches most vectors by less than its norm: the diagonal one stretches $(0, 1)$ by 0.4
  - 0.25 is the sigmoid's largest slope, only at $z = 0$ (link). real slopes are smaller
- so real errors are this size or smaller. the shrinking below = the best case for a sigmoid network with these weights

## The numbers, layer by layer
- per step back: $0.8 \times 0.25 = 0.2$
- table takes the bound itself, as if each error were as large as allowed:

| Layer | Calculation | Size |
| --- | --- | --- |
| 4 (output) | given | 1 |
| 3 | $1 \times 0.2$ | 0.2 |
| 2 | $0.2 \times 0.2$ | 0.04 |
| 1 | $0.04 \times 0.2$ | 0.008 |

- each row starts from the row above. layer 3 uses $\|W^{[4]}\|$ and layer 3's own slope. layer 2 uses $W^{[3]}$ and layer 2's slope, and so on
- three steps back: 0.8% of the output's error left
- why it matters: rule 3, gradient of layer 1's weights = $\delta^{[1]}$ times the input. carries the factor 0.008. same learning rate, same input: layer 1's weights move 125 times less than an error of 1 would move them ($1 / 0.008$)
- 50 layers with weights: 49 steps back, one fewer than the layers:

$$
0.2^{49} \approx 5.6 \times 10^{-35}
$$

- zero for any practical purpose. first layers get almost no learning signal, stay near their random starting weights. = the vanishing gradient, here as a number. defined in the activation post (link), where a worked network's error fell about ten times per layer

## Why the sigmoid, and what tanh and ReLU change. Figure `factors`
- factor per layer = weight norm times slope. either can make it small
- largest slopes: sigmoid 0.25. tanh 1, at $z = 0$ only. ReLU 1 for every $z > 0$ (link)
- `factors`: same four layers, three rows, one log scale, bars from the line for 1. hang down = error shrank, rise = grew. layer 1's bar highlighted

| Row | Factor | Layer 1 |
| --- | --- | --- |
| sigmoid, norm 0.8 | 0.2 | 0.008 |
| tanh or ReLU, norm 0.8 | 0.8 | 0.512 |
| ReLU, norm 1.5 | 1.5 | 3.375 |

- in between, row 2: 0.8, 0.64, 0.512 ($0.8^3$). row 3: 1.5, 2.25, 3.375 ($1.5^3$)
- weights matter as much as slopes. norm below 1 shrinks the error even at slope 1, only more slowly: over 49 steps, $0.8^{49} \approx 1.8 \times 10^{-5}$
- norm above 1, slope 1: the error can grow. over many layers = the exploding gradient (link)
- care: factor is an upper bound. below 1: the error must shrink. above 1: it can grow, by at most that factor per layer, and does not have to
- aim: factor per layer close to 1, so the error neither vanishes nor explodes. one condition for training a deep network well, not the only one

### Live demo `sizes`
- shows: size of the error in every layer, bars on a log scale, layer 1 on the left (orange), output on the right. line for 1: bar hanging down = shrank, going up = grew. text on top: norm times slope = factor, and what layer 1 gets
- controls: buttons sigmoid, tanh, ReLU. slider layers with weights 1 to 50. slider weight norm 0.50 to 1.50. starts at the worked problem: sigmoid, 4 layers, norm 0.8
- slopes fixed at each function's largest: 0.25, 1, 1. so tanh and ReLU look the same here. best case for sigmoid and tanh
- differs from the demo of the activation post (link): that one fixes the weights at 1 and varies $z$, this one fixes the slopes and varies the norm
- ask BEFORE the demo: smallest norm at which 50 ReLU layers stop shrinking the error? then: with sigmoid, does any norm in the range save layer 1's error in a deep network?
- answers AFTER the demo: ReLU, norm exactly 1: every bar at 1. below shrinks, above grows. sigmoid, even norm 1.5: factor $1.5 \times 0.25 = 0.375$, still vanishes. norm 4 needed to balance 0.25 ($4 \times 0.25 = 1$)

## The derivatives of the activations. Figure `points`
- every backward pass needs the slope of each layer's activation. ranges, zero-centring, typical use, slope curves of sigmoid, tanh, ReLU: in the activation post (link), no need to repeat
- formulas (give as display lines, not in a table):

$$
\begin{aligned}
\sigma(z) &= \frac{1}{1 + e^{-z}} \\
\tanh z &= \frac{e^z - e^{-z}}{e^z + e^{-z}} \\
\text{ReLU}(z) &= \max(0, z)
\end{aligned}
$$

- derivatives:

| Function | Derivative | Largest |
| --- | --- | --- |
| sigmoid | $\sigma(1 - \sigma)$ | 0.25 |
| tanh | $1 - \tanh^2$ | 1 |
| ReLU | 1 if $z > 0$, else 0 | 1 |

- ReLU at exactly $z = 0$: corner, no single slope, 0 by convention
- sigmoid and tanh: slope written in the function's own output, already computed in the forward pass. one or two operations, no new exponential. ReLU: only the sign of $z$
- the results are what a problem needs. sigmoid's derivation: link. tanh's: short, below

### Softmax beside them
- softmax, for a multi-class output layer (link):

$$
\hat{y}_j = \frac{e^{z_j}}{\sum_k e^{z_k}}
$$

- outputs between 0 and 1, add up to 1 (no such rule for the other three). not zero-centred
- each output depends on every $z$. so its derivative = a matrix of slopes $\partial \hat{y}_i / \partial z_j$ (link). no entry larger than 0.25 in size
- deeper: why. diagonal entry $\hat{y}_i(1 - \hat{y}_i)$, others $-\hat{y}_i \hat{y}_j$. two numbers that add to at most 1 have a product of at most 0.25
- seldom needed on its own in hand work: paired with cross-entropy it collapses to a very simple error (below)

### The tanh derivative, worked (good as an aside)
- let $u = e^z - e^{-z}$, $v = e^z + e^{-z}$. $\tanh z = u / v$. $u' = v$, $v' = u$. quotient rule:

$$
\begin{aligned}
\tanh'(z) &= \frac{u'v - uv'}{v^2} \\
&= \frac{v^2 - u^2}{v^2} \\
&= 1 - \tanh^2 z
\end{aligned}
$$

- numerator simplifies too:

$$
\begin{aligned}
v^2 &= e^{2z} + 2 + e^{-2z} \\
u^2 &= e^{2z} - 2 + e^{-2z} \\
v^2 - u^2 &= 4
\end{aligned}
$$

- so $\tanh'(z) = 4 / v^2$ as well. $v$ smallest at $z = 0$, $v = 2$: slope 1, the largest

### One input vector through all three
- $z = [2.0, -1.5, 0.8, -0.3]$. three small tables (or one list), not one wide table:

| $z$ | $\sigma(z)$ | $\sigma'(z)$ |
| --- | --- | --- |
| 2.0 | 0.881 | 0.105 |
| $-1.5$ | 0.182 | 0.149 |
| 0.8 | 0.690 | 0.214 |
| $-0.3$ | 0.426 | 0.244 |

| $z$ | $\tanh z$ | $\tanh'(z)$ |
| --- | --- | --- |
| 2.0 | 0.964 | 0.071 |
| $-1.5$ | $-0.905$ | 0.181 |
| 0.8 | 0.664 | 0.559 |
| $-0.3$ | $-0.291$ | 0.915 |

| $z$ | ReLU | slope |
| --- | --- | --- |
| 2.0 | 2.0 | 1 |
| $-1.5$ | 0 | 0 |
| 0.8 | 0.8 | 1 |
| $-0.3$ | 0 | 0 |

- slope from the output in the same row: $0.881 \times (1 - 0.881) = 0.105$. $1 - 0.964^2 = 1 - 0.929 = 0.071$ (unrounded 0.0707)
- keep unrounded outputs: rounded $0.426 \times 0.574 = 0.2445$, exact 0.24446, so 0.244
- ReLU: no arithmetic
- `points`: slope curves of the three on one scale, the four inputs marked with the slopes above. sigmoid low everywhere, at most 0.25. tanh large near 0, small at 2. ReLU 1 or 0
- at $z = 2$: tanh's slope 0.071 already below the sigmoid's 0.105. ReLU's still 1

## The derivatives of the losses. Figure `lossslopes`
- the backward pass starts from $\partial L / \partial \hat{y}$, slope of the loss with respect to the prediction. $\hat{y}$ = prediction, $y$ = target
- one example, one output (cross-entropy: one entry per class). a loss that averages over $n$ outputs or examples: these slopes divided by $n$
- four to know by heart. give each as a short formula line, long ones on their own lines, no wide table

| Loss | Used for |
| --- | --- |
| MSE | regression |
| MAE | regression with outliers |
| BCE | two classes |
| cross-entropy | many classes |

- MSE, here half the squared error: $L = (\hat{y} - y)^2 / 2$, slope $\hat{y} - y$. the usual mean squared error (link) has no half. the half only cancels the 2 from differentiating the square. often still labelled MSE. without the half: slope $2(\hat{y} - y)$
- MAE (mean absolute error, link): $L = |\hat{y} - y|$, size of the error without its sign. slope $\text{sign}(\hat{y} - y)$
  - **sign function**: $\text{sign}(e)$ = $+1$ for $e > 0$, $-1$ for $e < 0$. at $e = 0$ the absolute value has a corner, no slope there, code uses 0 by convention
- BCE, binary cross-entropy (link, derivative worked out there), $0 < \hat{y} < 1$, $\ln$ = natural log:

$$
\begin{aligned}
L = -[&y \ln \hat{y} \\
&+ (1 - y) \ln(1 - \hat{y})]
\end{aligned}
$$

$$
\frac{\partial L}{\partial \hat{y}} = \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}
$$

- cross-entropy over $C$ classes (link), $y_c$ and $\hat{y}_c$ = target and probability of class $c$:

$$
\begin{aligned}
L &= -\sum_{c=1}^{C} y_c \ln \hat{y}_c \\
\frac{\partial L}{\partial \hat{y}_j} &= -\frac{y_j}{\hat{y}_j}
\end{aligned}
$$

  - why: only the term of class $j$ contains $\hat{y}_j$
  - one-hot target: $-1 / \hat{y}_k$ for the true class $k$, 0 for every other class

### The two regression losses compared
- two predictions of 5. target 3: error $+2$. target 8: error $-3$

| Error | MSE: loss, slope | MAE: loss, slope |
| --- | --- | --- |
| 2 | 2, 2 | 2, $+1$ |
| $-3$ | 4.5, $-3$ | 3, $-1$ |

- $2^2 / 2 = 2$, $3^2 / 2 = 4.5$
- negative slope: loss falls as the prediction rises, so the prediction should go up
- `lossslopes`: slope against error, both losses, one scale, the two examples marked. MSE: a straight line, slope = the error. MAE: $-1$ or $+1$, whatever the size
- MSE pushes harder on a larger error: one far-off point (an outlier) can dominate training. MAE pushes every point equally hard: the choice when outliers should not dominate

### The slope of BCE

| $y$, $\hat{y}$ | Loss | Slope |
| --- | --- | --- |
| 1, 0.9 | 0.105 | $-1.11$ |
| 1, 0.1 | 2.303 | $-10$ |
| 0, 0.9 | 2.303 | 10 |

- working: $-\ln 0.9 = 0.105$, $-0.1 / 0.09 = -1.11$. $-\ln 0.1 = 2.303$, $-0.9 / 0.09 = -10$. third row: $1 - \hat{y} = 0.1$, so $-\ln 0.1$ again, $0.9 / 0.09 = 10$
- nearly right: small push. confidently wrong, either direction: nine times larger. slope grows without limit as the prediction nears the wrong end
- with these four, the start of any of these backward passes needs no deriving

## The error at the output, for each pairing
- use this heading as it is: other pages link to it
- wanted: $\delta = \partial L / \partial z$ at the output neuron. chain rule: slope of the loss times slope of the output activation

$$
\delta = \frac{\partial L}{\partial \hat{y}} \cdot \frac{\partial \hat{y}}{\partial z}
$$

- this product: for activations applied to each neuron on its own. softmax: every output depends on every $z$, so a sum over the classes replaces the single product (below)

| Output | Loss | Error $\delta$ |
| --- | --- | --- |
| identity | MSE | $\hat{y} - y$ |
| sigmoid | BCE | $\hat{y} - y$ |
| softmax | cross-entropy | $\hat{y} - y$ |
| sigmoid | MSE | keeps the slope |

- identity = no output activation, slope 1. MSE with the half: $(\hat{y} - y) \times 1$
- sigmoid with BCE: sigmoid slope $\hat{y}(1 - \hat{y})$ = the bottom of the loss's slope, cancels exactly
- in numbers, the network of the backward pass by hand (link): loss slopes $[-1.5488, 1.9802]$, sigmoid slopes $[0.2288, 0.2500]$, product $[-0.354, 0.495]$ = prediction minus target. (there the loss = sum over the two outputs. $a$ there = $\hat{y}$ here)
- softmax with cross-entropy: error of each class = its probability minus its target (link, one step by hand). condition: targets add up to 1, as one-hot targets do
- deeper: why, for one-hot, true class $k$. only $\hat{y}_k$ enters the loss, its slope is $-1 / \hat{y}_k$. slope of $\hat{y}_k$ by its own $z_k$: $\hat{y}_k(1 - \hat{y}_k)$, product $\hat{y}_k - 1$. by another $z_j$: $-\hat{y}_k \hat{y}_j$, product $\hat{y}_j$. both = probability minus target
- the odd one out, sigmoid with MSE (used in the three-rules post, link):

$$
\delta = (\hat{y} - y)\,\hat{y}(1 - \hat{y})
$$

- its extra slope is close to 0 when the prediction is confidently wrong: badly wrong output learns slowly (link, binary cross-entropy, has the numbers)
- why the standard pairs are standard: identity with MSE for regression, sigmoid with BCE for two classes, softmax with cross-entropy for many. each gives $\hat{y} - y$

## A softmax problem, worked. Figure `softmax`
- 4 output classes, scores $z = [2.0, 1.0, 0.1, -1.0]$, true class = class 2. wanted: probabilities, loss, error at the output
- `softmax`: one row per class, columns class, z, z - 2, exp, p, y, p - y. in the figure p = $\hat{y}$, the probability. true class highlighted. below: sum 1.5672, loss
- step 1, subtract the largest score, 2.0: $[0, -1, -1.9, -3]$. why: probabilities unchanged (numerator and denominator divided by the same $e^2$), every exponential at most 1, nothing overflows (link, softmax)
- step 2, exponentials: 1.0000, 0.3679, 0.1496, 0.0498. sum 1.5672 (the rounded ones shown add to 1.5673)
- step 3, divide by the sum: $\hat{y} = [0.638, 0.235, 0.095, 0.032]$
- step 4, loss: only the true class enters. $L = -\ln 0.2347 = 1.449$. from the rounded 0.235: 1.448
- rounding: exponentials cut to three places before dividing give 0.096 for class 3. unrounded 0.0954, so 0.095
- step 5, error = probabilities minus one-hot target $[0, 1, 0, 0]$:

$$
\delta = [0.638, -0.765, 0.095, 0.032]
$$

- true class: the only negative entry, so its score should go up. the others positive, scores should go down
- check: entries add to 0, because probabilities and target each add to 1

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\delta^{[l]}$ | "delta of layer l": the errors of layer $l$, slope of the loss by each $z$ |
| $\lvert\delta\rvert$ | "size of delta": the length of the vector of errors |
| $\lVert W \rVert$ | "norm of W": the spectral norm, the most $W$ stretches any vector |
| $W^{[l]}$, $W^\top$ | "W of layer l", "W transpose": weights into layer $l$; rows written as columns |
| $z^{[l]}$ | "z of layer l": the weighted sums |
| $g'$, $\sigma'$ | "g prime", "sigma prime": slope of an activation, of the sigmoid |
| $s$ | "s": the slope of the activation in the size rule |
| $\odot$ | "Hadamard product": multiply entry by entry |
| $L$ | "capital L": the loss |
| $y$, $\hat{y}$ | "y", "y hat": the target, the prediction |
| $\text{sign}(e)$ | "sign of e": $+1$, $-1$, or 0 at 0 |
| $C$ | "capital C": the number of classes |

## To remember
- rule 2 in sizes: error one layer back is at most the error, times the weight matrix's spectral norm, times the activation's largest slope. a bound, not an equality
- spectral norm = most a matrix stretches any vector. symmetric: largest eigenvalue ignoring the sign. any matrix: square root of the largest eigenvalue of $W^\top W$
- norm 0.8, sigmoid slope 0.25: 0.2 per layer. 1, 0.2, 0.04, 0.008. 50 layers: $5.6 \times 10^{-35}$. the vanishing gradient
- tanh (at $z = 0$) and ReLU ($z > 0$): slope 1, only the weights then change the size. factor above 1 per layer: can explode
- activation slopes: $\sigma(1 - \sigma)$, at most 0.25. $1 - \tanh^2$, at most 1. ReLU 1 or 0
- loss slopes: MSE (with the half) $\hat{y} - y$. MAE $\text{sign}(\hat{y} - y)$. cross-entropy $-y_j / \hat{y}_j$. BCE on its own line:

$$
\frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}
$$

- output error $\hat{y} - y$ for identity with MSE, sigmoid with BCE, softmax with cross-entropy. sigmoid with MSE keeps the extra slope

## Test yourself
1. five layers with weights, tanh with every slope taken as 1, every norm 0.9, output error of size 1. largest the error in layer 1 can be? with sigmoid slopes of 0.25? -> four steps back. $0.9^4 = 0.656$. sigmoid: $0.9 \times 0.25 = 0.225$ per step, $0.225^4 = 0.0026$
2. weight matrix with 0.8 and 0.4 on the diagonal, 0 elsewhere. error coming back $(0, 1)$, all slopes 1. size after the matrix? what does the size rule give? why different? -> $(0, 0.4)$, size 0.4. rule: $1 \times 0.8 \times 1 = 0.8$. the norm is the largest stretch over all vectors, reached by $(1, 0)$. $(0, 1)$ is stretched less. upper bound
3. at $z = 0.5$: $\sigma$, $\sigma'$, $\tanh'$, ReLU slope? -> $\sigma = 0.622$, $\sigma' = 0.622 \times 0.378 = 0.235$. $\tanh 0.5 = 0.462$, $\tanh' = 1 - 0.214 = 0.786$. ReLU slope 1
4. classifier predicts $\hat{y} = 0.2$, $y = 0$. BCE loss, its slope by $\hat{y}$? sigmoid output: $\delta$? -> $-\ln 0.8 = 0.223$. $0.2 / (0.2 \times 0.8) = 1.25$. $\delta = 1.25 \times 0.16 = 0.2 = \hat{y} - y$
5. output error for each: (a) house price, no output activation, MSE with the half. (b) spam filter, sigmoid, BCE. (c) digit classifier, softmax, cross-entropy. (d) sigmoid with MSE -> (a), (b), (c) $\hat{y} - y$, in (c) one entry per class. (d) $(\hat{y} - y)\,\hat{y}(1 - \hat{y})$
6. scores $[1, 2, 3]$, class 3 true. probabilities, loss, output error? -> exponentials 2.718, 7.389, 20.086, sum 30.193. $[0.090, 0.245, 0.665]$. $-\ln 0.665 = 0.408$. $[0.090, 0.245, -0.335]$. (subtracting 3 first gives the same)
7. draw the four-layer network from memory with every norm 1 in place of 0.8, size of the error under each layer -> $1 \times 0.25 = 0.25$ per step. layer 4: 1. layer 3: 0.25. layer 2: 0.0625. layer 1: 0.0156. none under the input. even with weights that shrink nothing, the sigmoid alone cuts the error to under 2% in three steps
