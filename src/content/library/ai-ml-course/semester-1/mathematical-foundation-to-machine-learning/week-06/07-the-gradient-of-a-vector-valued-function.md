---
title: "The gradient of a vector-valued function: the Jacobian"
date: 2026-12-06
description: "When a function returns a column of numbers instead of one, its gradient becomes a matrix: the Jacobian."
---

## From one output to many

The [gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) of a function with $n$ inputs is a row of $n$ [partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/), one per input. That works when the function returns a single number. But many functions return several numbers at once. A layer of a neural network, for instance, takes a column of inputs and produces a column of outputs, one per neuron. Every output can change with every input, so for $m$ outputs and $n$ inputs there are $m \times n$ partial derivatives. The question is how to arrange them so that the [chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/) still works as a [matrix product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).

## Two kinds of function

A **real-valued** function gives back one real number. Take $f(x_1, x_2) = x_1^2 + x_1 x_2$. At the point $(1, 2)$ the result is $1 + 2 = 3$, a single number.

A **vector-valued** function gives back a column of numbers. With two component functions $f_1$ and $f_2$, the output is a $2 \times 1$ column:

$$
f(x_1, x_2)
= \begin{bmatrix}
f_1(x_1, x_2) \\
f_2(x_1, x_2)
\end{bmatrix}
$$

Here is the example used through the rest of this post:

$$
\begin{aligned}
f_1 &= x_1^2 + x_1 x_2 \\
f_2 &= 3x_1 - x_2^2
\end{aligned}
$$

At $(1, 2)$: $f_1 = 1 + 2 = 3$ and $f_2 = 3 - 4 = -1$, so the output is the column $\begin{bmatrix} 3 \\ -1 \end{bmatrix}$.

```figure
kinds
The same input (1, 2) goes into both kinds. A real-valued function gives one number; a vector-valued function gives a column.
```

Both kinds take the same input. Only the output differs. Each component $f_1$, $f_2$ on its own is an ordinary real-valued function.

In general, a vector-valued function is written $f : \mathbb{R}^n \to \mathbb{R}^m$. The notation $\mathbb{R}^n$ means all columns of $n$ real numbers. The set the inputs come from, $\mathbb{R}^n$, is the **domain**. The set the outputs lie in, $\mathbb{R}^m$, is the **codomain**. The input is a column $\mathbf{x}$ with entries $x_1, \dots, x_n$. The output is a column of $m$ real-valued functions stacked together:

$$
f(\mathbf{x})
= \begin{bmatrix}
f_1(\mathbf{x}) \\
\vdots \\
f_m(\mathbf{x})
\end{bmatrix}
$$

Each component takes the whole $\mathbf{x}$, not only one entry of it. When $m = 1$ the function is real-valued. The running example has $n = 2$ and $m = 2$, but $n$ and $m$ need not be equal.

## Building it, one input at a time

The gradient row was built by differentiating once by $x_1$, once by $x_2$, up to $x_n$. The same pattern works here, but now $f$ is a column, so each step differentiates a whole column, entry by entry.

Differentiate by $x_1$ (hold $x_2$ constant):

$$
\frac{\partial f}{\partial x_1}
= \begin{bmatrix}
\frac{\partial f_1}{\partial x_1} \\[4pt]
\frac{\partial f_2}{\partial x_1}
\end{bmatrix}
= \begin{bmatrix}
2x_1 + x_2 \\
3
\end{bmatrix}
$$

The first entry comes from $x_1^2 + x_1 x_2$: differentiating by $x_1$ with $x_2$ held constant gives $2x_1 + x_2$. The second entry comes from $3x_1 - x_2^2$: differentiating by $x_1$ gives $3$, since $x_2^2$ is a constant with respect to $x_1$.

Before reading on: what is the second column, $\frac{\partial f}{\partial x_2}$?

It is $\begin{bmatrix} x_1 \\ -2x_2 \end{bmatrix}$, found by holding $x_1$ constant. From $f_1$: the derivative of $x_1^2$ is $0$ and the derivative of $x_1 x_2$ by $x_2$ is $x_1$. From $f_2$: the derivative of $3x_1$ is $0$ and the derivative of $-x_2^2$ is $-2x_2$.

Place the two columns side by side and they form a matrix:

$$
\begin{bmatrix}
2x_1 + x_2 & x_1 \\
3 & -2x_2
\end{bmatrix}
$$

At $(1, 2)$ this becomes:

$$
\begin{bmatrix}
4 & 1 \\
3 & -4
\end{bmatrix}
$$

```figure
build
The two columns of partial derivatives, then the matrix they form. The second column (by x2) is marked.
```

## The Jacobian

In general, differentiating the whole column $f$ by one input $x_j$ gives a column of $m$ partial derivatives:

$$
\frac{\partial f}{\partial x_j}
= \begin{bmatrix}
\frac{\partial f_1}{\partial x_j} \\
\vdots \\
\frac{\partial f_m}{\partial x_j}
\end{bmatrix}
$$

There are $n$ such columns, one per input. Set them side by side and you get the **Jacobian matrix** of $f$:

$$
\begin{aligned}
&\nabla f(\mathbf{x})
= \frac{df}{d\mathbf{x}} \\[4pt]
&= \begin{bmatrix}
\frac{\partial f_1}{\partial x_1}
  & \cdots
  & \frac{\partial f_1}{\partial x_n} \\
\vdots & & \vdots \\
\frac{\partial f_m}{\partial x_1}
  & \cdots
  & \frac{\partial f_m}{\partial x_n}
\end{bmatrix}
\end{aligned}
$$

This is an $m \times n$ matrix: $m$ rows, one per output, and $n$ columns, one per input. The entry in row $i$, column $j$ is $\frac{\partial f_i}{\partial x_j}$: the slope of output $i$ in the direction of input $j$, with the other inputs held still.

