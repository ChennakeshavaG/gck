# Facts for "Joint densities: two continuous variables"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked with ≈.

## Links (full addresses, use each once or more)
- density of one variable, area as probability, the two integral rules, exponential density, unknown constant: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/
- continuous random variable: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- product rule $E(XY) = E(X)E(Y)$ for independent variables, $E(X + Y) = E(X) + E(Y)$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- treating every other letter as a constant (done there for derivatives): /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/
- independent events: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- joint pmf table, row and column sums, independence cell by cell (the post just before this one): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/
- named without a link: the next post, conditional distributions

## What problem this solves
- two discrete variables: a table, one probability per pair, add cells (link, post before)
- one continuous variable: no list of values, a density, area is probability (link)
- both at once: two continuous numbers from the same outcome. example: a server picked at random, $X$ = share of its CPU in use, $Y$ = share of its memory in use, each anywhere from 0 to 1
- no cells to add. needed: a density over a plane of pairs $(x, y)$

## From cells to a surface
- **joint probability density function**, joint density, joint pdf: $f(x, y)$, a height above every point of the plane. a surface
- two conditions to be a joint density, both needed:
  - $f(x, y) \ge 0$ for every $x$ and $y$
  - total volume under the surface 1:

$$
\int_{-\infty}^{\infty}\int_{-\infty}^{\infty} f(x, y)\,dx\,dy = 1
$$

- what it is for, with $A$ any region of the plane:

$$
P((X, Y) \in A) = \iint_A f(x, y)\,dx\,dy
$$

  - $\in$: "is in". $\iint_A$: integral over the region $A$
- one variable: integral over an interval, gives an area. two variables: integral over a region, gives a volume
- side by side:

| Joint pmf | Joint density |
| --- | --- |
| values never negative | heights never negative |
| cells add to 1 | volume is 1 |
| add cells in the region | integrate over the region |
| $f(x, y)$ is a probability | volume is a probability |

- $f(x, y)$ is not a probability: probability per unit of area. may be above 1
- small rectangle around $(x, y)$: probability about $f(x, y)$ times its area, where $f$ has no jump
- a single point or a line has no area, so probability 0. $P(X = Y) = 0$. so $<$ and $\le$ give the same number, on every boundary
- outside the stated region the density is 0, adds nothing: integrate only where $f$ is above 0

## The example, 4xy. Figure `shade`
- $f(x, y) = 4xy$ for $0 \le x \le 1$, $0 \le y \le 1$, 0 elsewhere. the made-up model for the server: busy CPU and busy memory likeliest
- region: the unit square, side 1
- question for the reader, before `shade`: where in the square is the density highest, where is it 0?
- `shade`: square seen from above, darker = denser. 0 along the left and bottom edges, 4 at the corner $(1, 1)$. quarter with $x < 0.5$, $y > 0.5$ outlined
- outlined quarter: a quarter of the area, but probability 0.1875 (worked further down), less than a quarter

## How to do a double integral
- two ordinary integrals, one inside the other. inner first, treating the other letter as a constant (link, same habit as partial derivatives). result has only the outer letter. then the outer
- tell which is inner: the $d$ nearest the function. limits of the inner sign go with the inner letter
- rule needed: $\int x^n\,dx = \frac{x^{n+1}}{n+1}$, $n \ne -1$ (link)
- slow example, does $4xy$ have volume 1? inner over $y$, $x$ is a constant so $4x$ comes out:

$$
\begin{aligned}
\int_0^1 4xy\,dy &= 4x\left[\frac{y^2}{2}\right]_0^1 \\
&= 4x \times \frac12 = 2x
\end{aligned}
$$

- outer over $x$:

$$
\int_0^1 2x\,dx = \left[x^2\right]_0^1 = 1
$$

- and $4xy \ge 0$ on the square: valid joint density
- check on the inner step: no $y$ left. a $y$ still there means a slip
- order: for a density (never negative) either order gives the same number. over a rectangle limits are plain numbers and just swap places. over any other region the limits must be found again
- shortcut, only when $f$ is (something in $x$) times (something in $y$) and the region is a rectangle: the double integral is the product of two single integrals. $4\int_0^1 x\,dx \int_0^1 y\,dy = 4 \times \frac12 \times \frac12 = 1$
- software comparison: nested loops, the inner loop finishes for one fixed value of the outer variable

