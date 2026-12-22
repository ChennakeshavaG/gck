# Facts for "The mean value theorem, Rolle's theorem and the Taylor remainder"

Fragments on purpose: facts only, no wording to reuse. Real numbers throughout. All numbers exact unless marked rounded.

## Links (full addresses, use each once or more)
- derivative, chord, tangent, derivative rules, the exponential: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- Taylor polynomial T_n, tangent line, parabola, cubic, f^{(k)}, factorial: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/
- Taylor series, Maclaurin series, when the series equals the function, error bound stated without proof: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/
- differentiable, a corner in a loss: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- setting a slope to zero to find the lowest point: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/

## The problem
- Taylor polynomial (link): a function replaced by a few terms built at one point. question left open: how far off is the answer when the true value is not known?
- answer: a formula for the error, the remainder. built from two smaller theorems about slopes: Rolle's theorem, the mean value theorem
- where it leads: same series in two variables, then finding maxima and minima of a function of several variables, which is what lowering a network's cost needs. groundwork for support vector machines too
- reminder, two lines only (links): about x = a, f(x) \approx f(a) + (x - a)f'(a) + \frac{(x - a)^2}{2!}f''(a) + \cdots. about a = 0: Maclaurin series
- stop after the first-derivative term: a straight line, the tangent. after the second: a parabola. after the third: a cubic (degree lower if that derivative is 0 at a)
- letter: the centre is a here, x_0 in the earlier posts. same thing

## The mean value theorem. Figure `chord`
- familiar case: 120 km driven in 2 hours, average speed 60 km/h. at some moment the speed is exactly 60 km/h. driving always below 60 gives less than 120 km, always above 60 gives more; speed changes without skipping values
- average speed = slope of the chord of the distance curve. speed at one moment = slope of the tangent
- chord: line through (a, f(a)) and (b, f(b)) (link). slope \frac{f(b) - f(a)}{b - a}
- theorem. conditions: a < b; f continuous on the closed interval [a, b], both ends included; f differentiable on the open interval (a, b), ends not needed. then at least one c with a < c < b and

  f'(c) = \frac{f(b) - f(a)}{b - a}

- continuous: no breaks or jumps in the graph. differentiable: a slope at every point there, a smooth graph with no sharp corners (link)
- differentiable at a point -> continuous at that point. so the continuity condition adds something only at the two ends
- in the picture: at c the tangent is parallel to the chord
- `chord`: curve, chord from a to b, parallel tangent at c. c not halfway in this curve
- says that a c exists. does not say where, or how many. more than one possible
- a way to remember it: tangent-line formula f(a) + (x - a)f'(a), slope taken at c instead of a, then x = b: f(b) = f(a) + (b - a)f'(c). exact, with an equals sign. rearranged: the theorem
- this is a memory aid, no proof: it assumes the c it should show. proof comes from Rolle's theorem, below

## Worked example
- f(x) = x^2 on [1, 3]. a polynomial: continuous and differentiable everywhere, both conditions hold
- question for the reader: find c before reading on
- chord slope: \frac{9 - 1}{3 - 1} = \frac{8}{2} = 4
- f'(x) = 2x. set equal to the chord slope: 2c = 4, c = 2. between 1 and 3, as promised
- for x^2 on any [a, b]: chord slope \frac{b^2 - a^2}{b - a} = a + b, so c = \frac{a + b}{2}, the midpoint. special to polynomials of degree 2
- another function, other place: x^3 on [0, 3]: chord slope \frac{27 - 0}{3} = 9, 3c^2 = 9, c = \sqrt{3} = 1.732 (rounded), midpoint is 1.5. c = -\sqrt{3} solves the equation too but lies outside (0, 3): rejected

