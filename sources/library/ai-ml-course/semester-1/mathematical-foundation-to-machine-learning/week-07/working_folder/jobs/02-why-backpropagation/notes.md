# Facts for "Backpropagation: the chain rule run backwards through the layers"

Fragments on purpose: facts only, no wording to reuse. Real numbers throughout. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- chain rule, one variable: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- chain rule with several variables, paths add, order of a matrix product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/
- gradient as a row: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- Jacobian, outputs by inputs: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/
- derivative rules for root, cosine, exponential: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- gradient of a squared error, gradient by a matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/
- norm, the L2 length: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- learning rate, too small and too large: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- activation functions, ReLU: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- first look at how a deep network trains: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- the chain rule for one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- backpropagation as three rules, stored results (memoisation), speed against nudging: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- full backward pass by hand with matrices, outer product: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/

## The problem
- training a network: needs the slope of the loss by every weight and every bias
- loss = a long chain of functions, one inside another. a derivative by hand rules: possible for a short formula, no use for many layers
- wanted: a fixed procedure a program can follow, with no slope worked out twice
- first a small function that shows the difficulty, then the network

## A function that repeats itself. Figure `split`
- f(x) = \sqrt{x^2 + e^{x^2}} + \cos(x^2 + e^{x^2}). one input, one output
- by the usual rules (links: derivative rules, chain rule). root: \frac{1}{2\sqrt{\cdot}} times the inner derivative. cosine: -\sin times the inner derivative. inner derivative: 2x + 2xe^{x^2}, as e^{x^2} has slope e^{x^2} \cdot 2x
- f'(x) = \frac{1}{2\sqrt{x^2 + e^{x^2}}}(2x + 2xe^{x^2}) - \sin(x^2 + e^{x^2})(2x + 2xe^{x^2}). long: split over two lines
- correct, for every real x: the part under the root is at least 1, never 0
- two troubles: rules picked by eye, one after another, no fixed procedure; the same inner derivative 2x + 2xe^{x^2} worked out twice
- question for the reader: which part appears more than once? -> x^2 + e^{x^2}, in the root and in the cosine
- `split`: the function written out with the repeated part marked twice; then with that part named g once
- g = x^2 + e^{x^2}, f = \sqrt{g} + \cos g. each piece simple, its derivative known
- \frac{dg}{dx} = 2x + 2xe^{x^2} = 2x(1 + e^{x^2}); \frac{df}{dg} = \frac{1}{2\sqrt{g}} - \sin g (g feeds two terms, the two slopes add: link, paths add)
- \frac{df}{dx} = \frac{df}{dg}\frac{dg}{dx} = \left(\frac{1}{2\sqrt{g}} - \sin g\right) \cdot 2x(1 + e^{x^2}). same as the long form, with \frac{dg}{dx} worked out once
- check at x = 1, rounded: g = 3.7183, f = 1.0900, \frac{df}{dg} = 0.2593 + 0.5453 = 0.8045 (from unrounded values), \frac{dg}{dx} = 7.4366, product 5.9831. a small nudge of x gives 5.9831 too
- two ideas to carry over: cut into simple pieces; keep a slope once it is found

## A network is a chain of layers. Figure `layers`
- f_0 = x, the input. layer i takes f_{i-1}, gives f_i
- f_i = \sigma_i(A_{i-1}f_{i-1} + b_{i-1}), i = 1, \ldots, K
- A_{i-1}: weight matrix. b_{i-1}: bias vector. \sigma_i: activation function of layer i, applied to each entry (link). K: number of layers. f_K: the network's output
- index shift: the parameters used by layer i carry the number i - 1. A_0, b_0 make f_1
- sizes: f_{i-1} has n_{i-1} entries, f_i has n_i: A_{i-1} is n_i \times n_{i-1}, b_{i-1} is n_i \times 1
- K = 2 written as one formula: f_2 = \sigma_2(A_1\sigma_1(A_0x + b_0) + b_1). one function inside another
- same thing in the Deep Neural Networks posts, other letters: W^{[i]} for A_{i-1}, b^{[i]} for b_{i-1}, a^{[i]} for f_i (link: full backward pass by hand)
- \theta_j = (A_j, b_j), the parameters of one layer. \theta = \{A_0, b_0, A_1, b_1, \ldots, A_{K-1}, b_{K-1}\}, all of them. j = 0, \ldots, K - 1
- `layers`: the chain, each \theta entering its own layer, the label y entering the loss