```figure
jacobian
The full Jacobian grid, with m rows and n columns. Row 2 is marked: it is the gradient of f2.
```

Two ways to read the grid:

- **Row $i$** is the [gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) of $f_i$, a $1 \times n$ row.
- **Column $j$** shows how all $m$ outputs change when $x_j$ alone moves.

The Jacobian collects all the first-order partial derivatives (each differentiated once) of a vector-valued function into one matrix. It is defined at any point where all $m \times n$ partial derivatives exist.

**Shapes.** A real-valued function ($m = 1$) has a $1 \times n$ Jacobian: just the gradient row. A vector-valued function has an $m \times n$ Jacobian. If $n = 1$ there is only one input, and the Jacobian is an $m \times 1$ column. The rule here is ==outputs by inputs==, not inputs by outputs.

The entries are functions of $\mathbf{x}$ in general. They become numbers once you choose a point.

**A note on names.** This course uses "gradient" for both the real-valued and vector-valued cases. Many textbooks reserve "gradient" and $\nabla$ for real-valued functions only, and say "Jacobian" (or use the symbol $J$) for vector-valued ones. Some books also use the [transposed](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) layout, $n \times m$ (inputs by outputs), which has the same numbers with rows and columns swapped. Check the layout before copying a formula from another source.

## What the numbers say

Go back to the running example at $(1, 2)$, where the Jacobian is $\begin{bmatrix} 4 & 1 \\ 3 & -4 \end{bmatrix}$. The first column says: if $x_1$ goes up by a small amount and $x_2$ stays put, $f_1$ rises about 4 times that amount and $f_2$ rises about 3 times that amount.

For a small step $\Delta\mathbf{x}$ (a column), the change in $f$ is approximately:

$$
\Delta f
\approx \frac{df}{d\mathbf{x}}
\,\Delta\mathbf{x}
$$

The shapes fit: $(m \times n)(n \times 1) = m \times 1$, a column of changes. This formula holds when every component $f_i$ has a [tangent plane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) at the point. A sufficient condition is that all the partial derivatives exist near the point and are continuous there, which holds for the running example everywhere. The formula is the tangent plane approximation applied one row at a time, once for each output.

Here are some steps from $(1, 2)$, showing both the linear estimate and the true change (pairs are changes in $f_1$, $f_2$):

| Step | Estimate | True |
|---|---|---|
| 0.1, 0 | 0.4, 0.3 | 0.41, 0.3 |
| 0, 0.1 | 0.1, −0.4 | 0.1, −0.41 |
| 0.01, 0.02 | 0.06, −0.05 | 0.0603, −0.0504 |

Smaller step, closer match.

## Worked example: $f(\mathbf{x}) = A\mathbf{x}$

Let $A$ be a constant $2 \times 3$ matrix:

$$
A = \begin{bmatrix}
1 & 2 & 0 \\
3 & -1 & 4
\end{bmatrix}
$$

The input $\mathbf{x}$ is $3 \times 1$, and $f = A\mathbf{x}$ is $2 \times 1$, so $n = 3$ and $m = 2$. What shape is the Jacobian? It must be $2 \times 3$: outputs by inputs.

Write out the [matrix-times-column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) product to see the components:

$$
\begin{aligned}
f_1 &= 1x_1 + 2x_2 + 0x_3 \\
f_2 &= 3x_1 - 1x_2 + 4x_3
\end{aligned}
$$

Each component is a sum of terms, each term being a constant times one input. The six partial derivatives are:

$$
\begin{aligned}
\frac{\partial f_1}{\partial x_1} &= 1,\;\;
\frac{\partial f_1}{\partial x_2} = 2,\;\;
\frac{\partial f_1}{\partial x_3} = 0 \\[6pt]
\frac{\partial f_2}{\partial x_1} &= 3,\;\;
\frac{\partial f_2}{\partial x_2} = -1,\;\;
\frac{\partial f_2}{\partial x_3} = 4
\end{aligned}
$$

Arranged as a matrix, that is $A$ itself.

```figure
fill
The terms of f1 and f2 above, and their partial derivatives below. The x2 column is marked: coefficient 2 in f1, coefficient −1 in f2.
```

There is no $x$ left in the Jacobian: every entry is a constant from $A$, so the slopes are the same at every point.

Because the slopes are constant, the linear approximation is exact for any size of step:

$$
\begin{aligned}
A(\mathbf{x} + \Delta\mathbf{x})
  &- A\mathbf{x} \\
  &= A\,\Delta\mathbf{x}
\end{aligned}
$$

As a quick check: take $\mathbf{x} = (2, 1, -1)$, which gives $f = (4, 1)$. Raise $x_2$ by $0.5$. The new $f$ is $(5, 0.5)$, so the change is $(1, -0.5)$. That is $0.5$ times the second column of $A$, which is $(2, -1)$.

## Why it works for every constant matrix

Take any $m \times n$ matrix $A$ whose entries do not depend on $\mathbf{x}$, and let $f = A\mathbf{x}$. The output is $m \times 1$, so the Jacobian must be $m \times n$, the same shape as $A$.