## Rolle's theorem. Figure `rolle`
- question for the reader: what does the theorem say when f(a) = f(b)?
- top of the fraction is 0: f'(c) = \frac{0}{b - a} = 0
- Rolle's theorem. conditions: a < b, f continuous on [a, b], differentiable on (a, b), and f(a) = f(b). then at least one c with a < c < b and f'(c) = 0
- slope 0: tangent horizontal, parallel to the x-axis
- the special case of the mean value theorem with a level chord
- example: q(x) = x^2 - 4x + 3 on [1, 3]. q(1) = 1 - 4 + 3 = 0, q(3) = 9 - 12 + 3 = 0, equal. q'(x) = 2x - 4 = 0 at c = 2
- used again below: between two places where a differentiable function is 0, its derivative is 0 somewhere
- `rolle`: a hump level at its top, a dip level at its bottom, and x^3 level at 0, which is neither

## Maxima, minima and what a zero slope says
- fact: a highest or lowest value at a point strictly inside the interval, with f differentiable at that point -> slope there is 0
- so to find a maximum or minimum: set f'(x) = 0 and solve (link: finding the lowest point)
- the other direction fails: slope 0 does not mean a maximum or minimum. x^3: slope 3x^2, 0 at x = 0, yet x^3 is below 0 on the left and above 0 on the right
- stationary point: a point where f' = 0. stationary points are candidates; a further test decides which kind each one is
- f' = 0 misses two kinds of place: the ends of an interval, and points with no slope, such as a corner. the tent below has its highest point at a corner

## Why both conditions are needed. Figure `fails`
- corner: tent on [0, 2]: f(x) = x for 0 \le x \le 1, f(x) = 2 - x for 1 < x \le 2. f(0) = f(2) = 0. continuous, no slope at x = 1
- question for the reader: chord slope 0; where is the slope of the tent 0? -> nowhere. slope 1 before the top, -1 after, none at the top. it goes from 1 to -1 with no value between
- jump: f(x) = x for 0 \le x < 1, f(1) = 0. f(0) = f(1) = 0. differentiable on (0, 1) with slope 1 everywhere. not continuous at the end x = 1. no c. reason for asking for continuity on the closed interval
- `fails`: both graphs; the number beside each line is its slope; hollow ring: point left out; filled dot below it: actual value at 1
- a condition broken: the guarantee is gone. a c may still exist by luck: \lvert x^2 - 1 \rvert on [-2, 2]: corners at -1 and 1, both ends 3, still slope 0 at x = 0
- slope at the ends not needed: \sqrt{x} on [0, 1]: no slope at 0 (vertical tangent), conditions hold. chord slope 1, \frac{1}{2\sqrt{c}} = 1, c = \frac{1}{4}

## The mean value theorem proved from Rolle's theorem. Figure `tilt`
- idea: subtract the chord from f. what is left has equal ends, so Rolle's theorem applies
- m = \frac{f(b) - f(a)}{b - a}, chord line: f(a) + m(x - a)
- g(x) = f(x) - f(a) - m(x - a): the height of the curve above the chord, negative when below
- g(a) = f(a) - f(a) - 0 = 0
- g(b) = f(b) - f(a) - m(b - a) = 0, as m(b - a) = f(b) - f(a)
- g continuous on [a, b], differentiable on (a, b): f minus a straight line keeps both
- Rolle: some c in (a, b) with g'(c) = 0. g'(x) = f'(x) - m. so f'(c) = m. done
- with x^2 on [1, 3]: chord 1 + 4(x - 1) = 4x - 3. g(x) = x^2 - 4x + 3: the function q of the Rolle example. same c = 2. g(2) = -1: curve 1 below the chord there
- `tilt`: panel 1 the curve, chord, tangent at 2; panel 2 the difference, same scales, chord now level
- deeper, why Rolle's theorem itself holds: a continuous function on a closed interval [a, b] reaches a highest and a lowest value (known result, not proved here). one of them strictly inside: slope 0 there. both at the ends: f(a) = f(b) makes highest = lowest, f constant, slope 0 everywhere inside
- deeper, why the slope is 0 at an inside highest point: chords from the left have slope \ge 0, chords from the right \le 0; both approach the same slope, since f is differentiable there; so it is 0. lowest point: signs swapped

