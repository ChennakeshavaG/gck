# Facts for "Maxima, minima and saddle points with the Hessian"

Fragments on purpose: facts only, no wording to reuse. Real numbers throughout. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- two-variable Taylor series, h and k form, second partial derivatives f_{xx}, f_{xy}, f_{yy}, when f_{xy} = f_{yx}, order 2 part as row times matrix times column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/
- stationary point in one variable, x^3 at 0, Rolle's theorem: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/
- partial derivative, gradient, tangent plane, contour line: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- determinant, 2 by 2 and 3 by 3: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- multiplying one row by a number multiplies the determinant by it: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/
- eigenvalues and eigenvectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- symmetric matrix, positive definite, positive eigenvalues: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/
- quadratic form: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/
- loss of one linear neuron as a bowl: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/

## The problem. Figure `surfaces`
- familiar case: walking in hills in fog, ground level under your feet. three possible places: bottom of a hollow, top of a hill, a mountain pass (path climbs ahead and behind, ground drops left and right)
- level ground alone does not say which. needed: how the ground bends on every side
- three functions, all with height 0 and both slopes 0 at (0, 0): x^2 + y^2, -x^2 - y^2, x^2 - y^2
- one step to (1, 0): 1, -1, 1. one step to (0, 1): 1, -1, -1
- `surfaces`: solid coloured curve: rises from the centre; dashed curve: falls from the centre; dot: the centre. minimum: both rise. maximum: both fall. saddle: along x rises, along y falls
- the figure marks only two directions; other directions matter too (shown further on)

## Maximum, minimum, saddle point: exact meaning
- minimum at (a, b), local: f(a + h, b + k) - f(a, b) \ge 0 for every small (h, k)
- strict minimum: > 0 for every small (h, k) other than (0, 0). the kind the test below finds
- maximum: \le 0; strict maximum: < 0
- "small": within some distance of (a, b). about nearby points only, nothing said about points far away
- stationary point: f_x = 0 and f_y = 0, gradient all zeros
- saddle point: a stationary point with higher values and lower values as near to it as you like
- why both slopes are 0 at a maximum or minimum: hold y = b; f(x, b) is a function of x alone with a maximum or minimum at x = a, so its slope there is 0 (link post 01). same for y with x = a. condition: point inside the region where f is defined, not on its edge; f_x and f_y exist there
- other direction fails: x^2 - y^2 has both slopes 0 at (0, 0) and is neither. stationary points: candidates only

## One variable first
- f'(a) = 0, small h: f(a + h) - f(a) \approx \frac{h^2}{2}f''(a)
- h^2 > 0 for h \ne 0. sign of the difference = sign of f''(a)
- f''(a) > 0: minimum. f''(a) < 0: maximum. f''(a) = 0: no decision (x^3, x^4, -x^4 at 0: neither, minimum, maximum)
- plan for two variables: same idea; three second derivatives and many directions in place of one number

## Two variables: the sign of Q
- series (link post 02): f(a + h, b + k) = f(a, b) + hf_x + kf_y + \frac{1}{2!}\{h^2f_{xx} + 2hkf_{xy} + k^2f_{yy}\} + \cdots, derivatives at (a, b)
- at a stationary point: hf_x + kf_y = 0
- keep order 2, drop order 3 and above: f(a + h, b + k) - f(a, b) \approx \frac{1}{2}Q
- Q = h^2f_{xx} + 2hkf_{xy} + k^2f_{yy}
- condition: second partial derivatives continuous near (a, b)
- why dropping is fair: halve h and k: order 2 terms become \frac{1}{4} of what they were, order 3 terms \frac{1}{8}. close enough to (a, b), Q wins, as long as Q is not 0. in a direction where Q = 0, the dropped terms decide
- Q > 0 for every (h, k) \ne (0, 0): minimum. Q < 0 for every one: maximum. Q > 0 for some, < 0 for others: saddle point
- \frac{1}{2} is positive, no effect on the sign

