# Facts for "All examples at once: the design matrix and the gradient in matrix form"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- post 01 of the week: one prediction as a dot product, constant 1 as first input, bias as $w_0$, $x_j^{(i)}$, the two forms $w^T x$ and $w^T x + b$: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- post 02 of the week: loss $L_i = \frac{1}{2}e_i^2$, gradient for one example, three local derivatives, update rule: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- backward pass and backpropagation in outline: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- transpose; matrix times a column, row by column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- dot product, vectorised code: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- norm: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- closed form solution, same column of ones: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- matrix gradient built entry by entry, error written $\hat{y} - y$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/
- batch, stochastic, mini-batch compared: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/

Later posts, to be named as coming later:
- post 04 of the week: loss as a bowl, learning rate: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- post 05 of the week: TensorFlow does the backward pass: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- post 06 of the week: why features are scaled, stopping rules: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- week 4, batch, stochastic and mini-batch in this subject: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- week 6, backpropagation through the layers: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- week 7, the same by hand: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/

## What problem this solves
- known (link, post 02): slope of the loss of one example for each weight, $\partial L_i / \partial w_j = -e_i \, x_j^{(i)}$
- training uses many examples. cost $J$ = average loss over all of them
- with matrices: predictions for all $N$ examples = one product. slopes for all the weights = a second product
- how books, libraries and the rest of this subject write a neuron and its training

## Why matrices
- one prediction = dot product $\hat{y} = w^T x$, constant 1 as first input (link, post 01)
- $N$ examples: a loop over the rows, or one product:

```java
// one row at a time: N dot products
for (int i = 0; i < N; i++) {
    yHat[i] = dot(w, X[i]);
}
// every row at once, with a matrix library
yHat = X.times(w);
```

- same numbers both ways (up to rounding in the last digits)
- second = **vectorised**: loop runs inside compiled library code, which works on many numbers at a time (link, dot product)
- a graphics card runs such a product on thousands of cores at once. main reason deep learning is trained on graphics cards
- for a programmer: a cursor updating one record at a time, against one set-based `UPDATE` over the whole table, run in bulk by the database

## The design matrix. Figure `design`
- small data set, two features and a target:

| Row | $x_1$ | $x_2$ | $y$ |
| --- | --- | --- | --- |
| 1 | 2 | 3 | $-1$ |
| 2 | 3 | 4 | 2 |
| 3 | 4 | 9 | 3 |
| 4 | 5 | 20 | 4 |
| 5 | 6 | 9 | 5 |

(this table has four narrow columns with short cells: it fits, keep it)

- `design`: this table as matrix $X$ and vector $y$. column of ones highlighted. one more column than the data has features
- **augmented input**: one example's inputs with a 1 in front, $x^{(i)} = [1, x_1^{(i)}, \ldots, x_d^{(i)}]^T$
- $T$ = transpose, swaps rows and columns (link). lets a column be printed on one line
- **design matrix** $X$: those inputs as rows, stacked, one row per example
- **target vector** $y$: all targets in one column. weight vector $w$: all weights in one column, bias first

$$
X = \begin{bmatrix} 1 & x_1^{(1)} & \cdots & x_d^{(1)} \\ 1 & x_1^{(2)} & \cdots & x_d^{(2)} \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x_1^{(N)} & \cdots & x_d^{(N)} \end{bmatrix}
$$

$$
y = \begin{bmatrix} y^{(1)} \\ y^{(2)} \\ \vdots \\ y^{(N)} \end{bmatrix}, \quad w = \begin{bmatrix} w_0 \\ w_1 \\ \vdots \\ w_d \end{bmatrix}
$$

