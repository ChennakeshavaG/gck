# Facts for "The chain rule with several variables, as a row times a column"

Fragments on purpose: facts only, no wording to reuse. Real inputs, real values, throughout. Angles in radians. Decimals rounded unless marked exact.

## Links (full addresses, use each once or more)
- chain rule with one variable, inner and outer function, composition f \circ g: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- partial derivative, gradient as a row, tangent plane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- product rule, sum rule, chord slope, table of derivatives: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- matrices, row times column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- matrix products do not commute, an earlier case: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/
- dot product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- addition rule of probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- computational graph, a calculation drawn as linked values: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- backpropagation, slopes added when a value reaches the loss along several paths: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/

## The problem
- chain rule so far (link): one inner function, x -> g -> f, two slopes multiplied
- now: f has two inputs, x_1 and x_2, and both of them change with t. t reaches f by two routes
- example: rectangle, width x_1, height x_2, both growing with time t. how fast does the area grow?
- where it matters: in a neural network a value often feeds several neurons, so it reaches the error along several paths. backpropagation needs the rule of this post (link)

## The rectangle. Figure `strips`
- area f(x_1, x_2) = x_1 x_2. width x_1 = 3 + 2t, height x_2 = 2 + t. at t = 0: 3 by 2, area 6
- width grows 2 per unit of time, height 1 per unit of time: \frac{dx_1}{dt} = 2, \frac{dx_2}{dt} = 1
- \frac{\partial f}{\partial x_1} = x_2 = 2: one unit more width adds area 2. \frac{\partial f}{\partial x_2} = x_1 = 3: one unit more height adds area 3
- question for the reader before the figure: how fast does the area grow at t = 0?
- `strips`: step \Delta t = 0.5. width +1, height +0.5. new area = side strip 2 (from the width), top strip 1.5 (from the height), corner 0.5 (from both together). drawn to scale. new area 4 x 2.5 = 10 = 6 + 2 + 1.5 + 0.5
- \Delta t = small step in t. area gained divided by \Delta t:

| \Delta t | area gained | gained / \Delta t |
| --- | --- | --- |
| 0.5 | 4 | 8 |
| 0.1 | 0.72 | 7.2 |
| 0.01 | 0.0702 | 7.02 |

- table values exact. limit 7
- side strip per unit of time: 2 x 2 = 4. top strip per unit of time: 3 x 1 = 3. 4 + 3 = 7
- corner: 2\Delta t \cdot \Delta t = 2(\Delta t)^2. divided by \Delta t: 2\Delta t, goes to 0. so only the two strips count in the limit
- each route = a product of two slopes, as in the one-variable chain rule. two routes = two products, added

## The rule. Figure `paths`
- \frac{df}{dt} = \frac{\partial f}{\partial x_1}\frac{dx_1}{dt} + \frac{\partial f}{\partial x_2}\frac{dx_2}{dt}
- conditions: x_1 and x_2 have derivatives at t; f has a tangent plane (link) at the point (x_1(t), x_2(t)). enough for the tangent plane: partial derivatives of f exist near the point and are continuous there. true for every example in this post
- partial derivatives of f are taken at the point (x_1(t), x_2(t)), so the final answer is written in t
- path diagram: f at the top, the variables f depends on below it, t at the bottom. a line = "depends on"
- question for the reader before the figure: how many paths lead from f to t? -> two, through x_1 and through x_2
- along one path: multiply the slopes. over all paths: add the products
- `paths`: solid line = path through x_1, dashed line = path through x_2, the slope beside each line, the two products underneath with a plus
- a path diagram is a small computational graph (link)
- why \partial in one place and d in the other: f has two inputs, so its derivative in x_1 is partial, \partial. x_1 depends on t alone, so \frac{dx_1}{dt}, ordinary d. after x_1(t) and x_2(t) go in, f depends on t alone, so \frac{df}{dt}, also d
- n inputs x_1, ..., x_n, all depending on t: n paths, n products, \frac{df}{dt} = \sum_{i=1}^{n} \frac{\partial f}{\partial x_i}\frac{dx_i}{dt}. same conditions
- one input only: one path, the ordinary chain rule