## A probability over a rectangle
- $P(X < 0.5, Y > 0.5)$ for $4xy$. $x$ from 0 to 0.5, $y$ from 0.5 to 1

$$
\begin{aligned}
\int_{0.5}^1 4xy\,dy &= 4x\left[\frac{y^2}{2}\right]_{0.5}^1 \\
&= 4x \times \frac38 = 1.5x
\end{aligned}
$$

$$
\int_0^{0.5} 1.5x\,dx = 1.5 \times \frac{0.25}{2} = 0.1875
$$

- exactly $\frac{3}{16}$

## Marginals: integrate the other variable out. Figure `slices`
- table: marginal of $X$ = add along $y$. here: integrate along $y$

$$
\begin{aligned}
g(x) &= \int_{-\infty}^{\infty} f(x, y)\,dy \\
h(y) &= \int_{-\infty}^{\infty} f(x, y)\,dx
\end{aligned}
$$

- $g$: **marginal density** of $X$. $h$: of $Y$. also written $f_X(x)$, $f_Y(y)$
- to get $g(x)$, integrate over $y$. to get $h(y)$, over $x$. the letter integrated disappears
- each is a density of one variable: never negative, area 1. good check
- for $4xy$: $g(x) = 2x$ on $[0, 1]$ (the inner integral above). $h(y) = \int_0^1 4xy\,dx = 2y$ on $[0, 1]$. both 0 elsewhere
- always state the range with the formula
- question for the reader, before `slices`: fix $x = 0.6$. what is the density along that strip, and what is its area?
- $f(0.6, y) = 2.4y$, from 0 to 2.4. triangle, area $\frac12 \times 1 \times 2.4 = 1.2$. $g(0.6) = 2 \times 0.6 = 1.2$
- `slices`: the strip in the square, the density along it (area 1.2), and $g(x) = 2x$ with height 1.2 at 0.6
- one slice area = one height of $g$. all slices: the whole curve

### Means
- $E(X)$ from its marginal: $\int_0^1 x \cdot 2x\,dx = \frac23$. $E(Y) = \frac23$ the same way
- for something made of both, weight by the joint density:

$$
E(XY) = \iint xy\,f(x, y)\,dx\,dy
$$

- here $4\int_0^1 x^2\,dx \int_0^1 y^2\,dy = 4 \times \frac13 \times \frac13 = \frac49$
- $\frac23 \times \frac23 = \frac49$: equal, as it must be for independent variables (link product rule)

## Independence: the density is a product
- $X$ and $Y$ **independent** when, for all $x$ and $y$:

$$
f(x, y) = g(x)\,h(y)
$$

- same definition as for tables, with marginal densities
- $4xy$: $2x \times 2y = 4xy$ inside the square, $0 = 0$ outside. independent
- then any condition on $X$ alone with any condition on $Y$ alone: multiply. $P(X < 0.5) = 0.25$, $P(Y > 0.5) = 0.75$, product 0.1875, as before
- test without computing marginals. independent when both hold:
  - $f$ = (something in $x$ only) times (something in $y$ only) where it is above 0
  - that region is a rectangle with sides parallel to the axes. may run to infinity
- the two pieces need not be the marginals themselves: a constant may sit with either

### Exponential, on a quarter plane
- $f(x, y) = e^{-(x + y)}$ for $x \ge 0$, $y \ge 0$, 0 elsewhere. use: two waiting times
- rule: $e^{-(x + y)} = e^{-x - y} = e^{-x}e^{-y}$. exponents add when powers are multiplied
- marginal, $y$ from 0 because $f = 0$ below. $x$ constant, so $e^{-x}$ comes out of the integral over $y$:

$$
\begin{aligned}
g(x) &= \int_0^{\infty} e^{-x}e^{-y}\,dy \\
&= e^{-x}\left[-e^{-y}\right]_0^{\infty} \\
&= e^{-x} \times 1 = e^{-x}
\end{aligned}
$$

