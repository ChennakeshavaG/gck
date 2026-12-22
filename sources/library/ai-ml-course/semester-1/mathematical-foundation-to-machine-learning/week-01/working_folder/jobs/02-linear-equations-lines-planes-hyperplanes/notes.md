# Facts for "Linear equations: lines, planes and hyperplanes"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- linear algebra, a data set as a matrix, the post before this one: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/
- fitting a straight line to data, h(x) = theta_0 + theta_1 x: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- feature, a column of the data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- classes, decision boundary: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- weights, bias, weighted sum: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- several equations together, how planes meet: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
- a system written as one matrix equation: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- activation function in full, a later post: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/

## What problem this solves
- linear algebra: maths of linear equations and of the tables of numbers built from them (link: post before)
- linear equations inside machine learning: linear regression fits a straight line (link); linear classifier splits two classes with a line or flat plane; each neuron starts with a weighted sum
- to settle before solving many equations together: which equations are linear, what shape each one draws

## Linear or not. Figure `powers`
- unknowns: letters whose values are not known yet, here $x$, $y$, $z$. fixed numbers: $a$, $b$, $c$, $d$, such as 3 or $-\tfrac12$
- linear or not: decided only by what is done to the unknowns
- linear: $ax + by = c$; $ax + by + cz = d$
- not linear: $y^2 = 4ax$ ($y$ squared); $ax + by + cxy = d$ ($x$ times $y$)
- test: power of each term that holds an unknown, after the equation is simplified. one unknown: its exponent, $y^2$ has power 2. unknowns multiplied: powers add, $xy$ has $1 + 1 = 2$
- constant term: holds no unknown, not tested
- nonlinear: some term with an unknown has a power other than 1. one such term is enough
- $y^2 = 4ax$, $x^2 = 4ay$ with $a \neq 0$: parabolas, curves and not straight lines. in each, one unknown has power 2, the other power 1
- `powers`: five equations, power of each unknown term under it, the power 2 terms boxed. $ax + by = c$: 1, 1, linear. $y^2 = 4ax$: 2, 1, not. $x^2 = 4ay$: 2, 1, not. $ax + by + cxy = d$: 1, 1, 2, not. $ax + by + cz = d$: 1, 1, 1, linear
- general form, unknowns $x_1, x_2, \dots, x_n$ (said "x one, x two, up to x n"; small number only a label): $a_1x_1 + a_2x_2 + \dots + a_nx_n = d$
- linear equation = can be rearranged into this form. $a_1, \dots, a_n$: fixed numbers, the coefficients. $d$: fixed number, the right side
- condition 1: every unknown at power 1. fails: $x^2$; $\sqrt{x}$, power $\tfrac12$; $\tfrac1x$, power $-1$
- condition 2: terms joined only by plus or minus. no unknown multiplies or divides another
- an unknown inside another function, such as $\sin x$: not linear either
- no limit on the fixed numbers: $\sqrt{2}\,x + \pi y = 1$ linear. in $y^2 = 4ax$ the trouble is $y^2$, not the fixed number $4a$
- $d$ any number: line or plane need not pass through the point where all unknowns are 0. it does exactly when $d = 0$
- rearranging allowed: $y = 3x + 2$ linear, same as $-3x + y = 2$
- question for the reader, sort six: (a) $3x - 7y = 2$; (b) $x_1x_2 + x_3 = 4$; (c) $\sqrt{2}\,x + \pi y = 1$; (d) $y = 5x^2$; (e) $\tfrac{x}{4} + y = 1$; (f) $\tfrac{4}{x} + y = 1$
- answers, in a closed answers aside: linear (a), (c), (e); in (e) $\tfrac{x}{4} = \tfrac14 x$, a fixed number times $x$. not linear (b), $x_1$ times $x_2$; (d), $x$ at power 2; (f), $\tfrac4x = 4x^{-1}$, power $-1$