## The loss, and why every slope is needed
- y: the label, the right answer in the data for this x. f_K(\theta, x): what the network gives
- L(\theta) = \lVert y - f_K(\theta, x) \rVert^2. squared L2 length of the error (link: norm), the squared differences added up. one number, never negative
- one example here. many examples: losses added or averaged, gradients the same way
- x, y fixed data; \theta is what training changes. aim: \theta with a small loss, the smallest if possible
- gradient descent (link): A_j^{\text{new}} = A_j^{\text{old}} - \alpha\frac{\partial L}{\partial A_j}, the same for b_j. \alpha: learning rate, small positive number (link)
- so \frac{\partial L}{\partial A_j} and \frac{\partial L}{\partial b_j} are needed for every layer, before each update. \frac{\partial L}{\partial\theta_j}: short for this pair

## The chain rule from the loss back. Figure `reuse`
- dependencies read off the chain: L depends on f_K; f_K on \theta_{K-1} and f_{K-1}; f_{K-1} on \theta_{K-2} and f_{K-2}; and so on to x
- last layer: L \leftarrow f_K \leftarrow \theta_{K-1}: \frac{\partial L}{\partial\theta_{K-1}} = \frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial\theta_{K-1}}
- one layer back: \frac{\partial L}{\partial\theta_{K-2}} = \frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial f_{K-1}}\frac{\partial f_{K-1}}{\partial\theta_{K-2}}
- question for the reader: which factor is already known from the last layer? -> \frac{\partial L}{\partial f_K}
- two back: \frac{\partial L}{\partial\theta_{K-3}} = \frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial f_{K-1}}\frac{\partial f_{K-1}}{\partial f_{K-2}}\frac{\partial f_{K-2}}{\partial\theta_{K-3}}. first two factors, already multiplied for \theta_{K-2}
- `reuse`: four rows, the reused factors marked
- general, i = 0, \ldots, K - 1: \frac{\partial L}{\partial\theta_i} = \frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial f_{K-1}}\cdots\frac{\partial f_{i+2}}{\partial f_{i+1}}\frac{\partial f_{i+1}}{\partial\theta_i}. K - i + 1 factors. i = K - 1: only the first and the last, no middle ones
- all but the last factor multiply to \frac{\partial L}{\partial f_{i+1}}, the slope of the loss by that layer's output
- so two short rules:
  - carry back: \frac{\partial L}{\partial f_i} = \frac{\partial L}{\partial f_{i+1}}\frac{\partial f_{i+1}}{\partial f_i}
  - branch off to the parameters: \frac{\partial L}{\partial\theta_i} = \frac{\partial L}{\partial f_{i+1}}\frac{\partial f_{i+1}}{\partial\theta_i}
- each layer after the first step back: two new factors, one for each rule. everything else reused
- name: backpropagation = this procedure: start at the loss, go back one layer at a time, keep the product so far, reuse it for the next layer
- \frac{\partial L}{\partial f_i} is also the slope by the input of layer i + 1. at the end \frac{\partial L}{\partial x} = \frac{\partial L}{\partial f_0}: not needed to update \theta
- backpropagation gives the gradients. gradient descent makes the update. two separate things
- conditions: every \sigma_i has a derivative at the value it receives (ReLU has none at exactly 0; programs pick a value there, usually 0). \theta_i enters only layer i + 1, and each layer feeds only the next one. a layer that feeds two places: one product for each path, added (link: paths add)