Row $i$ of $A\mathbf{x}$ is one number, however many terms it has. It is the [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of row $i$ of $A$ with $\mathbf{x}$:

$$
\begin{aligned}
f_i &= A_{i1}x_1 + A_{i2}x_2 + \cdots + A_{in}x_n \\
&= \sum_{j=1}^{n} A_{ij}\, x_j
\end{aligned}
$$

The sum runs over $j$ (the column index); $i$ stays fixed.

Now differentiate by one chosen $x_j$. Every term with a different $x$ is a constant and drops to zero. The one term $A_{ij} x_j$ gives $A_{ij}$, because the [derivative of a constant times $x_j$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) is just the constant.

$$
\frac{\partial f_i}{\partial x_j} = A_{ij}
$$

```figure
proof
The three steps: write output i as a sum, differentiate by input j so that every other term becomes 0, and read off the result.
```

The same two subscripts appear on both sides: row $i$, column $j$ of the Jacobian equals row $i$, column $j$ of $A$. What is $\frac{\partial f_1}{\partial x_1}$? It is $A_{11}$. Then $\frac{\partial f_1}{\partial x_2} = A_{12}$, on through $A_{1n}$: that fills the first row of the Jacobian with the first row of $A$. Every row works the same way.

The result:

$$
\frac{d}{d\mathbf{x}}(A\mathbf{x}) = A
$$

This is the multi-variable version of the single-variable rule $\frac{d}{dx}(ax) = a$ for a constant $a$.

Adding a constant column $\mathbf{b}$ changes nothing, because [constants have derivative zero](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/):

$$
\frac{d}{d\mathbf{x}}
(A\mathbf{x} + \mathbf{b}) = A
$$

This is exactly the form of the weighted sums in a layer of neurons, where each row of $A$ holds one neuron's weights.

One caution: the derivative here is with respect to $\mathbf{x}$, with $A$ treated as constant. The derivative with respect to the entries of $A$ is a different question, and the next section answers it.

## When the variable is a matrix

In training, the inputs $\mathbf{x}$ are fixed and the weights in $A$ change. So take $f = A\mathbf{x}$ again, now with $\mathbf{x}$ constant and the entries of $A$ as the variables. For a $2 \times 2$ matrix:

$$
\begin{aligned}
f_1 &= A_{11}x_1 + A_{12}x_2 \\
f_2 &= A_{21}x_1 + A_{22}x_2
\end{aligned}
$$

There are 2 outputs and 4 inputs, so 8 partial derivatives. List the entries of $A$ row by row, $A_{11}, A_{12}, A_{21}, A_{22}$, and the rule is the same as before, one row per output and one column per input:

$$
\frac{df}{dA}
= \begin{bmatrix}
x_1 & x_2 & 0 & 0 \\
0 & 0 & x_1 & x_2
\end{bmatrix}
$$

The zeros are there because $f_1$ uses only row 1 of $A$, and $f_2$ only row 2.

The output can be a matrix too. Let

$$
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix},
\quad K = A^\top A
$$

Multiplying out:

$$
K = \begin{bmatrix}
a^2 + c^2 & ab + cd \\
ab + cd & b^2 + d^2
\end{bmatrix}
$$

List the outputs row by row as well: $K_{11}, K_{12}, K_{21}, K_{22}$ down the side, and $a, b, c, d$ across the top. Before reading on, what is the first row?

$$
\frac{dK}{dA}
= \begin{bmatrix}
2a & 0 & 2c & 0 \\
b & a & d & c \\
b & a & d & c \\
0 & 2b & 0 & 2d
\end{bmatrix}
$$

The first row holds the four partial derivatives of $a^2 + c^2$. Rows 2 and 3 are equal because $K_{12} = K_{21}$. A $2 \times 3$ matrix $A$ works the same way: $K$ has 9 entries and $A$ has 6, so the gradient is $9 \times 6$.

Without the listing, each partial derivative needs one index for every row and column involved: $\frac{\partial f_i}{\partial A_{kl}}$ has three, and $\frac{\partial K_{pq}}{\partial A_{ij}}$ has four. A block of numbers with more than two indices is called a **tensor**. Listing the entries in a line turns it back into an ordinary matrix.

When the output is a single number, no list is needed: the partial derivatives can be laid out [in the shape of the matrix itself](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/), as next week does.

## Looking back: the chain rule was already using this

The [chain rule post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/) worked through $f = x_1^2 + 2x_2$ with intermediate variables $x_1 = st$ and $x_2 = s - t$. The $2 \times 2$ matrix of derivatives of $x_1$ and $x_2$ that appeared there is the Jacobian of the function $g(s,t) = \begin{bmatrix} st \\ s - t \end{bmatrix}$:

$$
\frac{dg}{d(s,t)}
= \begin{bmatrix}
t & s \\
1 & -1
\end{bmatrix}
$$

At $s = 2$, $t = 3$, the chain rule gave:

$$
\begin{bmatrix} 12 & 2 \end{bmatrix}
\begin{bmatrix}
3 & 2 \\
1 & -1
\end{bmatrix}
= \begin{bmatrix} 38 & 22 \end{bmatrix}
$$

The left factor $\begin{bmatrix} 12 & 2 \end{bmatrix}$ is the gradient of $f$ evaluated at the output of $g$. The right factor is the Jacobian of $g$. So the rule is:

> **gradient of $f(g(\cdots))$** = gradient of $f$ $\times$ Jacobian of $g$

The order matters: the gradient of $f$ goes on the left. It is taken at the output of $g$. With a single variable $t$ at the bottom, the column of $\frac{dx_1}{dt}$, $\frac{dx_2}{dt}$ is simply the $2 \times 1$ Jacobian of $g(t)$.

The shapes fit. If $g : \mathbb{R}^n \to \mathbb{R}^m$ and $f : \mathbb{R}^m \to \mathbb{R}$, then:

$$
(1 \times m)(m \times n) = 1 \times n
$$

The inner dimension $m$ matches because the layout is outputs-by-inputs.

**Conditions.** The partial derivatives of $g$ must exist at the point, and $f$ must have a [tangent plane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) at the output of $g$.

### Both functions vector-valued

When $f$ is also vector-valued, say $f : \mathbb{R}^m \to \mathbb{R}^p$ with each component of $f$ having a tangent plane at the output of $g$ and the partial derivatives of $g$ existing at the point, the rule becomes:

> **Jacobian of $f(g(\mathbf{x}))$** = Jacobian of $f$ $\times$ Jacobian of $g$

The shapes are $(p \times m)(m \times n) = p \times n$. Each row of the product is the real-valued chain rule applied to one output of $f$.