## Two unknowns: a line. Figure `line`
- $ax + by = c$, $a$ and $b$ not both 0: a straight line. the line = every point $(x, y)$ that makes the equation true
- question before the figure: which of $(0, 2)$, $(2, 1)$, $(4, 2)$ lie on $x + 2y = 4$?
- $(0, 2)$: $0 + 4 = 4$, on. $(2, 1)$: $2 + 2 = 4$, on. $(4, 0)$: $4 + 0 = 4$, on. $(4, 2)$: $4 + 4 = 8$, off
- `line`: the line on x and y axes, three points on it and $(4, 2)$ off it, the four sums beside
- $\mathbb{R}$, said "R": the real numbers, every number on the number line: $-3$, $0$, $\tfrac12$, $\sqrt2$
- $\mathbb{R}^2$, said "R two": every pair $(x, y)$ of real numbers, the flat page with an x axis and a y axis. two-dimensional: two numbers fix a point
- change $c$: line moves, no turn. change $a$ or $b$ while the other is not 0: line turns. (other one 0: line does not turn, e.g. $by = c$ stays horizontal for every $b \neq 0$)
- $a = b = 0$: no line; $0 = c$ is true everywhere or nowhere

## Three unknowns: a plane. Figures `room`, `tilt`, `edge`
- three directions $x$, $y$, $z$. corner of a room: two run along the floor where it meets the walls, the third runs up the corner
- $\mathbb{R}^3$, said "R three": all triples of real numbers, three-dimensional space. a point of the room = three numbers, distances along the three directions
- `room`: floor $z = 0$, back wall $x = 0$, side wall $y = 0$. each a plane with its own linear equation. every floor point has height 0
- floor and walls: flat surfaces inside the space; not the space itself
- $ax + by + cz = d$, coefficients not all 0: a flat plane in $\mathbb{R}^3$, not the whole space
- planes can tilt: $x + 2y + 2z = 4$
- quick sketch: where the plane meets each axis. reason: on an axis the other two unknowns are 0, one easy equation left
  - $y = z = 0$: $x = 4$, point $(4, 0, 0)$
  - $x = z = 0$: $2y = 4$, $y = 2$, point $(0, 2, 0)$
  - $x = y = 0$: $2z = 4$, $z = 2$, point $(0, 0, 2)$
- gives three separate points only when all three coefficients and $d$ are not 0. a coefficient 0 and $d \neq 0$: plane never meets that axis. $d = 0$: plane passes through $(0, 0, 0)$, need other points
- `tilt`: that plane as a triangle through the three points. triangle = part where no unknown is negative; plane goes on past its edges
- razor blade: flat; seen edge on, looks like a straight line; still a plane
- `edge`: one plane at an angle, turned further, edge on
- two planes that are not parallel: meet along a straight line. a third plane can cut that line at one point. such meetings = solutions of systems in three unknowns (link: systems)

## Four or more unknowns: a hyperplane. Figure `kinds`
- $ax + by + cz + dw = e$: a point needs four numbers, lives in $\mathbb{R}^4$, four dimensions. here $d$ is a coefficient, $e$ the right side
- two and three dimensions can be pictured, four cannot. shape still flat. name: hyperplane
- $\mathbb{R}^n$, said "R n": all lists of $n$ real numbers $(x_1, x_2, \dots, x_n)$. in Java, a point of $\mathbb{R}^n$ ~ a `double[n]`
- hyperplane in $\mathbb{R}^n$: all points satisfying one linear equation $a_1x_1 + \dots + a_nx_n = d$, coefficients not all 0
- true for every $n$, so usable where nothing can be drawn:
  - flat: two points satisfy the equation -> every point on the straight line through them does too
  - one equation takes away one dimension. line in $\mathbb{R}^2$: 1. plane in $\mathbb{R}^3$: 2. hyperplane in $\mathbb{R}^n$: $n - 1$
- one word for all: in $\mathbb{R}^2$ a hyperplane is a line, in $\mathbb{R}^3$ a plane
- why machine learning uses the word: data usually has many more than three columns
- `kinds`: three rows, 2 unknowns a line in $\mathbb{R}^2$, 3 a plane in $\mathbb{R}^3$, 4 or more a hyperplane (example in $\mathbb{R}^4$), no picture

