# File comparison: ISM week 5

Compared with the six week 5 posts. Every number was recomputed.

**Where this deck was taught.** Lecture 5 reached the expected value (page 18). Lecture 6 went on with
this same deck from the rules of expectation to the flu and fever example (pages 18 to 51), then moved
to the lecture 6 deck. The lecture 6 transcript shows this: fair game at 0:08, variance at 0:19,
cumulative distribution at 0:32, density at 0:45, joint distributions at 1:19, conditional at 1:35,
flu at 1:38, Bernoulli at 1:43. Pages 52 to 64 were left for the students to go through. The week 6
and 7 decks do not teach these topics again. No week 6 posts exist yet, so the content is in no post.

## Files read

- `slides-annotated.pdf`, 65 pages: pages 1 to 18 random variables, pmf and expected value (posts 05
  and 06); 19 to 30 variance and the cumulative distribution; 31 to 40 continuous variables; 41 to 61
  joint, marginal and conditional distributions; 62 to 64 practice; 65 closing page.

## Missing

Nothing taught in lecture 5 itself is missing at `must` level. Items 1 to 6 are `must` for the week 6
posts. File names are suggestions.

Past mid-sem papers ask these often: joint distributions in 12 of 13, a pdf or CDF in 10 of 13, a
discrete pmf with mean and variance in 6 of 13.

### 1. Rules of expectation, and a fair game (pages 18, 19). `must`

Target: new `week-06/01-expectation-rules-and-variance.md`. Post 06 names the first rules only.

- $E(b) = b$, $E(aX) = aE(X)$, $E(X + b) = E(X) + b$, so $E(aX + b) = aE(X) + b$ (the deck leaves the last
  as a question). $E(XY) = E(X)E(Y)$ when $X$ and $Y$ are independent. $E(X/Y)$ is not $E(X)/E(Y)$ in general.
- A game is fair when the expected gain is 0. Two dice: sum 7 wins 3, sum 8 loses 2, sum 3 loses 4, other
  sums nothing. $E = 3 \cdot \frac{6}{36} - 2 \cdot \frac{5}{36} - 4 \cdot \frac{2}{36} = \frac{18 - 10 - 8}{36} = 0$, so it is fair.

### 2. Variance and standard deviation of a random variable (pages 20 to 22). `must`

Target: the same new post.

- $V(X) = E[(X - \mu)^2] = E(X^2) - \mu^2$; standard deviation $= \sqrt{V(X)}$.
- $V(b) = 0$, $V(aX) = a^2V(X)$, $V(aX + b) = a^2V(X)$, $sd(aX) = |a|\,sd(X)$. If $X$ and $Y$ are independent,
  $V(aX + bY) = a^2V(X) + b^2V(Y)$.
- Cars: $x = 0, 1, 2, 3, 4$ with 0.10, 0.30, 0.40, 0.15, 0.05. $E(X) = 1.75$, $E(X^2) = 4.05$,
  $V(X) = 0.9875$, sd about 0.994.

### 3. Cumulative distribution function (pages 23 to 30). `must`

Target: new `week-06/02-the-cumulative-distribution-function.md`.

- $F(x) = P(X \le x)$, the sum of the pmf up to $x$. It never falls, and it ends at 1.
- Sum of two dice, $x = 2$ to 12: $F = 1, 3, 6, 10, 15, 21, 26, 30, 33, 35, 36$, all over 36.
- Four patients, two diabetic, two chosen at random; $X$ = number diabetic: $\frac16, \frac46, \frac16$ for
  0, 1, 2. $E = 1$, $E(X^2) = \frac43$, $V = \frac13$.
- Find $k$: $x = 0$ to 4 with $k, 2k, 3k, 2k, k$. $k = \frac19$; $P(X < 3) = \frac69 = \frac23$; $P(0 < X < 4) = \frac79$;
  $F = \frac19, \frac39, \frac69, \frac89, 1$; $E = 2$, $E(X^2) = \frac{16}{3}$, $V = \frac43$. Note $P(X < 3)$ leaves out 3.

### 4. Continuous random variables: the density (pages 14, 15, 31 to 38). `must`

Target: new `week-06/03-continuous-random-variables-and-density.md`.