For a concrete check, take $f$ as the running example ($f_1 = x_1^2 + x_1 x_2$, $f_2 = 3x_1 - x_2^2$) and $g$ as above, evaluated at $s = 2$, $t = 3$. Then $x_1 = 6$ and $x_2 = -1$. The Jacobian of $f$ at $(6, -1)$ is:

$$
\begin{aligned}
&\begin{bmatrix}
2(6)+(-1) & 6 \\
3 & -2(-1)
\end{bmatrix} \\[4pt]
&= \begin{bmatrix}
11 & 6 \\
3 & 2
\end{bmatrix}
\end{aligned}
$$

Multiply by the Jacobian of $g$ at $(2, 3)$:

$$
\begin{bmatrix}
11 & 6 \\
3 & 2
\end{bmatrix}
\begin{bmatrix}
3 & 2 \\
1 & -1
\end{bmatrix}
= \begin{bmatrix}
39 & 16 \\
11 & 4
\end{bmatrix}
$$

[Backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) uses this same rule, multiplying Jacobians layer by layer through a network.

## Symbols

| Symbol | Meaning |
|---|---|
| $f : \mathbb{R}^n \to \mathbb{R}^m$ | Function, $n$ numbers in, $m$ out |
| $\mathbf{x}$ | Input column |
| $f_i$ | $i$-th output |
| $x_j$ | $j$-th input |
| $\frac{\partial f_i}{\partial x_j}$ | Slope of output $i$ in input $j$, others held |
| $\nabla f$, $\frac{df}{d\mathbf{x}}$ | Gradient: the $m \times n$ Jacobian |
| $A_{ij}$ | Entry of $A$ in row $i$, column $j$ |
| $\Delta\mathbf{x}$, $\Delta f$ | Small step, and the change it causes |

## What to remember

- One row per output, one column per input: the Jacobian is $m \times n$.
- Row $i$ is the gradient of $f_i$. Column $j$ is the derivatives of all outputs by $x_j$.
- $\frac{d}{d\mathbf{x}}(A\mathbf{x}) = A$ for a constant matrix $A$.
- Chain rule: the gradient of $f(g(\cdots))$ is the gradient of $f$, taken at the output of $g$, times the Jacobian of $g$, in this order.

## Test yourself

1. $f(x_1, x_2) = \begin{bmatrix} x_1 x_2 \\ x_1 + x_2 \\ x_2^2 \end{bmatrix}$. What is the shape of the Jacobian? The Jacobian itself? Its value at $(2, 5)$?

2. $f : \mathbb{R}^5 \to \mathbb{R}^3$. What is the shape of the Jacobian? What entry sits in row 2, column 4?

3. $A = \begin{bmatrix} 2 & 7 \\ 0 & 1 \\ 5 & -3 \end{bmatrix}$, $f = A\mathbf{x}$. What is the Jacobian? Is it different at $\mathbf{x} = (1,1)$ and at $(100, 0)$? What is $\frac{\partial f_3}{\partial x_1}$?

4. $f(\mathbf{x}) = \mathbf{x}$, with $n$ inputs. What is the Jacobian?

5. Which kind (real-valued or vector-valued), and what shape is the Jacobian?
   (a) The length of a column of 3 numbers, away from the zero column.
   (b) $A\mathbf{x}$ with $A$ of size $4 \times 3$.

6. From memory: draw the Jacobian grid for 2 outputs and 3 inputs. Label the rows and columns. Mark the gradient of $f_1$.

7. The gradient of $f$ at the output of $g$ is $\begin{bmatrix} 1 & 2 \end{bmatrix}$, and the Jacobian of $g$ is $\begin{bmatrix} 3 & 0 \\ 1 & 4 \end{bmatrix}$. What is the gradient of $f(g(\cdots))$?

> **Answers.**
>
> 1. $3 \times 2$. The Jacobian is $\begin{bmatrix} x_2 & x_1 \\ 1 & 1 \\ 0 & 2x_2 \end{bmatrix}$. At $(2, 5)$: $\begin{bmatrix} 5 & 2 \\ 1 & 1 \\ 0 & 10 \end{bmatrix}$.
>
> 2. $3 \times 5$. The entry is $\frac{\partial f_2}{\partial x_4}$.
>
> 3. The Jacobian is $A$ itself, at both points, because no $x$ appears in it. $\frac{\partial f_3}{\partial x_1} = 5$.
>
> 4. The $n \times n$ [identity matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/): each output moves with its own input at slope 1 and with the others at slope 0. This is also $A\mathbf{x}$ with $A = I$.
>
> 5. (a) Real-valued (one number out), $1 \times 3$. (b) Vector-valued (4 numbers out), $4 \times 3$.
>
> 6. Two rows labelled $f_1$, $f_2$. Three columns labelled $x_1$, $x_2$, $x_3$. The gradient of $f_1$ is the entire first row.
>
> 7. $\begin{bmatrix} 1 & 2 \end{bmatrix} \begin{bmatrix} 3 & 0 \\ 1 & 4 \end{bmatrix} = \begin{bmatrix} 5 & 8 \end{bmatrix}$.

## Figures