## The Taylor series with a remainder
- keep n terms, k = 0 to n - 1: the Taylor polynomial T_{n-1}, highest power n - 1
- theorem (Taylor's theorem, remainder in Lagrange's form). conditions: f, f', \ldots, f^{(n-1)} continuous on [a, b]; f^{(n)} exists on (a, b); n = 1, 2, 3, \ldots. then some c with a < c < b and

  f(b) = \sum_{k=0}^{n-1}\frac{f^{(k)}(a)}{k!}(b - a)^k + \frac{f^{(n)}(c)}{n!}(b - a)^n

- a: centre. b: the place where the value is wanted. works for b on the left of a too, with c between b and a and the conditions on that stretch
- last term: the remainder, R_n = \frac{f^{(n)}(c)}{n!}(b - a)^n. exactly the error, true value minus polynomial, after n terms
- looks like the next term of the series, with the derivative taken at c instead of a
- n = 1: f(b) = f(a) + f'(c)(b - a): the mean value theorem
- c not known, depends on f, a, b and n. but known to lie between a and b: enough for limits on the error
- bound: if \lvert f^{(n)}(x) \rvert \le M for every x between a and b, then \lvert R_n \rvert \le \frac{M\lvert b - a \rvert^n}{n!}. same bound as in the Taylor series post (link), where n + 1 stands for this n
- remainder going to 0 as n grows, for a fixed b: exactly the case where the series equals the function at b (link)

## Where the remainder comes from. Figure `zeros`. deeper
- plan: subtract from f a polynomial that matches it at a (value and first n - 1 derivatives) and also hits f(b); then Rolle's theorem n times
- P(x) = T_{n-1}(x) + K(x - a)^n. K: one constant, chosen so that P(b) = f(b): K = \frac{f(b) - T_{n-1}(b)}{(b - a)^n}
- F(x) = f(x) - P(x)
- at a: F(a) = F'(a) = \cdots = F^{(n-1)}(a) = 0. reason: T_{n-1} matches these at a (link), and (x - a)^n has all derivatives below the n-th equal to 0 at a
- at b: F(b) = 0 by the choice of K
- F is 0 at a and b -> Rolle: F'(c_1) = 0, c_1 between a and b
- F' is 0 at a and c_1 -> Rolle: F''(c_2) = 0, c_2 between a and c_1
- continue: after n uses F^{(n)}(c) = 0, c between a and b
- F^{(n)}(x) = f^{(n)}(x) - n!\,K. reason: T_{n-1} has degree at most n - 1, its n-th derivative is 0; n-th derivative of (x - a)^n is n!
- so K = \frac{f^{(n)}(c)}{n!}. put into f(b) = P(b) = T_{n-1}(b) + K(b - a)^n: the theorem
- `zeros`: n = 3, one row for each of F, F', F'', F'''. dots are zeros; two arrows lead to the new zero between them. drawn to scale for e^x with a = 0, b = 0.5: c_1 = 0.377, c_2 = 0.254, c = 0.130 (rounded)

## Using the remainder: e^{0.5}. Figure `gap`
- f(x) = e^x, a = 0, b = 0.5, three terms, n = 3. every derivative is e^x (link), value 1 at 0
- T_2(0.5) = 1 + 0.5 + \frac{0.5^2}{2} = 1.625
- question for the reader: how large can the error be, without knowing e^{0.5}?
- R_3 = \frac{e^c}{3!}(0.5)^3 = \frac{e^c}{48}, 0 < c < 0.5
- e^x increases: 1 < e^c < e^{0.5}. and e < 4 gives e^{0.5} < 2. so \frac{1}{48} < R_3 < \frac{2}{48}
- 0.0208 < R_3 < 0.0417 (rounded). positive: 1.625 is too small
- e^{0.5} lies between 1.6458 and 1.6667 (rounded), found with no table and no calculator value of e^{0.5}
- true value 1.6487, true error 1.6487 - 1.6250 = 0.0237 (rounded): inside the limits
- with e^{0.5} = 1.6487 known, tighter upper limit: \frac{1.6487}{48} = 0.0343 (rounded)
- the c that makes it exact: e^c = 48 \cdot 0.02372127 = 1.1386, c = 0.130 (rounded), between 0 and 0.5. known only because the true value is known