- A pdf has $f(x) \ge 0$ and $\int_{-\infty}^{\infty} f(x)\,dx = 1$. $P(a \le X \le b) = \int_a^b f(x)\,dx = F(b) - F(a)$, with
  $F(x) = \int_{-\infty}^{x} f(t)\,dt$. $P(X = a) = 0$, so $<$ and $\le$ give the same answer.
- $E(X) = \int x f(x)\,dx$, $V(X) = \int x^2 f(x)\,dx - \mu^2$.
- $f(x) = 2e^{-2x}$, $x > 0$: total area 1; $P(1 < X < 3) = e^{-2} - e^{-6} \approx 0.133$; $P(X > 0.5) = e^{-1} \approx 0.368$.
- Piecewise: $f = x$ on $[0, 1]$, $2 - x$ on $[1, 2]$. $P(0.2 < X < 0.8) = 0.3$; $P(0.6 < X < 1.2) = 0.32 + 0.18 = 0.5$
  (split at 1); $E = 1$, $E(X^2) = \frac76$, $V = \frac16$, sd about 0.408.
- Find $k$: $kxe^{-4x^2}$, $x > 0$: substitute $u = x^2$, area $\frac{k}{8}$, so $k = 8$.
- Find $k$: $kx^2$ on $[0, 2]$: $k = \frac38$, $P(1 < X < 2) = \frac78$.

### 5. Joint and marginal distributions, and independence (pages 41 to 47, 54 to 61). `must`

Target: new `week-06/04-joint-and-marginal-distributions.md`.

- Joint pmf $f(x, y) = P(X = x, Y = y)$: each value $\ge 0$, all add to 1. Joint pdf: $\ge 0$, double integral 1.
- Marginals: $g(x) = \sum_y f(x, y)$ and $h(y) = \sum_x f(x, y)$, or integrate the other variable out.
- Independent when $f(x, y) = g(x)h(y)$ for every $x$ and $y$. One failing cell proves dependence; one matching
  cell proves nothing.
- Education by age: none .01 .02 .05; primary .03 .06 .10; secondary .18 .21 .15; college .07 .08 .04. Row
  totals .08 .19 .54 .19; column totals .29 .37 .34.
- Machines, $x = 0, 1$ by $y = 0, 1, 2$: .10 .20 .10 and .10 .30 .20. $X$: .4, .6. $Y$: .2, .5, .3.
  $P(Y = 1 \mid X = 0) = 0.5$. $E(X) = 0.6$, $E(Y) = 1.1$. Not independent: $0.10 \ne 0.4 \times 0.3 = 0.12$.
- Joint table from independent marginals: $X$ .7, .3 and $Y$ .3, .5, .2 give .21 .35 .14 and .09 .15 .06.
- Formula pmf: $c(x^2 + y^2)$, $x = -1, 0, 1, 3$, $y = -1, 2, 3$. $c = \frac{1}{89}$; $P(X = 0, Y \le 2) = \frac{5}{89}$;
  $P(X \le 1, Y > 2) = \frac{29}{89}$; $P(X \ge 2 - Y) = \frac{79}{89}$.
- Continuous: $f = 4xy$ on the unit square. $g = 2x$, $h = 2y$, independent; $P(X < 0.5, Y > 0.5) = 0.1875$;
  $E(X) = E(Y) = \frac23$, $E(XY) = \frac49$. Also $e^{-(x + y)}$, $x, y > 0$: marginals $e^{-x}$, $e^{-y}$, independent.

### 6. Conditional distributions (pages 48 to 53). `must`

Target: new `week-06/05-conditional-distributions.md`.

- $P(X = x_i \mid Y = y_j) = \frac{P(X = x_i, Y = y_j)}{P(Y = y_j)}$: joint over marginal. Continuous:
  $f(x \mid y) = \frac{f(x, y)}{h(y)}$, and Bayes' theorem holds for densities in the same form.
- Flu and fever: (flu, fever) .30, (flu, none) .10, (no flu, fever) .10, (no flu, none) .50.
  $P(\text{fever}) = 0.40$, $P(\text{flu} \mid \text{fever}) = 0.75$, $P(\text{no flu} \mid \text{fever}) = 0.25$.
- Joint table, $y = 0$ to 3: $x = 0$: $0, \frac18, \frac14, \frac18$; $x = 1$: $\frac18, \frac14, \frac18, 0$.
  $P(X = 1, Y = 2) = \frac18$; $P(X \ge 1, Y \ge 2) = \frac18$; $P(X \le 1, Y \le 2) = \frac78$; $P(X + Y \ge 2) = \frac34$;
  $P(X \ge 1, Y \le 2) = \frac12$.

