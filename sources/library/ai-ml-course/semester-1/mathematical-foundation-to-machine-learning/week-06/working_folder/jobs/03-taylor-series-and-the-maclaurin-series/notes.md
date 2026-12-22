# Facts for "The Taylor series, the Maclaurin series, and sin x + cos x"

Fragments on purpose: facts only, no wording to reuse. Functions of one real variable, real values, throughout. Angles in radians throughout.

## Links (full addresses, use each once or more)
- Taylor polynomial, order, centre, factorial, k-th derivative, error near x_0 (all explained there, only a one-line reminder here): /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/
- derivatives of sin x, cos x, e^x, sum rule, constant multiple rule, why radians: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/

## The problem
- reminder: T_n(x) = \sum_{k=0}^{n} \frac{(x - x_0)^k}{k!} f^{(k)}(x_0). order n: needs derivatives up to the n-th only
- polynomial of degree d: T_n exact from n = d on. T_6 of x^4: six derivatives, done
- \sin x, \cos x, e^x: derivatives never become 0 for good. no T_n is equal to them on an interval. so: what if the sum never stops?
- two questions then: how to know infinitely many derivatives (answer: find a pattern), and whether an endless sum has a value (answer: convergence)

## Taylor series
- T_\infty(x) = \sum_{k=0}^{\infty} \frac{(x - x_0)^k}{k!} f^{(k)}(x_0)
- same terms as T_n, no last term. \infty on top of \sum: k = 0, 1, 2, ... without end
- needs: f has derivatives of every order at x_0. T_n needed only n of them
- meaning of the endless sum: work out T_0(x), T_1(x), T_2(x), ... at one fixed x. if these numbers settle towards one number, the series converges at x and that number is its value. if not, no value there: it diverges at x
- polynomial f: terms past the degree are all 0, so the series is a finite sum

## Maclaurin series
- the Taylor series with x_0 = 0: T_\infty(x) = \sum_{k=0}^{\infty} \frac{x^k}{k!} f^{(k)}(0) = f(0) + x f'(0) + \frac{x^2}{2!} f''(0) + \frac{x^3}{3!} f'''(0) + \cdots
- a special case, not a different method. x - 0 = x, so plain powers of x
- needs: f has derivatives of every order at 0. \ln x, 1/x: not defined at 0, so no Maclaurin series; a Taylor series about x_0 = 1 is possible
- why 0 is handy: \sin 0 = 0, \cos 0 = 1, e^0 = 1

## Worked example: Maclaurin series of f(x) = \sin x + \cos x. Figure `cycle`
- derivatives, one after another, each term by itself (sum rule). \sin x -> \cos x, \cos x -> -\sin x, -\sin x -> -\cos x, -\cos x -> \sin x

| k | f^{(k)}(x) | f^{(k)}(0) |
| --- | --- | --- |
| 0 | \sin x + \cos x | 0 + 1 = 1 |
| 1 | \cos x - \sin x | 1 - 0 = 1 |
| 2 | -\sin x - \cos x | -0 - 1 = -1 |
| 3 | -\cos x + \sin x | -1 + 0 = -1 |
| 4 | \sin x + \cos x | 1 |