- $N$: number of examples. $d$: number of features. $x_j^{(i)}$: feature $j$ of example $i$. $y^{(i)}$: target of example $i$
- bracketed superscript = row, subscript = column (link, post 01)
- read from the table: $x_1^{(1)} = 2$, $x_1^{(3)} = 4$, $x_1^{(5)} = 6$, $x_2^{(4)} = 20$, $y^{(4)} = 4$, $y^{(1)} = -1$
- size of a matrix: rows by columns
- $X$: one row per example, one column per input, so $N \times (d + 1)$. here $5 \times 3$: five examples, two features plus the column of ones
- $3 \times 5$ = size of the transpose $X^T$, same numbers with rows and columns swapped. used in the gradient
- $y$: $N \times 1$. $w$: $(d + 1) \times 1$. $d$ features, $d + 1$ numbers learned: $w_0, w_1$ for one feature. $w_0, w_1, w_2$ for two
- $X$ and $y$: from the data, fixed during training. only $w$ changes

## The column of ones
- neuron drawn in post 01 (link): constant 1 as first input, bias as its weight. each column of $X$ = one input of that neuron
- the data have no column $x_0$. added when $X$ is built
- why: model is $w_0 x_0 + w_1 x_1 + \cdots + w_d x_d$, bias needs an input to multiply. $x_0 = 1$, first term just $w_0$:

$$
\begin{aligned}
\hat{y} = {} & w_0 + w_1 x_1 + w_2 x_2 \\
& + \cdots + w_d x_d
\end{aligned}
$$

- easy to mix up, 1: is the column always there? yes, a 1 in every row, for every data set, when the model has a bias and is written $Xw$. linear regression normally has a bias
- 2: is $w_0$ always 1? no. the input $x_0$ is always 1. its weight $w_0$ is the bias $b$, learned like the others, any value. $[w_0, w_1, \ldots, w_d] = [b, w_1, \ldots, w_d]$
- 3: same column that the closed form solution of linear regression puts in front of the data (link)
- network libraries usually keep the bias apart: $\hat{y} = Xw + b$. there $X$ has no column of ones, $w$ holds only the feature weights, $b$ is added to every entry. same calculation (second form in post 01, link)

## Every prediction at once. Figure `predict`

$$
\hat{y} = Xw
$$

- matrix times a column (link): each entry of the result = one row times the column, matching entries multiplied, products added
- row $i$ of $X$ times $w$:

$$
\begin{aligned}
& w_0 \cdot 1 + w_1 x_1^{(i)} \\
& + \cdots + w_d x_d^{(i)}
\end{aligned}
$$

- that is $w^T x^{(i)}$, prediction for example $i$. so $Xw$ = $N$ predictions in a column, same size as $y$
- worked example: the five rows, trial weights $w = [0, 1, 0]^T$. no bias, 1 on $x_1$, 0 on $x_2$
- reader first: what should each prediction be? -> that row's $x_1$: $\hat{y} = (2, 3, 4, 5, 6)$
- row 4 = 1, 5, 20: $1 \cdot 0 + 5 \cdot 1 + 20 \cdot 0 = 5$
- `predict`: that product, row 4 and its prediction highlighted, size under each factor
- size rule: $a \times b$ times $b \times c$ gives $a \times c$. the two inner numbers must match
- here $5 \times 3$ times $3 \times 1$ gives $5 \times 1$: one prediction per example
- sizes do not fit: formula put together wrongly. $wX$ is $3 \times 1$ times $5 \times 3$, inner numbers 1 and 5, cannot be computed
- habit: write the size under every symbol. quickest check of a formula. catches a wrong order, not every mistake (a missing factor or sign leaves the sizes unchanged)

## The cost as one length
- errors as a vector: $e = y - \hat{y} = y - Xw$. one entry per example
- trial weights:

| $y$ | $\hat{y}$ | $e$ | $e^2$ |
| --- | --- | --- | --- |
| $-1$ | 2 | $-3$ | 9 |
| 2 | 3 | $-1$ | 1 |
| 3 | 4 | $-1$ | 1 |
| 4 | 5 | $-1$ | 1 |
| 5 | 6 | $-1$ | 1 |