### Why the paths add
- small step \Delta t moves x_1 by \Delta x_1 and x_2 by \Delta x_2
- tangent plane (link): \Delta f \approx \frac{\partial f}{\partial x_1}\Delta x_1 + \frac{\partial f}{\partial x_2}\Delta x_2. two moves, two rises, added
- divide by \Delta t: \frac{\Delta f}{\Delta t} \approx \frac{\partial f}{\partial x_1}\frac{\Delta x_1}{\Delta t} + \frac{\partial f}{\partial x_2}\frac{\Delta x_2}{\Delta t}
- \Delta t -> 0: the ratios become derivatives, and what the tangent plane misses, divided by \Delta t, goes to 0 (the corner of the rectangle)
- memory aid, one sentence only: "this path or that path" becomes a plus, as P(A \cup B) = P(A) + P(B) in probability. holds there only for mutually exclusive events (events that cannot both happen); in general P(A \cap B) is subtracted (link). an aid, not the reason
- deeper: the tangent plane is needed. f = \frac{x_1 x_2^2}{x_1^2 + x_2^2}, f(0, 0) = 0. f is 0 on both axes, so both partial derivatives at (0, 0) are 0. along x_1 = t, x_2 = t: f = \frac{t^3}{2t^2} = \frac{t}{2}, slope \frac12. formula at t = 0: 0 \cdot 1 + 0 \cdot 1 = 0, wrong. no tangent plane there

## The same sum as a row times a column. Figure `row`
- \frac{df}{dt} = \begin{bmatrix} \frac{\partial f}{\partial x_1} & \frac{\partial f}{\partial x_2} \end{bmatrix} \begin{bmatrix} \frac{dx_1}{dt} \\ \frac{dx_2}{dt} \end{bmatrix}
- first factor: gradient of f, a row, 1 \times 2 (link). second: column of the derivatives of x_1, x_2, 2 \times 1
- row times column (link): first times first plus second times second = the sum of the rule. also the dot product of the two (link)
- shapes: (1 \times 2)(2 \times 1) = 1 \times 1, one number. inner sizes match, 2 and 2; outer sizes give the result
- `row`: the two factors and the result as boxes, shape under each
- rectangle at t = 0: \begin{bmatrix} 2 & 3 \end{bmatrix} \begin{bmatrix} 2 \\ 1 \end{bmatrix} = 4 + 3 = 7
- this is why the gradient is written as a row in this course
- order matters: matrix products do not commute in general (link). column first, (2 \times 1)(1 \times 2), gives a 2 \times 2 matrix, not \frac{df}{dt}. gradient of f stays on the left
- numbers commute, so in the one-variable chain rule the order of the two slopes made no difference
- n inputs: (1 \times n)(n \times 1), still one number

## The rules for partial derivatives
- same rules as for one variable (link), with \partial for d and the other inputs held constant. f and g below: any two functions with a partial derivative in x at the point
- product: \frac{\partial}{\partial x}(f g) = \frac{\partial f}{\partial x} g + f \frac{\partial g}{\partial x}
- sum: \frac{\partial}{\partial x}(f + g) = \frac{\partial f}{\partial x} + \frac{\partial g}{\partial x}. difference: minus in place of plus
- chain, one inner function f(x, y), g a function of one variable with a derivative at f(x, y): \frac{\partial}{\partial x} g(f(x, y)) = \frac{dg}{df}\frac{\partial f}{\partial x}
- table entries unchanged: \frac{\partial}{\partial x}\sin x = \cos x
- example using product and chain together: \frac{\partial}{\partial x}(xy\,e^{xy}) = y\,e^{xy} + xy \cdot y\,e^{xy} = y\,e^{xy}(1 + xy). at (1, 2): 6e^2 = 44.33
- short section, a reminder; may go before the worked examples or near the start

