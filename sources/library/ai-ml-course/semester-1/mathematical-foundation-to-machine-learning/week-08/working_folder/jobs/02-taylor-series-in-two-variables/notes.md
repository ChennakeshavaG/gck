# Facts for "The Taylor series in two variables"

Fragments on purpose: facts only, no wording to reuse. Real numbers throughout. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- one-variable Taylor polynomial, order, centre, factorial, tangent line, why a polynomial gets its own series back: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/
- Taylor series, Maclaurin series, when the series equals the function, series of e^x and \cos x: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/
- partial derivative, f_x, gradient as a row, tangent plane, contour line: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- chain rule with several variables: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/
- quadratic form \mathbf{x}^\top B\mathbf{x}: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/
- the remainder (error) of a one-variable series: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/

## The problem. Figure `strips`
- familiar case: floor 4 m by 3 m, area 12. made 1 m longer and 0.5 m wider. new area?
- f(x, y) = xy, start (a, b) = (4, 3), changes h = 1, k = 0.5
- added: strip bh = 3 \cdot 1 = 3, strip ak = 4 \cdot 0.5 = 2, corner hk = 1 \cdot 0.5 = 0.5
- total 12 + 3 + 2 + 0.5 = 17.5 = 5 \times 3.5
- strips: one input changed at a time. corner: exists only because both changed. a term with both changes in it: new with two variables
- `strips`: old rectangle, two shaded strips, the outlined corner hk
- general aim: value and derivatives of f(x, y) known at one point (a, b); a polynomial in x and y that stands in for f near (a, b)
- where it leads: finding maxima and minima of a function of several variables, such as a network's cost

## One variable, reminder in two lines (link)
- about x = a: f(x) = f(a) + (x - a)f'(a) + \frac{(x - a)^2}{2!}f''(a) + \frac{(x - a)^3}{3!}f'''(a) + \cdots
- equals sign: only where the series converges to f (link). stopped early: an approximation near a

## Second partial derivatives
- partial derivative f_x: y held fixed (link). f_x is again a function of x and y, so it can be differentiated again
- f_{xx} = \frac{\partial^2 f}{\partial x^2}: by x twice. f_{yy} = \frac{\partial^2 f}{\partial y^2}: by y twice
- f_{xy}: by x first, then by y. a mixed partial derivative: how fast the x-slope changes as y moves. also written \frac{\partial^2 f}{\partial x\,\partial y}
- f_{yx}: by y first, then by x
- f_{xy} = f_{yx} at a point. condition: both mixed derivatives exist near the point and are continuous at it. holds for polynomials, e^x, \sin, \cos and their sums, products and compositions. every function in this post
- so the order of differentiation does not matter there, and four second derivatives give three different ones
- same for third order (all third derivatives continuous): f_{xxx}, f_{xxy}, f_{xyy}, f_{yyy}
- for xy: f_x = y, f_y = x, f_{xx} = 0, f_{xy} = 1, f_{yy} = 0
- habit: differentiate first, put the numbers in last
- deeper, condition failing: f = \frac{xy(x^2 - y^2)}{x^2 + y^2}, f(0, 0) = 0: f_{xy}(0, 0) = -1, f_{yx}(0, 0) = 1

## The series, term by term
- centre (a, b). every derivative below taken at (a, b)
- condition for writing the terms up to order n: all partial derivatives up to order n exist and are continuous near (a, b)
- order 0: f(a, b)
- order 1: (x - a)f_x + (y - b)f_y. one term for each input
- orders 0 and 1 together: the tangent plane (link)
- order 2: \frac{1}{2!}\{(x - a)^2 f_{xx} + 2(x - a)(y - b)f_{xy} + (y - b)^2 f_{yy}\}
- order 3: \frac{1}{3!}\{(x - a)^3 f_{xxx} + 3(x - a)^2(y - b)f_{xxy} + 3(x - a)(y - b)^2 f_{xyy} + (y - b)^3 f_{yyy}\}
- full series in one display, one order on each line, then \cdots
- order of a term: the two powers added. (x - a)^2(y - b) has order 3
- reading a term: power of (x - a) = number of times differentiated by x; power of (y - b) = number of times by y
- y = b put in: all (y - b) terms gone, the one-variable series in x is left
- stopped at order n, under the condition above: error shrinks faster than r^n as r \to 0, r = distance from (x, y) to (a, b). about nearness to (a, b) only, says nothing far away
- full series equal to f: a separate question, as in one variable (link)