```html figure=kinds
<svg viewBox="0 0 300 208" role="img" aria-label="The input x1 = 1, x2 = 2 goes into two functions. The real-valued one gives one number, 3. The vector-valued one gives a column of two numbers, 3 and −1.">
  <style>.kinds-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="kinds-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="40.0" y="28.0" width="36.0" height="26.0"/>
  <rect class="fig-box" x="40.0" y="54.0" width="36.0" height="26.0"/>
  <rect class="fig-box" x="120.0" y="39.0" width="36.0" height="30.0"/>
  <rect class="fig-box" x="40.0" y="134.0" width="36.0" height="26.0"/>
  <rect class="fig-box" x="40.0" y="160.0" width="36.0" height="26.0"/>
  <rect class="fig-box" x="120.0" y="145.0" width="36.0" height="30.0"/>
  <rect class="kinds-hot" x="200.0" y="41.0" width="36.0" height="26.0"/>
  <rect class="kinds-hot" x="200.0" y="134.0" width="36.0" height="26.0"/>
  <rect class="kinds-hot" x="200.0" y="160.0" width="36.0" height="26.0"/>
  <text class="fig-text" x="12.0" y="16.0" xml:space="preserve">real-valued</text>
  <text class="fig-text" x="54.7" y="45.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.8" y="45.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="54.7" y="71.0" xml:space="preserve">2</text>
  <text class="fig-note" x="18.8" y="71.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <path class="fig-line" d="M80.0 54.0 L118.0 54.0" marker-end="url(#kinds-tip)"/>
  <text class="fig-text" x="134.7" y="58.0" xml:space="preserve">f</text>
  <path class="fig-line" d="M158.0 54.0 L196.0 54.0" marker-end="url(#kinds-tip)"/>
  <text class="fig-text" x="214.7" y="58.0" xml:space="preserve">3</text>
  <text class="fig-note" x="244.0" y="58.0" xml:space="preserve">f</text>
  <text class="fig-note" x="185.0" y="83.0" xml:space="preserve">one number</text>
  <text class="fig-text" x="12.0" y="122.0" xml:space="preserve">vector-valued</text>
  <text class="fig-text" x="54.7" y="151.0" xml:space="preserve">1</text>
  <text class="fig-note" x="18.8" y="151.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="54.7" y="177.0" xml:space="preserve">2</text>
  <text class="fig-note" x="18.8" y="177.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <path class="fig-line" d="M80.0 160.0 L118.0 160.0" marker-end="url(#kinds-tip)"/>
  <text class="fig-text" x="134.7" y="164.0" xml:space="preserve">f</text>
  <path class="fig-line" d="M158.0 160.0 L196.0 160.0" marker-end="url(#kinds-tip)"/>
  <text class="fig-text" x="214.7" y="151.0" xml:space="preserve">3</text>
  <text class="fig-note" x="244.0" y="151.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="211.4" y="177.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="244.0" y="177.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="191.6" y="202.0" xml:space="preserve">a column</text>
</svg>
```

```html figure=build
<svg viewBox="0 0 300 246" role="img" aria-label="Step 1: the derivatives of f1 and f2 by x1 form the column 2 x1 + x2, 3. The derivatives by x2 form the column x1, −2 x2. Step 2: the two columns side by side form a 2 by 2 matrix, one row per output and one column per input.">
  <style>.build-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="66.0" y="48.0" width="72.0" height="32.0"/>
  <rect class="fig-box" x="66.0" y="80.0" width="72.0" height="32.0"/>
  <rect class="fig-box" x="66.0" y="170.0" width="72.0" height="32.0"/>
  <rect class="fig-box" x="66.0" y="202.0" width="72.0" height="32.0"/>
  <rect class="build-hot" x="172.0" y="48.0" width="46.0" height="32.0"/>
  <rect class="build-hot" x="172.0" y="80.0" width="46.0" height="32.0"/>
  <rect class="build-hot" x="138.0" y="170.0" width="46.0" height="32.0"/>
  <rect class="build-hot" x="138.0" y="202.0" width="46.0" height="32.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  one column per input</text>
  <text class="fig-note" x="42.8" y="68.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-note" x="42.8" y="100.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="75.6" y="68.0" xml:space="preserve">2x<tspan dy="4">1</tspan><tspan dy="-4"> + x</tspan><tspan dy="4">2</tspan></text>
  <text class="fig-text" x="98.7" y="100.0" xml:space="preserve">3</text>
  <text class="fig-text" x="188.4" y="68.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="181.8" y="100.0" xml:space="preserve">−2x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="85.5" y="40.0" xml:space="preserve">by x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="178.5" y="40.0" xml:space="preserve">by x<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="12.0" y="140.0" xml:space="preserve">2  side by side</text>
  <text class="fig-note" x="42.8" y="190.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-note" x="42.8" y="222.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="75.6" y="190.0" xml:space="preserve">2x<tspan dy="4">1</tspan><tspan dy="-4"> + x</tspan><tspan dy="4">2</tspan></text>
  <text class="fig-text" x="98.7" y="222.0" xml:space="preserve">3</text>
  <text class="fig-text" x="154.4" y="190.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="147.8" y="222.0" xml:space="preserve">−2x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="95.4" y="162.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="154.4" y="162.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="200.0" y="206.0" xml:space="preserve">2 × 2</text>
</svg>
```

