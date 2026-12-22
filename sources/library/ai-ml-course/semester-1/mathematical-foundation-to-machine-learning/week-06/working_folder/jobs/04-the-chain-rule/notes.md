# Facts for "The chain rule: differentiating a function inside a function"

Fragments on purpose: facts only, no wording to reuse. Functions of one real variable, real values, throughout. Angles in radians. Decimals rounded unless marked exact.

## Links (full addresses, use each once or more)
- derivative, chord slope, power rule, constant multiple rule, sum rule, product rule, table of derivatives (all explained there, only a one-line reminder here): /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- backpropagation, the chain rule at work in a tiny network: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- gradient descent for one neuron, a chain of three local derivatives: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- chain rule of probability, a different rule with the same name: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/

## The problem
- known already (link): derivative of \sin x is \cos x, derivative of e^x is e^x, rules for sums, products, quotients
- \sin(e^x): sine applied to e^x in place of x. no single row of the table fits. not a sum, not a product, not a quotient
- same for (2x + 1)^4: a power, but of 2x + 1, not of x
- needed: rule for a function inside a function = the chain rule
- where it matters: training a neural network. a network = layers, each a function of the one before. backpropagation, the method that finds the slope of the error for each weight, is this rule applied again and again (link)

## Composition. Figure `walls`
- composition of f and g: f \circ g, read "f of g", (f \circ g)(x) = f(g(x)). g acts on x first, f acts on the result. g = inner function, f = outer function
- makes sense only for x where g(x) is a value f accepts. \sin accepts every number, so \sin(e^x) has a value at every x. \ln(g(x)) needs g(x) > 0
- \sin(e^x): inner g(x) = e^x, outer f(g) = \sin g
- as nested calls in code: sin(exp(x)). exp runs first, sin second
- order matters. \sin(e^x) at x = 1: \sin(2.718) = 0.411. e^{\sin x} at x = 1: e^{0.841} = 2.320. two different functions
- composition is not a product: \sin(e^x) at x = 1 is 0.411; \sin(x) \cdot e^x at x = 1 is 0.841 x 2.718 = 2.287
- `walls`: x inside a circle g, g inside a larger circle f. value: worked out from the inside, x, g, f. derivative: from the outside, f first, then g
- picture as a story, one line only: the operator \frac{d}{dx} is a hero who has to reach x, and has to get through wall f first, then wall g

## The rule
- f a function of g, g a function of x: \frac{df}{dx} = \frac{df}{dg} \cdot \frac{dg}{dx}
- same rule, other notation: \frac{d}{dx} f(g(x)) = f'(g(x)) \, g'(x)
- in words: slope of the outer function, taken at the inner value, times slope of the inner function
- conditions: g has a derivative at x, and f has a derivative at the point g(x). then f(g(x)) has a derivative at x and the rule gives it
- \frac{df}{dg}: differentiate f as if g were the variable. \frac{dg}{dx}: differentiate g with respect to x
- f'(g(x)): differentiate f first, then put g(x) in. f' taken at g(x), not at x
- one more factor at the core, \frac{dx}{dx} = 1, changes nothing, left out: \frac{df}{dg} \cdot \frac{dg}{dx} \cdot \frac{dx}{dx}
- other books swap the letters, f inside and g outside: (g \circ f)'(x) = g'(f(x)) \, f'(x). same rule. letters do not matter, which function is inside does

## Why the slopes multiply. Figure `rates`
- question for the reader before the figure: g changes 2 times as fast as x, f changes 3 times as fast as g. how many times as fast as x does f change? -> 6
- g = 2x, f = 3g. x grows by 1: g grows by 2, f by 6. f = 3(2x) = 6x, slope 6 = 3 x 2
- why times, not plus: the change of g gets scaled by 3; it is not added to anything
- straight lines: exact for any step. curves: slope differs from point to point, so true for smaller and smaller steps, in the limit
- `rates`: three boxes x, g, f; change under each; the whole jump is the product
- small steps: \Delta x = small change in x, \Delta g and \Delta f = the changes it causes. \frac{\Delta f}{\Delta x} = \frac{\Delta f}{\Delta g} \cdot \frac{\Delta g}{\Delta x}, when \Delta g is not 0. here they are ordinary fractions, \Delta g cancels. as \Delta x goes to 0: \Delta g goes to 0 too, and the two fractions become \frac{df}{dg} and \frac{dg}{dx}
- in \frac{df}{dg} \cdot \frac{dg}{dx} the dg only looks as if it cancels: a memory aid. \frac{df}{dg} is one symbol for a limit, not a fraction
- deeper: \Delta g can be 0 for some small steps although \Delta x is not (g constant, for one), then \frac{\Delta f}{\Delta g} has no value. full proof goes round this. the rule stays true. g constant: \frac{dg}{dx} = 0, product 0, and f(g(x)) is constant, slope 0

