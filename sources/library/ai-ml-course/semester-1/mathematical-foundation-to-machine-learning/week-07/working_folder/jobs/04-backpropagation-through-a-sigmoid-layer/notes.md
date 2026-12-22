# Facts for "Backpropagation through one sigmoid layer, in full"

Fragments on purpose: facts only, no wording to reuse. Real numbers throughout. Numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- backpropagation through layers, carry back and branch off, the loss, learning rate, why backwards: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/
- outer product, gradient by a matrix, gradient by a vector as a row: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/
- local slopes, backward pass on a graph, a program that does it: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/03-computation-graphs-and-automatic-differentiation/
- Jacobian, outputs by inputs, Jacobian of Ax is A: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/
- chain rule with several variables, paths add: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/
- chain rule, one variable: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- diagonal matrix, diag notation: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/
- matrix product, transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- sigmoid, its curve and slope, pre-activation: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- same results as three rules, error term, Hadamard product: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- small slopes over many layers, vanishing gradient, other activations: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- two layers by hand with matrices, outer product: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- slopes of activations to remember, error at the output for each loss: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/
- softmax: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/

## The problem
- backpropagation (link: the backpropagation post): slope of the loss carried back one layer at a time, a branch at each layer to its weights and bias
- left open there: what one step back looks like inside a real layer, with many inputs, many neurons, a weight matrix
- here: one layer, sigmoid activation, every slope worked out once
- slopes wanted: by the weights and by the bias (for the update), by the input (for the layer before)
- result to reach: four short lines, each one matrix step. a program needs only those four

## The layer. Figure `layer`
- two steps: Z = Ax + b, then a = \sigma(Z)
- x: input, column, n \times 1. A: weight matrix, m \times n. b: bias vector, m \times 1. Z: pre-activation, m \times 1. a: activation, the layer's output, m \times 1
- n inputs, m neurons
- sigmoid: \sigma(z) = \frac{1}{1 + e^{-z}}, z any one number, result between 0 and 1 (link). on a column: applied to each entry alone, a_i = \sigma(Z_i)
- Z_i = \sum_{j=1}^{n} A_{ij}x_j + b_i. i = the neuron, j = the input. A_{ij}: weight from input j to neuron i
- L: the loss, one number, computed from a, perhaps through more layers
- chain: L depends on a, a on Z, Z on A, b and x
- `layer`: drawn with n = 3, m = 2. every x_j goes to every Z_i; each Z_i goes only to its own a_i (marked)
- match with the backpropagation post (link): any one layer of the network. x = f_{i-1}, A = A_{i-1}, b = b_{i-1}, a = f_i there (the i there counts layers; here i counts neurons)

## The slope of the sigmoid
- question for the reader, before the working: derivative of \sigma(z)?
- working, chain rule (link):
  - \sigma(z) = (1 + e^{-z})^{-1}
  - \sigma'(z) = -(1 + e^{-z})^{-2} \cdot (-e^{-z}) = \frac{e^{-z}}{(1 + e^{-z})^2}
  - = \frac{1}{1 + e^{-z}} \cdot \frac{e^{-z}}{1 + e^{-z}}
  - second fraction = 1 - \sigma(z), as 1 - \frac{1}{1 + e^{-z}} = \frac{e^{-z}}{1 + e^{-z}}
- result: \sigma'(z) = \sigma(z)(1 - \sigma(z)), for every real z
- in the layer: \frac{\partial a_i}{\partial Z_i} = a_i(1 - a_i)
- use: a_i already known from the forward pass, so no new exponential
- a_i = 0.5 gives 0.25, the largest possible, at Z_i = 0. Z_i = 2: a_i = 0.8808, slope 0.1050. Z_i = 5: slope 0.0066 (rounded)

## Two slopes with short names
- \delta^{(a)} = \frac{\partial L}{\partial a}, \delta^{(Z)} = \frac{\partial L}{\partial Z}. both columns, m \times 1. \delta: Greek delta. entry i of \delta^{(Z)}: slope of L by Z_i
- called error signals: what is sent back through the layer
- \delta^{(a)}: given, from what comes after the layer. last layer: from the loss itself. other layers: from the next layer
- squared loss, last layer: L = \lVert y - a \rVert^2, y the label, gives \delta^{(a)} = -2(y - a)
- \delta^{(Z)}: to be found. everything else follows from it