## Worked with numbers. Figure `numbers`
- K = 3, one neuron in each layer, so every quantity is one number
- \sigma = ReLU, \max(0, z) (link): slope 1 where z > 0, slope 0 where z < 0
- x = 2, y = 4. A_0 = 1, b_0 = 1; A_1 = 3, b_1 = -7; A_2 = 2, b_2 = 1

| layer | weighted sum | output |
| --- | --- | --- |
| 1 | 1 \cdot 2 + 1 = 3 | f_1 = 3 |
| 2 | 3 \cdot 3 - 7 = 2 | f_2 = 2 |
| 3 | 2 \cdot 2 + 1 = 5 | f_3 = 5 |

- L = (4 - 5)^2 = 1. all three sums positive: every ReLU slope is 1
- slopes of one layer, when its sum is positive: \frac{\partial f_{i+1}}{\partial f_i} = A_i, \frac{\partial f_{i+1}}{\partial A_i} = f_i, \frac{\partial f_{i+1}}{\partial b_i} = 1
- start: \frac{\partial L}{\partial f_3} = -2(y - f_3) = -2(4 - 5) = 2
- layer 3: \frac{\partial L}{\partial A_2} = 2 \cdot f_2 = 2 \cdot 2 = 4, \frac{\partial L}{\partial b_2} = 2 \cdot 1 = 2
- carry back: \frac{\partial L}{\partial f_2} = 2 \cdot A_2 = 2 \cdot 2 = 4
- layer 2: \frac{\partial L}{\partial A_1} = 4 \cdot f_1 = 4 \cdot 3 = 12, \frac{\partial L}{\partial b_1} = 4
- carry back: \frac{\partial L}{\partial f_1} = 4 \cdot A_1 = 4 \cdot 3 = 12
- question for the reader: \frac{\partial L}{\partial A_0} and \frac{\partial L}{\partial b_0}? -> 12 \cdot x = 12 \cdot 2 = 24 and 12
- carry back once more: \frac{\partial L}{\partial x} = 12 \cdot A_0 = 12 \cdot 1 = 12
- `numbers`: forward values, slopes carried back, the six gradients
- check by nudging: A_0 from 1 to 1.001: f_1 = 3.002, f_2 = 2.006, f_3 = 5.012, L = 1.012^2 = 1.024144. rise per unit 24.144, close to 24
- one update, \alpha = 0.001: A_0 = 0.976, b_0 = 0.988, A_1 = 2.988, b_1 = -7.004, A_2 = 1.996, b_2 = 0.998. new f_3 = 4.5523, L = 0.3051 (rounded), down from 1
- all six gradients found first, from the old values; then all six changed together
- deeper: \alpha = 0.01 is too large here. sum of layer 2 becomes -0.128, ReLU gives 0, f_3 = 0.98, L = 9.1204, up from 1
- values f_1, f_2, f_3 needed again on the way back. so forward first, values stored, then backward. cost of the method: memory for the stored values

## Why backwards
- each chain multiplied out separately, for \theta_{K-1} down to \theta_0: 1 + 2 + \cdots + K = \frac{K(K+1)}{2} multiplications of factors
- with reuse: 1 for the last layer, then 2 for each of the other K - 1 layers: 2K - 1
- counts multiplications of whole factors, with every single factor already found, each \theta_i as one item

| layers K | separately | with reuse |
| --- | --- | --- |
| 3 | 6 | 5 |
| 10 | 55 | 19 |
| 100 | 5050 | 199 |

