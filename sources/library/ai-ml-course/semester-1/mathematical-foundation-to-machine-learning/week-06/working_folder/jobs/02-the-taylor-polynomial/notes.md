# Facts for "The Taylor polynomial: a function rebuilt from its derivatives at one point"

Fragments on purpose: facts only, no wording to reuse. Functions of one real variable, real values, throughout.

## Links (full addresses, use each once or more)
- derivative, power rule, constant rule, tangent as limit of chords: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- tangent to a curve: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- gradient descent, uses the straight-line stand-in (deeper): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- polynomial with a chosen degree, fitted to data points (different job, same shape of function): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- same idea for a matrix, a sum cut short after its first pieces: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/05-low-rank-approximation-and-the-spectral-norm/

## The problem
- complicated function f, wanted only near one chosen point x_0. aim: a simpler function that stands in for f there
- simple = polynomial: sum of powers of x, each times a number. computed with only +, - and x. easy to differentiate
- example of the need: \sqrt{4.1} by hand. \sqrt{4} = 2 easy, 4.1 close to 4. (return to it after the formula)
- what is known at x_0: value f(x_0), slope f'(x_0), then the slope of the slope f''(x_0), and so on
- x_0: the centre, a fixed number, chosen by us (some books write a). pick it where f and its derivatives are easy to compute and near the x of interest. x: still the variable

## Higher derivatives
- f''(x): derivative of f'(x). f'''(x): derivative of f''(x). f^{(k)}(x): f differentiated k times. brackets around k: not a power
- f^{(0)} = f, no differentiation. f^{(1)} = f', f^{(2)} = f''
- f^{(k)}(x_0): differentiate k times first, then put x = x_0. never the other way: a number put in first gives a constant, derivative 0. also written f''(x)\big|_{x_0}, same as f''(x_0)

## Degree 1: the tangent line. Figure `near`
- T_1(x) = f(x_0) + (x - x_0) f'(x_0)
- a straight line. at x = x_0: value f(x_0). slope f'(x_0). so exactly the tangent at x_0
- name: linearisation, replacing f by its tangent near x_0
- needs: f has a derivative at x_0
- `near`: tangent and curve almost together beside x_0, gap grows further away in this picture. place here
- \sqrt{x} at x_0 = 4: f(4) = 2, f'(x) = \frac{1}{2\sqrt{x}}, f'(4) = 1/4. T_1(4.1) = 2 + 0.1/4 = 2.025. true \sqrt{4.1} = 2.024846 (rounded). off by about 0.00015
- line cannot bend, so it cannot follow f far. next: add a bend

## The formula
- T_n(x) = f(x_0) + \frac{x - x_0}{1!} f'(x_0) + \frac{(x - x_0)^2}{2!} f''(x_0) + \frac{(x - x_0)^3}{3!} f'''(x_0) + \cdots + \frac{(x - x_0)^n}{n!} f^{(n)}(x_0)
- f(x) \approx T_n(x) for x near x_0
- needs: f can be differentiated n times at x_0. no f^{(n)}(x_0), no T_n
- name: Taylor polynomial of order n of f about x_0
- factorial: k! = k (k - 1) \cdots 2 \cdot 1, for k = 1, 2, 3, ... 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720. 0! = 1 by definition
- same number k three times in each term: power, factorial, derivative

| k | power | factorial | derivative at x_0 | term |
| --- | --- | --- | --- | --- |
| 0 | (x - x_0)^0 = 1 | 0! = 1 | f(x_0) | f(x_0) |
| 1 | x - x_0 | 1! = 1 | f'(x_0) | (x - x_0) f'(x_0) |
| 2 | (x - x_0)^2 | 2! = 2 | f''(x_0) | \frac{(x - x_0)^2}{2} f''(x_0) |
| 3 | (x - x_0)^3 | 3! = 6 | f'''(x_0) | \frac{(x - x_0)^3}{6} f'''(x_0) |

- short form: T_n(x) = \sum_{k=0}^{n} \frac{(x - x_0)^k}{k!} f^{(k)}(x_0). \sum: add the terms for k = 0, 1, ..., n. here (x - x_0)^0 taken as 1 for every x, also at x = x_0
- n = 1 straight line, n = 2 parabola, n = 3 cubic. (when f^{(n)}(x_0) is not 0)
- degree at most n: smaller than n when f^{(n)}(x_0) = 0
- stop at n: Taylor polynomial. never stop, n to infinity: Taylor series, the next topic (no link)
- different from fitting a polynomial to data (link): there many points of the data used, here only f and its derivatives at one point