## From Z to a: a Jacobian with zeros. Figure `jacobian`
- slope of a column by a column: a matrix of all first partial derivatives, the Jacobian, one row per output, one column per input (link). here m \times m, entry in row i, column k = \frac{\partial a_i}{\partial Z_k}. k = also a neuron
- question for the reader: \frac{\partial a_1}{\partial Z_2}? -> 0. a_1 = \sigma(Z_1), no Z_2 in it
- k = i: a_i(1 - a_i). k \ne i: 0
- so a diagonal matrix (link)
- `jacobian`: m = 3, the diagonal marked
- full form, for the page: \frac{\partial a}{\partial Z} = \begin{bmatrix} a_1(1 - a_1) & 0 & \cdots & 0 \\ 0 & a_2(1 - a_2) & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & a_m(1 - a_m) \end{bmatrix}. wide on a phone; the figure can stand for it
- condition: activation applied entry by entry. true for sigmoid, tanh, ReLU. not for softmax (link): each softmax output depends on all its inputs, so entries off the diagonal are not 0

## The Hadamard product
- \odot: entry by entry product of two vectors, or two matrices, of the same shape. result: same shape
- (1, 2) \odot (3, 4) = (1 \cdot 3, 2 \cdot 4) = (3, 8)
- ordinary matrix product of these two columns: 2 \times 1 times 2 \times 1, not defined, inner sizes 1 and 2 differ
- not the dot product: that adds up, 3 + 8 = 11, one number
- order does not matter
- 1 - a: 1 minus each entry of a. a \odot (1 - a): the column of slopes a_i(1 - a_i)
- so \frac{\partial a}{\partial Z} = \operatorname{diag}(a \odot (1 - a)), diag: those entries on the diagonal, 0 elsewhere
- diagonal matrix times a column = Hadamard product with its diagonal: \begin{bmatrix} 3 & 0 \\ 0 & 4 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 \\ 8 \end{bmatrix}

## Back from a to Z
- in general Z_i could reach L through every a_k: \frac{\partial L}{\partial Z_i} = \sum_{k=1}^{m} \frac{\partial L}{\partial a_k}\frac{\partial a_k}{\partial Z_i} (link: paths add). only k = i is not 0
- left: \frac{\partial L}{\partial Z_i} = \frac{\partial L}{\partial a_i}\frac{\partial a_i}{\partial Z_i} = \delta^{(a)}_i a_i(1 - a_i)
- all m together: \delta^{(Z)} = \delta^{(a)} \odot a \odot (1 - a)
- each slope at most 0.25: every entry of \delta^{(Z)} at most a quarter of its \delta^{(a)} entry in size. many sigmoid layers in a row: slopes can become very small (link: vanishing gradient)
- deeper: m = 1000 neurons: the diagonal matrix has 1,000,000 entries, 1000 of them not 0. \odot uses only those 1000

## From Z to the weights
- Z_i = \sum_{j} A_{ij}x_j + b_i. by A_{ij}, the rest constant: \frac{\partial Z_i}{\partial A_{ij}} = x_j
- A_{ij} is in Z_i only, in no other entry of Z: one path, nothing to add
- \frac{\partial L}{\partial A_{ij}} = \delta^{(Z)}_i x_j. error of the neuron the weight goes into, times the input it multiplies
- numbers in the shape of A, row i, column j: \frac{\partial L}{\partial A} = \delta^{(Z)}x^\top. (m \times 1)(1 \times n) = m \times n. outer product, column times row (link)
- row i: x^\top times \delta^{(Z)}_i, all weights into neuron i. column j: \delta^{(Z)} times x_j. x_j = 0: whole column 0, those weights do not move on this example
- deeper: same as the identity for a column transposed, times a matrix, times a column (link: the gradient identities post): \delta^{(Z)\top}Ax with \delta^{(Z)} and x held fixed has gradient \delta^{(Z)}x^\top by A

## From Z to the bias
- \frac{\partial Z_i}{\partial b_i} = 1, and b_i is in no other entry of Z
- \frac{\partial L}{\partial b} = \delta^{(Z)}. m \times 1, the shape of b