## Checking along x and along y is not enough. Figure `neighbours`
- x^2 + xy + y^2 and x^2 + 4xy + y^2, both at (0, 0), both stationary, f(0, 0) = 0
- f_{xx} = 2, f_{yy} = 2 for both. f_{xy} = 1 for the first, 4 for the second
- question for the reader: both rise along x and along y; is each a minimum?
- `neighbours`: heights at (h, k), each of h and k being -1, 0 or 1. h across, k up. shaded: below the centre
- first: 1 and 3, all above 0. second: 1 along the axes, 6 at (1, 1) and (-1, -1), -2 at (1, -1) and (-1, 1)
- second: a saddle point, hidden from anyone looking only along the axes. the mixed derivative carries it
- checking eight neighbours not enough either: x^2 - 4xy + \frac{7}{2}y^2: Q = 2h^2 - 8hk + 7k^2. Q = 2 at (1, 0), 7 at (0, 1), 1 at (1, 1), 17 at (1, -1), but -1 at (2, 1)
- infinitely many directions: algebra needed

## Completing the square
- aim: write Q so that its sign can be read off
- start: multiply by f_{xx}: f_{xx}Q = h^2f_{xx}^2 + 2hkf_{xx}f_{xy} + k^2f_{xx}f_{yy}. reason: first term becomes the square of hf_{xx}
- first two terms: start of (p + q)^2 = p^2 + 2pq + q^2 with p = hf_{xx}, q = kf_{xy}. missing: q^2 = k^2f_{xy}^2
- add it and subtract it: nothing changed in total
- f_{xx}Q = h^2f_{xx}^2 + 2hkf_{xx}f_{xy} + k^2f_{xy}^2 - k^2f_{xy}^2 + k^2f_{xx}f_{yy}
- result: f_{xx}Q = (hf_{xx} + kf_{xy})^2 + k^2(f_{xx}f_{yy} - f_{xy}^2)
- name: D = f_{xx}f_{yy} - f_{xy}^2. so f_{xx}Q = (hf_{xx} + kf_{xy})^2 + k^2D
- square: never negative, can be 0. k^2: never negative, 0 when k = 0. only D can bring in a minus sign
- with numbers, x^2 + xy + y^2: 2Q = (2h + k)^2 + 3k^2, D = 3
- with numbers, x^2 - 4xy + \frac{7}{2}y^2: 2Q = (2h - 4k)^2 - 2k^2, D = 14 - 16 = -2. at (2, 1): 0 - 2 = -2, Q = -1. direction (2, 1): exactly where the square is 0

## D > 0: minimum or maximum
- D > 0 forces f_{xx} \ne 0: f_{xx}f_{yy} > f_{xy}^2 \ge 0. also f_{xx} and f_{yy} have the same sign
- right side positive for every (h, k) \ne (0, 0): if k \ne 0, k^2D > 0; if k = 0, then h \ne 0 and (hf_{xx})^2 > 0
- so f_{xx}Q > 0: Q has the sign of f_{xx}, in every direction
- f_{xx} > 0: Q > 0, minimum. f_{xx} < 0: Q < 0, maximum

## D < 0: saddle point
- f_{xx} \ne 0, two directions: k = 0: f_{xx}Q = (hf_{xx})^2 > 0, Q has the sign of f_{xx}. hf_{xx} + kf_{xy} = 0 with k \ne 0: f_{xx}Q = k^2D < 0, Q has the opposite sign
- both signs: saddle point
- f_{xx} = 0: still a saddle. D = -f_{xy}^2 < 0, so f_{xy} \ne 0. example xy at (0, 0): f_{xx} = f_{yy} = 0, f_{xy} = 1, D = -1. xy = 1 at (1, 1), -1 at (1, -1)
- quick case: f_{xx} and f_{yy} of opposite signs: D < 0 at once, no need to work it out
- same signs for f_{xx} and f_{yy}: D needed