- for $x \ge 0$. $h(y) = e^{-y}$ for $y \ge 0$ the same way. area under each 1, so total volume $1 \times 1 = 1$: valid
- $g(x)h(y) = f(x, y)$: independent
- $P(X < 1)$: only $X$ in the question, so the marginal is enough. $\int_0^1 e^{-x}\,dx = 1 - e^{-1} \approx 0.6321$
- question a reader may have: does independent mean the two graphs never cross? no. here $g$ and $h$ are the very same curve. crossing says nothing about independence. the only test is the product

### A sum is not a product
- $f(x, y) = x + y$ on the unit square, 0 elsewhere
- valid: never negative, $\int_0^1 (x + y)\,dy = x + \frac12$, then $\int_0^1 (x + \frac12)\,dx = 1$
- $g(x) = x + \frac12$ on $[0, 1]$, $h(y) = y + \frac12$ on $[0, 1]$ by symmetry
- question for the reader: at $(0.5, 0.5)$, $f = 1$ and $g h = 1 \times 1 = 1$. independent?
- no. at $(0.25, 0.25)$: $f = 0.5$, $gh = 0.75^2 = 0.5625$. one match proves nothing
- to refuse: one point inside the region with $f \ne gh$ (formulas without jumps there, so they differ all around it too). to accept: equal as formulas, everywhere
- $E(X) = E(Y) = \frac{7}{12}$, $E(XY) = \frac13 = \frac{48}{144}$, product $\frac{49}{144}$: not equal, another proof
- same with a constant and a bigger square: $f = \frac{k(x + y)}{8}$ on $0 < x < 2$, $0 < y < 2$, 0 elsewhere. wanted: $k$, marginals, independent or not
  - inner over $y$: $\frac{k}{8}[xy + \frac{y^2}{2}]_0^2 = \frac{k}{8}(2x + 2) = \frac{k(x + 1)}{4}$
  - outer: $\frac{k}{4}[\frac{x^2}{2} + x]_0^2 = \frac{k}{4} \times 4 = k$. so $k = 1$, positive, valid
  - $g(x) = \frac{x + 1}{4}$ on $(0, 2)$, the density met in the post on one continuous variable. $h(y) = \frac{y + 1}{4}$ on $(0, 2)$
  - at $(0.5, 0.5)$: $f = 0.125$, $gh = 0.375^2 = 0.140625$. not independent
- deeper: a plus sign alone does not decide. $xy + x + y + 1 = (x + 1)(y + 1)$ is a product. try to factor first

### The region counts too. Figure `half`
- $f(x, y) = 8xy$ for $0 < y < x < 1$, 0 elsewhere. half of the unit square, below the diagonal
- question for the reader, before `half`: $8xy$ is a product. independent?
- no. `half`: point $(0.2, 0.8)$ in the empty half, $f = 0$. but $g(0.2) > 0$ and $h(0.8) > 0$, both strips cross the filled half. product above 0
- meaning: $y$ can never exceed $x$, so knowing $x$ limits $y$
- marginals, limits depend on the other letter: $g(x) = \int_0^x 8xy\,dy = 4x^3$ on $(0, 1)$. $h(y) = \int_y^1 8xy\,dx = 4y(1 - y^2)$ on $(0, 1)$
- total: $\int_0^1 4x^3\,dx = 1$, valid. $g(0.2) = 0.032$, $h(0.8) = 1.152$

## Regions that are not rectangles
- steps:
  1. draw where the density is above 0
  2. draw the condition as a line, shade the side wanted, keep only the overlap
  3. fix $x$, draw an upright strip: its bottom and top are the limits for $y$, may contain $x$
  4. the range of $x$ covered by strips: the outer limits, plain numbers
  5. strip changes its rule somewhere: split there
- outer limits never contain a variable. the final answer is a number between 0 and 1

### X above Y. Figure `below-line`
- $f(x, y) = \frac{x + y}{3}$ on $0 < x < 2$, $0 < y < 1$, 0 elsewhere. wanted: $P(X > Y)$, marginals, independent or not
- question for the reader, before `below-line`: strip at $x = 0.7$ and strip at $x = 1.8$. how far up does each go?
- $X > Y$: below the line $y = x$. $x$ from 0 to 1: $y$ from 0 to $x$. $x$ from 1 to 2: $y$ from 0 to 1, stopped by the rectangle. split at $x = 1$
- `below-line`: the triangle, $\frac16$, and the square, $\frac23$
- first part:

$$
\begin{aligned}
\int_0^x \frac{x + y}{3}\,dy &= \frac13\left(x^2 + \frac{x^2}{2}\right) = \frac{x^2}{2} \\
\int_0^1 \frac{x^2}{2}\,dx &= \frac16
\end{aligned}
$$

- second part:

$$
\begin{aligned}
\int_0^1 \frac{x + y}{3}\,dy &= \frac13\left(x + \frac12\right) \\
\int_1^2 \frac13\left(x + \frac12\right)dx &= \frac13(1.5 + 0.5) = \frac23
\end{aligned}
$$

- $P(X > Y) = \frac16 + \frac23 = \frac56 \approx 0.833$
- other order, no split: fix $y$, $x$ runs from $y$ to 2. inner $\frac13(2 + 2y - 1.5y^2)$, outer over $y$ from 0 to 1: $\frac13(2 + 1 - 0.5) = \frac56$. so choose the order with fewer pieces
- slip: $y$ from 0 to $x$ all the way to $x = 2$. leaves the rectangle, counts density where it is 0. gives $\int_0^2 \frac{x^2}{2}\,dx = \frac43$, above 1
- $g(x) = \frac{2x + 1}{6}$ on $(0, 2)$. $h(y) = \int_0^2 \frac{x + y}{3}\,dx = \frac{2 + 2y}{3}$ on $(0, 1)$
- at $(0.5, 0.25)$: $f = 0.25$, $gh = \frac13 \times \frac56 = \frac{5}{18} \approx 0.278$. not independent

### A small corner. Figure `small-corner`
- $f(x, y) = k(2x + y)$ on $2 < x < 5$, $0 < y < 4$, 0 elsewhere. wanted: $k$, $P(X > 2, Y > 3)$, $P(X > 4)$, $P(X + Y < 3)$
- $k$: inner over $y$, $[2xy + \frac{y^2}{2}]_0^4 = 8x + 8$. outer, $[4x^2 + 8x]_2^5 = 140 - 32 = 108$. $k = \frac{1}{108}$, positive, $2x + y > 0$ there: valid
- $P(X > 2, Y > 3)$: $X > 2$ always true here, so it is $P(Y > 3)$. inner over $y$ from 3 to 4: $2x + 3.5$. outer: $[x^2 + 3.5x]_2^5 = 42.5 - 11 = 31.5$. $\frac{31.5}{108} = \frac{7}{24} \approx 0.292$
- $P(X > 4)$: all $y$, so $8x + 8$ again. $[4x^2 + 8x]_4^5 = 140 - 96 = 44$. $\frac{44}{108} = \frac{11}{27} \approx 0.407$
- question for the reader, before `small-corner`: $X + Y < 3$ with $x$ starting at 2. what is left?
- `small-corner`: triangle with corners $(2, 0)$, $(3, 0)$, $(2, 1)$. $x$ from 2 to 3, not from 0. $y$ from 0 to $3 - x$
- inner: $2x(3 - x) + \frac{(3 - x)^2}{2} = 4.5 + 3x - 1.5x^2$
- outer: $[4.5x + 1.5x^2 - 0.5x^3]_2^3 = 13.5 - 11 = 2.5$. $\frac{2.5}{108} = \frac{5}{216} \approx 0.023$
- small number fits a small corner

### Constant density: probability is a share of area
- deeper: density constant on a region, height = 1 over the area of the region. then $P(A)$ = area of $A$ inside the region over the whole area, no integral
- on the 2 by 1 rectangle, constant $\frac12$: $P(X > Y) = \frac{1.5}{2} = 0.75$

## Figures, in order
- `shade`: $4xy$ from above, darker is denser, a quarter outlined
- `slices`: strip at $x = 0.6$, area 1.2, height of $g$ 1.2
- `half`: density only below the diagonal, the point $(0.2, 0.8)$
- `below-line`: $X > Y$ in the 2 by 1 rectangle, split at 1
- `small-corner`: $X + Y < 3$ cut from the rectangle

