# Facts for "Computation graphs and automatic differentiation"

Fragments on purpose: facts only, no wording to reuse. Real numbers throughout. Numbers with four decimals are rounded, worked from unrounded values.

## Links (full addresses, use each once or more)
- same function f, repeated part, backpropagation through layers, count of multiplications, why backwards: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/02-why-backpropagation/
- chain rule with several variables, why paths add, tangent plane condition: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/
- chain rule, one variable: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- derivative rules for square, root, cosine, exponential: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- partial derivatives: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- Jacobian: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/
- first computational graph, linear regression: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- one neuron as a computational graph: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/
- a whole network's forward pass as a computational graph: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/
- GradientTape, automatic differentiation in TensorFlow: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- stored results (memoisation), checking a gradient by nudging, speed against nudging: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/

## The problem
- previous post (link): f(x) = \sqrt{x^2 + e^{x^2}} + \cos(x^2 + e^{x^2}) differentiated by naming one repeated part. a person chose the part and the rules
- a program needs: a way to write any formula as small steps, and one rule that works on every step
- the way to write it: a computation graph. the rule: the chain rule at each variable, from the output back
- result: automatic differentiation

## The computation graph. Figure `small`
- computation graph: a calculation drawn as variables joined by small operations. other names for it: computational graph (Deep Neural Networks posts, links), computational table
- circles: variables. boxes: elementary functions (sine, exponential, square root, square, cosine) and elementary operations (addition, multiplication)
- elementary here: one simple step whose derivative is known
- arrows: a value goes into a box, the box's result comes out. no loops: a value never depends on itself
- z = x + y: x and y into one + box, z out
- z = x + \sin x + e^y: x through sin, y through exp, and x also straight into the + box. three arrows enter +. one variable can feed two places
- question for the reader, before the figure: how many arrows leave x in the second graph? -> two
- `small`: both graphs, the second use of x marked
- reading dependencies: from z back to x two routes, one through sin, one straight; from z back to y one route through exp
- so \frac{\partial z}{\partial x} = \cos x + 1, \frac{\partial z}{\partial y} = e^y
- at x = 1, y = 0: z = 1 + 0.8415 + 1 = 2.8415, slopes 1.5403 and 1 (x in radians)

## The worked function as a graph. Figure `graph`
- f(x) = \sqrt{x^2 + e^{x^2}} + \cos(x^2 + e^{x^2}). one input x
- intermediate variables, one small step each:

| variable | step | in terms of x |
| --- | --- | --- |
| a | x^2 | x^2 |
| b | \exp(a) | e^{x^2} |
| c | a + b | x^2 + e^{x^2} |
| d | \sqrt{c} | \sqrt{x^2 + e^{x^2}} |
| e | \cos c | \cos(x^2 + e^{x^2}) |
| f | d + e | f(x) |

- letter clash: e alone = the variable \cos c. exponential of a written \exp(a), the same as the number 2.7183\ldots to the power a. e with a power, as in e^{x^2}, = the exponential
- `graph`: the six boxes and seven circles, x at the top, f at the bottom
- a feeds two boxes: exp and +. c feeds two boxes: sqrt and cos

## The routes from f back to x. Figure `paths`
- f depends on d and e; d and e both on c; c on a and b; b on a; a on x
- question for the reader: how many routes from f back to x? -> four:
  - f, d, c, a, x
  - f, d, c, b, a, x
  - f, e, c, a, x
  - f, e, c, b, a, x
- along a route: multiply the slopes. over the routes: add the products (link: why paths add)
- `paths`: the graph four times, one route marked in each; under each, its product at x = 1: 0.5186, 1.4097, 1.0905, 2.9643. sum 5.9831
- written with the part from c down to x kept in one bracket:
  \frac{df}{dx} = \left(\frac{\partial f}{\partial d}\frac{\partial d}{\partial c} + \frac{\partial f}{\partial e}\frac{\partial e}{\partial c}\right)\left[\frac{\partial c}{\partial a}\frac{\partial a}{\partial x} + \frac{\partial c}{\partial b}\frac{\partial b}{\partial a}\frac{\partial a}{\partial x}\right]. long: split over lines
- first bracket: slope of f by c. second bracket: slope of c by x. same second bracket for the routes through d and through e: worked out once, used for both

## Local slopes, and the derivative as a formula
- local slope: slope of one step's result by one of its own inputs, the rest of the graph ignored. known rules only (link: derivative rules)

| step | local slope |
| --- | --- |
| f = d + e | \frac{\partial f}{\partial d} = 1, \frac{\partial f}{\partial e} = 1 |
| d = \sqrt{c} | \frac{\partial d}{\partial c} = \frac{1}{2\sqrt{c}}, needs c > 0 |
| e = \cos c | \frac{\partial e}{\partial c} = -\sin c |
| c = a + b | \frac{\partial c}{\partial a} = 1, \frac{\partial c}{\partial b} = 1 |
| b = \exp(a) | \frac{\partial b}{\partial a} = \exp(a) |
| a = x^2 | \frac{\partial a}{\partial x} = 2x |

