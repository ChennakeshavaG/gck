# Facts for "The derivative, the power rule and the rules for combining functions"

Fragments on purpose: facts only, no wording to reuse. Functions of one real variable, real values, throughout. sin^{-1} written \sin^{-1}.

## Links (full addresses, use each once or more)
- slope of a straight line, rise over run: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- tangent to a curve, slope of a curve at a point, sign of the slope, minima and maxima: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- gradient descent, where derivatives get used: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- maximum likelihood (choosing the weights that make the observed labels most likely): /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- chain rule, short refresher: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- the same rules at work on activation functions and losses: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/

## The problem
- many learning methods: a model with adjustable numbers (parameters), and an objective function, one number for how good or bad the model is. training = find parameters making the objective as good as possible = an optimisation problem
- examples: linear regression; fitting a curve by choosing its weights to maximise the likelihood (link); auto-encoder = a neural network that squeezes data into fewer numbers and rebuilds it, used for dimensionality reduction (fewer numbers per item) and compression
- needed for that: how the objective changes when a parameter changes a little = a slope. path: derivative (one variable), then gradient (many variables), then gradient descent (link)
- this post: what the derivative is, and rules that give it without going back to the definition each time

## From chord to tangent. Figures `rise`, `chords`
- straight line: one slope everywhere, (y_2 - y_1)/(x_2 - x_1) (link). curve: slope changes from point to point
- two points on the curve y = f(x): (x, f(x)) and (x + h, f(x + h)). h = horizontal gap, not 0
- chord = straight line through two points of the curve. slope of the chord = (f(x + h) - f(x)) / ((x + h) - x) = (f(x + h) - f(x)) / h
- `rise`: chord with its run h and its rise f(x + h) - f(x). place at the slope formula
- question for the reader before `chords`: what happens to the chord as h is made smaller, 1, then 0.5? -> second point slides along the curve towards the first; chord turns towards the tangent (link: straight line touching the curve there, in the curve's own direction)
- numbers, y = x^2 at x = 1: chord slope = ((1 + h)^2 - 1)/h = (2h + h^2)/h = 2 + h, for h not 0

| h | second point | slope of the chord |
| --- | --- | --- |
| 1 | (2, 4) | 3 |
| 0.5 | (1.5, 2.25) | 2.5 |
| 0.1 | (1.1, 1.21) | 2.1 |
| 0.01 | (1.01, 1.0201) | 2.01 |

- settles at 2 = slope of the tangent at x = 1
- `chords`: four panels, same curve, h = 1, 0.5, 0.1, then the tangent alone. blue = chord (tangent in panel 4), dashed = the tangent for comparison. horizontal and vertical scales differ, so read the slope from the number, not from the angle

## The definition
- derivative of f at x: f'(x) = \frac{df}{dx} = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
- limit as h goes to 0: the value the fraction gets as close to as wanted when h is small enough. h itself never 0: that gives 0/0, no value
- geometrically: slope of the tangent at (x, f(x))
- exists only when the limit exists: same value for h shrinking from the positive side and from the negative side. y = x^2 at 1, h = -0.1: chord slope 1.9; also heading for 2. all rules below assume the derivatives in them exist
- fails: f(x) = |x| at x = 0. h > 0 gives h/h = 1, h < 0 gives -h/h = -1. no single value, no derivative at 0. a corner
- f differentiable at x = has a derivative there
- notation, all the same thing: \frac{df}{dx}, \frac{d}{dx} f, f'(x) read "f dash" (also "f prime"). \frac{d}{dx} = instruction "differentiate what follows with respect to x"
- the derivative is itself a function of x: one slope for every x. f'(1) = its value at x = 1. differentiate first, then put the number in
- sign: positive, f rises to the right, uphill = larger x. negative, uphill = smaller x. 0, flat at that point. so in one variable the derivative's sign gives the direction of steepest ascent. same idea for many variables: the gradient, later this week (no link)

## Derivative of x^2 as a picture. Figure `grow`
- square of side x, area x^2. side grows to x + h (picture: x and h positive)
- added area = two strips x by h, plus corner h by h = 2xh + h^2
- divided by h: 2x + h. h to 0: 2x
- so \frac{d}{dx} x^2 = 2x. at x = 1: 2, matching the chords
- the 2 = two strips; the corner vanishes, since h^2 / h = h goes to 0

## The power rule, proved for n = 1, 2, 3, ...
- wanted: \frac{d}{dx} x^n = \lim_{h \to 0} \frac{(x + h)^n - x^n}{h}. numerator of the form a^n - b^n with a = x + h, b = x
- factorising a^n - b^n:
  - a^2 - b^2 = (a - b)(a + b)
  - a^3 - b^3 = (a - b)(a^2 + ab + b^2)
  - a^4 - b^4 = (a - b)(a^3 + a^2 b + a b^2 + b^3)
  - multiplying out: everything cancels except first and last
- question for the reader before the answer: write a^5 - b^5 the same way -> (a - b)(a^4 + a^3 b + a^2 b^2 + a b^3 + b^4). easy slip: a^2 b^3 in the fourth place; there the powers would add to 5, each term's powers must add to 4

| term, for n = 5 | power of a | power of b |
| --- | --- | --- |
| a^4 | 4 | 0 |
| a^3 b | 3 | 1 |
| a^2 b^2 | 2 | 2 |
| a b^3 | 1 | 3 |
| b^4 | 0 | 4 |

- pattern: power of a falls by one, power of b rises by one, sum always n - 1. number of terms in the second bracket: 2, 3, 4, 5 for n = 2, 3, 4, 5; in general n
- check with numbers: 5^3 - 3^3 = 125 - 27 = 98; (5 - 3)(25 + 15 + 9) = 2 x 49 = 98
- general: a^n - b^n = (a - b)(a^{n-1} + a^{n-2} b + a^{n-3} b^2 + ... + b^{n-1}), n a natural number
- the proof in steps:
  1. a = x + h, b = x: a - b = (x + h) - x = h
  2. fraction = \frac{h [ (x+h)^{n-1} + (x+h)^{n-2} x + ... + x^{n-1} ]}{h}
  3. h cancels, allowed since h is not 0 inside the limit. left: (x+h)^{n-1} + (x+h)^{n-2} x + (x+h)^{n-3} x^2 + ... + x^{n-1}
  4. no h in a denominator any more, no 0/0. a sum of powers changes smoothly with h, so its limit is its value at h = 0
  5. h = 0: x^{n-1} + x^{n-2} x + x^{n-3} x^2 + ... + x^{n-1}. same base, powers add: each term is x^{n-1}
  6. n equal terms: n x^{n-1}
- result: \frac{d}{dx} x^n = n x^{n-1}. in use: bring the power down in front, lower the power by one
- n = 2 in the proof: two terms, x + x = 2x: the two strips of `grow`

## The power rule in use
- the proof covers n = 1, 2, 3, ... only. the rule itself holds for every real n when x > 0. needs a different proof for other n (not given here). negative whole n: also for x < 0, not at x = 0
- quick checks for the reader:
  - x -> 1 (n = 1, x^0 = 1)
  - x^3 -> 3x^2
  - x^5 -> 5x^4. at x = 2: 80
- x^{-2} = 1/x^2, x not 0: (-2) x^{-2-1} = -2 x^{-3} = -2/x^3. at x = 2: -0.25. easy slip: -2 - 1 = -3, not -1
- \sqrt{x} = x^{1/2}, x > 0: (1/2) x^{1/2 - 1} = (1/2) x^{-1/2} = \frac{1}{2\sqrt{x}}. at x = 4: 1/4 = 0.25; from the definition with h = 0.01: (\sqrt{4.01} - 2)/0.01 = 0.2498. at x = 0 no derivative: tangent vertical
- habit: rewrite roots and fractions as powers first, then one rule does it all
- does not apply to 2^x: there the variable is in the power, x^n has it in the base

## Rules for combining functions
- c = a constant (a fixed number). f, g differentiable at x

### Constant: \frac{d}{dx} c = 0
- from the definition: (c - c)/h = 0 for every h not 0. graph a flat line, slope 0
- power rule on x^0 = 1 gives 0 x^{-1} = 0 too, but only for x not 0, since x^{-1} has no value at 0; the definition covers every x

### Constant multiple: \frac{d}{dx}(c f(x)) = c f'(x)
- 2f = f + f, so derivative f' + f' = 2f'
- any real c, whole or not: c comes out of the fraction, c (f(x+h) - f(x))/h
- 7x^3 -> 21x^2

### Sum and difference: \frac{d}{dx}(f(x) \pm g(x)) = f'(x) \pm g'(x)
- why: the fraction for f + g splits into the fraction for f plus the fraction for g
- so any polynomial goes term by term. x^3 - 4x^2 + 7x - 5 -> 3x^2 - 8x + 7. at x = 2: 12 - 16 + 7 = 3

### Product: \frac{d}{dx}(f(x) g(x)) = f(x) g'(x) + g(x) f'(x). Figure `strips`
- in words: first times derivative of second, plus second times derivative of first
- why, as areas: rectangle with sides f(x) and g(x), area = the product. x grows by h: f grows by p = f(x+h) - f(x), g grows by q = g(x+h) - g(x)
- added area = f q + g p + p q. exactly true for any signs; picture drawn for positive ones
- divided by h, h to 0: q/h goes to g', p/h to f'. strips give f g' and g f'. corner: p q / h = (p/h) q goes to f' times 0 = 0
- not f' g'. test: x^2 times x^3 = x^5. right: x^2 (3x^2) + x^3 (2x) = 5x^4. wrong: 2x (3x^2) = 6x^3
- `strips`: rectangle growing on two sides; the two strips are the two terms of the rule; the corner drops out

### Quotient: \frac{d}{dx}\left(\frac{f(x)}{g(x)}\right) = \frac{g(x) f'(x) - f(x) g'(x)}{(g(x))^2}, only where g(x) is not 0
- in words: denominator times derivative of numerator, minus numerator times derivative of denominator, all over the denominator squared
- order matters because of the minus sign: start with the denominator. product rule: order free
- example \frac{x^2}{x + 1}, x not -1: \frac{(x + 1)(2x) - x^2 (1)}{(x + 1)^2} = \frac{x^2 + 2x}{(x + 1)^2}. at x = 1: 3/4
- shortcut: a fraction with only a power below needs no quotient rule. 1/x^2 = x^{-2}, power rule
- deeper: where it comes from. k = f/g, so f = k g. product rule: f' = k g' + g k'. solve: k' = (f' - k g')/g = (g f' - f g')/g^2. (assumes k has a derivative, which it does when f and g do and g is not 0)

### Chain rule: named only
- function inside a function, such as \sin(e^x): \frac{d}{dx} f(g(x)) = f'(g(x)) g'(x). its own post later this week (no link to it); short refresher at the link

## Derivatives worth knowing by heart. Figure `slopes`
- each can be derived from the limit definition or from the rules above
- angles in radians. in degrees the trigonometric rows pick up a factor \pi/180 (about 0.01745)

| f(x) | f'(x) | where |
| --- | --- | --- |
| \sin x | \cos x | every x |
| \cos x | -\sin x | every x |
| \tan x | \sec^2 x | \cos x not 0 |
| \cot x | -\csc^2 x | \sin x not 0 |
| \sec x | \sec x \tan x | \cos x not 0 |
| \csc x | -\csc x \cot x | \sin x not 0 |
| e^x | e^x | every x |
| a^x | a^x \ln a | every x; a > 0 |
| \ln \lvert x \rvert | 1/x | x not 0 |
| \sin^{-1} x | \frac{1}{\sqrt{1 - x^2}} | -1 < x < 1 |

- question for the reader before `slopes`: derivative of \sin x, from memory? -> \cos x
- `slopes`: top \sin x with tangents at 0, 1.57, 3.14, 4.71, 6.28 radians (0, \pi/2, \pi, 3\pi/2, 2\pi). their slopes 1, 0, -1, 0, 1. bottom \cos x: exactly those heights at those points. same scale on both axes
- names: \sec x = 1/\cos x, \csc x = 1/\sin x, \cot x = \cos x/\sin x. \sin^{-1} x = inverse sine, the angle whose sine is x; not 1/\sin x. \ln = logarithm to base e, e = 2.718 (rounded)
- memory aid: the three names starting with "co" (cosine, cotangent, cosecant) get a minus sign. only an aid: the minus comes out of the limit, not out of the name
- deeper, where the minus comes from: \cos(x + h) = \cos x \cos h - \sin x \sin h. so (\cos(x+h) - \cos x)/h = \cos x \frac{\cos h - 1}{h} - \sin x \frac{\sin h}{h}. as h goes to 0: \frac{\sin h}{h} goes to 1 and \frac{\cos h - 1}{h} to 0 (at h = 0.01: 0.99998 and -0.005). left: -\sin x. same method for sine, \sin(x + h) = \sin x \cos h + \cos x \sin h, gives \cos x with a plus
- \tan from the quotient rule: \sin x/\cos x -> \frac{\cos x \cos x + \sin x \sin x}{\cos^2 x} = \frac{1}{\cos^2 x} = \sec^2 x, by \sin^2 x + \cos^2 x = 1
- e^x: its own derivative and its own integral: \int e^x dx = e^x + C, C any constant. height of the curve = slope of the curve at every x. integral here = function whose derivative is the given one
- same property for every constant multiple c e^x, and for no other functions
- a^x with a = e: \ln e = 1, back to e^x. 2^x -> 2^x \ln 2; at x = 3: 8 x 0.6931 = 5.545

## Worked example: x^2 e^x
- a product: first x^2, second e^x. their derivatives: 2x and e^x
- question for the reader: try it before reading on
- \frac{d}{dx}(x^2 e^x) = x^2 \frac{d}{dx} e^x + e^x \frac{d}{dx} x^2 = x^2 e^x + e^x (2x) = e^x (x^2 + 2x)
- both forms right; e^x taken out since both terms have it
- check at x = 1: 3e = 8.155 (rounded). chord with h = 0.001: 8.164
- general one-line check for any derivative by hand: pick an x, a small h such as 0.001, compute (f(x+h) - f(x))/h, compare. close, not equal, since h is not 0

## Which rule (table)

| the function looks like | rule |
| --- | --- |
| a power of x, a root, 1 over a power | power rule |
| terms added or subtracted | one term at a time |
| a number times a function | number stays, differentiate the rest |
| two functions of x multiplied | product rule |
| one function of x over another | quotient rule |
| a function inside a function | chain rule |

## Symbols
- h: horizontal gap between the two points. \lim_{h \to 0}: limit as h goes to 0. f'(x), \frac{df}{dx}: derivative. n: the power. c: a constant. p, q: growth of f and of g when x grows by h (only for `strips`). a, b: the two numbers in a^n - b^n; in a^x, a = the base, any positive number

## Test yourself (answers in the closed aside)
1. y = x^2 at x = 3. slope of the chord for h = 1 and h = 0.1; slope of the tangent. -> chord slope = 6 + h: 7 and 6.1. tangent 6
2. from the definition, derivative of x^3. where does the 3 come from? -> ((x+h)^3 - x^3)/h = (x+h)^2 + (x+h)x + x^2. h to 0: x^2 + x^2 + x^2 = 3x^2. three terms in the second bracket of a^3 - b^3
3. differentiate 3\sqrt{x} + 5/x, x > 0. value at x = 4. -> powers: 3x^{1/2} + 5x^{-1}. derivative \frac{3}{2\sqrt{x}} - \frac{5}{x^2}. at 4: 0.75 - 0.3125 = 0.4375
4. differentiate x \sin x. -> x \cos x + \sin x. (\cos x alone is the slip of multiplying the two derivatives)
5. differentiate \frac{e^x}{x}, x not 0. where is the slope 0? -> \frac{x e^x - e^x}{x^2} = \frac{e^x (x - 1)}{x^2}. 0 at x = 1, since e^x is never 0
6. which rule for each: x^7, 7^x, x \cdot 7^x, and why is x \cdot 7^{x-1} wrong for 7^x? -> power rule, 7x^6. table row a^x, 7^x \ln 7. product rule, x 7^x \ln 7 + 7^x. the power rule needs the variable in the base and a fixed power; in 7^x the variable is the power
7. sketch \sin x from 0 to 2\pi, mark where its slope is 1, 0 and -1, then draw the curve of the slopes under it. -> slope 1 at 0 and 2\pi, 0 at \pi/2 and 3\pi/2, -1 at \pi. the curve of slopes is \cos x