| Order | Value at 0.5 | Error |
| --- | --- | --- |
| 1 | 1.5 | 0.1487 |
| 2 | 1.625 | 0.0237 |
| 3 | 1.6458 | 0.0029 |

- `gap`: panel 1, e^x with T_1, T_2, T_3 about 0; panel 2, the values at 0.5 on a number line, each bar the remainder left
- how many terms for an error below 0.001? bound \frac{2 \cdot 0.5^n}{n!}: n = 4 gives 0.0052, n = 5 gives 0.00052 (rounded). five terms are enough. T_4(0.5) = 1.6484375, true error 0.00028 (rounded)
- order decided before computing: the use of the bound in programs that evaluate e^x or \sin x

## Symbols
- f: the function. a, b: ends of the interval; in the Taylor part a is the centre, b the place of the value. c: a point between, not known in advance. m: chord slope. g: f minus its chord. k: term index. n: number of terms kept. f^{(k)}: k-th derivative. T_{n-1}: Taylor polynomial of order n - 1. R_n: remainder after n terms. M: limit on the size of f^{(n)}. P: matching polynomial, K: its last coefficient, F = f - P

## To remember
- mean value theorem: a tangent parallel to the chord. continuous on [a, b], differentiable on (a, b)
- Rolle: the same with equal ends, slope 0
- slope 0: candidates for maximum and minimum, no more
- mean value theorem = Rolle after subtracting the chord. Taylor with remainder = Rolle used n times
- remainder: next term with the derivative at an unknown c between; limits on that derivative give limits on the error

## Test yourself (answers in the closed aside)
1. f(x) = \sqrt{x} on [1, 9]: check the conditions, find c -> continuous and differentiable for x > 0. slope \frac{3 - 1}{8} = \frac{1}{4}. \frac{1}{2\sqrt{c}} = \frac{1}{4}, \sqrt{c} = 2, c = 4
2. f(x) = x^3 on [-2, 2]: every c -> slope \frac{8 - (-8)}{4} = 4. 3c^2 = 4, c = \pm\frac{2}{\sqrt{3}} = \pm 1.155 (rounded). both inside: two points
3. f(x) = \lvert x \rvert on [-1, 1]: ends equal, no point with slope 0. which condition fails? -> differentiable: corner at 0. slopes only -1 and 1
4. f'(2) = 0 for some f. is there a maximum or minimum at 2? -> not certain. stationary point, a candidate. (x - 2)^3 has slope 0 at 2 and neither
5. \ln 1.1 from T_2 about a = 1: value, and limits on the error (f'''(x) = \frac{2}{x^3}) -> f(1) = 0, f'(1) = 1, f''(1) = -1: 0.1 - 0.005 = 0.095. R_3 = \frac{2}{c^3} \cdot \frac{0.001}{6} = \frac{0.001}{3c^3}, 1 < c < 1.1: between 0.00025 and 0.00033 (rounded). true value 0.09531 (rounded), error 0.00031
6. which theorem fits: (i) a function 0 at x = 1 and x = 4, smooth between, must be level somewhere; (ii) the error of a parabola standing in for \cos x; (iii) a car covers 90 km in 1 hour, so it reads exactly 90 km/h at some moment -> Rolle; Taylor with remainder; mean value theorem
7. from memory: draw a curve with its chord from a to b and the parallel tangent at c; below it the same curve minus the chord -> two pictures, c at the same x, second tangent horizontal