- c = x^2 + e^{x^2} is at least 1 for every real x: the root's slope always exists here
- \frac{\partial c}{\partial a} = 1 with b held fixed: only the direct arrow from a to c. the effect of a through b is the other route
- put in: \frac{df}{dx} = \left(\frac{1}{2\sqrt{c}} - \sin c\right)\left[2x + \exp(a) \cdot 2x\right]
- take out 2x, write a and c in x: \frac{df}{dx} = 2x(e^{x^2} + 1)\left[\frac{1}{2\sqrt{x^2 + e^{x^2}}} - \sin(x^2 + e^{x^2})\right]. split over lines
- same as the direct derivative (link: previous post). longer by hand; every step mechanical, nothing to spot

## The same at a number: forward pass. Figure `forward`
- a program works with values, not formulas. choose x = 1
- forward pass: values from x to f, each from the ones before
- a = 1, b = 2.7183, c = 3.7183, d = 1.9283, e = -0.8383, f = 1.0900
- local slopes at these values: \frac{\partial a}{\partial x} = 2, \frac{\partial b}{\partial a} = 2.7183, \frac{\partial d}{\partial c} = 0.2593, \frac{\partial e}{\partial c} = -\sin(3.7183) = 0.5453, the four slopes of additions = 1
- -\sin(3.7183) positive: 3.7183 radians lies between \pi and 2\pi, sine negative there
- local slope of exp = the value b itself: already stored
- `forward`: value beside each circle, local slope beside each line

## Backward pass. Figure `backward`
- backward pass: slope of f by each variable, from f to x
- start: \frac{\partial f}{\partial f} = 1
- \frac{\partial f}{\partial d} = 1 \cdot 1 = 1, \frac{\partial f}{\partial e} = 1 \cdot 1 = 1
- c feeds d and e, two parts added: \frac{\partial f}{\partial c} = 1 \cdot 0.2593 + 1 \cdot 0.5453 = 0.8045 (the rounded parts add to 0.8046; unrounded sum 0.80455)
- \frac{\partial f}{\partial b} = 0.8045 \cdot 1 = 0.8045
- question for the reader: a feeds c and b. its slope? -> \frac{\partial f}{\partial a} = 0.8045 \cdot 1 + 0.8045 \cdot 2.7183 = 0.8045 + 2.1870 = 2.9915
- \frac{df}{dx} = 2.9915 \cdot 2 = 5.9831
- `backward`: same graph, arrows turned round, slope of f beside each circle, sums shown at c and at a
- check, formula at x = 1: 2 \cdot 3.7183 \cdot 0.8045 = 5.9831
- check by nudging: f at 1.000001 and at 0.999999, difference divided by 0.000002: 5.9831
- order matters: a waits for both c and b. b before a. a variable's slope is finished only when every variable it feeds is finished
- reuse: \frac{\partial f}{\partial c} found once, serves all four routes
- count for this graph: four routes multiplied out one by one: 14 multiplications, 3 additions. backward pass: one multiplication for each of the 8 lines, 2 additions
- deeper: split-and-join pieces like c to d, e to f, ten in a row: 2^{10} = 1024 routes, only 40 lines. backward pass follows lines, never lists routes

## The general rule. Figure `family`
- variables numbered: inputs x_1, \ldots, x_d; intermediate x_{d+1}, \ldots, x_{D-1}; output x_D. d = number of inputs, D = number of all variables (this d: not the variable d = \sqrt{c})
- numbering: every variable comes after the ones it is computed from
- parents of x_i, \mathrm{Pa}(x_i): the variables that go straight into the step giving x_i. children of x_i: the variables computed straight from x_i
- z = x + y: parents of z: x and y. worked graph: c is the parent of d and of e; parents of c: a and b; children of a: b and c
- forward, for i = d + 1, \ldots, D: x_i = g_i(x_{\mathrm{Pa}(x_i)}). g_i: elementary function of that step, also called a forward propagation function. x_{\mathrm{Pa}(x_i)}: the values of the parents
- g_i can differ from step to step: sum, product, sine, activation, anything with a known derivative
- f = x_D, so \frac{\partial f}{\partial x_D} = 1
- backward, for i = D - 1 down to 1: \frac{\partial f}{\partial x_i} = \sum_{x_j : x_i \in \mathrm{Pa}(x_j)} \frac{\partial f}{\partial x_j}\frac{\partial g_j}{\partial x_i}
- the sum: over the children x_j of x_i. slope at the child times local slope of the child's step, one part for each child
- `family`: x_i, two parents, two children, one part coming back from each child
- worked graph, x_i = c: children d, e: \frac{\partial f}{\partial c} = \frac{\partial f}{\partial d}\frac{\partial d}{\partial c} + \frac{\partial f}{\partial e}\frac{\partial e}{\partial c}
- one child: no sum left, the plain chain rule. no child and not the output: slope 0, f does not depend on it
- one backward pass gives the slope by every input and every intermediate variable
- conditions: no loops in the graph; one output number f; each g_j has continuous partial derivatives near the values it receives (enough for the paths to add, link)
- a step with no derivative at one point, such as ReLU at exactly 0: programs pick a value there, usually 0
- a network as such a graph (link: previous post): x = input, layer outputs f_1, f_2, \ldots = intermediate variables. network output f_K = output variable if the graph stops there
- in training the graph goes on to the loss L: output = L, one number. weights and biases also inputs of the graph, L needs a slope by each
- backward rule on that graph = backpropagation. what goes back: slope of the loss, which starts from the error between prediction and label
- deeper: variables that are vectors: same rule, local slopes are Jacobians (link), slope of f a row on the left

