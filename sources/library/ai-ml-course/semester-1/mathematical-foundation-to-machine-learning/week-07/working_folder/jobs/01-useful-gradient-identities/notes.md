# Facts for "Five gradient identities, proved by components"

Fragments on purpose: facts only, no wording to reuse. Real numbers throughout. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- partial derivative, gradient as a 1 \times n row, tangent plane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- Jacobian, outputs by inputs, \frac{d}{d\mathbf{x}}(A\mathbf{x}) = A: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/
- chain rule, one variable: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- chain rule with several variables, paths add: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/
- product rule, one variable: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- matrix product, transpose, transpose of a product reverses the order: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- vectors as columns: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/
- dot product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- symmetric and positive definite matrices, x^\top A x: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- outer product as a weight gradient in a network: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/

## The problem
- so far (links): partial derivatives, gradients, gradients of vector-valued functions
- next use: backpropagation and automatic differentiation in neural networks
- the errors and scores there are written with vectors and matrices: \mathbf{x}^\top\mathbf{a}, \mathbf{a}^\top X\mathbf{b}, \mathbf{x}^\top B\mathbf{x}. one number each, many inputs
- finding every partial derivative from scratch each time: slow. a few expressions come up again and again when a machine learning result is derived
- five of them, each with a short answer, worked out once here and reused

| expression | derivative by | gradient |
| --- | --- | --- |
| \mathbf{x}^\top\mathbf{a} | \mathbf{x} | \mathbf{a}^\top |
| \mathbf{a}^\top\mathbf{x} | \mathbf{x} | \mathbf{a}^\top |
| \mathbf{a}^\top X\mathbf{b} | X | \mathbf{a}\mathbf{b}^\top |
| \mathbf{x}^\top B\mathbf{x} | \mathbf{x} | \mathbf{x}^\top(B + B^\top) |
| (\mathbf{x} - A\mathbf{s})^\top W(\mathbf{x} - A\mathbf{s}), W symmetric | \mathbf{s} | -2(\mathbf{x} - A\mathbf{s})^\top WA |

- one method for all: write the number as a sum of terms, differentiate by one chosen entry, put the results in the right shape

## The layout, fixed first. Figure `shapes`
- bold small letter = column vector (link), e.g. \mathbf{x} is n \times 1. handwriting often marks it \bar{x}. capital = matrix. \top = transpose (link)
- gradient of a number by a column vector with n entries: a row, 1 \times n (link)
- gradient of a number by an m \times n matrix X: m \times n, the shape of X. entry in row k, column l = derivative by x_{kl}. new here
- everything except the variable named under the \partial is constant: does not depend on that variable. each identity needs this
- all five expressions are sums of products of the entries, so every derivative exists at every point
- check of an answer's shape first, before any algebra
- `shapes`: each expression as boxes to scale, drawn with m = 5, n = 3; its gradient beside it. one row for the first two identities, which have the same shapes
- question for the reader before the figure: \mathbf{a} is m \times 1, X is m \times n, \mathbf{b} is n \times 1. shape of \mathbf{a}^\top X\mathbf{b}, shape of its gradient by X? -> (1 \times m)(m \times n)(n \times 1) = 1 \times 1, one number. gradient m \times n
- some books write the gradient by a vector as a column. same numbers, every answer by a vector transposed: \mathbf{a}, (B + B^\top)\mathbf{x}, -2A^\top W(\mathbf{x} - A\mathbf{s}) for symmetric W. check the layout before copying a formula

