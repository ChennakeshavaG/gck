# Facts for "The gradient of a vector-valued function: the Jacobian"

Fragments on purpose: facts only, no wording to reuse. Real inputs, real values, throughout. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- partial derivative, gradient as a 1 \times n row, tangent plane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- chain rule as a row times a column, or a row times a matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/
- sum rule, constant multiple rule: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- matrix times a column, matrix product, transpose, identity matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- dot product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- backpropagation: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/

## The problem
- gradient so far (link): for a function giving one number. n inputs, n partial derivatives, one row
- many functions give several numbers at once. a layer of a neural network: a column of inputs in, a column of outputs out, one per neuron
- every output can change with every input. m outputs, n inputs: m \times n partial derivatives. question: how to arrange them so that the chain rule still works as a matrix product

## Two kinds of function. Figure `kinds`
- real-valued function: the result is one real number. f(x_1, x_2) = x_1^2 + x_1x_2. f(1, 2) = 1 + 2 = 3
- vector-valued function: the result is a column of numbers. f(x_1, x_2) = \begin{bmatrix} f_1(x_1, x_2) \\ f_2(x_1, x_2) \end{bmatrix}, a 2 \times 1 column
- example used from here on: f_1 = x_1^2 + x_1x_2 (the same formula as above), f_2 = 3x_1 - x_2^2. at (1, 2): f_1 = 3, f_2 = 3 - 4 = -1, so f(1, 2) = \begin{bmatrix} 3 \\ -1 \end{bmatrix}
- both kinds take the same input. only the output differs. each component f_1, f_2 alone is an ordinary real-valued function
- `kinds`: the same input (1, 2) into both; one number out, against a column out
- general: f : \mathbb{R}^n \to \mathbb{R}^m. \mathbb{R}^n = all columns of n real numbers
- domain: the set the inputs come from, here \mathbb{R}^n. codomain: the set the outputs lie in, here \mathbb{R}^m
- input \mathbf{x} = column x_1, ..., x_n. output f(\mathbf{x}) = column f_1(\mathbf{x}), ..., f_m(\mathbf{x}), so m real-valued functions stacked
- each component takes the whole \mathbf{x}, not only one entry of it
- m = 1: real-valued. example above: n = 2, m = 2. n and m need not be equal

## Building it, one input at a time. Figure `build`
- same pattern as the gradient row: first by x_1, then by x_2, up to x_n. now f is a column, so each step differentiates a whole column
- a column is differentiated entry by entry
- \frac{\partial f}{\partial x_1} = \begin{bmatrix} \frac{\partial f_1}{\partial x_1} \\ \frac{\partial f_2}{\partial x_1} \end{bmatrix} = \begin{bmatrix} 2x_1 + x_2 \\ 3 \end{bmatrix} (x_2 held constant)
- question for the reader, before the figure: the second column, \frac{\partial f}{\partial x_2}? -> \begin{bmatrix} x_1 \\ -2x_2 \end{bmatrix} (x_1 held constant)
- columns side by side: \begin{bmatrix} 2x_1 + x_2 & x_1 \\ 3 & -2x_2 \end{bmatrix}
- at (1, 2): \begin{bmatrix} 4 & 1 \\ 3 & -4 \end{bmatrix}
- `build`: the two columns, then the matrix they form. the x_2 column marked in both

## The Jacobian. Figure `jacobian`
- general: \frac{\partial f}{\partial x_j} = column of \frac{\partial f_1}{\partial x_j}, ..., \frac{\partial f_m}{\partial x_j}. n such columns side by side
- \nabla f(\mathbf{x}) = \frac{df}{d\mathbf{x}} = \begin{bmatrix} \frac{\partial f_1}{\partial x_1} & \cdots & \frac{\partial f_1}{\partial x_n} \\ \vdots & & \vdots \\ \frac{\partial f_m}{\partial x_1} & \cdots & \frac{\partial f_m}{\partial x_n} \end{bmatrix}, m \times n
- name: the Jacobian (matrix) of f. all the first-order partial derivatives (each differentiated once) of a vector-valued function, in one matrix
- defined at a point where all m \times n partial derivatives exist
- m rows, one per output. n columns, one per input. entry in row i, column j: \frac{\partial f_i}{\partial x_j}
- row i = gradient of f_i, a 1 \times n row. column j = how all the outputs change when x_j alone moves
- `jacobian`: the whole grid, row 2 marked as the gradient of f_2
- shapes: real-valued 1 \times n, one row. vector-valued m \times n. m = 1 gives back the gradient row. n = 1 gives an m \times 1 column
- size rule: outputs by inputs, not inputs by outputs
- entries are functions of \mathbf{x} in general; numbers once a point is chosen
- names: this course says gradient for both kinds. many books keep gradient and \nabla for real-valued functions, and say Jacobian for vector-valued ones. J is a common symbol
- some books use the transposed layout, n \times m, inputs by outputs. same numbers, rows and columns swapped (transpose, link). check the layout before copying a formula