(narrow cells, fits)

- sum of the last column: 13
- cost = average of the losses $L_i = \frac{1}{2} e_i^2$ (link, post 02):

$$
\begin{aligned}
J(w) &= \frac{1}{2N} \sum_{i=1}^{N} e_i^2 \\
&= \frac{1}{2N} \lVert y - Xw \rVert^2 \\
&= \frac{1}{2N} \, e^T e
\end{aligned}
$$

- **norm** = length of a vector (link): $\lVert e \rVert = \sqrt{e_1^2 + \cdots + e_N^2}$. so $\lVert e \rVert^2$ = sum of squared errors
- $e^T e$: a row times a column, the same sum
- here $\lVert e \rVert^2 = 13$, $J = 13 / (2 \times 5) = 1.3$

## The gradient for every weight at once. Figure `gradient`
(use exactly "The gradient for every weight at once" as a heading: other pages link to it)
- one example (link, post 02): $\partial L_i / \partial w_j = -e_i \, x_j^{(i)}$. bias: $x_0^{(i)} = 1$, so $-e_i$
- cost = average of the $L_i$. derivative of a sum = sum of the derivatives. so:

$$
\frac{\partial J}{\partial w_j} = -\frac{1}{N} \sum_{i=1}^{N} e_i \, x_j^{(i)}
$$

- same form for every weight. only the feature column changes
- one matrix product does all the columns. $X^T$ has the columns of $X$ as its rows. row $j$ of $X^T$ = feature $j$ for every example (counting rows from 0, row 0 all ones)
- row $j$ of $X^T$ times $e$ = $\sum_i x_j^{(i)} e_i$, the sum in the formula
- **gradient** $\nabla J$ ("nabla J"): column of all $d + 1$ slopes, in the order of $w$:

$$
\begin{aligned}
\nabla J &= -\frac{1}{N} \, X^T e \\
e &= y - Xw
\end{aligned}
$$

- sizes: $X^T$ is $(d + 1) \times N$, $e$ is $N \times 1$, so $X^T e$ is $(d + 1) \times 1$. one slope per weight, same size as $w$, so it can be subtracted from $w$
- why $X^T$ and not $X$: $X e$ is $N \times (d + 1)$ times $N \times 1$, inner numbers differ (unless $N = d + 1$). and adding over the examples needs each feature laid out as a row
- worked, five rows, $e = (-3, -1, -1, -1, -1)$:
  - row of ones: $-3 - 1 - 1 - 1 - 1 = -7$
  - row of $x_1$ values 2, 3, 4, 5, 6: $-6 - 3 - 4 - 5 - 6 = -24$
  - row of $x_2$ values 3, 4, 9, 20, 9: $-9 - 4 - 9 - 20 - 9 = -51$
  - divided by $-5$: $\nabla J = (1.4, 4.8, 10.2)$
- `gradient`: this product, the $x_1$ row highlighted, $-24$ and slope 4.8 for $w_1$
- all three slopes positive: all five predictions too high, every input positive. raising any weight raises the cost
- slope for $w_2$ largest here: values of $x_2$ are the largest. one reason features are scaled before training (links, post 06 and feature scaling)
- many books and the Machine Learning posts: error the other way round, $\hat{y} - y$:

$$
\nabla J = \frac{1}{N} \, X^T (Xw - y)
$$

- $Xw - y = -e$, so the same vector. built entry by entry in that notation: link, derived in full
- update, every weight against its slope, learning rate $\eta$ (link, post 04):

$$
\begin{aligned}
w &\leftarrow w - \eta \, \nabla J \\
&= w + \frac{\eta}{N} \, X^T e
\end{aligned}
$$

- one line, every weight, bias included
- every weight uses the same $e$, from the old $w$. all change together