- separately: grows like K^2. with reuse: grows like K
- starting at the other end: the chain for \theta_i begins with \frac{\partial f_{i+1}}{\partial\theta_i}, different for every i. a running product started there serves one \theta_i only. K layers, K running products
- all K chains have the loss end in common, \frac{\partial L}{\partial f_K}. a running product started there serves all of them
- second reason, wide layers: f_i is a vector, so \frac{\partial f_{i+1}}{\partial f_i} is a Jacobian matrix (link), n_{i+1} \times n_i
- L is one number, so \frac{\partial L}{\partial f_{i+1}} is a row (link), 1 \times n_{i+1}. row times matrix = a row again: (1 \times n_{i+1})(n_{i+1} \times n_i) = 1 \times n_i
- n = 100 neurons in each layer: row times matrix 100^2 = 10,000 number multiplications. matrix times matrix 100^3 = 1,000,000
- this advantage needs one output number, the loss. few inputs and many outputs: the other direction can be cheaper
- order of the factors fixed with matrices: loss end on the left (link: order of a matrix product). with single numbers any order works
- first factor for the squared loss: \frac{\partial L}{\partial f_K} = -2(y - f_K)^\top, a row 1 \times n_K (link: gradient identities)
- deeper: layer slope with several neurons: \frac{\partial f_{i+1}}{\partial f_i} = DA_i. D: diagonal matrix, the activation slopes of layer i + 1 on the diagonal. holds for an activation applied entry by entry
- deeper: with the row e = \frac{\partial L}{\partial f_{i+1}}D: \frac{\partial L}{\partial b_i} = e (a row), \frac{\partial L}{\partial A_i} = e^\top f_i^\top, shape of A_i (link: outer product, full backward pass by hand)
- stored results used again: memoisation (link: three rules post)

## Symbols
- x = f_0: input. f_i: output of layer i. K: number of layers. A_{i-1}, b_{i-1}: weights, bias of layer i. \sigma_i: activation of layer i. \theta_j = (A_j, b_j). \theta: all parameters. y: label. L: loss. \alpha: learning rate. n_i: number of entries of f_i. \frac{\partial L}{\partial\theta_j}: gradient by A_j and b_j
- in the first example f is the whole function of x and g its repeated part; from the network on, f_i is a layer's output

## To remember
- cut a hard function into simple pieces, name what repeats
- slope of the loss by a layer's output: carried back one layer at a time, one factor each
- gradient by a layer's parameters: that slope times one more factor
- forward first to get the values, then backward
- shared part of all the chains is at the loss end: reason for going backwards
- backpropagation finds the gradients, gradient descent uses them

## Test yourself (answers in the closed aside)
1. K = 5. write the chain for \frac{\partial L}{\partial\theta_2}. which factors are reused from \theta_3? -> \frac{\partial L}{\partial f_5}\frac{\partial f_5}{\partial f_4}\frac{\partial f_4}{\partial f_3}\frac{\partial f_3}{\partial\theta_2}. first two reused, last two new
2. two layers, one neuron each, ReLU. x = 2, y = 1, A_0 = 2, b_0 = -1, A_1 = 1, b_1 = 1. find f_1, f_2, L and the four gradients -> f_1 = 3, f_2 = 4, L = 9. \frac{\partial L}{\partial f_2} = -2(1 - 4) = 6. by A_1: 6 \cdot 3 = 18, by b_1: 6. \frac{\partial L}{\partial f_1} = 6 \cdot 1 = 6. by A_0: 6 \cdot 2 = 12, by b_0: 6
3. K = 20. multiplications of factors, separately and with reuse? -> 210 and 39
4. in the worked network the weighted sum of layer 2 is negative instead. which gradients are 0, and why? -> ReLU slope of layer 2 is 0, a factor in the chains of \theta_1 and \theta_0: gradients by A_1, b_1, A_0, b_0 all 0. f_2 = 0 too, so the gradient by A_2 is 0. the one by b_2 need not be 0
5. h(x) = (x^3 + 1)^2 + e^{x^3 + 1}. name the repeated part and find h'(x) with its derivative worked out once -> g = x^3 + 1, h = g^2 + e^g, h'(x) = (2g + e^g) \cdot 3x^2
6. a network's loss gradient is known for every weight, but no weight has changed. which step is done, which is missing? -> backpropagation done; the gradient descent update missing
7. from memory: draw the chain x, f_1, f_2, f_3, L with \theta_0, \theta_1, \theta_2 entering, and mark the path from L back to \theta_0 -> back through f_3, f_2, f_1 to \theta_0; four factors