## Worked example: \sin(e^x). Figure `peel`
- names in this example: g inside, f outside
- question for the reader: which function is inside? -> e^x
- step 1, name the layers: g = e^x, f = \sin g. (slip: writing f = \sin x. f takes g, not x)
- step 2: \frac{df}{dg} = \frac{d}{dg} \sin g = \cos g
- step 3: \frac{dg}{dx} = \frac{d}{dx} e^x = e^x
- step 4: \frac{df}{dx} = \cos g \cdot e^x = \cos(e^x) \, e^x. g put back, since the question was in x
- clearer written e^x \cos(e^x): nothing after the cosine to misread
- `peel`: the four steps as panels

### The cosine acts only on its own bracket
- \cos(e^x) \, e^x = cosine of e^x, then that number times e^x
- not \cos(e^x \cdot e^x) = \cos(e^{2x}): the second e^x is outside the bracket
- not \cos^2 of anything either
- numbers at x = 1: right, \cos(2.718) x 2.718 = -0.912 x 2.718 = -2.478. wrong, \cos(e^2) = \cos(7.389) = 0.448
- check: (\sin(e^{1.001}) - \sin(e^1))/0.001 = -2.481, close to -2.478

### What the inner factor does. Figure `waves`
- question for the reader before the figure: \sin(e^x) always stays between -1 and 1. does its slope stay between -1 and 1 too? -> no
- outer factor \cos(e^x) always between -1 and 1. inner factor e^x grows without limit as x grows
- the curve crosses 0 where e^x = \pi, 2\pi, 3\pi: x = \ln \pi = 1.14, \ln 2\pi = 1.84, \ln 3\pi = 2.24

| x | outer factor \cos(e^x) | inner factor e^x | slope |
| --- | --- | --- | --- |
| 1.14 | -1 | 3.14 | -3.14 |
| 1.84 | 1 | 6.28 | 6.28 |
| 2.24 | -1 | 9.42 | -9.42 |

- outer factor the same size at all three; the growing steepness comes from the inner factor. leave it out and the slopes would be -1, 1, -1
- `waves`: \sin(e^x) with the tangents (blue) at those three points; table under it. up and across scales differ, so read slopes from the numbers

## Worked example: (2x + 1)^4. Figure `nudge`
- names swapped on purpose in this example: f inside, g outside. f = 2x + 1, g = f^4. say so in the post
- question for the reader: which is inside? -> 2x + 1. test: work it out for a number, say x = 3. first 2(3) + 1 = 7, then 7^4 = 2401 (exact). done first = inside
- rule with these letters: \frac{dg}{dx} = \frac{dg}{df} \cdot \frac{df}{dx}
- \frac{dg}{df} = \frac{d}{df} f^4 = 4f^3 (power rule, f in place of x)
- \frac{df}{dx} = \frac{d}{dx}(2x + 1) = 2 + 0 = 2
- \frac{dg}{dx} = 4f^3 \cdot 2 = 8f^3 = 8(2x + 1)^3
- commonest slip: 4(2x + 1)^3, the inner slope 2 forgotten
- check by expanding: (2x + 1)^4 = 16x^4 + 32x^3 + 24x^2 + 8x + 1. term by term: 64x^3 + 96x^2 + 48x + 8. and 8(2x + 1)^3 = 8(8x^3 + 12x^2 + 6x + 1) = the same
- chain rule shorter here; for a power such as (2x + 1)^{50} expanding is hopeless, chain rule still one line: 100(2x + 1)^{49}
- check with numbers at x = 0: rule gives 8(1)^3 = 8. chord with h = 0.001: (1.002^4 - 1)/0.001 = 8.024. close to 8, not equal, since h is not 0. the slip would give 4
- `nudge`: at x = 0, x moves by 0.001; f moves by 0.002; g moves by 0.008024. slopes 2 and 4, product 8

