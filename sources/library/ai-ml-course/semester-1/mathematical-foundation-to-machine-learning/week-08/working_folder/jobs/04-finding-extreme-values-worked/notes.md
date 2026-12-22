# Facts for "Finding maxima, minima and saddle points: two worked examples"

Fragments on purpose: facts only, no wording to reuse. Real numbers throughout. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- the test itself, why it works, Hessian matrix, leading principal minors A_1, A_2, A_3, saddle point, D = 0 undecided, contour maps of a minimum and a saddle: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/
- two-variable Taylor series, second partial derivatives, mixed partial derivative: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/
- stationary point, slope 0 only a candidate: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/
- partial derivative, gradient, contour line: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- determinant, 2 by 2 and 3 by 3: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- diagonal matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/
- local and global minimum of a cost curve, why the start matters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/

## The problem
- given: a formula f(x, y). wanted: every point where f has a maximum or a minimum, and the value there
- the test comes from the post before (link); this post: using it from start to end on two functions
- extreme values: the maximum and minimum values of a function, together
- point and value are two different answers: point: where, (a, b). value: how high, f(a, b)
- saddle point: no extreme value there

## The procedure. Figure `procedure`
- step 1: f_x = 0 and f_y = 0, both at once, solved for (x, y). every solution: a stationary point. reason: at a maximum or minimum inside the region, both slopes are 0 when they exist, so no other point needs checking
- step 2: f_{xx}, f_{xy}, f_{yy}, as formulas in x and y
- step 3: H = \begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix} at each stationary point: put the point's numbers in. in general a different matrix at each point
- step 4: A_1 = f_{xx}, A_2 = f_{xx}f_{yy} - f_{xy}^2 (determinant of H; the post before also calls it D). A_2 first, then A_1 only if A_2 > 0
  - A_2 > 0, A_1 > 0: minimum. A_2 > 0, A_1 < 0: maximum. A_2 < 0: saddle point, whatever A_1 is. A_2 = 0: not decided, look at the values of f near the point
- then the value: put the point into f itself, not into a derivative
- conditions: second partial derivatives continuous near the point; both functions here are polynomials, so true everywhere. x and y may be any real numbers, so no edge. on a region with an edge, an extreme value can sit on the edge without zero slopes; the edge needs its own check
- `procedure`: the four steps, then the branches by sign: minus, 0, plus

## Example 1: one stationary point. Figure `crossing`
- f(x, y) = x^3 + 2xy - 2x - 4y. find its maxima and minima
- reader tries step 1 first, before the solution
- f_x = 3x^2 + 2y - 2 = 0. f_y = 2x - 4 = 0
- start with the second: only x in it. x = 2
- into the first: 12 + 2y - 2 = 0, 2y = -10, y = -5
- one stationary point: (2, -5). check: f_x = 12 - 10 - 2 = 0, f_y = 4 - 4 = 0
- f_{xx} = 6x (from f_x by x). f_{xy} = 2 (from f_x by y; same from f_y by x). f_{yy} = 0 (no y in f_y)
- at (2, -5): H = \begin{bmatrix} 12 & 2 \\ 2 & 0 \end{bmatrix}
- A_1 = 12 > 0. A_2 = 12 \cdot 0 - 2^2 = -4 < 0
- saddle point. A_1 > 0 alone does not make a minimum
- the only stationary point is a saddle: f has no maximum and no minimum anywhere, no extreme values
- quick case: f_{yy} = 0 (or f_{xx} = 0) and f_{xy} \ne 0 at the point: A_2 = -f_{xy}^2 < 0, saddle at once
- check with values: f(2, -5) = 8 - 20 - 4 + 20 = 4
  - f(2.1, -5) = 4.061, higher. f(2.1, -6) = 3.861, lower
  - exact change for a step (h, k): f(2 + h, -5 + k) - 4 = 6h^2 + h^3 + 2hk. h = 0: change 0 for every k: f(2, y) = 4 for every y
  - so steps along y show nothing, steps along x show only a rise; the fall appears in a slanted direction: again why x and y alone are not enough
- `crossing`: contour map, x from 1 to 3, y from -9 to -1. thick lines: height 4, crossing at (2, -5); one is the upright line x = 2. shaded with dashed lines: lower than 4. thin lines: higher than 4. x and y scales differ (y squeezed 4 times)