## Why the factorial. Figure `factorial`
- aim: T_n has the same value and the same first n derivatives as f at x_0
- (x - x_0)^k differentiated: k (x - x_0)^{k-1}. x - x_0 behaves like x: shifting a graph sideways does not change its slopes, only where they sit
- k = 3: (x - x_0)^3 -> 3(x - x_0)^2 -> 6(x - x_0) -> 6. at x_0: 0, 0, 0, 6. 6 = 3 x 2 x 1 = 3!
- general, k = 1, 2, 3, ...: at x_0, every derivative of (x - x_0)^k is 0 except the k-th, which is k!
- so dividing by k! turns k! into 1, and multiplying by f^{(k)}(x_0) gives that k-th derivative at x_0. other terms add 0 there
- result: T_n^{(k)}(x_0) = f^{(k)}(x_0) for k = 0, 1, ..., n
- without 2!: second derivative at x_0 would be 2 f''(x_0), twice too much
- `factorial`: the piece (x - x_0)^3 differentiated three times, with its value at x_0 on the right

## Worked example: T_6 of x^4 at x_0 = 1
- wanted: x^4 written in powers of (x - 1). n = 6: derivatives up to the sixth, powers up to (x - 1)^6
- step 1: derivatives, then x = 1. question for the reader before the table: fill in the derivatives and their values at 1

| k | f^{(k)}(x) | f^{(k)}(1) | k! | f^{(k)}(1)/k! |
| --- | --- | --- | --- | --- |
| 0 | x^4 | 1 | 1 | 1 |
| 1 | 4x^3 | 4 | 1 | 4 |
| 2 | 12x^2 | 12 | 2 | 6 |
| 3 | 24x | 24 | 6 | 4 |
| 4 | 24 | 24 | 24 | 1 |
| 5 | 0 | 0 | 120 | 0 |
| 6 | 0 | 0 | 720 | 0 |

- reasons: power rule each time. derivative of x is 1 x^0 = 1, so 24x -> 24. 24 a constant, so then 0
- question often asked: how f'(1) comes to 4 and f''(1) to 12 -> replace x by 1 in the derivative: 4 x 1^3 = 4, 12 x 1^2 = 12. 1 because x_0 = 1
- step 2: put in: T_6(x) = 1 + 4(x - 1) + \frac{12}{2!}(x - 1)^2 + \frac{24}{3!}(x - 1)^3 + \frac{24}{4!}(x - 1)^4 + 0 + 0
- result: T_6(x) = 1 + 4(x - 1) + 6(x - 1)^2 + 4(x - 1)^3 + (x - 1)^4
- T_4 = T_5 = T_6 here: terms for k = 5, 6 are 0. asked for order 6, degree only 4
- quick check at x = 2: 1 + 4 + 6 + 4 + 1 = 16 = 2^4. at x = 0: 1 - 4 + 6 - 4 + 1 = 0 = 0^4
- fastest route for a power of x: u = x - 1, so x = 1 + u, x^4 = (1 + u)^4 = 1 + 4u + 6u^2 + 4u^3 + u^4 (binomial numbers 1, 4, 6, 4, 1). same answer, no derivatives. works for polynomials; for other functions use derivatives