## D = 0: no decision
- some direction has Q = 0; there the dropped terms decide
- x^4 + y^4, -x^4 - y^4, x^4 - y^4 at (0, 0): all second derivatives 0, D = 0 for all three. minimum, maximum, saddle
- D = 0: another way needed, such as looking at the values of f near the point directly

## The four cases in one table

At a stationary point (a, b), second partial derivatives continuous near it, all taken at (a, b):

| D = f_{xx}f_{yy} - f_{xy}^2 | f_{xx} | Point |
| --- | --- | --- |
| D > 0 | f_{xx} > 0 | minimum |
| D > 0 | f_{xx} < 0 | maximum |
| D < 0 | any | saddle point |
| D = 0 | any | not decided |

## What the mixed derivative does. Figure `mixed`
- x^2 + cxy + y^2 at (0, 0): f_{xx} = f_{yy} = 2, f_{xy} = c, D = 4 - c^2
- `mixed`: contour maps (link), x and y from -1.5 to 1.5. thin lines: heights 0.25, 1, 2.25. thick coloured lines: height 0, same as the centre. shaded with dashed lines: below the centre, heights -0.25, -1, -2.25
- c = 0: D = 4, circles, minimum
- c = 1: D = 3, ovals, minimum
- c = 2: D = 0, test silent. (x + y)^2: valley with a level floor along y = -x. a minimum, not a strict one
- c = 4: D = -12, saddle: two level lines cross at the centre, low ground in two opposite wedges
- question for the reader, before the figure: at what c does the minimum stop being strict? -> c = 2 (and c = -2)

## Worked example
- f(x, y) = x^2 + xy + y^2 - 3x
- slopes to 0: f_x = 2x + y - 3 = 0, f_y = x + 2y = 0. from the second x = -2y; into the first: -4y + y - 3 = 0, y = -1, x = 2
- f_{xx} = 2, f_{xy} = 1, f_{yy} = 2
- D = 4 - 1 = 3 > 0, f_{xx} = 2 > 0: minimum at (2, -1)
- value: 4 - 2 + 1 - 6 = -3
- check: f(3, -1) = -2, f(2, 0) = -2, both higher
- longer examples with several stationary points: next post of the week (no link, not there yet)

## The Hessian matrix. Figure `entries`
- D is a determinant (link): D = \begin{vmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{vmatrix}
- Hessian matrix, H: the matrix of all second partial derivatives. H = \begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix}. D = \det H
- the matrix left without a name in the post before (link): this one. Q = \begin{bmatrix} h & k \end{bmatrix}H\begin{bmatrix} h \\ k \end{bmatrix}, a quadratic form (link)
- filling it: label rows and columns with the variables; entry = differentiate by the row's variable and the column's variable
- symmetric when f_{xy} = f_{yx}: condition: second partial derivatives continuous near the point
- in general a different matrix at each point: x^2y + y^3: f_{xx} = 2y, f_{xy} = 2x, f_{yy} = 6y. at (1, 2): \begin{bmatrix} 4 & 2 \\ 2 & 12 \end{bmatrix}, \det = 44
- trap: 44 > 0 and 4 > 0, but (1, 2) is not a minimum: f_x = 2xy = 4 there, not 0. test only at stationary points
- question: with three variables? -> 3 by 3, rows and columns x, y, z
- H = \begin{bmatrix} f_{xx} & f_{xy} & f_{xz} \\ f_{xy} & f_{yy} & f_{yz} \\ f_{xz} & f_{yz} & f_{zz} \end{bmatrix}
- `entries`: the 3 by 3 Hessian; shaded: the 2 by 2 one for x and y. mirror pairs across the diagonal
- n variables: n by n. six different entries to work out for n = 3 (not nine), three for n = 2