## The shorter form with h and k. Figure `gaps`
- x = a + h, y = b + k. so h = x - a, k = y - b. negative when the point is on the left or below
- f(a + h, b + k) = f(a, b) + hf_x + kf_y + \frac{1}{2!}\{h^2 f_{xx} + 2hkf_{xy} + k^2 f_{yy}\} + \cdots
- same series, new names. derivatives still at (a, b)
- `gaps`: the centre as a filled dot, the point wanted as a ring, h across, k up
- floor example: 12 + 1 \cdot 3 + 0.5 \cdot 4 + \frac{1}{2}\{0 + 2 \cdot 1 \cdot 0.5 \cdot 1 + 0\} = 17.5. corner hk = the mixed term. exact: all derivatives of xy of order 3 and above are 0

## Where 1, 2, 1 and 1, 3, 3, 1 come from. Figure `pascal`
- (h + k)^2 = h^2 + 2hk + k^2
- (h + k)^3 = h^3 + 3h^2k + 3hk^2 + k^3
- same numbers, same powers, as the brackets of order 2 and 3
- the 2: "x then y" and "y then x" each give a term, hkf_{xy} and hkf_{yx}. equal under the continuity condition, joined into 2hkf_{xy}
- the 3: three orders of differentiating twice by x and once by y: xxy, xyx, yxx. all equal under the same condition
- `pascal`: upper row: order 2, times \frac{1}{2!}; lower row: order 3, times \frac{1}{3!}. no number shown means 1. lines from a box to the two below: each number is the sum of the numbers joined to it from above, 1 + 2 = 3
- question for the reader: numbers in the bracket of order 4? -> 1, 4, 6, 4, 1, with \frac{1}{4!} = \frac{1}{24} in front
- general, one line: order n term = \frac{1}{n!}\left(h\frac{\partial}{\partial x} + k\frac{\partial}{\partial y}\right)^n f at (a, b). meaning: expand the power as with ordinary numbers, then read each product of \partial's as repeated differentiation. n + 1 terms after joining

## Why the terms match f
- same reason as in one variable: chosen so that value and all partial derivatives up to the chosen order agree with f at (a, b)
- mixed term: \frac{1}{2!} \cdot 2(x - a)(y - b)f_{xy}. differentiated by x, then y: \frac{1}{2} \cdot 2 \cdot f_{xy} = f_{xy}. without the 2: half the right value
- deeper, from one variable to two: walk in a straight line from (a, b) to (a + h, b + k): g(t) = f(a + th, b + tk), t from 0 to 1. g(0) = f(a, b), g(1) = f(a + h, b + k)
  - chain rule (link): g'(t) = hf_x + kf_y
  - again: g''(t) = h^2 f_{xx} + 2hkf_{xy} + k^2 f_{yy}
  - one-variable series of g about 0, at t = 1: g(1) = g(0) + g'(0) + \frac{1}{2!}g''(0) + \cdots: the two-variable series
- deeper, the error: first-order terms kept, second partial derivatives continuous along the segment: error = \frac{1}{2!}\{h^2 f_{xx} + 2hkf_{xy} + k^2 f_{yy}\} with derivatives taken at some point between (a, b) and (a + h, b + k). from the remainder (link) used on g

## The same terms with a row, a column and a matrix
- order 1: \nabla f\begin{bmatrix} h \\ k \end{bmatrix} = \begin{bmatrix} f_x & f_y \end{bmatrix}\begin{bmatrix} h \\ k \end{bmatrix} = hf_x + kf_y. gradient as a row (link)
- order 2: \frac{1}{2}\begin{bmatrix} h & k \end{bmatrix}\begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix}\begin{bmatrix} h \\ k \end{bmatrix}
- multiplied out: matrix times column: \begin{bmatrix} hf_{xx} + kf_{xy} \\ hf_{xy} + kf_{yy} \end{bmatrix}. row times that: h^2 f_{xx} + 2hkf_{xy} + k^2 f_{yy}
- a quadratic form (link), symmetric matrix (from f_{xy} = f_{yx}). the 2 appears because f_{xy} sits in two places
- this matrix has a name and decides between maximum and minimum: next post of the week (no link, not there yet)