## The batch algorithm
- start: $w = 0$, or small random numbers. repeat: errors, gradient, update
- stop: gradient shorter than a **tolerance** $\epsilon$ (epsilon), a small number chosen in advance such as 0.001. or a maximum number of iterations
- why: at the bottom of the cost every slope is 0. for this cost, a bowl, the only place where they all are. so $\lVert \nabla J \rVert < \epsilon$ = close to the bottom in cost. how close in the weights depends on how flat the bowl is there
- condition: $\eta$ small enough. too large, the steps overshoot, the cost grows, the test is never met (link, post 04). so the iteration limit is needed too
- Java, a small matrix library assumed:

```java
double[] w = new double[d + 1];            // start at zero
for (int t = 0; t < maxIterations; t++) {
    double[] e = minus(y, times(X, w));    // all N errors
    double[] grad =
        scale(times(transpose(X), e), -1.0 / N);
    if (norm(grad) < epsilon) break;       // close enough
    w = minus(w, scale(grad, eta));        // every weight at once
}
```

- **batch gradient descent**: each update reads every row of $X$, the whole batch of data
- millions of rows: one update = a pass over all of them
- one row per update = stochastic. a small group of rows = mini-batch. week 4 of this subject, and a Machine Learning post (links)

## Two steps by hand on three houses. Figures `step1`, `step2`, `lines`
- price of a house from its size, made-up units:

| Size, $x_1$ | Price, $y$ |
| --- | --- |
| 1 | 2 |
| 2 | 4 |
| 3 | 5 |

- three examples, two columns with the ones, so $X$ is $3 \times 2$:

$$
\begin{aligned}
X &= \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{bmatrix}, \quad y = \begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix} \\
w^{(0)} &= \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \quad \eta = 0.1
\end{aligned}
$$

- superscript on $w$ counts updates, not examples: $w^{(0)}$ the start, $w^{(1)}$ after one update
- $N = 3$, so factor in front of the cost $1/(2N) = 1/6$

Step 1:
- $w = 0$, every prediction 0, so each error = the full price: $e = (2, 4, 5)$

$$
\begin{aligned}
J(w^{(0)}) &= \frac{1}{6}(2^2 + 4^2 + 5^2) \\
&= \frac{45}{6} = 7.5
\end{aligned}
$$

- $X^T e$: row of ones $2 + 4 + 5 = 11$. row of sizes $1 \cdot 2 + 2 \cdot 4 + 3 \cdot 5 = 25$

$$
\begin{aligned}
\nabla J &= -\frac{1}{3}(11, 25) \\
&= (-3.667, -8.333) \\
w^{(1)} &= (0, 0) - 0.1 \, \nabla J \\
&= (0.367, 0.833)
\end{aligned}
$$

- both slopes negative: every prediction too low, every size positive. both weights rise
- `step1`: this as a table, one row per house, columns $x$, $y$, $\hat{y}$, $e$, $e^2$, $e \cdot x$. sums of columns $e$ and $e \cdot x$ = the two entries of $X^T e$
- reader first, before step 2: both weights rise again? by more or by less than in step 1?

Step 2:
- predictions with $w^{(1)}$: $(1.200, 2.033, 2.867)$. errors $(0.800, 1.967, 2.133)$
- squares add to 9.059. $J(w^{(1)}) = 9.059 / 6 = 1.510$, about 80 percent below 7.5
- $X^T e = (4.900, 11.133)$. $\nabla J = (-1.633, -3.711)$. $w^{(2)} = (0.530, 1.204)$
- answer: errors all still positive, both weights rise again, by less. gradient length 4.05 against 9.10, less than half
- `step2`: same layout
- with $w^{(2)}$: predictions $(1.734, 2.939, 4.143)$, $J(w^{(2)}) = 0.322$
- predictions kept as the column $Xw$. row $w^T X^T = (Xw)^T$ holds the same numbers, but $y$ is a column: only the column $Xw$ gives $e$, and so the gradient, the right shape