## Use 1: a line that splits two classes. Figure `split`, demo `boundary`
- classifier: sorts points into classes. each point here: two features $x_1$, $x_2$ (columns of the data, link), one of two classes, triangle or square
- linear classifier: one straight line between them, the decision boundary (link)
- computes $w_1x_1 + w_2x_2 + b$. sign gives the class: above 0 square, below 0 triangle
- $w_1$, $w_2$: weights, what the features are multiplied by. $b$: bias, the number added (link)
- figure's numbers: $w_1 = 1$, $w_2 = 1$, $b = -7$. $(6, 4)$: $6 + 4 - 7 = 3$, square. $(1, 1)$: $1 + 1 - 7 = -5$, triangle
- `split`: six triangles, six squares, line $x_1 + x_2 - 7 = 0$ between them; every triangle below 0, every square above 0; values $-5$ and 3 written beside those two points
- boundary: value exactly 0, $w_1x_1 + w_2x_2 + b = 0$. a linear equation, so a line (weights not all 0)
- three features: a plane. $n$ features: hyperplane in $\mathbb{R}^n$, $w_1x_1 + w_2x_2 + \dots + w_nx_n + b = 0$
- same as the general form with $a_i = w_i$ and $d = -b$
- training a linear classifier = choosing weights and bias = turning and shifting the hyperplane so that the classes fall on their own sides, as far as possible. a perfect split exists only when some hyperplane separates the classes
- same line when $w_1$, $w_2$, $b$ are all multiplied by the same positive number; the sides keep their signs too. (negative number: same line, signs swapped)
- demo `boundary`: same twelve points. line $w_1x_1 + w_2x_2 + b = 0$
  - turn slider: direction, sets $w_1$, $w_2$. shift slider: moves without turning, sets $b$
  - keeps $w_1^2 + w_2^2 = 1$. so at turn 45, shift 5 the readout is $0.71x_1 + 0.71x_2 - 5 = 0$ (weights rounded), close to the figure's line, which would have shift about 4.95
  - ring round a point on the wrong side. bars under each slider: number of wrong points at every setting of that slider, other slider held; a dot: none wrong
  - start: turn 90, shift 3, flat line, 3 of 12 wrong
  - to try: find a turn and a shift with no point wrong. more than one setting works; at turn 90 no shift does

## Use 2: a layer of neurons. Figures `layer`, `match`
- network: built from layers of neurons. neuron: input times weight, plus bias. output $\hat{y}$, said "y hat"; hat = a value the model computes
- `layer`: one input $x$, three neurons, own weight and bias each: $\hat{y}_1 = W_1x + b_1$, $\hat{y}_2 = W_2x + b_2$, $\hat{y}_3 = W_3x + b_3$
- $W_1$, $b_1$: weight and bias of neuron 1. one input: $W_1$ one number. inputs $x_1, \dots, x_n$: $W_1$ a row of weights, $W_1x$ means $w_{11}x_1 + \dots + w_{1n}x_n$ ($w_{12}$: neuron 1, input 2)
- weights and biases fixed here; unknowns are $x$ and $\hat{y}_1$
- rewriting into the shape $ax + by + c = 0$: subtract $\hat{y}_1$ from both sides, $W_1x - \hat{y}_1 + b_1 = 0$. match: $a = W_1$, $b = -1$, $c = b_1$, with $\hat{y}_1$ in the place of $y$
- here $c$ sits on the left side, so it is minus the right side of the general form
- `match`: these three steps, term by term
- two meanings of $b$: in $ax + by + c = 0$ the number before $y$, here $-1$; the bias $b_1$ takes the place of $c$
- every term with an unknown at power 1, terms added: linear. one input, $x$ across and $\hat{y}_1$ up: a straight line. $n$ inputs: linear equation in $n + 1$ unknowns, hyperplane in $\mathbb{R}^{n+1}$
- question for the reader: same for neuron 2, $\hat{y}_2 = W_2x + b_2$. answer, in a closed answers aside: subtract $\hat{y}_2$: $W_2x - \hat{y}_2 + b_2 = 0$; $a = W_2$, $b = -1$, $c = b_2$
- three equations, all true at once: a system of linear equations (link: systems). written as one matrix equation (link: matrices)
- linear only up to here. next, in most networks: activation function, a fixed nonlinear function applied to each neuron's weighted sum $s$ (bias included). example $\max(0, s)$: negative $s$ becomes 0, other $s$ unchanged (link: activation)
- no activation anywhere: a stack of layers collapses to one weighted sum of the inputs plus a number; network could only draw flat boundaries
- with activations between layers: boundaries can bend. $\max(0, s)$ gives straight pieces joined at corners; smooth activations give smooth curves