## The gradient of x transposed times a. Figure `one`
- \mathbf{x}, \mathbf{a} both n \times 1, \mathbf{a} constant. \mathbf{x}^\top\mathbf{a}: (1 \times n)(n \times 1), one number, the dot product (link)
- numbers first: \mathbf{a} = (2, 5, -1). \mathbf{x}^\top\mathbf{a} = 2x_1 + 5x_2 - x_3
- by x_1: the other two terms are constants, derivative 0; 2x_1 gives 2. by x_2: 5. by x_3: -1. row [2, 5, -1] = \mathbf{a}^\top
- `one`: the three terms, the three slopes under them; x_2 marked
- check: \mathbf{x} = (3, 1, 4): 6 + 5 - 4 = 7. x_2 from 1 to 2: 12. up by 5, the second entry. exact for any size of step, as each term is a constant times one x
- general: \mathbf{x}^\top\mathbf{a} = x_1a_1 + x_2a_2 + \cdots + x_na_n. by x_k: only x_ka_k has x_k in it, slope a_k. the row (a_1, a_2, \ldots, a_n) = \mathbf{a}^\top
- result: \frac{\partial}{\partial\mathbf{x}}(\mathbf{x}^\top\mathbf{a}) = \mathbf{a}^\top
- to remember: \mathbf{x} carries the transpose in the expression, \mathbf{a} carries it in the answer. reason: the answer must be a row, and \mathbf{a} is a column

## The gradient of a transposed times x
- question for the reader, before the answer: \frac{\partial}{\partial\mathbf{x}}(\mathbf{a}^\top\mathbf{x})?
- answer: \mathbf{a}^\top. \mathbf{a}^\top\mathbf{x} = a_1x_1 + \cdots + a_nx_n, the same number as \mathbf{x}^\top\mathbf{a} for every \mathbf{x}, so the same gradient
- one-variable echo: \frac{d}{dx}(2x) = 2
- also from the Jacobian post (link): \frac{d}{d\mathbf{x}}(A\mathbf{x}) = A, with A the 1 \times n matrix \mathbf{a}^\top

## The gradient of a transposed times X times b. Figure `entry`
- \mathbf{a} is m \times 1, X is m \times n with entries x_{ij}, \mathbf{b} is n \times 1. \mathbf{a}, \mathbf{b} constant. the variable is the matrix X: mn inputs
- numbers first: \mathbf{a} = (2, -1), \mathbf{b} = (1, 3, 4), so m = 2, n = 3
- X\mathbf{b} = \begin{bmatrix} x_{11} + 3x_{12} + 4x_{13} \\ x_{21} + 3x_{22} + 4x_{23} \end{bmatrix}
- \mathbf{a}^\top X\mathbf{b} = 2(x_{11} + 3x_{12} + 4x_{13}) - 1(x_{21} + 3x_{22} + 4x_{23})
- question for the reader: slope by x_{12}? -> 2 x 3 = 6. x_{12} sits in row 1, so \mathbf{a} multiplies it by a_1 = 2; in column 2, so \mathbf{b} multiplies it by b_2 = 3
- all six in the shape of X: \begin{bmatrix} 2 & 6 & 8 \\ -1 & -3 & -4 \end{bmatrix}
- `entry`: \mathbf{a} down the side, \mathbf{b}^\top along the top; one entry moves, its slope, then all six
- check: X = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}. X\mathbf{b} = (9, 7), \mathbf{a}^\top X\mathbf{b} = 18 - 7 = 11. x_{12} from 0 to 1: X\mathbf{b} = (12, 7), 24 - 7 = 17. up by 6
- general, X\mathbf{b} first: \mathbf{a}^\top(X\mathbf{b}) = \sum_{i=1}^{m} a_i(X\mathbf{b})_i, with (X\mathbf{b})_i = \sum_{j=1}^{n} x_{ij}b_j. (X\mathbf{b})_i = i-th entry of X\mathbf{b}
- together: \mathbf{a}^\top X\mathbf{b} = \sum_{i=1}^{m}\sum_{j=1}^{n} a_ix_{ij}b_j. one term for each entry of X
- by one chosen entry x_{kl}: new letters k, l because i, j already run through the sums. every other x_{ij} is a constant, derivative 0. only the term i = k, j = l is left: a_kx_{kl}b_l, slope a_kb_l
- \frac{\partial}{\partial x_{kl}}(\mathbf{a}^\top X\mathbf{b}) = a_kb_l
- laid out as X: \begin{bmatrix} a_1b_1 & a_1b_2 & \cdots & a_1b_n \\ a_2b_1 & a_2b_2 & \cdots & a_2b_n \\ \vdots & \vdots & & \vdots \\ a_mb_1 & a_mb_2 & \cdots & a_mb_n \end{bmatrix}
- = column times row: \begin{bmatrix} a_1 \\ \vdots \\ a_m \end{bmatrix}\begin{bmatrix} b_1 & \cdots & b_n \end{bmatrix} = \mathbf{a}\mathbf{b}^\top. (m \times 1)(1 \times n) = m \times n. first row: a_1 times each b; second row: a_2 times each b
- name: outer product, a column times a row, a matrix
- result: \frac{\partial}{\partial X}(\mathbf{a}^\top X\mathbf{b}) = \mathbf{a}\mathbf{b}^\top
- not \mathbf{a}^\top\mathbf{b}: that is one number, and exists only when m = n
- use: gradient of a network's loss by a weight matrix has this form, a column of errors times a row of inputs (link, outer product)
- condition: the entries of X can each move alone
- deeper: entries tied together, e.g. X kept symmetric, 2 \times 2, x_{12} = x_{21} = t: slope by t adds both places. \mathbf{a} = (2, -1), \mathbf{b} = (1, 3): 6 + (-1) = 5

