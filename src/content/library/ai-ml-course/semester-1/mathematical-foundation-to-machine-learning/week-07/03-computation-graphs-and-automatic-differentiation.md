---
title: "[Draft] Computation graphs and automatic differentiation"
date: 2026-12-13
description: "Breaking a formula into small steps so that a program can differentiate it, one chain rule at a time."
---

In the [previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/) we differentiated the function

$$
\begin{aligned}
f(x) &= \sqrt{x^2 + \exp(x^2)} \\
  &\quad + \cos(x^2 + \exp(x^2))
\end{aligned}
$$

by naming one repeated part, $x^2 + \exp(x^2)$, and applying known [derivative rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) to it. (Here $\exp(x^2)$ means $e^{x^2}$, the number $2.7183\ldots$ to the power $x^2$. This post writes $\exp$ because the letter $e$ will be needed for a variable.) That worked because a person spotted the part and chose the rules. A program needs a method with nothing to spot. That takes two things: a way to write any formula as small steps, and one rule that works on every step.

The way to write it is a **computation graph**. The rule is the [chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/) applied at each variable, working from the output back to the inputs. Together they give **automatic differentiation**: a program that differentiates any calculation built from steps with known derivatives, without anyone deriving the formula by hand.

## What a computation graph looks like

A computation graph is a calculation drawn as variables joined by small operations. (You may also see the names "computational table" and "computational graph"; the second is the one used in the deep-neural-networks posts on [linear regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), [one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/), and a [whole network's forward pass](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/).)

The parts are:

- **Circles** for variables.
- **Boxes** for elementary functions and operations: sine, exponential, square root, square, cosine, addition, multiplication. "Elementary" here means one simple step whose derivative is known.
- **Arrows** that carry a value into a box and carry the box's result out. There are no loops: a value never depends on itself.

Take $z = x + y$. The variables $x$ and $y$ each have an arrow into a single $+$ box, and the result $z$ comes out.

Now take a slightly larger example: $z = x + \sin x + \exp(y)$. Here $x$ goes through a $\sin$ box, $y$ goes through an $\exp$ box, and all three results ($x$ itself, $\sin x$, and $\exp(y)$) feed into the $+$ box to produce $z$. Notice that $x$ appears twice: one arrow goes from $x$ to $\sin$, and another goes straight from $x$ to $+$.

Before looking at the figure, try to answer: how many arrows leave $x$ in the second graph? Two: one to $\sin$ and one to $+$.

```figure
small
Two computation graphs, one above the other. In the first, x and y feed a plus box to give z. In the second, x feeds both a sin box and the plus box, while y feeds an exp box, and the plus box gives z. The second use of x is marked.
```

You can read the dependencies from the graph. From $z$ back to $x$ there are two routes: one through $\sin$ and one straight. From $z$ back to $y$ there is one route, through $\exp$. The [partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) follow the routes:

$$
\frac{\partial z}{\partial x}
  = \cos x + 1, \quad
\frac{\partial z}{\partial y}
  = \exp(y)
$$

At $x = 1$ (radians), $y = 0$: the value is $z = 1 + 0.8415 + 1 = 2.8415$, the slope by $x$ is $1.5403$, and the slope by $y$ is $1$.

## The worked function as a graph

Now apply the same idea to the function $f(x)$ above. Even though there is only one input, the internal structure has branches and joins. We introduce one intermediate variable for each small step:

| Step | In terms of $x$ |
|------|------|
| $a = x^2$ | $x^2$ |
| $b = \exp(a)$ | $\exp(x^2)$ |
| $c = a + b$ | $x^2 + \exp(x^2)$ |
| $d = \sqrt{c}$ | $\sqrt{x^2 + \exp(x^2)}$ |
| $e = \cos c$ | $\cos(x^2 {+} \exp(x^2))$ |
| $f = d + e$ | $f(x)$ |

A note on letters: from here on, $e$ is always the variable $\cos c$. The exponential is always written $\exp$, as in $\exp(a)$.

```figure
graph
The worked graph, top to bottom. x feeds into square to give a. a feeds exp to give b. a and b feed plus to give c. c feeds sqrt to give d and cos to give e. d and e feed plus to give f.
```

Two variables each feed more than one box: $a$ feeds both $\exp$ and $+$, and $c$ feeds both $\sqrt{\phantom{c}}$ and $\cos$.

## Routes from output to input

Since $f$ depends on $d$ and $e$, both of which depend on $c$, which depends on $a$ and $b$, and $b$ also depends on $a$, and $a$ depends on $x$, there are several paths from $f$ back to $x$.

How many routes are there? Four:

1. $f, d, c, a, x$
2. $f, d, c, b, a, x$
3. $f, e, c, a, x$
4. $f, e, c, b, a, x$

The rule, from the [chain rule with several variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/): along each route, multiply the slopes; then add the products over all routes. (That post explains [why the paths add](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/): close to a point the function is almost its tangent plane, so the small changes arriving by different paths simply add.)

```figure
paths
The graph drawn four times, with one route marked in each. At x equals 1 the products along the four routes are 0.5186, 1.4097, 1.0905, and 2.9643. They add to 5.9831.
```

Written as a formula, with the part from $c$ down to $x$ kept in one bracket:

$$
\begin{aligned}
\frac{df}{dx}
  &= \Bigl(
    \frac{\partial f}{\partial d}
    \frac{\partial d}{\partial c}
  + \frac{\partial f}{\partial e}
    \frac{\partial e}{\partial c}
  \Bigr) \\
  &\quad \times \Bigl[
    \frac{\partial c}{\partial a}
    \frac{\partial a}{\partial x}
  + \frac{\partial c}{\partial b}
    \frac{\partial b}{\partial a}
    \frac{\partial a}{\partial x}
  \Bigr]
\end{aligned}
$$

The first bracket is the slope of $f$ with respect to $c$. The second bracket is the slope of $c$ with respect to $x$. The same second bracket serves both the route through $d$ and the route through $e$, so it only needs to be worked out once.

## Local slopes

A **local slope** is the slope of one step's result with respect to one of that step's own inputs, ignoring the rest of the graph. Each one comes from a known [derivative rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/):

| Step | Local slope |
|------|-------------|
| $f = d + e$ | $\partial f/\partial d = 1$, $\partial f/\partial e = 1$ |
| $d = \sqrt{c}$ | $\frac{1}{2\sqrt{c}}$, needs $c > 0$ |
| $e = \cos c$ | $-\sin c$ |
| $c = a + b$ | $\partial c/\partial a = 1$, $\partial c/\partial b = 1$ |
| $b = \exp(a)$ | $\exp(a)$ |
| $a = x^2$ | $2x$ |

The slope $\partial c / \partial a = 1$ holds $b$ fixed: it captures only the direct arrow from $a$ to the $+$ box. The effect of $a$ on $c$ through $b$ is a separate route.

Is $c > 0$ always satisfied? Since $c = x^2 + \exp(x^2)$, the first term is at least $0$ and the second is at least $1$, so $c \ge 1$ for every real $x$. The square root's slope always exists here.

Substituting the local slopes into the formula:

$$
\begin{aligned}
\frac{df}{dx}
  &= \Bigl(
    \frac{1}{2\sqrt{c}} - \sin c
  \Bigr) \\
  &\quad \times
  \bigl[2x + \exp(a) \cdot 2x\bigr]
\end{aligned}
$$

Factoring out $2x$ and writing $a$ and $c$ in terms of $x$:

$$
\begin{aligned}
\frac{df}{dx}
  &= 2x\,(\exp(x^2) + 1) \\
  &\quad \times \Bigl[
    \frac{1}{2\sqrt{x^2 + \exp(x^2)}}\\
  &\quad\quad - \sin(x^2 + \exp(x^2))
  \Bigr]
\end{aligned}
$$

This is the same result we got by [direct differentiation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/). The graph approach is longer by hand, but every single step is mechanical. There is nothing to spot and no clever substitution to find.

## The forward pass at a number

The program we are heading for does not manipulate formulas. It works with values. Choose $x = 1$ and compute each variable from the ones before it. This is the **forward pass**. (Results are shown to four decimals but worked from unrounded values, so multiplying the printed numbers can give slightly different last digits.)

$$
\begin{aligned}
a &= 1^2 = 1 \\
b &= \exp(1) = 2.7183 \\
c &= 1 + 2.7183 = 3.7183 \\
d &= \sqrt{3.7183} = 1.9283 \\
e &= \cos(3.7183) = -0.8383 \\
f &= 1.9283 - 0.8383 = 1.0900
\end{aligned}
$$

At these values, the local slopes are:

- $\partial a / \partial x = 2(1) = 2$
- $\partial b / \partial a = \exp(1) = 2.7183$ (the local slope of $\exp$ is the value $b$ itself, which is already stored)
- $\partial c / \partial a = 1$, $\partial c / \partial b = 1$
- $\partial d / \partial c = 1/(2 \times 1.9283) = 0.2593$
- $\partial e / \partial c = -\sin(3.7183) = 0.5453$ (this is positive because $3.7183$ radians lies between $\pi$ and $2\pi$, where sine is negative, so $-\sin$ is positive)
- $\partial f / \partial d = 1$, $\partial f / \partial e = 1$

```figure
forward
The forward pass at x equals 1. Each circle shows a variable's value, and each line shows the local slope between the two variables it connects.
```

## The backward pass

The **backward pass** finds the slope of $f$ with respect to every variable, working from $f$ back to $x$.

Start at the output: $\partial f / \partial f = 1$.

Since $f = d + e$, both local slopes are $1$:

$$
\frac{\partial f}{\partial d} = 1 \cdot 1 = 1,
\quad
\frac{\partial f}{\partial e} = 1 \cdot 1 = 1
$$

The variable $c$ feeds two children, $d$ and $e$, so we add one part from each:

$$
\begin{aligned}
\frac{\partial f}{\partial c}
  &= 1 \cdot 0.2593
  + 1 \cdot 0.5453 \\
  &= 0.8045
\end{aligned}
$$

(The rounded parts add to $0.8046$; the unrounded values add to $0.804549\ldots$, which rounds to $0.8045$.)

Since $c = a + b$ with local slope $1$ for each:

$$
\frac{\partial f}{\partial b}
  = 0.8045 \cdot 1 = 0.8045
$$

Now $a$ feeds two children, $c$ and $b$. Can you find its slope before looking? It is:

$$
\begin{aligned}
\frac{\partial f}{\partial a}
  &= 0.8045 \cdot 1 \\
  &\quad + 0.8045 \cdot 2.7183 \\
  &= 0.8045 + 2.1870 \\
  &= 2.9915
\end{aligned}
$$

Finally:

$$
\frac{df}{dx} = 2.9915 \cdot 2 = 5.9831
$$

```figure
backward
The backward pass at x equals 1. Each circle shows the slope of f with respect to that variable. At c and at a, two parts are added.
```

Two quick checks confirm this. From the formula at $x = 1$: $2 \times 3.7183 \times 0.8045 = 5.9831$. And by [nudging](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/): compute $f$ at $1.000001$ and at $0.999999$, divide the difference by $0.000002$, and get $5.9831$.

### Order matters

Notice that we could not compute the slope at $a$ until we had the slope at $b$, because $a$ feeds $b$. More generally, a variable's slope is finished only when every variable it feeds (every child) has its slope finished. In our graph, $b$ must come before $a$.

### Reuse beats route-counting

The slope $\partial f / \partial c$ was found once and used for all four routes that pass through $c$. This is a large saving. Multiplying out the four routes one by one takes 14 multiplications and 3 additions. The backward pass uses one multiplication for each of the 8 lines in the graph, plus 2 additions: 8 multiplications and 2 additions total.

The difference grows fast. Imagine a chain of split-and-join pieces like the one from $c$ to $d$, $e$, $f$. Put ten of those in a row: $2^{10} = 1024$ routes, but only 40 lines in the graph. The backward pass follows lines, so it never needs to list routes. (Keeping a slope and using it again is also what makes [backpropagation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/) cheaper than working out each layer's chain separately.)

## The general rule

Number all the variables in the graph so that every variable comes after the ones it is computed from. Call the inputs $x_1, \ldots, x_n$, the intermediate variables $x_{n+1}, \ldots, x_{D-1}$, and the single output $x_D$. Here $n$ is the number of inputs and $D$ is the total number of variables.

For each variable $x_i$, its **parents** $\mathrm{Pa}(x_i)$ are the variables that go straight into the step giving $x_i$. Its **children** are the variables computed directly from it. In $z = x + y$, the parents of $z$ are $x$ and $y$. In the worked graph, $c$ is the parent of $d$ and of $e$; the parents of $c$ are $a$ and $b$; and the children of $a$ are $b$ and $c$.

```figure
family
A variable x i in the middle, with its parents above and its children x j and x k below. Marked arrows bring one part of the slope back from each child, and the parts are added at x i.
```

**Forward pass.** For $i = n+1, \ldots, D$:

$$
x_i = g_i\bigl(x_{\mathrm{Pa}(x_i)}\bigr)
$$

where $g_i$ is the elementary function of step $i$ (the **forward propagation function**), and $x_{\mathrm{Pa}(x_i)}$ means the values of its parents. The function $g_i$ can differ from step to step: it might be a sum, a product, a sine, an activation, or anything else with a known derivative.

**Backward pass.** Since $f = x_D$, start with $\partial f / \partial x_D = 1$. Then for $i = D-1$ down to $1$:

$$
\frac{\partial f}{\partial x_i}
  = \sum_{x_j \,:\, x_i \in \mathrm{Pa}(x_j)}
    \frac{\partial f}{\partial x_j}
    \frac{\partial g_j}{\partial x_i}
$$

The sum runs over the children $x_j$ of $x_i$. Each term is the slope already found at the child, times the local slope of the child's step with respect to $x_i$. In the worked graph, taking $x_i = c$ (children $d$ and $e$):

$$
\frac{\partial f}{\partial c}
  = \frac{\partial f}{\partial d}
    \frac{\partial d}{\partial c}
  + \frac{\partial f}{\partial e}
    \frac{\partial e}{\partial c}
$$

If a variable has only one child, the sum has one term and the formula is just the plain [chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/). If a variable has no children and is not the output, its slope is $0$: $f$ does not depend on it.

One backward pass gives the slope of $f$ with respect to every input and every intermediate variable.

**Conditions.** The rule holds under these conditions: no loops in the graph; a single output number $f$; and each $g_j$ has continuous [partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) near the values it receives (this is enough for the [paths to add](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/)). A step whose derivative does not exist at a single point, such as ReLU at exactly $0$, is handled in practice by picking a value there, usually $0$.

**A network as a computation graph.** A neural network fits this framework. The input is $x$, the layer outputs $f_1, f_2, \ldots$ are intermediate variables, and the [network output $f_K$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/) is the output variable if the graph stops there. In training, the graph continues to the loss $L$, which is a single number. The weights and biases are also inputs of the graph, and $L$ needs a slope with respect to each of them. Applying the backward rule on this extended graph is exactly [backpropagation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/): what flows backward is the slope of the loss, which starts from the error between prediction and label.

When the variables are vectors rather than scalars, the same rule applies, but each local slope becomes a [Jacobian matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/), and the slope of $f$ is a row vector multiplied on the left.

## Why "automatic"

The word "automatic" means that a program applies the chain rule step by step. A person provides only the calculation; nobody derives the overall slope by hand. The only thing needed from a person, once, is a local slope rule for each kind of elementary function.

Deep learning libraries do exactly this. TensorFlow's [GradientTape](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/), for example, records the steps of the forward pass, then walks backward through the record to compute slopes.

A separate matter is why this is cheap: each intermediate value and each intermediate slope is [stored once and used again](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) (memoisation), instead of being recomputed for every route. The cost is memory for the stored values.

### Three ways to get a slope

- **Rules on the formula** give a formula. The weak point: the formula can grow very long.
- **Nudging the input** gives an approximate number. The weak point: one or two extra runs of $f$ for every input.
- **Automatic differentiation** gives a number at the chosen $x$. The weak point: the stored values take memory.

Automatic differentiation applies the exact chain rule, with no nudge size to choose. The only error is the computer's floating-point rounding. It gives a number at one particular $x$; for a different $x$, run the forward and backward passes again.

### Two directions

The approach described here, working from the output back, is called **reverse mode**. There is also **forward mode**, which carries slopes forward from the input. Reverse mode suits one output and many inputs, as in training a neural network. Forward mode suits few inputs and many outputs. The [reason](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/) is the same as the reason backpropagation starts from the loss: begin at the end with fewer numbers. Reverse mode takes one backward pass for each output, and forward mode takes one pass for each input.

## A small program that does it

The following Python program, using only the standard library, implements automatic differentiation in reverse mode. It has two ideas:

1. Each variable (`Var`) stores its value, its parents together with the local slopes to them, and a slot for the slope of $f$ (called `grad`).
2. A list called `tape` records every variable in the order it was created. Because parents are always created before children, walking the tape in reverse visits children before parents, which is exactly the backward order.

```python
import math

tape = []  # every value, in order

class Var:
    def __init__(self, value, inputs=()):
        self.value = value
        self.inputs = inputs
        self.grad = 0.0
        tape.append(self)

def add(u, v):
    return Var(u.value + v.value,
               [(u, 1.0), (v, 1.0)])

def square(u):
    return Var(u.value ** 2,
               [(u, 2 * u.value)])

def exp(u):
    y = math.exp(u.value)
    return Var(y, [(u, y)])

def sqrt(u):
    y = math.sqrt(u.value)
    return Var(y, [(u, 1 / (2 * y))])

def cos(u):
    return Var(math.cos(u.value),
               [(u, -math.sin(u.value))])

def backward(out):
    out.grad = 1.0
    for node in reversed(tape):
        for parent, slope in node.inputs:
            parent.grad += node.grad * slope
```

The `backward` function starts by setting the output's slope to $1$. Then it walks the tape in reverse. For each variable, it adds `node.grad * slope` to each parent. The `+=` is the sum over children: if a parent is reached from two different children, both contributions accumulate.

Now build the worked function at $x = 1$:

```python
x = Var(1.0)
a = square(x)
b = exp(a)
c = add(a, b)
d = sqrt(c)
e = cos(c)
f = add(d, e)

backward(f)
print(round(f.value, 4))
print(round(x.grad, 4))
```

This prints `1.09` and `5.9831`: the same answers we got by hand. The program was never told the derivative of $f$. It knows only the derivatives of `square`, `exp`, `sqrt`, `cos`, and `add`.

To differentiate a different function, only the lines that build $f$ change, as long as its steps are among the available operations. A new kind of step needs one more small function. For each new calculation, even the same function at a different value of $x$, clear the tape first (`tape.clear()`) and build new variables. Running `backward` a second time on the same variables would add to the old `grad` values instead of replacing them.

## Symbols

| Symbol | Meaning |
|--------|---------|
| $a, b, c, d, e$ | Intermediate variables |
| $f$ | Output of the graph |
| $\exp(a)$ | Exponential of $a$ |
| $x_1, \ldots, x_n$ | Input variables ($n$ of them) |
| $x_D$ | Output variable ($D$ total) |
| $g_i$ | Elementary function at step $i$ |
| $\mathrm{Pa}(x_i)$ | Parents of $x_i$ |
| $\partial f / \partial x_i$ | Slope of $f$ by $x_i$ |
| $\partial g_j / \partial x_i$ | Local slope |

## What to remember

- A computation graph has circles for variables and boxes for small steps.
- The forward pass computes values from inputs to output; each value is stored.
- The backward pass computes slopes of $f$ from the output back, starting from $1$.
- At each variable: slope at the child times local slope, added over the children.
- A variable's slope is ready only after all its children are done.
- "Automatic" means a program applies the chain rule. "Cheap" means every slope is stored and reused.
- Reverse mode suits one output and many inputs, which is exactly the situation in training.

## Test yourself

1. $z = xy + x^2$, with $p = xy$, $q = x^2$, $z = p + q$. Find $z$ and the slopes $\partial z / \partial x$ and $\partial z / \partial y$ at $x = 3$, $y = 2$ by a forward and backward pass.

2. $h(x) = (x^2 + 3x)^2 + \sqrt{x^2 + 3x}$, with $u = x^2$, $v = 3x$, $w = u + v$, $p = w^2$, $q = \sqrt{w}$, $h = p + q$. How many routes from $h$ to $x$? Find $dh/dx$ at $x = 1$.

3. Run the forward and backward pass for the worked function at $x = 0$.

4. In the worked graph, what are the parents of $f$, the children of $c$, and why can the slope at $a$ not be found before the slope at $b$?

5. Suppose $s = x \cdot x$, made by a single multiply step where $x$ goes in twice. What is the slope $\partial s / \partial x$ at $x = 3$ by the backward rule?

6. Which direction fits: (a) a loss function with a million weights, (b) one input time $t$ and a thousand outputs?

7. From memory: draw the worked graph with its values at $x = 1$, then fill in the slopes of $f$ going backward.

> **Answers.**
>
> 1. Forward: $p = 6$, $q = 9$, $z = 15$. Backward: $\partial z / \partial p = 1$, $\partial z / \partial q = 1$. Variable $x$ feeds both $p$ and $q$: $\partial z / \partial x = 1 \cdot y + 1 \cdot 2x$, which is $2 + 6 = 8$. Variable $y$ feeds only $p$: $\partial z / \partial y = 1 \cdot x = 3$.
>
> 2. Four routes (two from $u$, two from $v$, like the worked example). Forward: $u = 1$, $v = 3$, $w = 4$, $p = 16$, $q = 2$, $h = 18$. Backward: $\partial h / \partial w$ is $2 \cdot 4 + 1/(2 \cdot 2) = 8.25$. By $u$ and by $v$: $8.25$ each. $dh/dx$ is $8.25 \cdot 2 + 8.25 \cdot 3 = 41.25$.
>
> 3. Forward: $a = 0$, $b = 1$, $c = 1$, $d = 1$, $e = 0.5403$, $f = 1.5403$. Backward: $\partial f / \partial c$ is $0.5 - 0.8415 = -0.3415$. By $b$: $-0.3415$. By $a$: $-0.3415 - 0.3415 \cdot 1$, which is $-0.6829$ (from unrounded values). By $x$: $-0.6829 \cdot 0 = 0$.
>
> 4. Parents of $f$: $d$ and $e$. Children of $c$: $d$ and $e$. The slope at $a$ cannot be found before the slope at $b$ because $a$ feeds $b$, so part of $\partial f / \partial a$ is $(\partial f / \partial b) \cdot \exp(a)$, which needs $\partial f / \partial b$ first.
>
> 5. Each use of $x$ contributes one part: $3 + 3 = 6$, the same as $2x$.
>
> 6. (a) Reverse mode: one output, many inputs. (b) Forward mode: one input, many outputs.
>
> 7. Values for $x, a, b, c, d, e, f$: $1$, $1$, $2.7183$, $3.7183$, $1.9283$, $-0.8383$, $1.0900$. Slopes of $f$ in the same order: $5.9831$, $2.9915$, $0.8045$, $0.8045$, $1$, $1$, $1$.

## Figures

```html figure=small
<svg viewBox="0 0 300 232" role="img" aria-label="Panel 1: circles x and y feed a plus box, which gives z. Panel 2: x goes through a sin box and y through an exp box into a plus box; x also goes straight into the plus box, which gives z.">
  <style>.small-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .small-node { fill: var(--surface); stroke: var(--muted); } .small-tipfill { fill: var(--accent); }</style>
  <defs><marker id="small-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker><marker id="small-tiphot" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="small-tipfill" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  z = x + y</text>
  <circle class="small-node" cx="30.0" cy="46.0" r="12"/>
  <text class="fig-text" x="26.7" y="50.0" xml:space="preserve">x</text>
  <circle class="small-node" cx="30.0" cy="86.0" r="12"/>
  <text class="fig-text" x="26.7" y="90.0" xml:space="preserve">y</text>
  <rect class="small-node" x="138.0" y="55.0" width="24.0" height="22.0"/>
  <text class="fig-note" x="146.7" y="70.0" xml:space="preserve">+</text>
  <circle class="small-node" cx="262.0" cy="66.0" r="12"/>
  <text class="fig-text" x="258.7" y="70.0" xml:space="preserve">z</text>
  <path class="fig-line" d="M45.0 48.5 L135.0 63.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M45.0 83.5 L135.0 69.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M165.0 66.0 L247.0 66.0" marker-end="url(#small-tip)"/>
  <text class="fig-text" x="12.0" y="122.0" xml:space="preserve">2  z = x + sin x + exp(y)</text>
  <circle class="small-node" cx="30.0" cy="172.0" r="12"/>
  <text class="fig-text" x="26.7" y="176.0" xml:space="preserve">x</text>
  <circle class="small-node" cx="30.0" cy="212.0" r="12"/>
  <text class="fig-text" x="26.7" y="216.0" xml:space="preserve">y</text>
  <rect class="small-node" x="81.1" y="161.0" width="33.8" height="22.0"/>
  <text class="fig-note" x="88.1" y="176.0" xml:space="preserve">sin</text>
  <rect class="small-node" x="81.1" y="201.0" width="33.8" height="22.0"/>
  <text class="fig-note" x="88.1" y="216.0" xml:space="preserve">exp</text>
  <rect class="small-node" x="176.0" y="181.0" width="24.0" height="22.0"/>
  <text class="fig-note" x="184.7" y="196.0" xml:space="preserve">+</text>
  <circle class="small-node" cx="262.0" cy="192.0" r="12"/>
  <text class="fig-text" x="258.7" y="196.0" xml:space="preserve">z</text>
  <path class="fig-line" d="M45.0 172.0 L78.1 172.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M45.0 212.0 L78.1 212.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M117.9 174.0 L173.0 189.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M117.9 210.0 L173.0 195.0" marker-end="url(#small-tip)"/>
  <path class="fig-line" d="M203.0 192.0 L247.0 192.0" marker-end="url(#small-tip)"/>
  <path class="fig-line fig-focus" d="M39.0 160.0 C70.0 132.0 160.0 132.0 184.0 178.0" marker-end="url(#small-tiphot)"/>
  <text class="fig-note" x="206.0" y="150.0" xml:space="preserve">x used twice</text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 444" role="img" aria-label="The worked graph, top to bottom. x is squared to give a. a goes through exp to give b. a and b are added to give c. c goes through sqrt to give d and through cos to give e. d and e are added to give f.">
  <style>.graph-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .graph-node { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="graph-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M150.0 35.0 L150.0 46.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M161.7 109.4 L182.5 126.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M150.0 115.0 L150.0 206.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M188.3 189.4 L167.5 206.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M138.3 269.4 L117.5 286.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M161.7 269.4 L182.5 286.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M111.7 349.4 L132.5 366.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M188.3 349.4 L167.5 366.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M150.0 74.0 L150.0 85.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M200.0 154.0 L200.0 165.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M150.0 234.0 L150.0 245.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M100.0 314.0 L100.0 325.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M200.0 314.0 L200.0 325.0" marker-end="url(#graph-tip)"/>
  <path class="fig-line" d="M150.0 394.0 L150.0 405.0" marker-end="url(#graph-tip)"/>
  <rect class="graph-node" x="123.2" y="49.0" width="53.6" height="22.0"/>
  <text class="fig-note" x="130.2" y="64.0" xml:space="preserve">square</text>
  <rect class="graph-node" x="183.1" y="129.0" width="33.8" height="22.0"/>
  <text class="fig-note" x="190.1" y="144.0" xml:space="preserve">exp</text>
  <rect class="graph-node" x="138.0" y="209.0" width="24.0" height="22.0"/>
  <text class="fig-note" x="146.7" y="224.0" xml:space="preserve">+</text>
  <rect class="graph-node" x="79.8" y="289.0" width="40.4" height="22.0"/>
  <text class="fig-note" x="86.8" y="304.0" xml:space="preserve">sqrt</text>
  <rect class="graph-node" x="183.1" y="289.0" width="33.8" height="22.0"/>
  <text class="fig-note" x="190.1" y="304.0" xml:space="preserve">cos</text>
  <rect class="graph-node" x="138.0" y="369.0" width="24.0" height="22.0"/>
  <text class="fig-note" x="146.7" y="384.0" xml:space="preserve">+</text>
  <circle class="graph-hot" cx="150.0" cy="20.0" r="12"/>
  <text class="fig-text" x="146.7" y="24.0" xml:space="preserve">x</text>
  <circle class="graph-node" cx="150.0" cy="100.0" r="12"/>
  <text class="fig-text" x="146.7" y="104.0" xml:space="preserve">a</text>
  <circle class="graph-node" cx="200.0" cy="180.0" r="12"/>
  <text class="fig-text" x="196.7" y="184.0" xml:space="preserve">b</text>
  <circle class="graph-node" cx="150.0" cy="260.0" r="12"/>
  <text class="fig-text" x="146.7" y="264.0" xml:space="preserve">c</text>
  <circle class="graph-node" cx="100.0" cy="340.0" r="12"/>
  <text class="fig-text" x="96.7" y="344.0" xml:space="preserve">d</text>
  <circle class="graph-node" cx="200.0" cy="340.0" r="12"/>
  <text class="fig-text" x="196.7" y="344.0" xml:space="preserve">e</text>
  <circle class="graph-hot" cx="150.0" cy="420.0" r="12"/>
  <text class="fig-text" x="146.7" y="424.0" xml:space="preserve">f</text>
  <text class="fig-note" x="168.0" y="24.0" xml:space="preserve">input</text>
  <text class="fig-note" x="92.4" y="104.0" xml:space="preserve">a = x²</text>
  <text class="fig-note" x="218.0" y="184.0" xml:space="preserve">b = exp(a)</text>
  <text class="fig-note" x="72.6" y="264.0" xml:space="preserve">c = a + b</text>
  <text class="fig-note" x="9.4" y="344.0" xml:space="preserve">d = sqrt(c)</text>
  <text class="fig-note" x="218.0" y="344.0" xml:space="preserve">e = cos(c)</text>
  <text class="fig-note" x="72.6" y="424.0" xml:space="preserve">f = d + e</text>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 210" role="img" aria-label="The same graph four times, one route from x to f marked in each: through a, c, d; through a, b, c, d; through a, c, e; through a, b, c, e. At x = 1 their products are 0.5186, 1.4097, 1.0905, 2.9643.">
  <style>.paths-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .paths-node { fill: var(--surface); stroke: var(--muted); } .paths-on { fill: none; stroke: var(--accent); stroke-width: 2.5; }</style>
  <defs><marker id="paths-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="paths-on" d="M43.5 27.0 L43.5 41.0"/>
  <path class="fig-line" d="M47.9 57.8 L57.1 74.2"/>
  <path class="paths-on" d="M43.5 59.0 L43.5 105.0"/>
  <path class="fig-line" d="M57.1 89.8 L47.9 106.2"/>
  <path class="paths-on" d="M39.1 121.8 L29.9 138.2"/>
  <path class="fig-line" d="M47.9 121.8 L57.1 138.2"/>
  <path class="paths-on" d="M29.9 153.8 L39.1 170.2"/>
  <path class="fig-line" d="M57.1 153.8 L47.9 170.2"/>
  <circle class="paths-hot" cx="43.5" cy="18.0" r="9"/>
  <text class="fig-text" x="40.2" y="22.0" xml:space="preserve">x</text>
  <circle class="paths-hot" cx="43.5" cy="50.0" r="9"/>
  <text class="fig-text" x="40.2" y="54.0" xml:space="preserve">a</text>
  <circle class="paths-node" cx="61.5" cy="82.0" r="9"/>
  <text class="fig-note" x="58.2" y="86.0" xml:space="preserve">b</text>
  <circle class="paths-hot" cx="43.5" cy="114.0" r="9"/>
  <text class="fig-text" x="40.2" y="118.0" xml:space="preserve">c</text>
  <circle class="paths-hot" cx="25.5" cy="146.0" r="9"/>
  <text class="fig-text" x="22.2" y="150.0" xml:space="preserve">d</text>
  <circle class="paths-node" cx="61.5" cy="146.0" r="9"/>
  <text class="fig-note" x="58.2" y="150.0" xml:space="preserve">e</text>
  <circle class="paths-hot" cx="43.5" cy="178.0" r="9"/>
  <text class="fig-text" x="40.2" y="182.0" xml:space="preserve">f</text>
  <text class="fig-text" x="23.7" y="204.0" xml:space="preserve">0.5186</text>
  <path class="paths-on" d="M114.5 27.0 L114.5 41.0"/>
  <path class="paths-on" d="M118.9 57.8 L128.1 74.2"/>
  <path class="fig-line" d="M114.5 59.0 L114.5 105.0"/>
  <path class="paths-on" d="M128.1 89.8 L118.9 106.2"/>
  <path class="paths-on" d="M110.1 121.8 L100.9 138.2"/>
  <path class="fig-line" d="M118.9 121.8 L128.1 138.2"/>
  <path class="paths-on" d="M100.9 153.8 L110.1 170.2"/>
  <path class="fig-line" d="M128.1 153.8 L118.9 170.2"/>
  <circle class="paths-hot" cx="114.5" cy="18.0" r="9"/>
  <text class="fig-text" x="111.2" y="22.0" xml:space="preserve">x</text>
  <circle class="paths-hot" cx="114.5" cy="50.0" r="9"/>
  <text class="fig-text" x="111.2" y="54.0" xml:space="preserve">a</text>
  <circle class="paths-hot" cx="132.5" cy="82.0" r="9"/>
  <text class="fig-text" x="129.2" y="86.0" xml:space="preserve">b</text>
  <circle class="paths-hot" cx="114.5" cy="114.0" r="9"/>
  <text class="fig-text" x="111.2" y="118.0" xml:space="preserve">c</text>
  <circle class="paths-hot" cx="96.5" cy="146.0" r="9"/>
  <text class="fig-text" x="93.2" y="150.0" xml:space="preserve">d</text>
  <circle class="paths-node" cx="132.5" cy="146.0" r="9"/>
  <text class="fig-note" x="129.2" y="150.0" xml:space="preserve">e</text>
  <circle class="paths-hot" cx="114.5" cy="178.0" r="9"/>
  <text class="fig-text" x="111.2" y="182.0" xml:space="preserve">f</text>
  <text class="fig-text" x="94.7" y="204.0" xml:space="preserve">1.4097</text>
  <path class="paths-on" d="M185.5 27.0 L185.5 41.0"/>
  <path class="fig-line" d="M189.9 57.8 L199.1 74.2"/>
  <path class="paths-on" d="M185.5 59.0 L185.5 105.0"/>
  <path class="fig-line" d="M199.1 89.8 L189.9 106.2"/>
  <path class="fig-line" d="M181.1 121.8 L171.9 138.2"/>
  <path class="paths-on" d="M189.9 121.8 L199.1 138.2"/>
  <path class="fig-line" d="M171.9 153.8 L181.1 170.2"/>
  <path class="paths-on" d="M199.1 153.8 L189.9 170.2"/>
  <circle class="paths-hot" cx="185.5" cy="18.0" r="9"/>
  <text class="fig-text" x="182.2" y="22.0" xml:space="preserve">x</text>
  <circle class="paths-hot" cx="185.5" cy="50.0" r="9"/>
  <text class="fig-text" x="182.2" y="54.0" xml:space="preserve">a</text>
  <circle class="paths-node" cx="203.5" cy="82.0" r="9"/>
  <text class="fig-note" x="200.2" y="86.0" xml:space="preserve">b</text>
  <circle class="paths-hot" cx="185.5" cy="114.0" r="9"/>
  <text class="fig-text" x="182.2" y="118.0" xml:space="preserve">c</text>
  <circle class="paths-node" cx="167.5" cy="146.0" r="9"/>
  <text class="fig-note" x="164.2" y="150.0" xml:space="preserve">d</text>
  <circle class="paths-hot" cx="203.5" cy="146.0" r="9"/>
  <text class="fig-text" x="200.2" y="150.0" xml:space="preserve">e</text>
  <circle class="paths-hot" cx="185.5" cy="178.0" r="9"/>
  <text class="fig-text" x="182.2" y="182.0" xml:space="preserve">f</text>
  <text class="fig-text" x="165.7" y="204.0" xml:space="preserve">1.0905</text>
  <path class="paths-on" d="M256.5 27.0 L256.5 41.0"/>
  <path class="paths-on" d="M260.9 57.8 L270.1 74.2"/>
  <path class="fig-line" d="M256.5 59.0 L256.5 105.0"/>
  <path class="paths-on" d="M270.1 89.8 L260.9 106.2"/>
  <path class="fig-line" d="M252.1 121.8 L242.9 138.2"/>
  <path class="paths-on" d="M260.9 121.8 L270.1 138.2"/>
  <path class="fig-line" d="M242.9 153.8 L252.1 170.2"/>
  <path class="paths-on" d="M270.1 153.8 L260.9 170.2"/>
  <circle class="paths-hot" cx="256.5" cy="18.0" r="9"/>
  <text class="fig-text" x="253.2" y="22.0" xml:space="preserve">x</text>
  <circle class="paths-hot" cx="256.5" cy="50.0" r="9"/>
  <text class="fig-text" x="253.2" y="54.0" xml:space="preserve">a</text>
  <circle class="paths-hot" cx="274.5" cy="82.0" r="9"/>
  <text class="fig-text" x="271.2" y="86.0" xml:space="preserve">b</text>
  <circle class="paths-hot" cx="256.5" cy="114.0" r="9"/>
  <text class="fig-text" x="253.2" y="118.0" xml:space="preserve">c</text>
  <circle class="paths-node" cx="238.5" cy="146.0" r="9"/>
  <text class="fig-note" x="235.2" y="150.0" xml:space="preserve">d</text>
  <circle class="paths-hot" cx="274.5" cy="146.0" r="9"/>
  <text class="fig-text" x="271.2" y="150.0" xml:space="preserve">e</text>
  <circle class="paths-hot" cx="256.5" cy="178.0" r="9"/>
  <text class="fig-text" x="253.2" y="182.0" xml:space="preserve">f</text>
  <text class="fig-text" x="236.7" y="204.0" xml:space="preserve">2.9643</text>
</svg>
```

```html figure=forward
<svg viewBox="0 0 300 332" role="img" aria-label="Forward pass at x = 1, top to bottom. Values: x = 1, a = 1, b = 2.7183, c = 3.7183, d = 1.9283, e = −0.8383, f = 1.0900. Local slopes on the lines: x to a 2, a to b 2.7183, a to c 1, b to c 1, c to d 0.2593, c to e 0.5453, d to f 1, e to f 1.">
  <style>.forward-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .forward-node { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="forward-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M150.0 37.0 L150.0 65.0" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="159.0" y="55.0" xml:space="preserve">2</text>
  <path class="fig-line" d="M161.0 90.2 L201.0 127.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="190.0" y="113.0" xml:space="preserve">2.7183</text>
  <path class="fig-line" d="M150.0 95.0 L150.0 181.0" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="134.4" y="142.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M201.0 148.2 L161.0 185.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="190.0" y="171.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M139.0 206.2 L99.0 243.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="70.4" y="229.0" xml:space="preserve">0.2593</text>
  <path class="fig-line" d="M161.0 206.2 L201.0 243.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="190.0" y="229.0" xml:space="preserve">0.5453</text>
  <path class="fig-line" d="M99.0 264.2 L139.0 301.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="103.4" y="287.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M201.0 264.2 L161.0 301.8" marker-end="url(#forward-tip)"/>
  <text class="fig-note" x="190.0" y="287.0" xml:space="preserve">1</text>
  <circle class="forward-node" cx="150.0" cy="22.0" r="12"/>
  <text class="fig-text" x="146.7" y="26.0" xml:space="preserve">x</text>
  <text class="fig-text" x="168.0" y="26.0" xml:space="preserve">1</text>
  <circle class="forward-node" cx="150.0" cy="80.0" r="12"/>
  <text class="fig-text" x="146.7" y="84.0" xml:space="preserve">a</text>
  <text class="fig-text" x="125.4" y="84.0" xml:space="preserve">1</text>
  <circle class="forward-node" cx="212.0" cy="138.0" r="12"/>
  <text class="fig-text" x="208.7" y="142.0" xml:space="preserve">b</text>
  <text class="fig-text" x="230.0" y="142.0" xml:space="preserve">2.7183</text>
  <circle class="forward-node" cx="150.0" cy="196.0" r="12"/>
  <text class="fig-text" x="146.7" y="200.0" xml:space="preserve">c</text>
  <text class="fig-text" x="92.4" y="200.0" xml:space="preserve">3.7183</text>
  <circle class="forward-node" cx="88.0" cy="254.0" r="12"/>
  <text class="fig-text" x="84.7" y="258.0" xml:space="preserve">d</text>
  <text class="fig-text" x="30.4" y="258.0" xml:space="preserve">1.9283</text>
  <circle class="forward-node" cx="212.0" cy="254.0" r="12"/>
  <text class="fig-text" x="208.7" y="258.0" xml:space="preserve">e</text>
  <text class="fig-text" x="230.0" y="258.0" xml:space="preserve">−0.8383</text>
  <circle class="forward-hot" cx="150.0" cy="312.0" r="12"/>
  <text class="fig-text" x="146.7" y="316.0" xml:space="preserve">f</text>
  <text class="fig-text" x="168.0" y="316.0" xml:space="preserve">1.0900</text>
  <text class="fig-note" x="12.0" y="18.0" xml:space="preserve">value: by a circle</text>
  <text class="fig-note" x="12.0" y="34.0" xml:space="preserve">slope: by a line</text>
</svg>
```

```html figure=backward
<svg viewBox="0 0 300 332" role="img" aria-label="Backward pass at x = 1, bottom to top. Slope of f by each variable: f 1, d 1, e 1, c 0.8045, b 0.8045, a 2.9915, x 5.9831. At c the parts 0.2593 and 0.5453 are added; at a the parts 0.8045 and 2.1870 are added.">
  <style>.backward-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .backward-node { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="backward-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M150.0 65.0 L150.0 37.0" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="159.0" y="55.0" xml:space="preserve">2</text>
  <path class="fig-line" d="M201.0 127.8 L161.0 90.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="190.0" y="113.0" xml:space="preserve">2.7183</text>
  <path class="fig-line" d="M150.0 181.0 L150.0 95.0" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="134.4" y="142.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M161.0 185.8 L201.0 148.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="190.0" y="171.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M99.0 243.8 L139.0 206.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="70.4" y="229.0" xml:space="preserve">0.2593</text>
  <path class="fig-line" d="M201.0 243.8 L161.0 206.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="190.0" y="229.0" xml:space="preserve">0.5453</text>
  <path class="fig-line" d="M139.0 301.8 L99.0 264.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="103.4" y="287.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M161.0 301.8 L201.0 264.2" marker-end="url(#backward-tip)"/>
  <text class="fig-note" x="190.0" y="287.0" xml:space="preserve">1</text>
  <circle class="backward-hot" cx="150.0" cy="22.0" r="12"/>
  <text class="fig-text" x="146.7" y="26.0" xml:space="preserve">x</text>
  <text class="fig-text" x="168.0" y="26.0" xml:space="preserve">5.9831</text>
  <circle class="backward-node" cx="150.0" cy="80.0" r="12"/>
  <text class="fig-text" x="146.7" y="84.0" xml:space="preserve">a</text>
  <text class="fig-text" x="92.4" y="84.0" xml:space="preserve">2.9915</text>
  <circle class="backward-node" cx="212.0" cy="138.0" r="12"/>
  <text class="fig-text" x="208.7" y="142.0" xml:space="preserve">b</text>
  <text class="fig-text" x="230.0" y="142.0" xml:space="preserve">0.8045</text>
  <circle class="backward-node" cx="150.0" cy="196.0" r="12"/>
  <text class="fig-text" x="146.7" y="200.0" xml:space="preserve">c</text>
  <text class="fig-text" x="92.4" y="200.0" xml:space="preserve">0.8045</text>
  <circle class="backward-node" cx="88.0" cy="254.0" r="12"/>
  <text class="fig-text" x="84.7" y="258.0" xml:space="preserve">d</text>
  <text class="fig-text" x="63.4" y="258.0" xml:space="preserve">1</text>
  <circle class="backward-node" cx="212.0" cy="254.0" r="12"/>
  <text class="fig-text" x="208.7" y="258.0" xml:space="preserve">e</text>
  <text class="fig-text" x="230.0" y="258.0" xml:space="preserve">1</text>
  <circle class="backward-node" cx="150.0" cy="312.0" r="12"/>
  <text class="fig-text" x="146.7" y="316.0" xml:space="preserve">f</text>
  <text class="fig-text" x="168.0" y="316.0" xml:space="preserve">1</text>
  <text class="fig-note" x="19.8" y="185.0" xml:space="preserve">0.2593 + 0.5453 =</text>
  <text class="fig-note" x="19.8" y="69.0" xml:space="preserve">0.8045 + 2.1870 =</text>
  <text class="fig-note" x="12.0" y="316.0" xml:space="preserve">start here</text>
  <path class="fig-line" d="M82.0 312.0 L132.0 312.0"/>
</svg>
```

```html figure=family
<svg viewBox="0 0 300 216" role="img" aria-label="A variable x i in the middle. Its parents, above, feed it. Its children x j and x k, below, are fed by it. Marked arrows bring one part of the slope back from each child, and the parts are added at x i.">
  <style>.family-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .family-node { fill: var(--surface); stroke: var(--muted); } .family-tipfill { fill: var(--accent); }</style>
  <defs><marker id="family-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker><marker id="family-tiphot" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="family-tipfill" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M109.5 41.3 L140.5 90.7" marker-end="url(#family-tip)"/>
  <path class="fig-line" d="M190.5 41.3 L159.5 90.7" marker-end="url(#family-tip)"/>
  <path class="fig-line" d="M144.7 123.9 L113.8 173.4" marker-end="url(#family-tip)"/>
  <path class="fig-line fig-focus" d="M105.3 168.1 L136.2 118.6" marker-end="url(#family-tiphot)"/>
  <path class="fig-line" d="M155.3 123.9 L186.2 173.4" marker-end="url(#family-tip)"/>
  <path class="fig-line fig-focus" d="M194.7 168.1 L163.8 118.6" marker-end="url(#family-tiphot)"/>
  <circle class="family-node" cx="100.0" cy="26.0" r="15"/>
  <text class="fig-text" x="100.0" y="30.0" xml:space="preserve"></text>
  <circle class="family-node" cx="200.0" cy="26.0" r="15"/>
  <text class="fig-text" x="200.0" y="30.0" xml:space="preserve"></text>
  <circle class="family-hot" cx="150.0" cy="106.0" r="15"/>
  <text class="fig-text" x="143.4" y="110.0" xml:space="preserve">x<tspan dy="4">i</tspan></text>
  <circle class="family-node" cx="100.0" cy="186.0" r="15"/>
  <text class="fig-text" x="93.4" y="190.0" xml:space="preserve">x<tspan dy="4">j</tspan></text>
  <circle class="family-node" cx="200.0" cy="186.0" r="15"/>
  <text class="fig-text" x="193.4" y="190.0" xml:space="preserve">x<tspan dy="4">k</tspan></text>
  <text class="fig-note" x="12.0" y="30.0" xml:space="preserve">parents</text>
  <text class="fig-note" x="12.0" y="190.0" xml:space="preserve">children</text>
  <text class="fig-text" x="180.0" y="103.0" xml:space="preserve">parts added</text>
  <text class="fig-text" x="180.0" y="117.0" xml:space="preserve">here</text>
</svg>
```
