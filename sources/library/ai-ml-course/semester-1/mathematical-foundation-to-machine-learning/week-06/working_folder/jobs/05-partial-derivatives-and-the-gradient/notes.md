# Facts for "Partial derivatives and the gradient"

Fragments on purpose: facts only, no wording to reuse. Real inputs, real values, throughout. Angles in radians. Decimals rounded unless marked exact.

## Links (full addresses, use each once or more)
- derivative as a limit of chord slopes, power rule, constant rule, sum rule, table of derivatives (one-line reminder only): /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- tangent line as the best straight-line stand-in near a point: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/
- chain rule, inner and outer function: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- row vector: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- dot product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- cosine of the angle between two vectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/
- gradient of a cost function worked out for linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- gradient descent, stepping against the slope: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- one partial derivative per weight in backpropagation: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/

## The problem
- so far: y = f(x), one input, one slope at each point (link)
- a model has many parameters. its error depends on all of them at once: a function of many inputs
- question: how does the output change when one input changes? and which way to move all of them together to raise it, or lower it, fastest?
- first question answered by partial derivatives, second by the gradient
- where it leads: gradient descent, which steps against the gradient (link)

## A function of two inputs. Figure `surface`
- z = f(x, y): two numbers in, one number out. graph = a surface, height z above each point (x, y) of the floor
- running example: f(x, y) = x^2 + 2y^2. f(1, 1) = 1 + 2 = 3
- standing at the point (1, 1) on the surface: "the slope" has no single answer. depends on the direction walked
- two simplest directions: along x with y fixed, along y with x fixed
- y fixed at 1: slice of the surface, z = x^2 + 2, a curve in x alone
- x fixed at 1: z = 1 + 2y^2, a curve in y alone
- `surface`: same surface twice, for x and y from 0 to 1.6. upright sheet at y = 1 on the left, at x = 1 on the right. blue curve = where sheet meets surface. short straight line = its tangent. dot = the point (1, 1), height 3. place before `slices`

## The two slices seen from the side. Figure `slices`
- question for the reader before the figure: which slice is steeper at the dot?
- `slices`: the two blue curves of `surface`, flat, same scales in both panels. tangent slopes 2 and 4 at the same dot
- both slices are functions of one variable, so ordinary differentiation works
- z = x^2 + 2: derivative 2x, at x = 1: 2. z = 1 + 2y^2: derivative 4y, at y = 1: 4
- z rises 2 times as fast as x there, 4 times as fast as y
- across and up scales differ inside a panel: slope read from the number, not the angle

## Partial derivative: definition
- partial derivative of f with respect to x: derivative of f when x changes and every other input is held constant
- \frac{\partial f}{\partial x} = \lim_{h \to 0} \frac{f(x + h, y) - f(x, y)}{h}. h = small change in x. y the same in both terms
- \frac{\partial f}{\partial y} = \lim_{k \to 0} \frac{f(x, y + k) - f(x, y)}{k}. k = small change in y. x the same in both terms
- exists at a point when that limit exists there, same value from both sides
- notation, all the same thing: f_x, \frac{\partial f}{\partial x}, \frac{\partial z}{\partial x} (when z = f(x, y))
- \partial: curly d. says: other inputs exist, held constant. d is kept for functions of one variable
- a partial derivative is again a function of all the inputs. differentiate first, put the numbers in after
- one-variable definition (link) with a second input riding along unchanged

### From the definition, for x^2 + 2y^2
- \frac{(x+h)^2 + 2y^2 - (x^2 + 2y^2)}{h} = \frac{2xh + h^2}{h} = 2x + h -> 2x
- 2y^2 appears in both terms, cancels. this is why a held term gives 0
- in y: \frac{2(y+k)^2 - 2y^2}{k} = \frac{4yk + 2k^2}{k} = 4y + 2k -> 4y
- chord slopes at (1, 1):

| step | in x | in y |
| --- | --- | --- |
| 0.1 | 2.1 | 4.2 |
| 0.01 | 2.01 | 4.02 |
| 0.001 | 2.001 | 4.002 |