## Worked example: a polynomial about (1, 2). Figure `steps`
- f(x, y) = x^2 + 2xy + y^3, centre (1, 2). wanted: f in powers of (x - 1) and (y - 2)
- quickest route: one table with every derivative and its value first, then one substitution, then a check at one point
- question for the reader: fill the last column before reading it

| Derivative | Formula | At (1, 2) |
| --- | --- | --- |
| f | x^2 + 2xy + y^3 | 1 + 4 + 8 = 13 |
| f_x | 2x + 2y | 2 + 4 = 6 |
| f_y | 2x + 3y^2 | 2 + 12 = 14 |
| f_{xx} | 2 | 2 |
| f_{xy} | 2 | 2 |
| f_{yy} | 6y | 12 |
| f_{xxx} | 0 | 0 |
| f_{xxy} | 0 | 0 |
| f_{xyy} | 0 | 0 |
| f_{yyy} | 6 | 6 |

- f_{xxx} = f_{xxy} = 0: f_{xx} = 2 is constant. f_{xyy} = 0: f_{xy} = 2 is constant. order 4 and above: all 0, third derivatives are constants
- substitution: 13 + 6(x - 1) + 14(y - 2) + \frac{1}{2}\{2(x - 1)^2 + 2 \cdot 2(x - 1)(y - 2) + 12(y - 2)^2\} + \frac{1}{6}\{6(y - 2)^3\}
- \frac{1}{2} cancels a 2 in each term of the bracket; \frac{1}{6} cancels the 6
- result: f(x, y) = 13 + 6(x - 1) + 14(y - 2) + (x - 1)^2 + 2(x - 1)(y - 2) + 6(y - 2)^2 + (y - 2)^3
- leave the brackets closed: powers of (x - 1) and (y - 2) are the answer asked for
- check at (0, 0): (x - 1) = -1, (y - 2) = -2: 13 - 6 - 28 + 1 + 4 + 24 - 8 = 0. f(0, 0) = 0. agrees
- a check at the centre itself shows only the 13; use another point
- exact for every x and y: f is a polynomial of degree 3, all later derivatives 0. holds for any polynomial once the order reaches its degree, about any centre
- at (2, 3), one step away in each input: order 0: 13; order 1: 13 + 6 + 14 = 33; order 2: 33 + 1 + 2 + 6 = 42; order 3: 42 + 1 = 43. f(2, 3) = 4 + 12 + 27 = 43
- `steps`: those four values as bars; coloured part: what that order adds
- nearer, at (1.1, 2.1): 13, 15, 15.09, 15.091. f = 15.091. order 1 already off by only 0.091
- second check for polynomials, no derivatives: u = x - 1, v = y - 2, so x = 1 + u, y = 2 + v
  - x^2 = 1 + 2u + u^2
  - 2xy = 4 + 4u + 2v + 2uv
  - y^3 = 8 + 12v + 6v^2 + v^3
  - sum: 13 + 6u + 14v + u^2 + 2uv + 6v^2 + v^3. same
- common slips: 2 in front of f_{xy} left out; \frac{1}{2!} left out; f_{yy} left as 6y with no number put in

## Worked example: a series that does not end. Figure `contours`
- f(x, y) = e^x\cos y about (0, 0), up to order 2
- known: derivative of e^x is e^x; of \cos y is -\sin y; of \sin y is \cos y. e^0 = 1, \cos 0 = 1, \sin 0 = 0
- question for the reader: which of the five derivatives are 0 at (0, 0)?

| Derivative | Formula | At (0, 0) |
| --- | --- | --- |
| f | e^x\cos y | 1 |
| f_x | e^x\cos y | 1 |
| f_y | -e^x\sin y | 0 |
| f_{xx} | e^x\cos y | 1 |
| f_{xy} | -e^x\sin y | 0 |
| f_{yy} | -e^x\cos y | -1 |