## Example 2: four stationary points. Figures `hessians`, `landscape`
- find the extreme values of f(x, y) = x^3 + y^3 - 3x - 12y + 20
- f_x = 3x^2 - 3 = 0: x^2 = 1, x = 1 or x = -1
- f_y = 3y^2 - 12 = 0: y^2 = 4, y = 2 or y = -2
- keep both roots, plus and minus: a lost root loses stationary points
- first equation has only x, second only y: any x goes with any y. 2 times 2 = 4 points: (1, 2), (1, -2), (-1, 2), (-1, -2)
- pairing freely: only because each equation has one variable. in example 1, y depended on x
- f_{xx} = 6x, f_{xy} = 0, f_{yy} = 6y
- +20: gone in every derivative; no effect on points or types, only on the values
- (1, 2): H = \begin{bmatrix} 6 & 0 \\ 0 & 12 \end{bmatrix}. A_1 = 6, A_2 = 72: minimum
- (1, -2): H = \begin{bmatrix} 6 & 0 \\ 0 & -12 \end{bmatrix}. A_1 = 6, A_2 = -72: saddle
- question for the reader, before the answers and before `hessians`: the other two points
- (-1, 2): H = \begin{bmatrix} -6 & 0 \\ 0 & 12 \end{bmatrix}. A_1 = -6, A_2 = -72: saddle
- (-1, -2): H = \begin{bmatrix} -6 & 0 \\ 0 & -12 \end{bmatrix}. A_1 = -6, A_2 = 72: maximum. A_2 is positive: minus times minus. "both negative" is not the pattern for a maximum
- values:
  - f(1, 2) = 1 + 8 - 3 - 24 + 20 = 2, minimum value
  - f(-1, -2) = -1 - 8 + 3 + 24 + 20 = 38, maximum value
  - saddles, not extreme values: f(1, -2) = 1 - 8 - 3 + 24 + 20 = 34; f(-1, 2) = -1 + 8 + 3 - 24 + 20 = 6
- extreme values: 2 and 38

| Point | A_1, A_2 | Type |
| --- | --- | --- |
| (1, 2) | 6, 72 | minimum |
| (1, -2) | 6, -72 | saddle |
| (-1, 2) | -6, -72 | saddle |
| (-1, -2) | -6, 72 | maximum |

- saddle seen in values at (1, -2), height 34: along x: 36 at (0, -2), 38 at (2, -2), both higher. along y: 29 at (1, -1), 27 at (1, -3), both lower
- `hessians`: the four matrices placed as the points lie on a map: x = -1 left, x = 1 right, y = 2 top, y = -2 bottom. shaded: the two extreme points
- `landscape`: contour map (link), same placing, number after the type is the height. rings close round the minimum and round the maximum. thick lines: the level lines through the two saddles, heights 6 and 34, each crossing itself at its saddle

## Fast method when f_{xy} = 0
- f_{xy} = 0 at the point: H diagonal (link), A_2 = f_{xx}f_{yy}
- type read from two signs: both plus: minimum. both minus: maximum. opposite: saddle. either one 0: A_2 = 0, not decided
- one-line check: A_2 = f_{xx}f_{yy}, its sign
- f_{xy} = 0 everywhere when f is a function of x alone plus a function of y alone, as example 2: (x^3 - 3x) + (y^3 - 12y) + 20
- condition: only when f_{xy} = 0. in general, two plus signs on the diagonal are not enough for a minimum

## Local, not global. Figure `slice`
- the test looks at the ground near the point only. minimum found: a local minimum
- local minimum: no lower value close by. global minimum: no lower value anywhere the function is defined. same for maximum, with higher. (link to the lowest point post, where the terms come from)
- question for the reader before the figure: is 2 the lowest value f ever takes?
- no: f(-3, 2) = -27 + 8 + 9 - 24 + 20 = -14. and 38 is not the highest: f(4, -2) = 64 - 8 - 12 + 24 + 20 = 88
- on the line y = 2: f(x, 2) = x^3 - 3x + 4. for large x, x^3 outgrows 3x: f(10, 2) = 974, f(-10, 2) = -966
- no limit either way: f has no global minimum and no global maximum
- on that line: f(x, 2) - 2 = x^3 - 3x + 2 = (x - 1)^2(x + 2): below 2 exactly when x < -2
- `slice`: heights along y = 2. dashed: height 2. thick part, x below -2: lower than the local minimum. the dot at x = -1: the saddle (-1, 2), height 6, the top of this slice only
- a hint from the values: local minimum 2 and local maximum 38 say nothing about far away points
- deeper: gradient descent (link) on example 2, learning rate 0.05. from (0, 0): x goes 0, 0.15, 0.297 (last one rounded), ..., and the point settles at (1, 2). from (-1.5, 0): x goes -1.5, -1.688, -1.965 (last two rounded), ..., and runs off with no end, the height falling without limit. same function, same rate, different start