## Worked example: f = x_1^2 + 2x_2, x_1 = \sin t, x_2 = \cos t
- step 1, slopes of f: \frac{\partial f}{\partial x_1} = 2x_1, \frac{\partial f}{\partial x_2} = 2
- step 2, slopes in t: \frac{dx_1}{dt} = \cos t, \frac{dx_2}{dt} = -\sin t
- step 3, row times column: \begin{bmatrix} 2x_1 & 2 \end{bmatrix} \begin{bmatrix} \cos t \\ -\sin t \end{bmatrix} = 2x_1\cos t - 2\sin t
- step 4, x_1 = \sin t put in: \frac{df}{dt} = 2\sin t\cos t - 2\sin t = 2\sin t(\cos t - 1)
- check by substituting first: f = \sin^2 t + 2\cos t, a function of t alone. one-variable chain rule: 2\sin t\cos t - 2\sin t. same
- numbers at t = 0.8: \sin t = 0.7174, \cos t = 0.6967. path through x_1: 0.9996. path through x_2: -1.4347. sum -0.4351. chord slope from t = 0.8 to 0.801: -0.4359
- slip: leaving x_1 in the answer. the question was in t
- substituting first works whenever the formulas are known and simple. why the rule is still worth having: it uses only the slopes at one point, not the formula of f in t. in a network the substituted formula would be enormous

## Two variables at the bottom. Figure `ends`
- now x_1 = x_1(s, t) and x_2 = x_2(s, t): each depends on two variables. f depends on s and t through them
- question for the reader: how many paths lead from f to t now? -> still two, through x_1 and through x_2. two more lead to s
- notation changes: \frac{\partial f}{\partial t}, not \frac{df}{dt}. two variables at the bottom; s is held while t moves. likewise \frac{\partial x_1}{\partial t}
- \frac{\partial f}{\partial s} = \frac{\partial f}{\partial x_1}\frac{\partial x_1}{\partial s} + \frac{\partial f}{\partial x_2}\frac{\partial x_2}{\partial s}
- \frac{\partial f}{\partial t} = \frac{\partial f}{\partial x_1}\frac{\partial x_1}{\partial t} + \frac{\partial f}{\partial x_2}\frac{\partial x_2}{\partial t}
- conditions: partial derivatives of x_1 and x_2 in s and t exist at the point; f has a tangent plane at (x_1, x_2)
- `ends`: same function drawn twice, once with the paths to s, once with the paths to t. upper slopes the same in both, only the lower slopes change

## Both at once: row times matrix. Figure `grid`
- \begin{bmatrix} \frac{\partial f}{\partial s} & \frac{\partial f}{\partial t} \end{bmatrix} = \begin{bmatrix} \frac{\partial f}{\partial x_1} & \frac{\partial f}{\partial x_2} \end{bmatrix} \begin{bmatrix} \frac{\partial x_1}{\partial s} & \frac{\partial x_1}{\partial t} \\ \frac{\partial x_2}{\partial s} & \frac{\partial x_2}{\partial t} \end{bmatrix}
- second factor: the matrix of the derivatives of x_1, x_2. row 1 for x_1, row 2 for x_2. column 1 for s, column 2 for t. (its name comes next in this week; no link, do not name it)
- question for the reader: multiply it out, compare with the two sums above
- shapes: (1 \times 2)(2 \times 2) = 1 \times 2. one entry for s, one for t
- column order: s then t here. t then s works too, if the result is read in the same order
- example: f = x_1^2 + 2x_2 again, now x_1 = st, x_2 = s - t. at s = 2, t = 3: x_1 = 6, x_2 = -1
- gradient of f: [2x_1, 2] = [12, 2]
- matrix: \begin{bmatrix} t & s \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 3 & 2 \\ 1 & -1 \end{bmatrix}
- s: 12 x 3 + 2 x 1 = 38. t: 12 x 2 + 2 x (-1) = 22. result [38, 22]
- check by substituting: f = s^2t^2 + 2s - 2t. \frac{\partial f}{\partial s} = 2st^2 + 2 = 38. \frac{\partial f}{\partial t} = 2s^2t - 2 = 22. exact
- `grid`: this product in numbers, the t column and the t result highlighted