## The gradient of x transposed times B times x. Figure `copies`
- \mathbf{x} is n \times 1, B is constant. (1 \times n)(n \times n)(n \times 1): B must be square, n \times n, because \mathbf{x} stands on both sides
- name: quadratic form (link: symmetric matrices post). every term has two entries of \mathbf{x} multiplied. comes up often
- numbers first: B = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}: \mathbf{x}^\top B\mathbf{x} = x_1^2 + 2x_1x_2 + 3x_2x_1 + 4x_2^2 = x_1^2 + 5x_1x_2 + 4x_2^2
- partial derivatives: 2x_1 + 5x_2 and 5x_1 + 8x_2. at \mathbf{x} = (1, 2): value 1 + 10 + 16 = 27, gradient [12, 21]
- as matrices: \mathbf{x} appears twice. idea of the product rule (link): let one copy move, hold the other, add the two results
- left copy moves, B\mathbf{x} held: \mathbf{x}^\top times a constant column. first identity with \mathbf{a} = B\mathbf{x}: (B\mathbf{x})^\top
- right copy moves, \mathbf{x}^\top B held: a constant row times \mathbf{x}. second identity with \mathbf{a}^\top = \mathbf{x}^\top B: \mathbf{x}^\top B
- why adding is allowed: \mathbf{x} reaches the result along two paths, paths add (link, chain rule with several variables)
- transpose of a product reverses the order (link): (B\mathbf{x})^\top = \mathbf{x}^\top B^\top
- sum: \mathbf{x}^\top B^\top + \mathbf{x}^\top B = \mathbf{x}^\top(B + B^\top)
- result: \frac{\partial}{\partial\mathbf{x}}(\mathbf{x}^\top B\mathbf{x}) = \mathbf{x}^\top(B + B^\top)
- numbers at \mathbf{x} = (1, 2): B\mathbf{x} = (5, 11), \mathbf{x}^\top B = [7, 10], sum [12, 21]. also B + B^\top = \begin{bmatrix} 2 & 5 \\ 5 & 8 \end{bmatrix}, [1 x 2 + 2 x 5, 1 x 5 + 2 x 8] = [12, 21]. same as the partial derivatives above
- `copies`: the two rows, then their sum, for this B and \mathbf{x}
- nudge check: x_1 up by 0.01: 27.1201, rise per unit 12.01. x_2 up by 0.01: 27.2104, rise per unit 21.04. close to 12 and 21
- by components, the general proof: \mathbf{x}^\top B\mathbf{x} = \sum_{i}\sum_{j} x_iB_{ij}x_j. x_k is in the terms with i = k (left factor) and in the terms with j = k (right factor). the term i = j = k is B_{kk}x_k^2, slope 2B_{kk}x_k: one B_{kk}x_k for each group
- \frac{\partial}{\partial x_k}(\mathbf{x}^\top B\mathbf{x}) = \sum_{j} B_{kj}x_j + \sum_{i} x_iB_{ik}. first sum = entry k of B\mathbf{x}, second = entry k of \mathbf{x}^\top B. the same two rows
- symmetric B, B^\top = B (link): 2\mathbf{x}^\top B. one-variable echo: \frac{d}{dx}(bx^2) = 2bx
- 2\mathbf{x}^\top B is right at every \mathbf{x} only when B is symmetric. here it gives [14, 20], wrong; right is [12, 21]
- B = I: \mathbf{x}^\top\mathbf{x}, gradient 2\mathbf{x}^\top
- deeper: \mathbf{x}^\top B\mathbf{x} is unchanged when B is replaced by \frac{1}{2}(B + B^\top), which is symmetric. here \begin{bmatrix} 1 & 2.5 \\ 2.5 & 4 \end{bmatrix}, again 27 and [12, 21]. reason: only B_{12} + B_{21} matters for x_1x_2