## Common mistakes
- stopping at A_1 > 0 and saying minimum (example 1: A_1 = 12, saddle)
- x^2 = 1 giving only x = 1
- putting the numbers in before differentiating a second time: f_{xx} must be found from the formula 3x^2 - 3, not from the number 0
- dividing by a variable while solving: loses the solution where it is 0. example x = x^4: dividing by x leaves x^3 = 1, x = 1, and loses x = 0. instead x(x^3 - 1) = 0
- giving the point when the value is asked, or the other way round

## Symbols
- (a, b): a stationary point. f_x, f_y: slopes along x and y. f_{xx}, f_{xy}, f_{yy}: second partial derivatives. H: Hessian matrix. A_1: top-left entry of H. A_2: determinant of the top-left 2 by 2 block; for two variables all of H. A_3: for three variables, \det H. h, k: steps from the point in x and y

## To remember
- slopes 0, second derivatives, H at each point, signs of A_2 and A_1. then the value from f
- A_2 < 0: saddle, whatever A_1 is
- equations each in one variable: every combination of roots is a stationary point
- f_{xy} = 0: read the type from the two diagonal signs
- the test finds local extremes; global needs a separate argument

## Test yourself (answers in the closed aside)
1. three variables: f(x, y, z) = x^2 + y^2 + z^2 - xy + yz - 4x. find the stationary point, its type and the value. (reminder in the question: with three variables, A_1, A_2, A_3 all positive: minimum) ->
   - f_x = 2x - y - 4 = 0, f_y = 2y - x + z = 0, f_z = 2z + y = 0
   - third: y = -2z. second: x = 2y + z = -3z. first: -6z + 2z - 4 = 0, z = -1, y = 2, x = 3
   - H = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & 1 \\ 0 & 1 & 2 \end{bmatrix}, no variable left in it
   - A_1 = 2, A_2 = 4 - 1 = 3, A_3 = 2(4 - 1) + 1(-2 - 0) + 0 = 6 - 2 = 4. all positive: minimum at (3, 2, -1)
   - value: 9 + 4 + 1 - 6 - 2 - 12 = -6
   - deeper: f has no term above degree 2, so the order 2 change is the exact change for a step of any size; H positive definite, so -6 is the global minimum too
2. f(x, y) = x^3 + y^3 - 3xy: stationary points and types -> f_x = 3x^2 - 3y = 0: y = x^2. f_y = 3y^2 - 3x = 0: x = y^2 = x^4, x(x^3 - 1) = 0, x = 0 or x = 1. points (0, 0) and (1, 1). f_{xx} = 6x, f_{xy} = -3, f_{yy} = 6y. (0, 0): A_2 = 0 - 9 = -9: saddle. (1, 1): A_1 = 6, A_2 = 36 - 9 = 27: minimum, value -1
3. the +20 in example 2 changed to -5: what changes? -> each value drops by 25: minimum -23, maximum 13. points and types the same
4. stationary point (0, 0) of x^2 + y^3: what does the test say, what is it really? -> f_{xx} = 2, f_{xy} = 0, f_{yy} = 6y = 0: A_2 = 0, not decided. along x = 0: y^3, higher for y > 0, lower for y < 0, as near as you like: saddle
5. from an earlier post: why must f_x and f_y be 0 at a maximum inside the region, when they exist there? -> hold y fixed: a function of x alone with a maximum there, so its slope is 0; the same with x fixed
6. from memory: sketch where the four stationary points of example 2 lie and mark each type -> minimum upper right (1, 2), maximum lower left (-1, -2), saddles upper left (-1, 2) and lower right (1, -2)