## Worked example: h(t) = f(g(t)), f(\mathbf{x}) = e^{x_1x_2^2}
- g gives a column of two numbers from one number t: \mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = g(t) = \begin{bmatrix} t\cos t \\ t\sin t \end{bmatrix}
- h = f \circ g: t in, g gives x_1 and x_2, f gives one number. h is a function of one variable, so \frac{dh}{dt}
- question for the reader: shapes of the two factors? -> 1 \times 2 for the gradient of f, 2 \times 1 for the column of the derivatives of x_1, x_2
- same path diagram as `paths`, two paths. h is only the name for f after g; g is the pair (x_1, x_2) itself, not a further path
- step 1, gradient of f, chain rule with inner x_1x_2^2: \frac{\partial f}{\partial x_1} = x_2^2\,e^{x_1x_2^2}, \frac{\partial f}{\partial x_2} = 2x_1x_2\,e^{x_1x_2^2}
- step 2, product rule: \frac{dx_1}{dt} = \cos t - t\sin t, \frac{dx_2}{dt} = \sin t + t\cos t
- step 3, row times column: \frac{dh}{dt} = e^{x_1x_2^2}\left[x_2^2(\cos t - t\sin t) + 2x_1x_2(\sin t + t\cos t)\right], x_1 = t\cos t, x_2 = t\sin t
- long for a phone: break over two lines
- written in t: x_1x_2^2 = t^3\cos t\sin^2 t
- numbers at t = 0.8:

| piece | value |
| --- | --- |
| x_1, x_2 | 0.5574, 0.5739 |
| e^{x_1x_2^2} | 1.2015 |
| gradient of f | [0.3957, 0.7686] |
| \frac{dx_1}{dt}, \frac{dx_2}{dt} | 0.1228, 1.2747 |
| path through x_1 | 0.0486 |
| path through x_2 | 0.9798 |
| \frac{dh}{dt} | 1.0284 |

- chord slope from t = 0.8 to 0.801: 1.0301. close, as it should be
- at t = 0.8 nearly all the change comes through x_2

## Symbols
- f(x_1, x_2): outer function. x_1, x_2: its inputs, functions of t, or of s and t. t, s: variables at the bottom. \Delta t: small step in t. \Delta x_1, \Delta x_2, \Delta f: the changes it causes. \frac{\partial f}{\partial x_1}: slope of f in x_1, x_2 held. \frac{dx_1}{dt}: ordinary derivative. g(t): column holding x_1 and x_2. h: f after g. \mathbf{x}: column of the inputs

## To remember
- multiply along a path, add over the paths
- gradient of f as a row, times the column (or matrix) of the derivatives of x_1, x_2
- one variable at the bottom: d. several: \partial
- needs a tangent plane for f and derivatives for x_1, x_2; continuous partial derivatives of f near the point are enough for the plane

## Test yourself (answers in the closed aside)
1. f = x_1^2x_2, x_1 = t^2, x_2 = t^3. \frac{df}{dt} by the rule, then check by substituting. -> 2x_1x_2 \cdot 2t + x_1^2 \cdot 3t^2 = 4t^6 + 3t^6 = 7t^6. substituted: f = t^7, derivative 7t^6
2. at some moment the gradient of f is [5, -1], \frac{dx_1}{dt} = 2, \frac{dx_2}{dt} = 4. how fast does f change? -> 5 x 2 + (-1) x 4 = 6
3. someone writes only \frac{df}{dt} = \frac{\partial f}{\partial x_1}\frac{dx_1}{dt} for f(x_1, x_2). what is missing, and when does the short form still give the right number? -> the path through x_2. right when \frac{\partial f}{\partial x_2}\frac{dx_2}{dt} = 0 at that point, for example x_2 not changing
4. f has three inputs, each depending on s and t. shapes of the two factors and of the result? -> (1 \times 3)(3 \times 2) = 1 \times 2
5. from memory: draw the path diagram for f(x_1, x_2) with x_1 and x_2 both depending on s and t. how many paths in all, how many to s? d or \partial for the slope of f in s? -> f on top, x_1 and x_2 below, s and t at the bottom, each x joined to both. 4 paths, 2 to s. \partial
6. one path or two: which rule fits e^{\sin t}, and which fits x_1x_2 with x_1 = t, x_2 = \sin t? find both derivatives. -> e^{\sin t}: one path, slopes multiplied, e^{\sin t}\cos t. x_1x_2: two paths, x_2 \cdot 1 + x_1\cos t = \sin t + t\cos t, which is the product rule
7. (recalls the gradient post) gradient of f = x_1^2 + 2x_2 at (3, 5)? why does the 5 not appear? -> [6, 2]. f is a straight line in x_2, slope 2 everywhere