Where it goes:
- `lines`: four small plots, same axes. start, after step 1, after step 2, best line. each house's error = line with end ticks from dot to line, too short to see left out
- best line $\hat{y} = 0.667 + 1.5\,x$, $J = 0.028$. not 0: the three points do not lie on one line
- closed form gives it in one calculation (link). gradient descent walks to it
- cost after 0, 1, 2, ... updates: 7.5, 1.510, 0.322, 0.086, 0.039, 0.030, 0.028. fast at first, then slowly

## The same loop in NumPy, checked on the three houses
- NumPy: Python's array library. `@` = matrix product. `X.T` = transpose. `X.shape[1]` = number of columns, $d + 1$. `len(y)` = $N$
- **epoch**: one pass over all the rows. batch descent: one update per epoch
- here the error is written prediction minus target, so no minus in the gradient, and the minus stays in the update. same step as $w + \frac{\eta}{N} X^T e$
- code in full, runs as it is:

```python
import numpy as np

X = np.array([[1, 1],
              [1, 2],
              [1, 3]])         # (N, d+1)
y = np.array([2, 4, 5])        # (N,)
eta = 0.1
epochs = 7

w = np.zeros(X.shape[1])       # (d+1,)
for epoch in range(epochs):
    y_hat = X @ w              # (N,)
    J = np.mean((y_hat - y) ** 2) / 2
    # one slope per weight, same shape as w
    grad = X.T @ (y_hat - y) / len(y)
    w = w - eta * grad
    print(epoch, f"{J:.3f}", w.round(3))
```

- printed:

```text
0 7.500 [0.367 0.833]
1 1.510 [0.53  1.204]
2 0.322 [0.603 1.37 ]
3 0.086 [0.635 1.443]
4 0.039 [0.65  1.476]
5 0.030 [0.656 1.491]
6 0.028 [0.659 1.497]
```

- each line: the cost before that update, then the weights after it. so line 0: 7.5 and $(0.367, 0.833)$ = step 1 by hand. line 1: 1.510 and $(0.530, 1.204)$ = step 2 by hand
- line by line against the maths: `X @ w` is $Xw$. `np.mean(...) / 2` is $\frac{1}{2N}$ times the sum. `X.T @ (y_hat - y) / len(y)` is $\frac{1}{N} X^T (Xw - y)$
- this loop stops after a fixed number of epochs. tolerance test of the Java version = one more line: `if np.linalg.norm(grad) < 0.001: break`, before the update
- three places where such code goes wrong, tried on the houses:
  - `X @ (y_hat - y)` without the transpose: $3 \times 2$ times 3 entries, NumPy stops with a size mismatch error. condition: only if $N \ne d + 1$. a square $X$ gives no error and a wrong gradient
  - no division by $N$: no error. every step $N$ times as long, here as if $\eta = 0.3$. costs 7.5, 3.322, 1.480: here it still gets to the bottom, slower at first. rates above about 0.36 make the cost on these houses grow. with thousands of rows the same slip makes the cost explode at a usual rate
  - `w + eta * grad` with this gradient: walks uphill. costs 7.5, 18.088, 43.677. plus is right only when the error is $y - \hat{y}$ and the gradient's minus sign is left out: $w + \frac{\eta}{N} X^T e$
- deeper: `y` given as a $3 \times 1$ column while `y_hat` has shape `(3,)`: `y_hat - y` becomes a $3 \times 3$ table of all differences, no error on that line. keep both `(N,)`