## What the numbers say
- running example at (1, 2), Jacobian \begin{bmatrix} 4 & 1 \\ 3 & -4 \end{bmatrix}. first column: x_1 up by a small amount, x_2 held: f_1 rises about 4 times that, f_2 about 3 times
- small step \Delta\mathbf{x}, a column: \Delta f \approx \frac{df}{d\mathbf{x}}\,\Delta\mathbf{x}. shapes (m \times n)(n \times 1) = m \times 1
- condition: every component f_i has a tangent plane at the point (link); enough: all the partial derivatives exist near the point and are continuous there. holds for the running example everywhere. it is the tangent plane formula, one row for each output

| step \Delta x_1, \Delta x_2 | Jacobian times step | true change |
| --- | --- | --- |
| 0.1, 0 | 0.4, 0.3 | 0.41, 0.3 |
| 0, 0.1 | 0.1, -0.4 | 0.1, -0.41 |
| 0.01, 0.02 | 0.06, -0.05 | 0.0603, -0.0504 |

- pairs = changes in f_1, f_2. smaller step, closer match

## Worked example: f(\mathbf{x}) = A\mathbf{x}, with numbers. Figure `fill`
- A = \begin{bmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{bmatrix}, 2 \times 3, constant. \mathbf{x} is 3 \times 1. f = A\mathbf{x} is 2 \times 1. so n = 3, m = 2
- question for the reader: shape of the Jacobian? -> 2 \times 3
- row times column (link): f_1 = 1x_1 + 2x_2 + 0x_3, f_2 = 3x_1 - 1x_2 + 4x_3
- six partial derivatives: \frac{\partial f_1}{\partial x_1} = 1, \frac{\partial f_1}{\partial x_2} = 2, \frac{\partial f_1}{\partial x_3} = 0; \frac{\partial f_2}{\partial x_1} = 3, \frac{\partial f_2}{\partial x_2} = -1, \frac{\partial f_2}{\partial x_3} = 4
- arranged: A itself
- `fill`: terms of f_1, f_2 above, derivatives below, x_2 column marked in both
- no x left in the Jacobian: the slopes are the same at every point
- the step formula is then exact, any size of step: A(\mathbf{x} + \Delta\mathbf{x}) - A\mathbf{x} = A\Delta\mathbf{x}
- check: \mathbf{x} = (2, 1, -1) gives f = (4, 1). x_2 up by 0.5: f = (5, 0.5). change (1, -0.5) = 0.5 times the second column (2, -1)

## The same for every matrix A. Figure `proof`
- A is m \times n, its entries do not depend on \mathbf{x}. \mathbf{x} is n \times 1, f = A\mathbf{x} is m \times 1. Jacobian must be m \times n, the shape of A
- each row of A\mathbf{x} is one number, however many plus signs it has
- f_i = A_{i1}x_1 + A_{i2}x_2 + \cdots + A_{in}x_n = \sum_{j=1}^{n} A_{ij}x_j. row i of A dotted with \mathbf{x} (dot product, link). the sum runs over j, the column; i stays fixed
- differentiate by one chosen x_j: every term with another x is a constant, derivative 0. the term A_{ij}x_j gives A_{ij}, as x_j has derivative 1
- \frac{\partial f_i}{\partial x_j} = A_{ij}
- `proof`: the three steps
- same two suffixes on both sides: row i, column j of the Jacobian = row i, column j of A
- question for the reader: \frac{\partial f_1}{\partial x_1}? -> A_{11}. then \frac{\partial f_1}{\partial x_2} = A_{12}, up to A_{1n}: first row of A. likewise every row
- result: \frac{d}{d\mathbf{x}}(A\mathbf{x}) = A, m \times n
- one-variable echo: \frac{d}{dx}(ax) = a, a constant
- adding a constant column \mathbf{b}: \frac{d}{d\mathbf{x}}(A\mathbf{x} + \mathbf{b}) = A. constants have derivative 0. the weighted sums of a layer of neurons have this form when each row of A holds one neuron's weights
- the derivative here is by \mathbf{x}, with A constant. the derivative by the entries of A is a different question, not in this post

## Looking back: the chain rule was already using it
- chain rule post (link): f = x_1^2 + 2x_2, x_1 = st, x_2 = s - t. its 2 \times 2 matrix of the derivatives of x_1, x_2 = the Jacobian of g(s, t) = \begin{bmatrix} st \\ s - t \end{bmatrix}: \begin{bmatrix} t & s \\ 1 & -1 \end{bmatrix}
- at s = 2, t = 3: \begin{bmatrix} 12 & 2 \end{bmatrix} \begin{bmatrix} 3 & 2 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 38 & 22 \end{bmatrix}
- so: gradient of f(g(...)) = gradient of f times Jacobian of g, in this order. gradient of f taken at the output of g
- with one variable t at the bottom: the column of \frac{dx_1}{dt}, \frac{dx_2}{dt} is the 2 \times 1 Jacobian of g(t)
- general shapes: g : \mathbb{R}^n \to \mathbb{R}^m, f : \mathbb{R}^m \to \mathbb{R}: (1 \times m)(m \times n) = 1 \times n
- conditions: the partial derivatives of g exist at the point; f has a tangent plane at the output of g
- outputs-by-inputs layout is what makes the inner sizes match
- deeper: f vector-valued too, f : \mathbb{R}^m \to \mathbb{R}^p, each component of f with a tangent plane at the output of g: Jacobian of f(g(\mathbf{x})) = Jacobian of f times Jacobian of g, (p \times m)(m \times n) = p \times n. each row is the rule above for one output
- deeper example: f = running example (f_1 = x_1^2 + x_1x_2, f_2 = 3x_1 - x_2^2), g as above at s = 2, t = 3, so x_1 = 6, x_2 = -1. Jacobian of f there \begin{bmatrix} 11 & 6 \\ 3 & 2 \end{bmatrix}. product with \begin{bmatrix} 3 & 2 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 39 & 16 \\ 11 & 4 \end{bmatrix}
- backpropagation (link) uses the same rule through the layers of a network

## Symbols
- f : \mathbb{R}^n \to \mathbb{R}^m: function, n numbers in, m numbers out. \mathbf{x}: input column. f_i: i-th output. x_j: j-th input. \frac{\partial f_i}{\partial x_j}: slope of output i in input j, other inputs held. \nabla f, \frac{df}{d\mathbf{x}}: gradient, here the m \times n Jacobian. A_{ij}: entry of A in row i, column j. \Delta\mathbf{x}, \Delta f: small step, change it causes

## To remember
- one row per output, one column per input: m \times n
- row i = gradient of f_i. column j = derivatives of all outputs by x_j
- \frac{d}{d\mathbf{x}}(A\mathbf{x}) = A for a constant A
- gradient of f times Jacobian of g = chain rule

## Test yourself (answers in the closed aside)
1. f(x_1, x_2) = \begin{bmatrix} x_1x_2 \\ x_1 + x_2 \\ x_2^2 \end{bmatrix}. shape of the Jacobian, the Jacobian, its value at (2, 5)? -> 3 \times 2. \begin{bmatrix} x_2 & x_1 \\ 1 & 1 \\ 0 & 2x_2 \end{bmatrix}. at (2, 5): \begin{bmatrix} 5 & 2 \\ 1 & 1 \\ 0 & 10 \end{bmatrix}
2. f : \mathbb{R}^5 \to \mathbb{R}^3. shape of the Jacobian? what is in row 2, column 4? -> 3 \times 5. \frac{\partial f_2}{\partial x_4}
3. A = \begin{bmatrix} 2 & 7 \\ 0 & 1 \\ 5 & -3 \end{bmatrix}, f = A\mathbf{x}. Jacobian? at \mathbf{x} = (1, 1) and at (100, 0)? \frac{\partial f_3}{\partial x_1}? -> A at both points, as no x is left in it. 5
4. f(\mathbf{x}) = \mathbf{x}, with n inputs. Jacobian? -> the n \times n identity matrix (link): each output moves with its own input at slope 1, with the others at slope 0. also A\mathbf{x} with A = I
5. which kind, real-valued or vector-valued, and which shape: (a) the length of a column of 3 numbers, away from the zero column; (b) A\mathbf{x} with A of size 4 \times 3? -> (a) real-valued, 1 \times 3. (b) vector-valued, 4 \times 3
6. from memory: draw the Jacobian grid for 2 outputs and 3 inputs, label rows and columns, mark the gradient of f_1. -> 2 rows f_1, f_2; 3 columns x_1, x_2, x_3; the gradient of f_1 is the whole first row
7. (recalls the chain rule post) gradient of f at the output of g is [1, 2], Jacobian of g is \begin{bmatrix} 3 & 0 \\ 1 & 4 \end{bmatrix}. gradient of f(g(...))? -> [1 x 3 + 2 x 1, 1 x 0 + 2 x 4] = [5, 8]