## The gradient of the weighted error. Figure `chain`
- (\mathbf{x} - A\mathbf{s})^\top W(\mathbf{x} - A\mathbf{s}), variable \mathbf{s}
- shapes: \mathbf{x} is m \times 1, A is m \times n, \mathbf{s} is n \times 1, W is m \times m and symmetric. \mathbf{x}, A, W constant
- meaning: A\mathbf{s} = a prediction of \mathbf{x}. \mathbf{x} - A\mathbf{s} = the error. W weighs the errors. W = I: the sum of squared errors
- short name for this post: \mathbf{r} = \mathbf{x} - A\mathbf{s}, m \times 1. expression = \mathbf{r}^\top W\mathbf{r}, a quadratic form in \mathbf{r}
- \mathbf{s} changes \mathbf{r}, \mathbf{r} changes the number: chain rule (link). one-variable picture: x depends on y, y on t, \frac{dx}{dt} = \frac{dx}{dy}\frac{dy}{dt}
- gradient by \mathbf{s} = gradient by \mathbf{r} times Jacobian of \mathbf{r} by \mathbf{s}, in this order (link, Jacobian post)
- \frac{\partial\mathbf{r}}{\partial\mathbf{s}}: \mathbf{x} does not depend on \mathbf{s}, 0; A\mathbf{s} gives A (link). so -A, m \times n
- \frac{\partial}{\partial\mathbf{r}}(\mathbf{r}^\top W\mathbf{r}) = \mathbf{r}^\top(W + W^\top), previous identity with \mathbf{r} for \mathbf{x}, W for B
- question for the reader: symmetric means? -> W^\top = W, mirror image across the main diagonal (link). so W + W^\top = 2W
- together: 2\mathbf{r}^\top W(-A) = -2\mathbf{r}^\top WA
- result, W symmetric: \frac{\partial}{\partial\mathbf{s}}(\mathbf{x} - A\mathbf{s})^\top W(\mathbf{x} - A\mathbf{s}) = -2(\mathbf{x} - A\mathbf{s})^\top WA
- W not symmetric: -(\mathbf{x} - A\mathbf{s})^\top(W + W^\top)A
- shapes: (1 \times m)(m \times m)(m \times n) = 1 \times n, one entry for each entry of \mathbf{s}
- W stays in the answer. with W = I it drops out: -2(\mathbf{x} - A\mathbf{s})^\top A
- numbers: A = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 0 & 2 \end{bmatrix}, \mathbf{x} = (3, 2, 1), \mathbf{s} = (1, 1), W = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 3 \end{bmatrix}. m = 3, n = 2
- A\mathbf{s} = (1, 2, 2). \mathbf{r} = (2, 0, -1). \mathbf{r}^\top W = [4, 2, -3]. value \mathbf{r}^\top W\mathbf{r} = 8 + 0 + 3 = 11
- 2\mathbf{r}^\top W = [8, 4, -6]. times -A: [-8 - 4 + 0, 0 - 4 + 12] = [-12, 8]
- `chain`: the two steps with their slopes, then this product with numbers
- reading: s_1 up a little lowers the error, s_2 up a little raises it. nudge check: s_1 up by 0.01, change per unit -11.95; s_2 up by 0.01, 8.13. close to -12 and 8
- use: weighted least squares, finding the \mathbf{s} with the smallest weighted error. gradient descent (link) steps against this gradient
- deeper: gradient set to zero: A^\top WA\mathbf{s} = A^\top W\mathbf{x}. gives the one best \mathbf{s} when W is symmetric positive definite (link) and the columns of A are linearly independent