## Any number of variables: leading principal minors. Figure `minors`
- leading principal minor A_k: determinant of the top-left k by k block of H. A_1 = f_{xx}, A_2 = the 2 by 2 determinant, ..., A_n = \det H
- always from the top-left corner. no other block is used
- two variables: A_1 = f_{xx}, A_2 = D. same test as before
- at a stationary point, second partial derivatives continuous near it:
  - all A_k > 0: minimum
  - signs alternate starting with minus, A_1 < 0, A_2 > 0, A_3 < 0, ...: maximum
  - \det H \ne 0 and neither pattern: saddle point. a zero among the earlier minors changes nothing: a zero fits neither pattern. xy + z^2 at the origin: H = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 2 \end{bmatrix}, A_1 = 0, A_2 = -1, A_3 = -2: a saddle (f = 1 at (1, 1, 0), -1 at (1, -1, 0))
  - \det H = 0: neither pattern can hold, so the two patterns settle nothing. with two variables: not decided. with three or more: can still be a saddle; the signs of the eigenvalues tell (next section)
- why the maximum pattern alternates: f has a maximum where -f has a minimum. Hessian of -f is -H. changing the sign of all k rows of a block multiplies its determinant by (-1)^k (link). so A_1 changes sign, A_2 does not, A_3 does
- trap: "all negative" is not the maximum pattern. -x^2 + y^2 + z^2 at the origin: A_1 = -2, A_2 = -4, A_3 = -8: a saddle
- worked example: f = x^2 + 2y^2 + 3z^2 + 2xy + 2yz at (0, 0, 0)
  - f_x = 2x + 2y, f_y = 4y + 2x + 2z, f_z = 6z + 2y: all 0 at the origin
  - H = \begin{bmatrix} 2 & 2 & 0 \\ 2 & 4 & 2 \\ 0 & 2 & 6 \end{bmatrix}
  - A_1 = 2, A_2 = 8 - 4 = 4, A_3 = 2(24 - 4) - 2(12 - 0) + 0 = 40 - 24 = 16
  - all positive: minimum
  - check without the test: f = (x + y)^2 + (y + z)^2 + 2z^2, a sum of squares, 0 only at the origin
  - -f: A_1 = -2, A_2 = 4, A_3 = -16: maximum
- `minors`: the same H three times, the block growing; its determinant; below, the sign wanted for a minimum and for a maximum
- x^2 + y^2 - z^2 at the origin: 2, 4, -8: neither pattern, \det H \ne 0: saddle

## Link to eigenvalues
- all A_k > 0 for a symmetric matrix: exactly when it is positive definite. name: Sylvester's criterion
- positive definite (link): \mathbf{u}^\top H\mathbf{u} > 0 for every column \mathbf{u} \ne \mathbf{0}. here \mathbf{u}: the step, (h, k) for two variables, so: Q > 0 in every direction
- symmetric matrix: positive definite exactly when all eigenvalues > 0 (link)
- negative definite: \mathbf{u}^\top H\mathbf{u} < 0 for every \mathbf{u} \ne \mathbf{0}; for a symmetric matrix, all eigenvalues < 0. the maximum case
- eigenvalues of both signs: saddle point, whatever \det H is
- x^2 + xy + y^2: H = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, eigenvalues 3 and 1: minimum
- x^2 + 4xy + y^2: H = \begin{bmatrix} 2 & 4 \\ 4 & 2 \end{bmatrix}, eigenvalue 6 along (1, 1), -2 along (1, -1): saddle. same diagonals as 6 and -2 in `neighbours`
- \det H = 0: at least one eigenvalue is 0. two variables: the other eigenvalue has no partner of opposite sign, so never both signs: not decided. three or more variables: one positive and one negative eigenvalue still mean a saddle; otherwise not decided
- why: along the eigenvector of a positive eigenvalue Q > 0, along that of a negative one Q < 0; a third eigenvalue 0 does not undo this
- x^4 + y^2 - z^2 at the origin: H diagonal with 0, 2, -2, the eigenvalues. minors 0, 0, 0, say nothing. still a saddle: up along y, down along z
- shortcut: A_2 < 0 is enough for a saddle, whatever \det H is: Q already takes both signs with steps in x and y only. x^2 - y^2 + z^4 at the origin: minors 2, -4, 0, eigenvalues 2, -2, 0: a saddle