- table values exact

### In practice
- to find f_x: treat every other letter as a fixed number, use the one-variable rules (link)
- held letter on its own: derivative 0, like any constant
- held letter multiplying the moving one: stays, as a constant multiple. \frac{\partial}{\partial x}(7x^2) = 14x, \frac{\partial}{\partial x}(y x^2) = 2xy

## n inputs
- f : \mathbb{R}^n \to \mathbb{R}: takes in a vector of n numbers, gives out one number. \mathbb{R}^n = all lists of n real numbers
- inputs named x_1, x_2, ..., x_n. with two inputs, (x, y) is just (x_1, x_2)
- \frac{\partial f}{\partial x_i}: only x_i gets the small change h, all the others stay
- \frac{\partial f}{\partial x_2} = \lim_{h \to 0} \frac{f(x_1, x_2 + h, \ldots, x_n) - f(x_1, x_2, \ldots, x_n)}{h}. also written f_{x_2}
- n inputs, n partial derivatives

## Worked example: f = \sin x + \cos y
- f_x: y held, so \cos y is a constant, derivative 0. \sin x gives \cos x. f_x = \cos x
- question for the reader: f_y?
- f_y: x held, \sin x gives 0. \cos y gives -\sin y. f_y = -\sin y
- slip: writing -\sin x. the letter that moves is y, so y stays in the answer

## Worked example: g = x^3 + y^3 + 3x^2y + 3xy^2 + x + y + 6
- term by term (sum rule). question for the reader: fill the x column first, y column next

| term | \partial/\partial x (y held) | \partial/\partial y (x held) |
| --- | --- | --- |
| x^3 | 3x^2 | 0 |
| y^3 | 0 | 3y^2 |
| 3x^2y | 6xy | 3x^2 |
| 3xy^2 | 3y^2 | 6xy |
| x | 1 | 0 |
| y | 0 | 1 |
| 6 | 0 | 0 |

- 3x^2y in x: 3 and y are constants, stay outside, x^2 gives 2x: 3y \cdot 2x = 6xy
- 3xy^2 in x: 3y^2 constant, x gives 1: 3y^2
- question a reader may have: is the derivative of y really 0 when differentiating in x? yes. y is held fixed, a constant like the 6
- 6 gives 0 in both columns, not 6
- g_x = 3x^2 + 6xy + 3y^2 + 1
- g_y = 3x^2 + 6xy + 3y^2 + 1
- easy to lose: the +1, from the term x (in g_x) or y (in g_y)
- check by symmetry: swapping x and y leaves g unchanged, so g_y = g_x with x and y swapped. here the two come out equal, which is more than the swap promises
- why equal: g = (x + y)^3 + (x + y) + 6 depends only on the sum x + y. raising x or raising y by the same amount changes the sum alike. slope in both: 3(x + y)^2 + 1
- numbers at (1, 2): g = 36, both partial derivatives 28. x from 1 to 1.001: change divided by 0.001 = 28.009

## The gradient
- one input: one derivative. n inputs: n partial derivatives. gradient = all of them, in order, in one row
- \nabla f = \nabla_{\mathbf{x}} f = \left[ \frac{\partial f}{\partial x_1}, \frac{\partial f}{\partial x_2}, \ldots, \frac{\partial f}{\partial x_n} \right]
- \nabla: nabla, read "del". \nabla_{\mathbf{x}}: with respect to the vector \mathbf{x} = [x_1, \ldots, x_n]^T
- shape 1 \times n: one row, n columns. a row vector (link). \mathbf{x} itself is a column, n \times 1
- defined at a point where all n partial derivatives exist
- its entries are functions of the inputs. at one point: a row of n numbers
- running example: \nabla f = [2x, 4y]. at (1, 1): [2, 4]. the two slopes of the slices
- this course writes a row; some books write a column. same numbers, same order. the row form lets the chain rule for several variables be written as a matrix product, next in this week (no link)