## Symbols
- \mathbf{x}, \mathbf{a}, \mathbf{b}, \mathbf{s}, \mathbf{r}: column vectors. X, A, B, W: matrices. x_k: entry k of \mathbf{x}. x_{kl}: entry of X in row k, column l. B_{ij}: entry of B in row i, column j. \frac{\partial}{\partial\mathbf{x}}: gradient by \mathbf{x}, a row. \frac{\partial}{\partial X}: gradient by X, the shape of X. \top: transpose. I: identity matrix
- X (matrix) and \mathbf{x} (column): different objects

## To remember
- the table of five
- by a vector: a row. by a matrix: the shape of the matrix
- two copies of \mathbf{x}: one result for each, added
- 2\mathbf{x}^\top B needs B symmetric

## Test yourself (answers in the closed aside)
1. \mathbf{a} = (4, 0, -3). gradient of \mathbf{a}^\top\mathbf{x} by \mathbf{x}? at \mathbf{x} = (1, 1, 1) and at (9, 0, 2)? -> [4, 0, -3] at both, no x is left in it
2. \mathbf{a} = (1, 0, -2), \mathbf{b} = (5, 3). shape of X in \mathbf{a}^\top X\mathbf{b}? gradient by X? slope by x_{31}? -> 3 \times 2. \begin{bmatrix} 5 & 3 \\ 0 & 0 \\ -10 & -6 \end{bmatrix}. -10
3. B = \begin{bmatrix} 0 & 4 \\ 0 & 0 \end{bmatrix}, \mathbf{x} = (3, 1). gradient of \mathbf{x}^\top B\mathbf{x}? does 2\mathbf{x}^\top B give the same? -> [4, 12]; check: 4x_1x_2 has slopes 4x_2, 4x_1. no: [0, 24], as B is not symmetric
4. B = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}, \mathbf{x} = (1, -1). gradient, shortest way? -> symmetric, so 2\mathbf{x}^\top B = [2, -4]
5. which identity fits, and the shape of the answer: (a) \mathbf{u}^\top M\mathbf{v} by the 4 \times 6 matrix M; (b) \mathbf{v}^\top M\mathbf{v} by \mathbf{v}, with 6 entries and M a constant 6 \times 6 matrix; (c) \mathbf{u}^\top M\mathbf{v} by \mathbf{v}, with \mathbf{u}, M constant, sizes as in (a)? -> (a) \mathbf{u}\mathbf{v}^\top, 4 \times 6. (b) \mathbf{v}^\top(M + M^\top), 1 \times 6. (c) constant row times \mathbf{v}: \mathbf{u}^\top M, 1 \times 6
6. a page gives \frac{\partial}{\partial\mathbf{s}}(\mathbf{x} - A\mathbf{s})^\top W(\mathbf{x} - A\mathbf{s}) = -2(\mathbf{x} - A\mathbf{s})^\top A for every symmetric W. what is missing, and which W makes it right as written? -> W between the row and A. W = I
7. from memory: draw the 2 \times 3 grid for \mathbf{a}\mathbf{b}^\top, \mathbf{a} down the side, \mathbf{b}^\top along the top, with the entry in row 2, column 3 filled in. -> a_2b_3