```html figure=jacobian
<svg viewBox="0 0 300 204" role="img" aria-label="The Jacobian as a grid with m rows, f1 to fm, and n columns, x1 to xn. The entry in row i and column j is the partial derivative of f i by x j. Row 2 is marked: it is the gradient of f2.">
  <style>.jacobian-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .jacobian-dots { fill: none; stroke: var(--muted); stroke-width: 2; stroke-linecap: round; } .jacobian-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="26.0" y="52.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="84.0" y="52.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="142.0" y="52.0" width="32.0" height="32.0"/>
  <rect class="fig-box" x="174.0" y="52.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="26.0" y="116.0" width="58.0" height="24.0"/>
  <rect class="fig-box" x="84.0" y="116.0" width="58.0" height="24.0"/>
  <rect class="fig-box" x="142.0" y="116.0" width="32.0" height="24.0"/>
  <rect class="fig-box" x="174.0" y="116.0" width="58.0" height="24.0"/>
  <rect class="fig-box" x="26.0" y="140.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="84.0" y="140.0" width="58.0" height="32.0"/>
  <rect class="fig-box" x="142.0" y="140.0" width="32.0" height="32.0"/>
  <rect class="fig-box" x="174.0" y="140.0" width="58.0" height="32.0"/>
  <rect class="jacobian-hot" x="26.0" y="84.0" width="58.0" height="32.0"/>
  <rect class="jacobian-hot" x="84.0" y="84.0" width="58.0" height="32.0"/>
  <rect class="jacobian-hot" x="142.0" y="84.0" width="32.0" height="32.0"/>
  <rect class="jacobian-hot" x="174.0" y="84.0" width="58.0" height="32.0"/>
  <text class="fig-text" x="31.9" y="72.0" xml:space="preserve"> f<tspan dy="4">1</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">1</tspan></text>
  <path class="jacobian-del" d="M33.3 65.0 C34.1 63.4 37.6 63.2 37.6 68.0 C37.6 70.6 36.5 72.0 35.0 72.0 C33.6 72.0 32.9 71.0 32.9 69.8 C32.9 68.2 34.0 67.1 35.3 67.1 C36.5 67.1 37.4 68.0 37.5 69.0 M59.7 65.0 C60.5 63.4 64.0 63.2 64.0 68.0 C64.0 70.6 62.9 72.0 61.4 72.0 C60.0 72.0 59.3 71.0 59.3 69.8 C59.3 68.2 60.4 67.1 61.7 67.1 C62.9 67.1 63.8 68.0 63.9 69.0"/>
  <text class="fig-text" x="89.9" y="72.0" xml:space="preserve"> f<tspan dy="4">1</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">2</tspan></text>
  <path class="jacobian-del" d="M91.3 65.0 C92.1 63.4 95.6 63.2 95.6 68.0 C95.6 70.6 94.5 72.0 93.0 72.0 C91.6 72.0 90.9 71.0 90.9 69.8 C90.9 68.2 92.0 67.1 93.3 67.1 C94.5 67.1 95.4 68.0 95.5 69.0 M117.7 65.0 C118.5 63.4 122.0 63.2 122.0 68.0 C122.0 70.6 120.9 72.0 119.4 72.0 C118.0 72.0 117.3 71.0 117.3 69.8 C117.3 68.2 118.4 67.1 119.7 67.1 C120.9 67.1 121.8 68.0 121.9 69.0"/>
  <path class="jacobian-dots" d="M153.0 68.0 h0.01 M158.0 68.0 h0.01 M163.0 68.0 h0.01"/>
  <text class="fig-text" x="179.9" y="72.0" xml:space="preserve"> f<tspan dy="4">1</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">n</tspan></text>
  <path class="jacobian-del" d="M181.3 65.0 C182.1 63.4 185.6 63.2 185.6 68.0 C185.6 70.6 184.5 72.0 183.0 72.0 C181.6 72.0 180.9 71.0 180.9 69.8 C180.9 68.2 182.0 67.1 183.3 67.1 C184.5 67.1 185.4 68.0 185.5 69.0 M207.7 65.0 C208.5 63.4 212.0 63.2 212.0 68.0 C212.0 70.6 210.9 72.0 209.4 72.0 C208.0 72.0 207.3 71.0 207.3 69.8 C207.3 68.2 208.4 67.1 209.7 67.1 C210.9 67.1 211.8 68.0 211.9 69.0"/>
  <text class="fig-text" x="31.9" y="104.0" xml:space="preserve"> f<tspan dy="4">2</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">1</tspan></text>
  <path class="jacobian-del" d="M33.3 97.0 C34.1 95.4 37.6 95.2 37.6 100.0 C37.6 102.6 36.5 104.0 35.0 104.0 C33.6 104.0 32.9 103.0 32.9 101.8 C32.9 100.2 34.0 99.1 35.3 99.1 C36.5 99.1 37.4 100.0 37.5 101.0 M59.7 97.0 C60.5 95.4 64.0 95.2 64.0 100.0 C64.0 102.6 62.9 104.0 61.4 104.0 C60.0 104.0 59.3 103.0 59.3 101.8 C59.3 100.2 60.4 99.1 61.7 99.1 C62.9 99.1 63.8 100.0 63.9 101.0"/>
  <text class="fig-text" x="89.9" y="104.0" xml:space="preserve"> f<tspan dy="4">2</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">2</tspan></text>
  <path class="jacobian-del" d="M91.3 97.0 C92.1 95.4 95.6 95.2 95.6 100.0 C95.6 102.6 94.5 104.0 93.0 104.0 C91.6 104.0 90.9 103.0 90.9 101.8 C90.9 100.2 92.0 99.1 93.3 99.1 C94.5 99.1 95.4 100.0 95.5 101.0 M117.7 97.0 C118.5 95.4 122.0 95.2 122.0 100.0 C122.0 102.6 120.9 104.0 119.4 104.0 C118.0 104.0 117.3 103.0 117.3 101.8 C117.3 100.2 118.4 99.1 119.7 99.1 C120.9 99.1 121.8 100.0 121.9 101.0"/>
  <path class="jacobian-dots" d="M153.0 100.0 h0.01 M158.0 100.0 h0.01 M163.0 100.0 h0.01"/>
  <text class="fig-text" x="179.9" y="104.0" xml:space="preserve"> f<tspan dy="4">2</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">n</tspan></text>
  <path class="jacobian-del" d="M181.3 97.0 C182.1 95.4 185.6 95.2 185.6 100.0 C185.6 102.6 184.5 104.0 183.0 104.0 C181.6 104.0 180.9 103.0 180.9 101.8 C180.9 100.2 182.0 99.1 183.3 99.1 C184.5 99.1 185.4 100.0 185.5 101.0 M207.7 97.0 C208.5 95.4 212.0 95.2 212.0 100.0 C212.0 102.6 210.9 104.0 209.4 104.0 C208.0 104.0 207.3 103.0 207.3 101.8 C207.3 100.2 208.4 99.1 209.7 99.1 C210.9 99.1 211.8 100.0 211.9 101.0"/>
  <path class="jacobian-dots" d="M55.0 123.0 h0.01 M55.0 128.0 h0.01 M55.0 133.0 h0.01"/>
  <path class="jacobian-dots" d="M113.0 123.0 h0.01 M113.0 128.0 h0.01 M113.0 133.0 h0.01"/>
  <path class="jacobian-dots" d="M203.0 123.0 h0.01 M203.0 128.0 h0.01 M203.0 133.0 h0.01"/>
  <text class="fig-text" x="31.9" y="160.0" xml:space="preserve"> f<tspan dy="4">m</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">1</tspan></text>
  <path class="jacobian-del" d="M33.3 153.0 C34.1 151.4 37.6 151.2 37.6 156.0 C37.6 158.6 36.5 160.0 35.0 160.0 C33.6 160.0 32.9 159.0 32.9 157.8 C32.9 156.2 34.0 155.1 35.3 155.1 C36.5 155.1 37.4 156.0 37.5 157.0 M59.7 153.0 C60.5 151.4 64.0 151.2 64.0 156.0 C64.0 158.6 62.9 160.0 61.4 160.0 C60.0 160.0 59.3 159.0 59.3 157.8 C59.3 156.2 60.4 155.1 61.7 155.1 C62.9 155.1 63.8 156.0 63.9 157.0"/>
  <text class="fig-text" x="89.9" y="160.0" xml:space="preserve"> f<tspan dy="4">m</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">2</tspan></text>
  <path class="jacobian-del" d="M91.3 153.0 C92.1 151.4 95.6 151.2 95.6 156.0 C95.6 158.6 94.5 160.0 93.0 160.0 C91.6 160.0 90.9 159.0 90.9 157.8 C90.9 156.2 92.0 155.1 93.3 155.1 C94.5 155.1 95.4 156.0 95.5 157.0 M117.7 153.0 C118.5 151.4 122.0 151.2 122.0 156.0 C122.0 158.6 120.9 160.0 119.4 160.0 C118.0 160.0 117.3 159.0 117.3 157.8 C117.3 156.2 118.4 155.1 119.7 155.1 C120.9 155.1 121.8 156.0 121.9 157.0"/>
  <path class="jacobian-dots" d="M153.0 156.0 h0.01 M158.0 156.0 h0.01 M163.0 156.0 h0.01"/>
  <text class="fig-text" x="179.9" y="160.0" xml:space="preserve"> f<tspan dy="4">m</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">n</tspan></text>
  <path class="jacobian-del" d="M181.3 153.0 C182.1 151.4 185.6 151.2 185.6 156.0 C185.6 158.6 184.5 160.0 183.0 160.0 C181.6 160.0 180.9 159.0 180.9 157.8 C180.9 156.2 182.0 155.1 183.3 155.1 C184.5 155.1 185.4 156.0 185.5 157.0 M207.7 153.0 C208.5 151.4 212.0 151.2 212.0 156.0 C212.0 158.6 210.9 160.0 209.4 160.0 C208.0 160.0 207.3 159.0 207.3 157.8 C207.3 156.2 208.4 155.1 209.7 155.1 C210.9 155.1 211.8 156.0 211.9 157.0"/>
  <text class="fig-note" x="6.8" y="72.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="6.8" y="104.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="6.8" y="160.0" xml:space="preserve">f<tspan dy="4">m</tspan></text>
  <text class="fig-note" x="48.4" y="44.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <text class="fig-note" x="106.4" y="44.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="196.4" y="44.0" xml:space="preserve">x<tspan dy="4">n</tspan></text>
  <text class="fig-note" x="49.8" y="18.0" xml:space="preserve">n columns, one per input</text>
  <text class="fig-note" x="56.4" y="192.0" xml:space="preserve">m rows, one per output</text>
  <text class="fig-text" x="239.0" y="104.0" xml:space="preserve">gradient</text>
</svg>
```