## From Z to the input. Figure `back`, then figure `shapes`
- \frac{\partial Z_i}{\partial x_j} = A_{ij}. all together the Jacobian of Z by x is A (link)
- x_j is in every Z_i: m paths, added: \frac{\partial L}{\partial x_j} = \sum_{i=1}^{m} A_{ij}\delta^{(Z)}_i
- sum down column j of A, so A transposed: \frac{\partial L}{\partial x} = A^\top\delta^{(Z)}. (n \times m)(m \times 1) = n \times 1, the shape of x
- question for the reader: why a sum here and none for the weights? -> a weight feeds one neuron, an input feeds all of them
- use: x is the output of the layer before. so \frac{\partial L}{\partial x} here = \delta^{(a)} for that layer. same four lines again there (link: the backpropagation post)
- first layer of a network: x is data, this slope not needed for the update
- `back`: forward chain on top; under it the slopes going back; \delta^{(Z)} marked, the three gradients leaving it
- `shapes`: the two products as grids, m = 2, n = 3
- the four lines together:

| slope of L by | formula | shape |
| --- | --- | --- |
| Z | \delta^{(Z)} = \delta^{(a)} \odot a \odot (1 - a) | m \times 1 |
| A | \delta^{(Z)}x^\top | m \times n |
| b | \delta^{(Z)} | m \times 1 |
| x | A^\top\delta^{(Z)} | n \times 1 |

- needed from the forward pass, so stored: x and a. Z itself not needed again for a sigmoid
- another activation applied entry by entry: only the first line changes, a \odot (1 - a) becomes its own slopes at Z (link: slopes to remember). needs a slope at each Z_i
- one example here. many examples: losses added or averaged, gradients the same way

## Worked with numbers. Figure `worked`
- n = 3, m = 2. x = (1, 2, -1), A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}, b = (0, 0), label y = (1, 0). last layer, L = \lVert y - a \rVert^2
- forward: Z_1 = 1 + 0 - 1 = 0, Z_2 = 0 + 2 - 2 = 0. a = (0.5, 0.5). L = 0.5^2 + (-0.5)^2 = 0.5
- \delta^{(a)} = -2(y - a) = -2(0.5, -0.5) = (-1, 1)
- a \odot (1 - a) = (0.25, 0.25). equal only because both Z entries are 0 here
- question for the reader, before the figure: \delta^{(Z)}? -> (-1 \cdot 0.25, 1 \cdot 0.25) = (-0.25, 0.25)
- by A: \begin{bmatrix} -0.25 \\ 0.25 \end{bmatrix}\begin{bmatrix} 1 & 2 & -1 \end{bmatrix} = \begin{bmatrix} -0.25 & -0.5 & 0.25 \\ 0.25 & 0.5 & -0.25 \end{bmatrix}
- by b: (-0.25, 0.25)
- by x: A^\top\delta^{(Z)} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} -0.25 \\ 0.25 \end{bmatrix} = (-0.25, 0.25, -0.25 + 0.5) = (-0.25, 0.25, 0.25)
- `worked`: values forward, slopes back, then the grid for A and the column for b
- signs: a_1 = 0.5 should be 1, too low: \delta^{(Z)}_1 negative, raising Z_1 lowers L. a_2 = 0.5 should be 0, too high: positive
- check by nudging: A_{12} from 0 to 0.01: Z_1 = 0.02, a_1 = 0.5050, L = 0.4950, change per unit -0.4975 (rounded, from unrounded values). close to -0.5
- one update, learning rate \alpha = 0.1 (link: the backpropagation post), new = old - \alpha times gradient: A = \begin{bmatrix} 1.025 & 0.05 & 0.975 \\ -0.025 & 0.95 & 2.025 \end{bmatrix}, b = (0.025, -0.025). new Z = (0.175, -0.175), a = (0.5436, 0.4564), L = 0.4165 (rounded), down from 0.5. x not updated: data