## Tangent line becomes tangent plane. Figure `plane`
- one input: derivative = slope of the tangent line
- two inputs: the two partial derivatives = the two slopes of the tangent plane, a flat sheet touching the surface at the point
- `plane`: left, curve and tangent line. right, surface (net) and tangent plane (blue sheet)
- running example at (1, 1): plane z = 3 + 2(x - 1) + 4(y - 1)
- each term: height at the point, slope in x times move in x, slope in y times move in y
- try (1.1, 1.1): plane 3 + 0.2 + 0.4 = 3.6. surface 1.21 + 2.42 = 3.63. close, near the point only
- far away it fails: at (2, 2) plane 3 + 2 + 4 = 9, surface 12
- condition: partial derivatives exist near the point and are continuous there (no jumps). then the tangent plane exists. true for polynomials, \sin, \cos, e^x and sums, products and compositions of them
- deeper: existence of the partial derivatives alone is not enough. f = \frac{xy}{x^2 + y^2}, with f(0, 0) = 0: f is 0 all along both axes, so f_x = f_y = 0 at (0, 0). but f = \frac12 at every other point of the line y = x. a jump at (0, 0), no tangent plane there

## Worked example with the chain rule: f = (x + 2y^3)^2. Figure `fork`
- function inside a function (link). inner u = x + 2y^3, outer u^2, outer slope 2u
- question for the reader: which part of the work is the same for both partial derivatives? -> the outer slope
- y held: inner slope \frac{\partial u}{\partial x} = 1 + 0 = 1. f_x = 2(x + 2y^3) \cdot 1 = 2(x + 2y^3)
- x held: inner slope \frac{\partial u}{\partial y} = 0 + 6y^2 = 6y^2. f_y = 2(x + 2y^3) \cdot 6y^2 = 12y^2(x + 2y^3)
- \nabla f = [2(x + 2y^3), 12y^2(x + 2y^3)]
- at x = 0.4, y = 0.9: y^3 = 0.729, u = 0.4 + 1.458 = 1.858. f_x = 3.716. f_y = 12 x 0.81 x 1.858 = 18.06. y^2 = 0.81
- there f is about 5 times as sensitive to y as to x
- `fork`: shared outer slope at the top, one branch per held variable, u for the inner function

## Worked example: f(x_1, x_2) = x_1^2 x_2 + x_1 x_2^3
- \frac{\partial f}{\partial x_1}: x_2 held. x_1^2 x_2 gives 2x_1 x_2. x_1 x_2^3 gives x_2^3
- \frac{\partial f}{\partial x_2}: x_1 held. x_1^2 x_2 gives x_1^2. x_1 x_2^3 gives 3x_1 x_2^2
- \nabla f = [2x_1x_2 + x_2^3, x_1^2 + 3x_1x_2^2], a 1 \times 2 row, in symbols \in \mathbb{R}^{1 \times 2}
- numbers at (1, 2): f = 2 + 8 = 10. \nabla f = [4 + 8, 1 + 12] = [12, 13]
- check: x_1 from 1 to 1.001, change divided by 0.001 = 12.002. x_2 from 2 to 2.001: 13.006

## Which way is uphill. Figure `contour`
- running example, standing at (1, 1), height 3, gradient [2, 4]. one step of length 0.1 allowed, any direction. question for the reader: along x, along y, or some mix, to climb most?

| direction of the step | rise in f |
| --- | --- |
| along x | 0.210 |
| along y | 0.420 |
| halfway between, (1, 1) | 0.439 |
| along the gradient, (2, 4) | 0.465 |
| across it, (-4, 2) | 0.012 |
| against it, (-2, -4) | -0.429 |