## Symbols
- $f(x, y)$: "f of x and y", joint density, probability per unit of area
- $\iint_A$: "double integral over A", volume above the region $A$
- $dx\,dy$: inner letter first, then outer
- $g(x)$: "g of x", marginal density of $X$. also $f_X(x)$
- $h(y)$: "h of y", marginal density of $Y$. also $f_Y(y)$
- $\in$: "is in"
- $E(XY)$: "expected value of X times Y"
- $k$, $c$, $K$: constant to be found

## To remember
- joint density: never negative, total volume 1. check both
- probability is volume over a region. a line or point has probability 0
- inner integral first, the other letter a constant
- marginal: integrate the other variable out, state the range
- independent: $f = g h$ everywhere. product formula and a rectangle region, both
- region first, limits after. inner limits may contain the outer letter, outer limits never

## Test yourself
1. $f(x, y) = 6x^2y$ on $0 \le x \le 1$, $0 \le y \le 1$, 0 elsewhere. valid? marginals, $P(X < 0.5, Y > 0.5)$, independent?, $E(X)$, $E(Y)$, $E(XY)$ -> never negative, inner over $y$ gives $3x^2$, outer 1: valid. $g = 3x^2$, $h = 2y$ on $[0, 1]$. product is $f$: independent. $\frac18 \times \frac34 = \frac{3}{32}$. $\frac34$, $\frac23$, $\frac12$
2. $f(x, y) = \frac{k}{2}e^{-(x + y)}$ for $x > 0$, $y > 0$, 0 elsewhere. $k$, independent?, $P(0 < X < 2, 0 < Y < 5)$ -> double integral of $e^{-(x + y)}$ is 1, so $\frac{k}{2} = 1$, $k = 2$. $e^{-x}e^{-y}$ on a quarter plane: independent. $(1 - e^{-2})(1 - e^{-5}) \approx 0.8647 \times 0.9933 \approx 0.8588$
3. $f(x, y) = \frac{c(x + y)}{2}$ on $0 < x < 2$, $0 < y < 3$, 0 elsewhere. $c$, marginals, $P(X < 1, Y < 2)$, independent? -> integral of $x + y$ is 15, $\frac{15c}{2} = 1$, $c = \frac{2}{15}$, $f = \frac{x + y}{15}$. $g = \frac{2x + 3}{10}$ on $(0, 2)$, $h = \frac{2 + 2y}{15}$ on $(0, 3)$. inner over $y$ to 2: $\frac{2x + 2}{15}$, outer to 1: $\frac{3}{15} = 0.2$. at $(0.5, 1)$: $f = 0.1$, $gh = 0.4 \times \frac{4}{15} \approx 0.107$: not independent
4. $f(x, y) = Kxy$ on $0 < x < 2$, $0 < y < 2$, 0 elsewhere. $K$, $P(\frac12 < X < \frac32, 1 < Y < 2)$ -> $K \times 2 \times 2 = 1$, $K = \frac14$. $\frac14 \times 1 \times \frac32 = \frac38$
5. $f(x, y) = e^{-(x + y)}$ for $x, y \ge 0$, 0 elsewhere. draw the region, then $P(X + Y < 1)$ -> triangle, corners $(0, 0)$, $(1, 0)$, $(0, 1)$. $y$ from 0 to $1 - x$. inner: $e^{-x}(1 - e^{-(1 - x)}) = e^{-x} - e^{-1}$. outer from 0 to 1: $1 - e^{-1} - e^{-1} = 1 - 2e^{-1} \approx 0.2642$. independence does not help: the condition mixes $x$ and $y$
6. find the error: "$8xy = 8x \cdot y$, so on $0 < y < x < 1$ the variables are independent" -> region is a triangle, not a rectangle. $f(0.2, 0.8) = 0$, both marginals above 0 there
7. which is needed, a sum over cells, one integral or a double integral: (a) $P(X < 1)$ when $g(x)$ is known (b) $P(X > Y)$ for a joint density (c) $P(X > Y)$ for a joint table -> (a) one integral of $g$. (b) double, over the region below the line. (c) add the cells with $x > y$
8. from memory: draw the 2 by 1 rectangle and the line $y = x$, shade $X > Y$, mark where the strip changes its rule -> at $x = 1$: top of the strip is $x$ before, 1 after