```html figure=fill
<svg viewBox="0 0 300 234" role="img" aria-label="f1 = 1 x1 + 2 x2 + 0 x3 and f2 = 3 x1 − 1 x2 + 4 x3. The derivatives by x1, x2 and x3 are 1, 2, 0 for f1 and 3, −1, 4 for f2: the rows of A. The x2 column, 2 and −1, is marked.">
  <style>.fill-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="56.0" y="33.0" width="56.0" height="24.0"/>
  <rect class="fig-box" x="204.0" y="33.0" width="56.0" height="24.0"/>
  <rect class="fig-box" x="56.0" y="63.0" width="56.0" height="24.0"/>
  <rect class="fig-box" x="204.0" y="63.0" width="56.0" height="24.0"/>
  <rect class="fig-box" x="47.0" y="146.0" width="74.0" height="30.0"/>
  <rect class="fig-box" x="195.0" y="146.0" width="74.0" height="30.0"/>
  <rect class="fig-box" x="47.0" y="176.0" width="74.0" height="30.0"/>
  <rect class="fig-box" x="195.0" y="176.0" width="74.0" height="30.0"/>
  <rect class="fill-hot" x="130.0" y="33.0" width="56.0" height="24.0"/>
  <rect class="fill-hot" x="130.0" y="63.0" width="56.0" height="24.0"/>
  <rect class="fill-hot" x="121.0" y="146.0" width="74.0" height="30.0"/>
  <rect class="fill-hot" x="121.0" y="176.0" width="74.0" height="30.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">f = Ax, written out</text>
  <text class="fig-note" x="19.6" y="49.0" xml:space="preserve">f<tspan dy="4">1</tspan><tspan dy="-4"> =</tspan></text>
  <text class="fig-text" x="74.1" y="49.0" xml:space="preserve">1x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="148.1" y="49.0" xml:space="preserve">2x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="117.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-text" x="222.1" y="49.0" xml:space="preserve">0x<tspan dy="4">3</tspan></text>
  <text class="fig-note" x="191.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-note" x="19.6" y="79.0" xml:space="preserve">f<tspan dy="4">2</tspan><tspan dy="-4"> =</tspan></text>
  <text class="fig-text" x="74.1" y="79.0" xml:space="preserve">3x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="144.8" y="79.0" xml:space="preserve">−1x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="117.7" y="79.0" xml:space="preserve">+</text>
  <text class="fig-text" x="222.1" y="79.0" xml:space="preserve">4x<tspan dy="4">3</tspan></text>
  <text class="fig-note" x="191.7" y="79.0" xml:space="preserve">+</text>
  <text class="fig-text" x="12.0" y="118.0" xml:space="preserve">its six partial derivatives</text>
  <text class="fig-note" x="67.5" y="138.0" xml:space="preserve">by x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="141.5" y="138.0" xml:space="preserve">by x<tspan dy="4">2</tspan></text>
  <text class="fig-note" x="215.5" y="138.0" xml:space="preserve">by x<tspan dy="4">3</tspan></text>
  <text class="fig-note" x="24.8" y="165.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="80.7" y="165.0" xml:space="preserve">1</text>
  <text class="fig-text" x="154.7" y="165.0" xml:space="preserve">2</text>
  <text class="fig-text" x="228.7" y="165.0" xml:space="preserve">0</text>
  <text class="fig-note" x="24.8" y="195.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="80.7" y="195.0" xml:space="preserve">3</text>
  <text class="fig-text" x="151.4" y="195.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="228.7" y="195.0" xml:space="preserve">4</text>
  <text class="fig-note" x="98.6" y="224.0" xml:space="preserve">the matrix A again</text>
</svg>
```