## Opening the brackets. Figure `cancel`
- shows the result really is x^4
- 4(x - 1) = 4x - 4
- 6(x - 1)^2 = 6x^2 - 12x + 6
- 4(x - 1)^3 = 4x^3 - 12x^2 + 12x - 4, by (a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3
- (x - 1)^4 = x^4 - 4x^3 + 6x^2 - 4x + 1
- collect:
  - numbers: 1 - 4 + 6 - 4 + 1 = 0
  - x: 4 - 12 + 12 - 4 = 0
  - x^2: 6 - 12 + 6 = 0
  - x^3: 4 - 4 = 0
  - x^4: 1
- left: x^4. equal for every x, not only near 1
- `cancel`: one row per term, one column per power of x; every column adds to 0 except x^4

## When T_n is exact
- f a polynomial of degree d, n at least d: T_n(x) = f(x) for every x, whatever x_0
- why: derivatives of f past the d-th are all 0, so no terms are missing. f - T_n is a polynomial of degree at most n, and its value and first n derivatives at x_0 are all 0. written in powers of (x - x_0), each coefficient is one of those derivatives over k!, so all are 0, so f - T_n = 0
- f of degree d, n less than d: T_n is only an approximation, not equal to f as a whole. may still meet f at single points besides x_0
- \sqrt{x} (x > 0), \sin x, e^x: not polynomials. for these no T_n equals f on any interval, so an approximation for every n

## The approximate case: T_3 of x^4 at x_0 = 1. Figure `degrees`
- T_3(x) = 1 + 4(x - 1) + 6(x - 1)^2 + 4(x - 1)^3 = 4x^3 - 6x^2 + 4x - 1
- error: x^4 - T_3(x) = (x - 1)^4, exactly the one term left out

| x | x^4 | T_3(x) | error (x - 1)^4 |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 0 |
| 1.1 | 1.4641 | 1.464 | 0.0001 |
| 1.5 | 5.0625 | 5 | 0.0625 |
| 2 | 16 | 15 | 1 |
| 3 | 81 | 65 | 16 |

- tiny near 1, large far away: a number smaller than 1 in size shrinks when raised to a power, a number larger than 1 grows
- each order adds accuracy at x = 1.1 (true 1.4641): T_0 = 1, T_1 = 1.4, T_2 = 1.46, T_3 = 1.464, T_4 = 1.4641
- `degrees`: x^4 dark, T_n blue, dot at x_0 = 1. bar under each panel = unbroken stretch around 1 where T_n is within 0.1 of x^4: n = 1 from 0.87 to 1.12, n = 2 from 0.70 to 1.28, n = 3 from 0.44 to 1.56, n = 4 every x (ends rounded inwards)
- wider stretch with each n: true for this example at this x_0, not a rule for every function far from x_0
- general, when f has n derivatives at x_0: error f(x) - T_n(x) shrinks faster than (x - x_0)^n as x goes to x_0. a statement about near x_0 only, nothing about far away

## Back to \sqrt{4.1}
- f(x) = \sqrt{x} = x^{1/2}, x > 0, x_0 = 4. f'(x) = \frac12 x^{-1/2}, f''(x) = -\frac14 x^{-3/2}
- f(4) = 2, f'(4) = 1/4, f''(4) = -\frac14 \cdot \frac18 = -1/32
- T_2(x) = 2 + \frac{x - 4}{4} - \frac{(x - 4)^2}{64}
- T_2(4.1) = 2 + 0.025 - 0.00015625 = 2.02484375. true 2.02484567 (rounded). off by about 0.000002; T_1 off by about 0.00015
- further away, x = 9, true 3: T_1(9) = 3.25, T_2(9) = 2.859375. both poor

## Deeper
- choice of centre matters. x^4 at x_0 = 0: values f^{(k)}(0) = 0, 0, 0, 0, 24. T_1, T_2 and T_3 all the flat line 0; T_4 = x^4 at once. at x_0 = 1, T_3 = 4x^3 - 6x^2 + 4x - 1
- where machine learning uses T_1: gradient descent (link) treats the cost near the current point as its tangent. step of learning rate \eta: x_0 to x_0 - \eta f'(x_0). T_1 then predicts f changes by -\eta (f'(x_0))^2, never positive for \eta > 0. trusted only for small steps, since T_1 is good only near x_0
- same habit as low-rank approximation of a matrix (link): a sum of pieces, keep the first few

## Symbols
- x_0: the centre, fixed. x: the variable. n: order, where the sum stops. k: counts the terms, 0 to n. f^{(k)}: k-th derivative. k!: factorial. T_n: Taylor polynomial of order n. d: degree of f when f is a polynomial. u = x - 1. \eta: learning rate

## Test yourself (answers in the closed aside)
1. write T_2 of f(x) = x^3 at x_0 = 2. value at 2.1, and the error. -> f(2) = 8, f'(2) = 12, f''(2) = 12. T_2 = 8 + 12(x - 2) + 6(x - 2)^2. at 2.1: 8 + 1.2 + 0.06 = 9.26. true 9.261. error 0.001 = (0.1)^3, the term left out
2. what are T_3 and T_10 of x^3 at x_0 = 2, without computing T_10? -> T_3 = 8 + 12(x - 2) + 6(x - 2)^2 + (x - 2)^3 = x^3. T_10 the same: derivatives past the third are 0
3. why is the k = 2 term divided by 2!? -> (x - x_0)^2 differentiated twice gives 2. dividing by 2 makes the second derivative of T_n at x_0 equal f''(x_0)
4. someone puts x = 1 into x^4 first, gets 1, differentiates and says f'(1) = 0. what went wrong? -> differentiate first, 4x^3, then x = 1: 4
5. estimate \sqrt{9.2} with T_1. which x_0? -> x_0 = 9: 3 + 0.2/6 = 3.0333. true 3.0332 (both rounded)
6. exact or approximate: T_4 of x^5 - x at 1; T_5 of x^5 - x at 1; T_5 of e^x at 0? -> approximate (order 4 below degree 5); exact; approximate (e^x is not a polynomial)
7. sketch x^4 near x = 1 with T_1 and T_2. what do all three share at x = 1? -> the value 1 and the slope 4. x^4 and T_2 also share the second derivative 12; T_1 has second derivative 0