## Why it matters when a network is trained
- gradient descent: step = learning rate times gradient. gradient 0: no step, at a minimum and at a saddle alike
- Hessian of the cost at that point tells the two apart, except when \det H = 0 and its eigenvalues do not have both signs: then it is left open
- one linear neuron with squared error: the cost is a bowl (link), no saddle. networks with hidden layers: saddle points can occur
- deeper: 1000 weights: Hessian 1000 by 1000, a million entries. for large networks the full matrix is too big to write out

## Symbols
- (a, b): the stationary point. h, k: small steps from it in x and y. f_{xx}, f_{xy}, f_{yy}: second partial derivatives at (a, b). Q: h^2f_{xx} + 2hkf_{xy} + k^2f_{yy}, twice the order 2 change in f. D: f_{xx}f_{yy} - f_{xy}^2. H: Hessian matrix. A_k: determinant of its top-left k by k block. c: the number in front of xy in `mixed`. \mathbf{u}: the step as a column

## To remember
- slopes 0 first: gives candidates. second derivatives next: give the type
- D > 0: minimum if f_{xx} > 0, maximum if f_{xx} < 0. D < 0: saddle. D = 0: not decided
- D = \det H, and H = all second partial derivatives, symmetric
- more variables: A_1, A_2, ..., from the top-left. all plus: minimum. minus, plus, minus, ...: maximum. \det H \ne 0 and neither: saddle. \det H = 0: saddle if H has a positive and a negative eigenvalue, otherwise not decided
- f_{xx} and f_{yy} both positive: not enough for a minimum

## Test yourself (answers in the closed aside)
1. stationary point with f_{xx} = -3, f_{xy} = 1, f_{yy} = -2. type? -> D = 6 - 1 = 5 > 0, f_{xx} < 0: maximum
2. x^2 + 3xy + y^2 at (0, 0): type, and one direction in which it goes down -> f_{xx} = 2, f_{xy} = 3, f_{yy} = 2, D = 4 - 9 = -5: saddle. (1, -1): 1 - 3 + 1 = -1
3. Hessian of x^2y + yz^2 + xz at (1, 2, 3). does it say whether the point is a minimum? -> \begin{bmatrix} 2y & 2x & 1 \\ 2x & 0 & 2z \\ 1 & 2z & 2y \end{bmatrix} = \begin{bmatrix} 4 & 2 & 1 \\ 2 & 0 & 6 \\ 1 & 6 & 4 \end{bmatrix}. no: gradient there is (7, 10, 13), not zero, so not a stationary point
4. three variables, stationary point, A_1, A_2, A_3 given: (i) -4, 6, -5; (ii) -4, -6, -5; (iii) 4, 6, 0 -> (i) maximum; (ii) saddle, \det H = -5 \ne 0 and neither pattern; (iii) not decided: \det H = 0, and the eigenvalues do not have both signs. reason: A_1 > 0 and A_2 > 0 make Q > 0 for every step in x and y alone, which leaves room for two positive eigenvalues and the zero one, no negative
5. x^2 + y^4 and x^2 - y^4 at (0, 0): what does the test say, what are they really? -> both: f_{xx} = 2, f_{xy} = 0, f_{yy} = 0, D = 0, not decided. first: both terms never negative, 0 only at the origin: minimum. second: up along x, down along y: saddle
6. from an earlier post: a function of one variable whose slope is 0 at a point that is neither maximum nor minimum -> x^3 at 0
7. from memory: sketch contour lines around a minimum and around a saddle point -> closed rings round the point; two level lines crossing at the point, higher ground in two opposite wedges, lower ground in the other two