```html figure=proof
<svg viewBox="0 0 300 192" role="img" aria-label="Step 1: f i is the sum of A i1 x1 up to A in xn, with A ij xj among the terms. Step 2: differentiated by xj, every term gives 0 except A ij xj, which gives A ij. Step 3: the derivative of f i by xj is A ij.">
  <style>.proof-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .proof-dots { fill: none; stroke: var(--muted); stroke-width: 2; stroke-linecap: round; } .proof-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="14.0" y="34.0" width="60.0" height="28.0"/>
  <rect class="fig-box" x="222.0" y="34.0" width="64.0" height="28.0"/>
  <rect class="fig-box" x="14.0" y="100.0" width="60.0" height="28.0"/>
  <rect class="fig-box" x="222.0" y="100.0" width="64.0" height="28.0"/>
  <rect class="proof-hot" x="142.0" y="34.0" width="62.0" height="28.0"/>
  <rect class="proof-hot" x="142.0" y="100.0" width="62.0" height="28.0"/>
  <text class="fig-text" x="12.0" y="22.0" xml:space="preserve">1  f<tspan dy="4">i</tspan><tspan dy="-4">: row i of A times x</tspan></text>
  <text class="fig-text" x="27.5" y="52.0" xml:space="preserve">A<tspan dy="4">i1</tspan><tspan dy="-4">x</tspan><tspan dy="4">1</tspan></text>
  <path class="proof-dots" d="M103.0 48.0 h0.01 M108.0 48.0 h0.01 M113.0 48.0 h0.01"/>
  <text class="fig-text" x="156.5" y="52.0" xml:space="preserve">A<tspan dy="4">ij</tspan><tspan dy="-4">x</tspan><tspan dy="4">j</tspan></text>
  <text class="fig-text" x="237.5" y="52.0" xml:space="preserve">A<tspan dy="4">in</tspan><tspan dy="-4">x</tspan><tspan dy="4">n</tspan></text>
  <text class="fig-note" x="79.7" y="52.0" xml:space="preserve">+</text>
  <text class="fig-note" x="129.7" y="52.0" xml:space="preserve">+</text>
  <text class="fig-note" x="209.7" y="52.0" xml:space="preserve">+</text>
  <text class="fig-text" x="12.0" y="88.0" xml:space="preserve">2  differentiate by x<tspan dy="4">j</tspan></text>
  <text class="fig-text" x="40.7" y="118.0" xml:space="preserve">0</text>
  <path class="proof-dots" d="M103.0 114.0 h0.01 M108.0 114.0 h0.01 M113.0 114.0 h0.01"/>
  <text class="fig-text" x="163.1" y="118.0" xml:space="preserve">A<tspan dy="4">ij</tspan></text>
  <text class="fig-text" x="250.7" y="118.0" xml:space="preserve">0</text>
  <text class="fig-note" x="79.7" y="118.0" xml:space="preserve">+</text>
  <text class="fig-note" x="129.7" y="118.0" xml:space="preserve">+</text>
  <text class="fig-note" x="209.7" y="118.0" xml:space="preserve">+</text>
  <text class="fig-text" x="12.0" y="154.0" xml:space="preserve">3  add: only one term is left</text>
  <text class="fig-text" x="107.1" y="180.0" xml:space="preserve"> f<tspan dy="4">i</tspan><tspan dy="-4">/ x</tspan><tspan dy="4">j</tspan><tspan dy="-4"> = A</tspan><tspan dy="4">ij</tspan></text>
  <path class="proof-del" d="M108.5 173.0 C109.3 171.4 112.8 171.2 112.8 176.0 C112.8 178.6 111.7 180.0 110.2 180.0 C108.8 180.0 108.1 179.0 108.1 177.8 C108.1 176.2 109.2 175.1 110.5 175.1 C111.7 175.1 112.6 176.0 112.7 177.0 M134.9 173.0 C135.7 171.4 139.2 171.2 139.2 176.0 C139.2 178.6 138.1 180.0 136.6 180.0 C135.2 180.0 134.5 179.0 134.5 177.8 C134.5 176.2 135.6 175.1 136.9 175.1 C138.1 175.1 139.0 176.0 139.1 177.0"/>
</svg>
```