- centre (0, 0): x - a = x, y - b = y
- e^x\cos y \approx 1 + x + \frac{1}{2}(x^2 - y^2), near (0, 0)
- approximation sign: derivatives of e^x\cos y never all become 0
- at (0.1, 0.2), y in radians: order 1: 1.1. order 2: 1.1 + \frac{1}{2}(0.01 - 0.04) = 1.085. true 1.0831 (rounded)
- errors: order 1: 0.0169; order 2: 0.0019 (rounded). about 9 times smaller
- quick check, only for a function of x alone times a function of y alone: e^x \approx 1 + x + \frac{x^2}{2}, \cos y \approx 1 - \frac{y^2}{2}. multiply, keep terms of order 2 or less: 1 + x + \frac{x^2}{2} - \frac{y^2}{2}. same. dropped: -\frac{xy^2}{2} (order 3), -\frac{x^2y^2}{4} (order 4)
- `contours`: contour maps (link) on -1 \le x \le 1, -1 \le y \le 1, equal scales. left to right the lines are heights 0.5, 1, 1.5, 2; coloured line: height 1, through the centre. order 1: straight lines, spacing even, height 2 falls on the right edge. order 2: lines bend as the true ones do
- order 1 is a flat sheet, 1 + x, no y in it. bending with y comes from the -\frac{y^2}{2} term
- height 1 line at y = 0.5: true x = 0.131, order 2 x = 0.118. at y = 1: true 0.616, order 2 0.414 (rounded). good near the centre, worse further away
- further out: at (1, 1): true 1.469 (rounded), order 1: 2, order 2: 2

## Symbols
- f(x, y): the function. (a, b): centre, where derivatives are taken. (x, y): point where the value is wanted. h = x - a, k = y - b. f_x, f_y: first partial derivatives. f_{xx}, f_{xy}, f_{yy}: second. n: order. u, v: short names for x - 1, y - 2 in the check. deeper only: t: how far along the segment, g: f along the segment

## To remember
- order 2 bracket: 1, 2, 1. order 3: 1, 3, 3, 1. in front: \frac{1}{2!}, \frac{1}{3!}
- all derivatives at the centre
- order 1 = tangent plane; order 2 adds the bending
- polynomial: series ends, exact once the order reaches the degree. others: approximation, good near the centre
- method: table, substitute, check at one other point

## Test yourself (answers in the closed aside)
1. f(x, y) = x^2y + 3y - 2 in powers of (x - 1) and (y + 2) -> centre (1, -2). f = -10. f_x = 2xy = -4, f_y = x^2 + 3 = 4. f_{xx} = 2y = -4, f_{xy} = 2x = 2, f_{yy} = 0. f_{xxy} = 2, other third ones 0. result: -10 - 4(x - 1) + 4(y + 2) - 2(x - 1)^2 + 2(x - 1)(y + 2) + (x - 1)^2(y + 2). last coefficient: \frac{3 \cdot 2}{6} = 1. check at (0, 0): -10 + 4 + 8 - 2 - 4 + 2 = -2 = f(0, 0)
2. \ln(1 + x + 2y) about (0, 0) up to order 2, for 1 + x + 2y > 0; value at (0.1, 0.05) -> f = 0, f_x = 1, f_y = 2, f_{xx} = -1, f_{xy} = -2, f_{yy} = -4. x + 2y - \frac{1}{2}(x^2 + 4xy + 4y^2). at the point: 0.2 - 0.02 = 0.18. true \ln 1.2 = 0.1823 (rounded)
3. only numbers known: at (3, 1): f = 5, f_x = 2, f_y = -1, f_{xx} = 4, f_{xy} = 3, f_{yy} = -2. estimate f(3.1, 0.8) to order 2 -> h = 0.1, k = -0.2. 5 + 0.2 + 0.2 + \frac{1}{2}(0.04 - 0.12 - 0.08) = 5.4 - 0.08 = 5.32
4. number in front of h^2k^2f_{xxyy} in the series, with \frac{1}{4!} worked in -> \frac{6}{24} = \frac{1}{4}
5. exact or only near the centre? (i) x^2y^3 to order 5 about (2, 1); (ii) x^2y^3 to order 4 about (2, 1); (iii) \sin(xy) to order 4 about (0, 0) -> (i) exact, degree 2 + 3 = 5; (ii) approximation, one order missing; (iii) approximation, no order is enough
6. from an earlier post: name of the surface given by orders 0 and 1, and the slope it has in x -> tangent plane, slope f_x(a, b)
7. from memory: draw (a, b) and (x, y) with h and k marked; under it the two rows 1, 2, 1 and 1, 3, 3, 1 with their powers of h and k -> as in the two figures