- every step in the table has length 0.1, directions given before scaling to that length
- gradient [2, 4] read as an arrow: 2 to the right, 4 up. lies on the floor, the plane of the inputs, not on the surface. says which way to move x and y
- direction of steepest ascent: among all small steps of the same length, the one along the gradient raises f most. the opposite direction lowers it most
- conditions: tangent plane exists at the point (condition above), gradient not all zeros, steps small
- why: for a small step (\Delta x, \Delta y), rise \approx f_x \Delta x + f_y \Delta y, from the tangent plane. = dot product of the gradient and the step (link) = length of gradient x length of step x \cos\theta, \theta the angle between them (link). \cos\theta greatest, 1, at \theta = 0: step along the gradient. -1 when opposite. 0 at a right angle
- length of the gradient = slope in the steepest direction. [2, 4]: \sqrt{4 + 16} = 4.47. rise for 0.1 by the plane 0.447, true 0.465
- one input: gradient is one number, its sign says right or left uphill
- contour line: joins input points where f has the same height, as on a hill map
- gradient at right angles to the contour line through its point: along the contour the height does not change, so rise 0, so \cos\theta = 0. same conditions. right angle seen on a drawing only when x and y have equal scales
- `contour`: map of x^2 + 2y^2 from above, lines at heights 1 to 6, one apart. ovals. three gradient arrows, all drawn to one shrunken scale

| point | height | gradient | length |
| --- | --- | --- | --- |
| (-1, 0) | 1 | [-2, 0] | 2 |
| (1, 1) | 3 | [2, 4] | 4.47 |
| (-2, -1) | 6 | [-4, -4] | 5.66 |

- longer arrow where contour lines sit closer: steeper ground
- arrows do not point straight away from the lowest point in general: at (1, 1) straight away would be (1, 1), gradient goes (1, 2)
- at (0, 0): gradient [0, 0]. no uphill direction to first order. here the lowest point
- gradient all zeros: tangent plane flat. could be a lowest point, a highest point, or neither (x^2 - y^2 at (0, 0): up along x, down along y)
- gradient descent: steps against the gradient to lower an error (link). same gradient for a line fitted to data, worked out from a cost (link)

## Symbols
- z = f(x, y): height for inputs x, y. h, k: small changes in x and in y. \partial: partial derivative sign. f_x, f_y: partial derivatives. \mathbf{x}: column of all inputs. x_i: input number i. n: how many inputs. \nabla f: gradient, 1 \times n row. u: inner function in one example. \Delta x, \Delta y: small step in each input. \theta: angle between gradient and step

## To remember
- partial derivative: one input moves, others are constants
- gradient: the partial derivatives in one row, 1 \times n
- small steps, gradient not zero: gradient points uphill the steepest way, at right angles to the contour line, its length is that steepest slope

## Test yourself (answers in the closed aside)
1. f = x^2y^3 + 5x. find f_x and f_y. -> f_x = 2xy^3 + 5, f_y = 3x^2y^2. 5x is a constant when y moves
2. f = e^{xy}. gradient? which rule, besides holding a letter fixed? -> chain rule, inner xy. [y e^{xy}, x e^{xy}]
3. f = x^2 + y^2 at (3, 4). gradient, its length, direction of fastest fall? -> [6, 8]. length \sqrt{36 + 64} = 10. fastest fall along (-6, -8), straight towards (0, 0)
4. f(x_1, x_2, x_3) = x_1x_2 + x_1x_3^2. shape of the gradient? value at (1, 2, 3)? -> 1 \times 3. [x_2 + x_3^2, x_1, 2x_1x_3] = [11, 1, 6]
5. someone says the y-derivative of x^3 + y^2 + 6 is 3x^2 + 2y + 6. two mistakes, name them. -> x^3 held, gives 0. 6 a constant, gives 0. right: 2y
6. from memory: sketch two or three contour lines of x^2 + 2y^2 and the gradient arrow at (1, 1). what is the angle between arrow and line, and where are arrows longer? -> ovals, wider along x than along y. arrow [2, 4], a right angle, pointing outward. longer where lines are closer
7. (recalls the derivative post) for f = x^2 + 2y^2 at (3, 1), chord slope in x with h = 0.1? compare with f_x. -> 2(3) + 0.1 = 6.1. f_x = 6. close, not equal, since h is not 0