### 7. Names of the standard families (pages 7, 8). `small`

Target: week 5 `06-probability-distributions-and-expected-value.md`. Discrete: Bernoulli, binomial, Poisson.
Continuous: normal, uniform, exponential. The post does not name the last two.

## Differs

No wrong statement was found in the week 5 posts against this deck. The two corrections for the week 5
page, on the three Moneys and on the shared slides, are in week 4's comparison.

| Page | Post says | File says | Right |
| --- | --- | --- | --- |
| 6 | Discrete means values that can be listed | Natural, whole or integer values | Post |
| 12 | Three fair coins | Three emails, each spam or not: 1/8, 3/8, 3/8, 1/8 | Both; the email version holds only if spam has chance 1/2 |
| 29 | Not in a post | The $F$ table leaves out $x = 2$ | $F(2) = \frac69$ |
| 39, Problem 3 | Not in a post | $\lambda = 2$: $1 - e^{-3}$ and $e^{-3} - e^{-6}$ | File is wrong: $1 - e^{-2} \approx 0.865$ and $e^{-2} - e^{-6} \approx 0.133$ |
| 40, Problem 5 | Not in a post | $P(\text{prime}) = \frac{11}{15}$ | File is wrong: $\frac{2 + 3 + 5}{15} = \frac23$ |
| 48 | Not in a post | The numerator is printed as a conditional probability | File is wrong: it is the joint $P(X = x_i, Y = y_j)$ |
| 62, Problem 1 | Not in a post | "Show that X and Y are independent" | File is wrong: $P(0, 1) = \frac{3}{72}$, but $\frac{18}{72} \cdot \frac{15}{72} = \frac{5}{96}$ |

## Settled questions

From week 4's deck, which holds the first half of lecture 5:

- Day 13 of the play tennis table is confirmed: overcast, hot, normal, not windy, played.
- The species question is now known. The full working is in week 4's comparison, Missing 2.
- The slides are on file, so "the lecturer shared no slides" can go.

Still open: 24 emails or 24 words; which mark follows the class; how the class got 4 for $N_c$; the length of
pages 02, 04 and 05.

## Extra practice

For the week 6 posts.

- Page 39, laptop life, mean 4.5 years: $P(X \le 2.5) = 0.4262$, $P(4 < X < 6) = 0.1475$, $P(X \ge 6.75) = 0.2231$.
- Page 39, Problem 3: $\lambda = 2$, with the corrected answers above.
- Page 40, Problem 5: $P(X = x) = kx$, $x = 1$ to 5: $k = \frac{1}{15}$, prime $\frac23$, $P(\frac12 < X < \frac52) = \frac15$.
- Page 62, Problem 1: $K(2x + 3y)$, $x = 0, 1, 2$, $y = 1, 2, 3$: $K = \frac{1}{72}$; $X$ totals 18, 24, 30 and $Y$ totals
  15, 24, 33, over 72; $P(X = 2, Y \le 2) = \frac{17}{72}$; $P(X = 2) = \frac{30}{72}$. Ask whether they are independent (no).
- Page 62, Problem 2: $x = 2, 4$ by $y = 1, 3, 5$: .10 .15, .20 .30, .10 .15. $X$ .4, .6; $Y$ .25, .50, .25; independent.
- Page 63, Problem 3: a 3 by 6 table; $\frac78$, $\frac{23}{64}$, $\frac{9}{32}$ are right.
- Page 63, Problem 4: the printed 0.6321 is $1 - e^{-1}$, and is right.
- Page 64, Problem 5: $Kxy$ on $0 < x, y < 2$: $K = \frac14$, $P(\frac12 < X < \frac32, 1 < Y < 2) = \frac38$.
- Page 64, Problem 6: $x + y$ on the unit square: marginals $x + \frac12$ and $y + \frac12$, not independent.

## Added 2026-12-23, for the rewrite of post 06

- The week 1 page no longer names the distributions to come. Where post 06 says it does (Bernoulli;
  binomial, Poisson, normal, t), link to the posts instead: `week-06/07-the-bernoulli-and-binomial-distributions`,
  `week-07/01-the-poisson-distribution`, `week-07/02-the-normal-distribution`,
  `week-08/06-the-t-chi-square-and-f-distributions` (name without a link any that does not exist yet).