## Symbols
| symbol | said | meaning |
| --- | --- | --- |
| $\mathbb{R}$ | "R" | real numbers |
| $\mathbb{R}^2$, $\mathbb{R}^3$ | "R two", "R three" | all pairs, all triples |
| $\mathbb{R}^n$ | "R n" | all lists of $n$ real numbers |
| $x_1, \dots, x_n$ | "x one" to "x n" | unknowns; features in a classifier |
| $a_1, \dots, a_n$, $d$ | "a one", "d" | coefficients, right side |
| $w_1, \dots, w_n$, $b$ | "w one", "b" | weights, bias of a classifier |
| $\hat{y}_1$ | "y hat one" | output of neuron 1 |
| $W_1$, $b_1$ | "W one", "b one" | weight, bias of neuron 1 |
| $s$ | "s" | weighted sum of a neuron, bias included |

## To remember
- linear: every term with an unknown at power 1, terms only added or subtracted; fixed numbers and right side anything. $xy$ has power 2
- one linear equation, coefficients not all 0: line in $\mathbb{R}^2$, plane in $\mathbb{R}^3$, hyperplane in $\mathbb{R}^n$. flat, one dimension fewer than the space
- plane seen edge on looks like a line, still a plane
- linear classifier: boundary $w_1x_1 + \dots + w_nx_n + b = 0$, sign of the left side gives the class
- neuron $\hat{y}_1 = W_1x + b_1$ linear; layer = system of such equations; the activation makes a network nonlinear

## Test yourself
1. where does $x + 2y + 4z = 8$ meet each axis? sketch it -> $x = 8$; $2y = 8$, $y = 4$; $4z = 8$, $z = 2$. triangle through $(8, 0, 0)$, $(0, 4, 0)$, $(0, 0, 2)$
2. boundary $x_1 + x_2 - 7 = 0$, squares above 0. class of $(3, 5)$ and $(2, 2)$? what about $(3.5, 3.5)$? -> $3 + 5 - 7 = 1$, square; $2 + 2 - 7 = -3$, triangle; exactly 0, on the boundary, a rule for ties is needed
3. find the error: "A plane in three dimensions is a straight line, because seen from the side it looks like a line." -> only looks like one edge on, as a razor blade does; still a flat surface
4. a linear equation in five unknowns satisfied by $(1, 1, 1, 1, 1)$. shape, space, dimensions? -> one answer: $x_1 + x_2 + x_3 + x_4 + x_5 = 5$. hyperplane in $\mathbb{R}^5$, $5 - 1 = 4$ dimensions
5. neuron with four inputs $x_1, \dots, x_4$: equation, then the form $a_1x_1 + \dots = d$. how many unknowns, what shape? -> $\hat{y} = w_1x_1 + w_2x_2 + w_3x_3 + w_4x_4 + b$; $w_1x_1 + w_2x_2 + w_3x_3 + w_4x_4 - \hat{y} = -b$ (both long: own lines, split). five unknowns, $x_1$ to $x_4$ and $\hat{y}$; hyperplane in $\mathbb{R}^5$
6. simple linear regression predicts $h(x) = \theta_0 + \theta_1x$ (link: linear regression). is $h = \theta_0 + \theta_1x$ linear in $x$ and $h$? write as $ax + by = c$, $h$ in the place of $y$ -> yes: $x$, $h$ at power 1, only added; $\theta_0$, $\theta_1$ fixed numbers once trained. $-\theta_1x + h = \theta_0$: $a = -\theta_1$, $b = 1$, $c = \theta_0$, a straight line