## The walk on the cost surface. Figure `walk`
- $J$ = function of the weights. one weight: a curve, for a linear neuron with squared error a bowl with one lowest point (condition: that weight's input is not 0 in every row). drawn in post 04 (link), steps shrinking near the bottom
- two weights $w_0$, $w_1$: a surface over a plane. one lowest point if the sizes are not all the same (in general: no column of $X$ can be made from the others). otherwise a flat-bottomed valley, many equally good weights
- **contours**: the surface seen from above, rings joining weights of equal cost, like height lines on a map
- gradient points straight across the rings, uphill. each step leaves its ring at a right angle, downhill (seen as a right angle when both axes have the same scale)
- rings usually stretched: steep in one direction, shallow in the other. walk creeps along the shallow direction. larger learning rate: also zigzags across the steep one (link, post 04)
- `walk`: made-up stretched bowl with two weights, rate large enough for the zigzag to show. path from start, stopped short of best. not the houses
- stops where the tolerance or the iteration limit says, short of the best point. how far short depends on $\epsilon$
- the houses with $\epsilon = 0.001$: 12 updates, stops at $(0.662, 1.502)$. best $(0.667, 1.5)$. its cost agrees with the best to four decimal places, 0.0278

## One step as a computational graph. Figure `graph`
(use exactly "One step as a computational graph" as a heading: other pages link to it)
- **computational graph**: a calculation drawn as a chain of values, each computed from the ones before
- forward pass, down: $\hat{y} = Xw$, then $e = y - \hat{y}$, then $J = \lVert e \rVert^2 / (2N)$
- backward pass, up, one local derivative per link, by the chain rule:
  - $J$ to $e$: $e / N$, since $\partial J / \partial e_i = e_i / N$
  - $e$ to $\hat{y}$: $-1$
  - $\hat{y}$ to $w$: $X^T$, multiplied from the left. adds over the examples, each error times its own inputs
- product: $X^T \cdot (-1) \cdot e / N = -X^T e / N$, the gradient
- same three local derivatives as for one example (link, post 02): $e_i$, $-1$, $x_i$. now for all examples: $1/N$ from averaging, $X^T$ does the adding
- `graph`: four boxes, solid arrows forward, dashed backward with their factors, gradient highlighted at the end, update below
- deep network: longer chain, one block per layer. backward pass through all = backpropagation (link, week 1). through the layers in week 6, by hand in week 7 (links)
- libraries such as TensorFlow record the forward pass as it runs, then do the backward pass for you (link, post 05)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $N$, $d$ | "capital N", "d": number of examples, number of features |
| $X$ | "X": the design matrix, one row per example, a 1 in front, $N \times (d+1)$ |
| $X^T$ | "X transpose": rows and columns swapped |
| $y$, $\hat{y}$ | "y", "y hat": all targets, all predictions, each $N \times 1$ |
| $w$ | "w": all the weights, bias $w_0$ first, $(d+1) \times 1$ |
| $x^{(i)}$ | "x of example i": inputs of example $i$, with the 1 in front |
| $w^{(1)}$ | "w after update 1": here the bracket counts updates |
| $e$ | "e": the errors, $y - Xw$ |
| $\lVert e \rVert$ | "the norm of e": its length |
| $J$ | "J": the cost, average loss |
| $\nabla J$ | "nabla J": the gradient, one slope per weight |
| $\eta$ | "eta": the learning rate |
| $\epsilon$ | "epsilon": the tolerance |
| $\leftarrow$ | "becomes": new value computed from the old |

## To remember
- $X$: one row per example, 1 in front, $N \times (d + 1)$. $y$: $N \times 1$. $w$: $(d + 1) \times 1$
- input $x_0$ always 1. its weight $w_0$ = the bias, learned
- predictions $\hat{y} = Xw$. errors $e = y - Xw$. cost $J = \lVert e \rVert^2 / (2N)$
- gradient $\nabla J = -X^T e / N$. entry $j$ = minus the average of error times feature $j$. with $\hat{y} - y$: $X^T (Xw - y) / N$, same vector
- batch gradient descent: $w \leftarrow w + \eta X^T e / N$, every row read each time, until $\lVert \nabla J \rVert < \epsilon$ or an iteration limit
- in NumPy: `grad = X.T @ (y_hat - y) / len(y)`, then `w = w - eta * grad`
- size under every factor. inner numbers must match

## Test yourself
1. four examples, features $(x_1, x_2)$: $(1, 0)$, $(2, 1)$, $(0, 3)$, $(1, 1)$. targets 3, 5, 4, 2. write $X$ and $y$. with $w = [1, 1, 1]^T$: $\hat{y}$, $e$, $J$, $\nabla J$, then one update with $\eta = 0.1$ -> rows of $X$: $(1, 1, 0)$, $(1, 2, 1)$, $(1, 0, 3)$, $(1, 1, 1)$. $y = (3, 5, 4, 2)$. $\hat{y} = (2, 4, 4, 3)$. $e = (1, 1, 0, -1)$. $J = 3/8 = 0.375$. $X^T e = (1, 2, 0)$. $\nabla J = -\frac{1}{4}(1, 2, 0) = (-0.25, -0.5, 0)$. new $w = (1.025, 1.05, 1)$. weight of $x_2$ does not move: its products error times $x_2$ are 0, 1, 0, $-1$, they cancel. new cost 0.347
2. $N = 1000$, $d = 20$. sizes of $X$, $w$, $Xw$, $X^T$, $\nabla J$? which of $wX$, $Xw$, $X^T e$, $e X^T$ can be computed? -> $1000 \times 21$, $21 \times 1$, $1000 \times 1$, $21 \times 1000$, $21 \times 1$. $Xw$ and $X^T e$ can. $wX$: $21 \times 1$ times $1000 \times 21$, inner 1 and 1000. $e X^T$: $1000 \times 1$ times $21 \times 1000$, inner 1 and 21
3. to save memory someone drops the column of ones, every entry being the same. what can the model no longer do? houses: best line without a bias $\hat{y} = 1.786\,x$, $J = 0.060$. compare with the best line with one -> no bias. prediction is 0 when all features are 0, so with one feature every line passes through the origin. $J$ 0.060, more than twice 0.028 of $0.667 + 1.5\,x$. column says nothing about the data, but gives the model a parameter it needs
4. show from $\nabla J = -X^T e / N$ that the slope for $w_0$ is minus the mean error. check on step 1 of the houses. every prediction too high: which way does the bias move? -> first row of $X^T$ all ones, so first entry of $X^T e$ is $e_1 + \cdots + e_N$, slope $-\frac{1}{N}\sum_i e_i$. step 1: errors 2, 4, 5, slope $-11/3 = -3.667$, as in the panel. all too high: every $y - \hat{y}$ negative, slope positive, bias goes down. (only most too high: depends on the mean error, one large positive error can outweigh the rest)
5. houses, $\epsilon = 0.001$: stops after 12 updates at $(0.662, 1.502)$, not at the best $(0.667, 1.5)$. why? what changes with $\epsilon = 0.0001$? -> stops as soon as the gradient is shorter than $\epsilon$: near the bottom, not at it. last part of the walk runs along the shallow direction, small slope. with 0.0001: 167 updates, $(0.666, 1.500)$. closer, many more steps
6. a loop has `grad = X.T @ (y - y_hat) / len(y)` and `w = w - eta * grad`. sizes all fit. what happens on the houses, and two ways to repair it? -> error is target minus prediction, so `grad` is minus the true gradient. minus in the update walks uphill: 7.5, 18.088, 43.677. repair: `y_hat - y` in the gradient, or `w + eta * grad` in the update. one of them, not both
7. draw from memory the computational graph of one update: four values of the forward pass, three backward links with their local derivatives, where the gradient comes out -> forward: $w$ and $X$, $\hat{y} = Xw$, $e = y - \hat{y}$ ($y$ from the data), $J = \lVert e \rVert^2 / (2N)$. backward: $e / N$ from $J$ to $e$, $-1$ from $e$ to $\hat{y}$, $X^T$ from $\hat{y}$ to $w$. gradient $-X^T e / N$ comes out at $w$. update $w - \eta \nabla J$