- f^{(4)} = f: back at the start
- question for the reader before going on: what is f^{(5)}? -> f'. so f^{(5)}(0) = f'(0) = 1. no new work
- period 4: f^{(k + 4)} = f^{(k)} for every k = 0, 1, 2, ... for this f. so only four values to know: 1, 1, -1, -1, repeating
- any k: remainder of k divided by 4. remainder 0 or 1: value 1. remainder 2 or 3: value -1. example k = 7: 7 = 4 + 3, f^{(7)}(0) = f'''(0) = -1. k = 100: remainder 0, value 1
- `cycle`: four boxes, arrow = differentiate, value at 0 in each. two rounds of k written in the boxes

- put in: 1 \cdot 1 + x \cdot 1 + \frac{x^2}{2!}(-1) + \frac{x^3}{3!}(-1) + \frac{x^4}{4!}(1) + \frac{x^5}{5!}(1) + \frac{x^6}{6!}(-1) + \frac{x^7}{7!}(-1) + \cdots
- first term: \frac{x^0}{0!} f(0) = 1. second: x f'(0) = x
- result: \sin x + \cos x = 1 + x - \frac{x^2}{2!} - \frac{x^3}{3!} + \frac{x^4}{4!} + \frac{x^5}{5!} - \frac{x^6}{6!} - \frac{x^7}{7!} + \cdots
- signs two at a time: + + - - + + - -
- equals sign right for every x: reason under convergence below

## The same answer from two known series. Figure `split`
- \sin x: derivatives \sin x, \cos x, -\sin x, -\cos x, then again. values at 0: 0, 1, 0, -1, repeating
- \sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots. only odd powers: even k gives value 0
- \cos x: derivatives \cos x, -\sin x, -\cos x, \sin x, then again. values at 0: 1, 0, -1, 0, repeating
- \cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots. only even powers (1 = x^0)
- in each of the two, signs alternate + - + - over the terms that are present
- values added: (0, 1, 0, -1) + (1, 0, -1, 0) = (1, 1, -1, -1). same as found above
- regroup f: even powers together, odd powers together: \left(1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots\right) + \left(x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots\right) = \cos x + \sin x
- allowed because both series converge at every x: two convergent series may be added term by term
- why two signs in a row: even and odd terms sit next to each other, each with its own alternating signs
- `split`: left column all terms in order, right the same terms sorted. solid boxes even powers, dashed boxes odd powers. place here
- fastest route when the two series are known: write both, add, sort by power. check: put x = 0, 1 = \sin 0 + \cos 0

## How good after n terms. Figure `grow`
- at x = 1, true \sin 1 + \cos 1 = 1.381773 (radians)

| n | T_n(1) | f(1) - T_n(1) |
| --- | --- | --- |
| 1 | 2 | -0.618227 |
| 2 | 1.5 | -0.118227 |
| 3 | 1.333333 | 0.048440 |
| 4 | 1.375 | 0.006773 |
| 5 | 1.383333 | -0.001560 |
| 7 | 1.381746 | 0.000027 |

- all rounded to 6 places except exact 2, 1.5, 1.375. true value on both sides in turn, not from one side only
- further out needs more terms. x = 3, true -0.848872: T_3 = -5, T_5 = 0.4, T_7 = -1.046, T_10 = -0.8457, T_13 = -0.8488
- `grow`: f dark, T_n blue, dot at x_0 = 0, height 1. bar = unbroken stretch around 0 where T_n is within 0.1 of f: n = 1 from -0.49 to 0.42, n = 3 from -1.37 to 1.19, n = 5 from -2.20 to 1.97, n = 7 from -3.01 to 2.75 (ends rounded inwards)
- for every finite n: T_n of degree at least 1 leaves f far from 0. f stays between -\sqrt2 and \sqrt2, a polynomial of degree at least 1 does not stay bounded. only the whole series matches everywhere

## When the series equals the function. Figure `shrink`
- a series can be written down for any f with all derivatives at x_0. whether it gives back f(x): separate question, asked for each x
- equal at x exactly when the error f(x) - T_n(x) goes to 0 as n grows
- for \sin x, \cos x, e^x, polynomials and sums of these: equal at every x
- reason for \sin and \cos: x^k/k! goes to 0 for any fixed x. next term size = this one times |x|/(k + 1). once k + 1 is bigger than |x| that factor is below 1 and keeps falling
- `shrink`: sizes 3^k/k!, k = 0 to 8: 1, 3, 4.5, 4.5, 3.4, 2.0, 1.0, 0.4, 0.2 (rounded from k = 4). grow first, then shrink. grey bars up to k = 3, blue after, where every term is smaller than the one before
- shrinking terms alone do not prove that a series converges to f. for \sin and \cos the error bound in "Deeper" does it
- a function where it fails for some x: f(x) = \frac{1}{1 - x}, x \neq 1. f^{(k)}(0) = k!, so k! cancels: 1 + x + x^2 + x^3 + \cdots
  - x = 0.5: 1, 1.5, 1.75, 1.875, 1.9375, ... towards 2 = 1/(1 - 0.5). fine
  - x = 2: 1, 3, 7, 15, 31, ... no limit. f(2) = -1. useless there
  - equals 1/(1 - x) only for -1 < x < 1
  - no factorial left underneath, so for |x| of 1 or more the terms do not shrink to 0

## Same method, other functions
- recipe: 1 differentiate until a pattern shows. 2 put x = x_0 into each. 3 values into the formula. 4 say for which x it holds
- e^x about 0: every derivative e^x, every value e^0 = 1. e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots = \sum_{k=0}^{\infty} \frac{x^k}{k!}, every x
  - x = 1: sums 1, 2, 2.5, 2.6667, 2.7083, 2.7167, 2.7181 (n = 0 to 6, rounded), towards e = 2.71828...
- centre not 0: \sin x about x_0 = \pi/2. values 1, 0, -1, 0, repeating. \sin x = 1 - \frac{(x - \pi/2)^2}{2!} + \frac{(x - \pi/2)^4}{4!} - \cdots, every x. a Taylor series, not a Maclaurin series
- polynomial about 0: Maclaurin series is the polynomial itself, as already written. x^4: values 0, 0, 0, 0, 24, then 0; 24/4! = 1, so x^4

## Deeper
- error bound: if f has n + 1 derivatives between 0 and x, and |f^{(n+1)}| \le M there, then |f(x) - T_n(x)| \le M \frac{|x|^{n+1}}{(n+1)!} (Taylor's theorem, not proved here)
  - \sin x + \cos x: every derivative is \pm\sin x \pm \cos x, each part at most 1 in size, so M = 2 works for all n and x. bound goes to 0 as n grows, so series = f at every x
  - x = 3, n = 10: bound 2 \cdot 3^{11}/11! = 0.0089. real error 0.0031 in size
- converging, but to the wrong number: f(x) = e^{-1/x^2} for x \neq 0, f(0) = 0. all derivatives at 0 are 0 (not proved here). series 0 + 0 + \cdots = 0, equal to f only at x = 0
- small angles: near 0, first terms give \sin x \approx x, \cos x \approx 1 - x^2/2. x = 0.1: \sin 0.1 = 0.099833, \cos 0.1 = 0.995004 against 0.995
- \sin x: odd function, \sin(-x) = -\sin x, only odd powers. \cos x: even function, \cos(-x) = \cos x, only even powers. f here is neither, so both kinds appear

## Slips to avoid
- second term: x times f'(0), derivative at 0, not at 1
- sign of a term comes from f^{(k)}(0) alone. k = 7: \frac{x^7}{7!}(-1) = -\frac{x^7}{7!}. no extra minus in front
- degrees: derivative rules for \sin and \cos hold in radians only, so the series too. \sin of 1 degree: x = \pi/180

## Symbols
- T_n: Taylor polynomial of order n. T_\infty: Taylor series. x_0: centre, fixed. x: variable. k: counts the terms, 0, 1, 2, ... f^{(k)}: k-th derivative. k!: factorial. M: a number the derivative does not exceed in size (deeper only)

## Test yourself (answers in the closed aside)
1. difference between Taylor polynomial, Taylor series, Maclaurin series? -> stops at n; never stops, any centre x_0; never stops, x_0 = 0
2. f = \sin x + \cos x: f^{(10)}(0) and the x^{10} term? -> 10 = 4 + 4 + 2, remainder 2, value -1, term -x^{10}/10!
3. Maclaurin series of g(x) = \sin x - \cos x up to x^5? -> values at 0: -1, 1, 1, -1, then again -1, 1. g = -1 + x + \frac{x^2}{2!} - \frac{x^3}{3!} - \frac{x^4}{4!} + \frac{x^5}{5!} + \cdots. check: sine series minus cosine series
4. estimate e^{0.1} with T_3 about 0? -> 1 + 0.1 + 0.005 + 0.000167 = 1.105167. true 1.105171 (both rounded)
5. 1 + x + x^2 + \cdots at x = 3: does it equal 1/(1 - 3) = -1/2? -> no. sums 1, 4, 13, 40, ... no limit. equal only for -1 < x < 1
6. why no Maclaurin series for \ln x? -> \ln x not defined at 0, so no f(0) and no derivatives there. another centre, such as x_0 = 1, works
7. draw the ring of derivatives for \cos x, with the value at 0 beside each. which powers go missing? -> \cos x (1), -\sin x (0), -\cos x (-1), \sin x (0), back to \cos x. odd powers missing