## The habit (steps)
1. work the function out for one number in the head. done first = inner, done last = outer
2. give the inner one a letter; write the outer one in that letter
3. differentiate each one in its own variable
4. multiply, then put the inner function back

| function | inner | outer | derivative |
| --- | --- | --- | --- |
| e^{3x} | 3x | e^g | 3e^{3x} |
| \sin(x^2) | x^2 | \sin g | 2x \cos(x^2) |
| \sin^2 x | \sin x | g^2 | 2 \sin x \cos x |
| \ln(x^2 + 1) | x^2 + 1 | \ln g | \frac{2x}{x^2 + 1} |

- table letters: g inside again
- \sin^2 x means (\sin x)^2. \sin(x^2) and \sin^2 x: same two functions, other order, different derivatives
- all four hold for every x. \ln(x^2 + 1) fine since x^2 + 1 is at least 1

## More than two layers
- three layers, f(g(k(x))): one factor per layer, outside in: \frac{df}{dx} = \frac{df}{dg} \cdot \frac{dg}{dk} \cdot \frac{dk}{dx}. each function needs a derivative at the value it receives
- \sin(e^{2x}): k = 2x, g = e^k, f = \sin g. factors \cos g, e^k, 2. product 2e^{2x} \cos(e^{2x})
- check at x = 0: 2 x 1 x \cos 1 = 1.081; chord with h = 0.0000001: 1.081
- a neural network: same thing, one or more factors for every layer. each factor = a local derivative, slope of one step on its own (link: one neuron, three of them)
- several inputs or several routes from x to f: needs the version for several variables, later this week (no link)

## Where the rule needs care (deeper)
- conditions broken, rule says nothing; the derivative may or may not exist
- \sqrt{x^2} = |x| at x = 0: outer \sqrt{g} has no derivative at g = 0. no derivative at 0: a corner
- (|x|)^2 = x^2 at x = 0: inner |x| has no derivative at 0. yet x^2 has slope 0 there. rule cannot be used at that point; derivative exists all the same
- name clash: chain rule of probability, a rule for the chance of several events together (link). different rule

## Symbols
- f \circ g: composition, f(g(x)). g(x): inner value. \frac{df}{dg}: slope of f with g as the variable. f'(g(x)): the same thing, f' at g(x). \Delta x, \Delta g, \Delta f: small changes. h: small step in x for a check. k: the innermost function in the three-layer case

## To remember
- function inside a function: slope of the outer at the inner value, times slope of the inner
- find the inner one by asking what is worked out first
- the inner slope is the factor that gets forgotten
- one factor per layer

## Test yourself (answers in the closed aside)
1. differentiate (5 - x)^3. value at x = 2. -> inner 5 - x with slope -1, outer g^3. 3(5 - x)^2 (-1) = -3(5 - x)^2. at 2: -27
2. differentiate \sqrt{x^2 + 9}. value at x = 4. -> inner x^2 + 9, outer g^{1/2}. \frac{1}{2\sqrt{x^2 + 9}} \cdot 2x = \frac{x}{\sqrt{x^2 + 9}}. at 4: 4/5 = 0.8. holds for every x, since x^2 + 9 is never 0
3. for each, chain rule, product rule or both: \sin(x) \, e^x; e^{\sin x}; x e^{3x}. differentiate all three. -> product: e^x(\sin x + \cos x). chain: e^{\sin x} \cos x. both: product first, chain rule for e^{3x}: e^{3x} + 3x e^{3x} = e^{3x}(1 + 3x)
4. someone writes the derivative of \sin(x^2) as \cos(2x). what went wrong, and what is right? -> derivative of the inner put inside the cosine. cosine keeps x^2, the 2x multiplies outside: 2x \cos(x^2)
5. y changes 4 times as fast as u, u changes -0.5 times as fast as x (falls as x rises). how fast does y change with x, and which way? -> 4 x (-0.5) = -2. y falls by about 2 for each unit x rises, for small steps
6. from memory, draw the nested circles for \ln(x^2 + 1). mark the order for the value and the order for the derivative. then differentiate. -> x in the middle, circle x^2 + 1 round it, circle \ln outermost. value inside out, derivative outside in. \frac{1}{x^2 + 1} \cdot 2x = \frac{2x}{x^2 + 1}
7. (recalls the chord check of the derivative post) chord slope of (2x + 1)^4 at x = 1 with h = 0.001 is 216.22. does it fit the rule? -> 8(3)^3 = 216. yes, close, not equal, since h is not 0