## Why "automatic"
- automatic: a program applies the chain rule step by step. a person gives only the calculation; nobody derives the slope
- needs from a person once: a local slope rule for each elementary function
- deep learning libraries do this: TensorFlow's GradientTape records the steps, then goes back through the record (link)
- separate matter, why it is cheap: each value and each slope stored once and used again (memoisation, link). cost: memory for stored values
- three ways to get a slope:

| way | gives | weak point |
| --- | --- | --- |
| rules on the formula | a formula | formula can grow very long |
| nudging the input | an approximate number | one or two extra runs of f for every input |
| automatic differentiation | a number at the chosen x | stored values take memory |

- automatic differentiation: exact chain rule, no nudge size; only the computer's rounding error
- number at one x. another x: forward and backward again
- two directions: reverse mode = from the output back, the one used here. forward mode = slopes carried along from the input
- reverse mode suits one output and many inputs, as in training. forward mode suits few inputs and many outputs. reason: link, previous post

## A small program that does it
- Python, standard library only. two blocks, second continues the first
- each Var keeps: its value, its parents with the local slopes, its slope of f (grad)
- tape: list of all variables in the order they were made. parents always before children
- backward: walks the tape from the end, adds one part to each parent. += is the sum over children
- first block:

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

- second block:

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

- prints 1.09 and 5.9831: same as by hand
- never told the derivative of f, only of square, exp, sqrt, cos and add
- new function: only the lines that build f change, if its steps are among these; a new kind of step needs one more small function
- each new calculation: empty the tape first (tape.clear()) and build new variables. a second backward on the same variables adds to the old grads

## Symbols
- a, b, c, d, e: intermediate variables of the worked function. f: output. \exp(a): exponential of a. x_1, \ldots, x_d: inputs. x_D: output, D variables in all. g_i: elementary function giving x_i. \mathrm{Pa}(x_i): parents of x_i. \frac{\partial f}{\partial x_i}: slope of f by x_i. \frac{\partial g_j}{\partial x_i}: local slope

## To remember
- graph: circles for variables, boxes for small steps
- forward pass: values, stored. backward pass: slopes of f, starting from 1
- at each variable: slope at the child times local slope, added over the children
- a variable's slope is ready only after all its children
- automatic = a program applies the chain rule. cheap = every slope stored and used again
- reverse mode: one output, many inputs

## Test yourself (answers in the closed aside)
1. z = xy + x^2, with p = xy, q = x^2, z = p + q. find z and both slopes at x = 3, y = 2 by a forward and a backward pass -> p = 6, q = 9, z = 15. slopes by p and q: 1 and 1. x feeds p and q: 1 \cdot y + 1 \cdot 2x = 2 + 6 = 8. y feeds p: 1 \cdot x = 3
2. h(x) = (x^2 + 3x)^2 + \sqrt{x^2 + 3x}, with u = x^2, v = 3x, w = u + v, p = w^2, q = \sqrt{w}, h = p + q. how many routes from h to x? find \frac{dh}{dx} at x = 1 -> four. u = 1, v = 3, w = 4, p = 16, q = 2, h = 18. \frac{\partial h}{\partial w} = 2 \cdot 4 + \frac{1}{2 \cdot 2} = 8.25. by u and by v: 8.25 each. \frac{dh}{dx} = 8.25 \cdot 2 + 8.25 \cdot 3 = 41.25
3. worked function at x = 0: forward and backward pass -> a = 0, b = 1, c = 1, d = 1, e = 0.5403, f = 1.5403. slope by c: 0.5 - 0.8415 = -0.3415. by b: -0.3415. by a: -0.3415 - 0.3415 = -0.6829 (from unrounded values). by x: -0.6829 \cdot 0 = 0
4. in the worked graph: parents of f, children of c, and why the slope at a cannot be found before the slope at b -> d and e; d and e; a feeds b, so part of the slope at a is slope at b times \exp(a)
5. s = x \cdot x made by one multiply step, x going in twice. slope at x = 3 by the backward rule -> each use gives one part: 3 + 3 = 6, same as 2x
6. which direction fits: a loss with a million weights; one input time t and a thousand outputs -> reverse mode; forward mode
7. from memory: draw the worked graph with its values at x = 1, then the slopes of f going back -> values 1, 1, 2.7183, 3.7183, 1.9283, -0.8383, 1.0900 for x, a, b, c, d, e, f; slopes 5.9831, 2.9915, 0.8045, 0.8045, 1, 1, 1 in the same order