## Rows or columns
- the gradient identities post (link): gradient by a column vector written as a row. here \delta^{(a)}, \delta^{(Z)}, \frac{\partial L}{\partial b}, \frac{\partial L}{\partial x} written as columns, the usual way in code: gradient by b has the shape of b, can be subtracted from it
- same numbers, transposed. row form, loss end on the left: \delta^{(Z)\top} = \delta^{(a)\top}\operatorname{diag}(a \odot (1 - a)), and \left(\frac{\partial L}{\partial x}\right)^\top = \delta^{(Z)\top}A. (1 \times m)(m \times n) = 1 \times n
- with the worked numbers: [-0.25, 0.25] times A = [-0.25, 0.25, 0.25]
- gradient by A: the shape of A in both
- reading another source: check which layout first
- deeper: the row called e in the backpropagation post (link) is \delta^{(Z)\top}, its matrix D is \operatorname{diag}(a \odot (1 - a)) for a sigmoid layer
- same results in the Deep Neural Networks posts, other letters: W^{[l]} for A, z^{[l]} for Z, \delta^{[l]} for \delta^{(Z)} (link: two layers by hand). one neuron at a time: the three rules (link)
- deeper: other loss, one output neuron, y is 0 or 1, L = -(y\ln a + (1 - y)\ln(1 - a)), binary cross-entropy: \delta^{(a)} = \frac{a - y}{a(1 - a)}. times a(1 - a): \delta^{(Z)} = a - y, the sigmoid's slope cancels (link: error at the output for each loss)

## Symbols
- x: input, n entries. A: weights, m \times n. b: bias. Z = Ax + b: pre-activation. a = \sigma(Z): activation, the output (in the computation graph post the letter a named x^2; not here). L: loss, one number. y: label. \delta^{(a)}, \delta^{(Z)}: slopes of L by a and by Z. \odot: Hadamard product. diag: diagonal matrix from a list. i, k: neurons, 1 to m. j: inputs, 1 to n. \alpha: learning rate. \top: transpose

## To remember
- sigmoid's slope: a(1 - a), from the output alone
- activation entry by entry: diagonal Jacobian, so \odot instead of a matrix product
- find \delta^{(Z)} first; the other three come from it
- weights: \delta^{(Z)}x^\top. bias: \delta^{(Z)}. input: A^\top\delta^{(Z)}
- each gradient has the shape of the thing it belongs to: quick check
- slope by the input = \delta^{(a)} of the layer before

## Test yourself (answers in the closed aside)
1. a sigmoid neuron gives a_i = 0.8. its slope? is Z_i needed? -> 0.8 \cdot 0.2 = 0.16. no
2. (2, -1, 3) \odot (4, 5, 0)? the same as a matrix times a column? -> (8, -5, 0). \operatorname{diag}(2, -1, 3) times the column (4, 5, 0)
3. sigmoid layer: x = (2, 1), A = \begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}, forward pass gave a = (0.5, 0.75), next layer sent \delta^{(a)} = (2, -4). find \delta^{(Z)} and the three gradients -> slopes (0.25, 0.1875). \delta^{(Z)} = (0.5, -0.75). by A: \begin{bmatrix} 1 & 0.5 \\ -1.5 & -0.75 \end{bmatrix}. by b: (0.5, -0.75). by x: (1 \cdot 0.5 + 2 \cdot (-0.75), -2 \cdot 0.5 + 1 \cdot (-0.75)) = (-1, -1.75)
4. 6 inputs, 4 neurons. shapes of \frac{\partial a}{\partial Z}, \delta^{(Z)}, \frac{\partial L}{\partial A}, \frac{\partial L}{\partial x}? how many entries of \frac{\partial a}{\partial Z} are not 0? -> 4 \times 4, 4 \times 1, 4 \times 6, 6 \times 1. four
5. a page gives \frac{\partial L}{\partial A} = x\,\delta^{(Z)\top}. what is wrong, seen from shapes? -> n \times m, the transpose of the shape of A. right: \delta^{(Z)}x^\top
6. sigmoid replaced by ReLU, no Z_i equal to 0. which of the four lines change? replaced by softmax: does \odot still work? -> only the first: slopes 1 where Z_i > 0, 0 where Z_i < 0. softmax: no, its Jacobian is not diagonal, a full matrix product is needed
7. from memory: draw the chain x, Z, a, L, the slopes going back under it, and what each arrow multiplies by -> \delta^{(a)}, times the slopes, \delta^{(Z)}; from it A^\top to x, x^\top to A, unchanged to b
