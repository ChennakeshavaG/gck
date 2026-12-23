# Topic map: ISM lecture 6 (posts in week-06)

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/`
Date for every post: 2026-12-05, the day of the class.

Sources:

- `week-06/working_folder/transcript.md`, 00:00:43 to 02:04:27. Times below are from it.
- **S5**: `week-05/slides-annotated.pdf`, pages 9 to 64. The class used pages 18 to 51 and page
  60; pages 38 to 64 also hold solved examples and practice problems left for home.
- **S6**: `week-06/slides-annotated.pdf`, slides 2 to 29 and practice slides 83 to 85.
- `week-05/working_folder/file-comparison.md`: its six items sent on to week 6 are placed (table
  at the end).
- `past-papers/working_folder/`. Papers are named here by file name.

Maps of weeks 6, 7 and 8 were made together on 2026-12-23. Every number below was recomputed in
Python (exact fractions where the inputs are fractions, Simpson's rule for the integrals).
All figures are still figures. No demos.

Already in the Library, so link and do not teach again:

- `ism/week-05/05-random-variables`: random variable, discrete and continuous, $X$ and $x$.
- `ism/week-05/06-probability-distributions-and-expected-value`: the pmf and its two conditions,
  the discrete uniform distribution, the driving test, $E(X)$ as a balance point.
- `ism/week-02/01-range-variance-and-standard-deviation`: variance and standard deviation of data.
- `ism/week-02/07` and `ism/week-03/06`: independent events, draws with and without replacement.
- `ism/week-02/09-counting-permutations-and-combinations`: $n!$, $0! = 1$, $^nP_r$, $^nC_r$. The
  counting said in this class (01:50:35 to 01:56:50) is taught there. Post 07 only uses it.
- `ism/week-03/01` and `ism/week-04/03`: conditional probability, joint and marginal probability of events.
- `mfml/week-06/01-the-derivative-and-its-rules`: the derivative, for going from a CDF to a density.

## 01-expectation-rules-and-variance.md: "[Draft] Expectation rules, and the variance of a random variable"

Transcript 00:00:43 to 00:32:53, with the question at 00:32:55. S5 pages 9 to 22, 40 (problem 5).

1. **A game of dice: would you play?** Open with it. Two dice: a sum of 7 wins 3, a sum of 8
   loses 2, a sum of 3 loses 4, anything else pays nothing. The random variable is the gain, not
   the sum. Table of the gain: $P(3) = \frac{6}{36}$, $P(-2) = \frac{5}{36}$, $P(-4) = \frac{2}{36}$,
   $P(0) = \frac{23}{36}$. $E(X) = \frac{18 - 10 - 8}{36} = 0$, so the game is **fair**. One line of
   recap: a pmf has $f(x) \ge 0$ and sums to 1 (link week 5 post 06).
2. **What fair means.** Average gain 0 over many plays; one play can still win or lose.
3. **Rules for the expected value.** $E(b) = b$; $E(aX) = aE(X)$; $E(aX + b) = aE(X) + b$;
   $E(X + Y) = E(X) + E(Y)$ for any two variables, independent or not. $E(XY) = E(X)E(Y)$ when $X$
   and $Y$ are independent. Short proofs of the first three from the sum. Example: two dice,
   $3.5 + 3.5 = 7$.
4. **A quotient has no such rule.** $E(X/Y)$ is not $E(X)/E(Y)$ in general. Two fair dice, rolled
   independently: $E(X/Y) = 3.5 \times E(1/Y) = 1.4292$, while $E(X)/E(Y) = 1$.
5. **Variance: how far from the mean, squared, on average.** $V(X) = E[(X - \mu)^2]$, then the
   short form $E(X^2) - \mu^2$ derived in three lines. Standard deviation is the root and has the
   unit of $X$. For the dice game $V = \frac{53}{18} = 2.944$, SD 1.716.
6. **Cars in line at a drive-through**, 1 to 5 minutes before closing: values 0, 1, 2, 3, 4 with
   .10, .30, .40, .15, .05. Table with columns $x$, $f$, $xf$, $x^2f$. $E(X) = 1.75$,
   $E(X^2) = 4.05$, $V = 0.9875$, SD 0.9937.
7. **Rules for variance.** $V(b) = 0$; $V(aX + b) = a^2V(X)$, the shift drops out;
   SD of $aX + b$ is $|a|$ times the SD. $V(aX + bY) = a^2V(X) + b^2V(Y)$ when $X$ and $Y$ are
   independent. A minus sign still adds: $V(X - Y) = V(X) + V(Y)$. Doubling one die against adding
   two dice: $V(2X) = \frac{35}{3} = 11.67$, $V(X + Y) = \frac{35}{6} = 5.83$, both with mean 7.
8. **Exam questions, worked.** (a) $P = k, 2k, 3k, 4k$ at 0, 1, 2, 3: $k = 0.1$, $E = 2$,
   $E(X^2) = 5$, $V = 1$, $V(2X + 3) = 4$, and what the mean says (2 errors on average)
   (`2025-01-midsem-regular-dse` Q5). (b) Values $-2, -1, 1, 2$ with .20, .40, .25, .15: valid,
   because only the probabilities must be non-negative; $E = -0.25$, $V = 2.05 - 0.0625 = 1.9875$,
   $P(X > -1) = 0.40$ (`2023-07-midsem-regular` Q3b). (c) $p(x) = \frac{k(x+1)}{4}$ for
   $-1, 0, 1, 2$: $k = \frac23$, $E = \frac43$, $E(X^2) = \frac73$, $V = \frac59$,
   $P(-1 < X < 2) = \frac12$ (`2024-07-midsem-makeup` Q4).
9. **Test yourself**, answers closed. $kx^2$ for $-1, 0, 1$: $k = \frac12$, $E = 0$, $V = 1$
   (`2025-06-midsem-makeup` Q3b). $kx$ for 1 to 5: $k = \frac{1}{15}$, $P(\text{prime}) = \frac{2+3+5}{15} = \frac23$,
   $P(\frac12 < X < \frac52) = \frac15$ (S5 page 40). $0.1, 2c, 0.3, c$ at 0 to 3: $c = 0.2$,
   $E = 1.6$, $V = 0.84$, $E(2X - 3) = 0.2$. $E(X) = 10$, $V(X) = 4$, $Y = 3X - 5$: 25 and 36.
   The $k^2$ table, values 0 to 7 with $0, k, 2k, 2k, 3k, k^2, 2k^2, 7k^2 + k$: $10k^2 + 9k = 1$,
   $k = 0.1$ and the root $-1$ is refused because a probability cannot be negative;
   $P(X < 6) = 0.81$, $P(X \ge 6) = 0.19$, $P(0 < X < 5) = 0.8$ (textbook form of
   `2025-12-midsem-regular` Q3a; that paper printed a table with one value missing, so its
   own numbers differ, see Course notes). Four drawn without replacement from 10 with 3
   defective: $\frac16, \frac12, \frac{3}{10}, \frac{1}{30}$, $P(X \le 1) = \frac23$,
   $P(0 < X \le 2) = \frac45$, $E = 1.2$ (`2025-01-midsem-regular` Q4b; link week 2 post 08).

Figures: (1) the 36 cells of two dice coloured by gain; (2) two distributions with the same mean
and different spread, with the SD marked; (3) $X$, $X + 3$ and $2X$ as bars on one axis: a shift
moves, a scale stretches; (4) the cars table drawn with its balance point.

Kept questions: 00:16:12 and 00:16:31 (11 comes from 5, 6 and 6, 5: two outcomes, one sum); 00:16:51 and
00:18:49 (why 0 is fair; one player's gain being the other's loss is a separate idea, zero-sum, and such a
game can still be unfair to one of them); 00:29:46 (1.75 is the expected value, no car count needs to equal it);
00:30:16 ($\sum x^2f$ alone is $E(X^2)$: subtract $\mu^2$); 00:31:38 (variance can be over 1);
00:31:52 (what it tells you); 00:32:55 (never negative: it is an average of squares).

## 02-the-cumulative-distribution-function.md: "[Draft] The cumulative distribution function"

Transcript 00:32:53 to 00:44:23. S5 pages 23 to 29.

1. **"At most" questions.** Definition: $F(x) = P(X \le x)$, defined for every real $x$.
2. **Two dice, added up.** Sums 2 to 12: $\frac{1}{36}, \frac{3}{36}, \frac{6}{36}, \frac{10}{36},
   \frac{15}{36}, \frac{21}{36}, \frac{26}{36}, \frac{30}{36}, \frac{33}{36}, \frac{35}{36}, 1$.
3. **What every CDF does.** Starts at 0, never falls, ends at 1. For a discrete variable it is a
   staircase whose step at $x$ is $P(X = x)$. $F(3.7)$ has a value: $\frac{3}{36}$.
4. **Reading probabilities off it.** $P(a < X \le b) = F(b) - F(a)$; $P(X > a) = 1 - F(a)$;
   $P(X = x)$ is the step. Care with $<$ and $\le$. $P(5 \le X \le 8) = F(8) - F(4) = \frac{20}{36}$.
5. **Two patients out of four**, two of whom are diabetic. List the 6 pairs. $P(0, 1, 2) =
   \frac16, \frac46, \frac16$; $F = \frac16, \frac56, 1$; $E = 1$, $V = \frac13$.
6. **Find $k$ first**: $k, 2k, 3k, 2k, k$ at 0 to 4. $k = \frac19$; $P(X < 3) = \frac23$;
   $P(0 < X < 4) = \frac79$; $F = \frac19, \frac39, \frac69, \frac89, 1$; $E = 2$, $V = \frac43$.
7. **Test yourself.** From $F$ back to the pmf by subtraction.

Figures: (1) bars of the two dice sum above, staircase below, one step linked to its bar;
(2) $P(a < X \le b)$ as a height difference on the staircase; (3) the six pairs of patients sorted by count.
No student questions in this stretch. Post 03 gives the continuous CDF.

## 03-continuous-random-variables-and-density.md: "[Draft] Continuous random variables and the density function"

Transcript 00:44:23 to 01:19:20. S5 pages 31 to 40.

1. **Why single points get probability 0.** From a histogram with narrower and narrower bars to a
   curve. The probability is the area.
2. **The density.** $f(x) \ge 0$, $\int_{-\infty}^{\infty} f = 1$, $P(a \le X \le b) = \int_a^b f$.
   $P(X = a) = 0$, so $\le$ and $<$ give the same number. A density may be above 1; an area may not.
3. **The two integrals you need.** $\int e^{ax}\,dx = \frac{e^{ax}}{a}$ ($a \ne 0$) and
   $\int x^n\,dx = \frac{x^{n+1}}{n+1}$ ($n \ne -1$), each checked by differentiating.
4. **$f(x) = 2e^{-2x}$ for $x > 0$, else 0.** Area 1; $P(-5 < X < -3) = 0$; $P(1 < X < 3) =
   e^{-2} - e^{-6} = 0.1329$; $P(X > 0.5) = e^{-1} = 0.3679$. A piece of the range where $f = 0$ adds nothing.
5. **Mean and variance**, integrals in place of sums: $E(X) = \int xf$, $V(X) = \int x^2 f - \mu^2$.
6. **A density in pieces**: $x$ on $[0, 1]$, $2 - x$ on $[1, 2]$. $E = 1$, $E(X^2) = \frac76$,
   $V = \frac16$, SD 0.4082; $P(0.2 < X < 0.8) = 0.3$; $P(0.6 < X < 1.2) = 0.32 + 0.18 = 0.5$: split at the join.
7. **Find $k$.** $kxe^{-4x^2}$ for $x > 0$: substitute $u = x^2$, so $\frac{k}{8} = 1$, $k = 8$.
   $kx^2$ on $[0, 2]$: $k = \frac38$, $P(1 < X < 2) = \frac78$.
8. **The CDF of a continuous variable.** $F(x) = \int_{-\infty}^x f$, and $f = F'$. From $2e^{-2x}$: $F(x) = 1 - e^{-2x}$.
   Exam type: $F = kx^2$ on $(0, 1]$, $k(2x - 1)$ on $(1, 3]$, 1 after: $F(3) = 1$ gives
   $k = \frac15$; $P(1 \le X \le 2) = \frac25$; $f = \frac25x$, then $\frac25$ (`2026-01-midsem-makeup` Q5).
9. **When no $k$ works.** $k(1 - x^2)$ on $[0, 2]$ changes sign at 1, so it is not a density for any $k$;
   on $[0, 1]$ it is, with $k = \frac32$ and $P(X \ge 0.5) = \frac{5}{16}$ (`2023-01-midsem-regular-dse` Q3b).
10. **Exam questions**, answers closed. $\frac{k(x+1)}{4}$ on $[0, 2]$: $k = 1$, $E = \frac76$,
    $E(X^2) = \frac53$, $V = \frac{11}{36}$, $P(0.5 < X < 1.5) = 0.5$ (`2024-07-midsem-regular` Q5); the
    same density in `2024-01-midsem-regular` Q3a: $P(X > \frac12) = \frac{27}{32}$, $P(X > \frac14) = \frac{119}{128}$.
    $cx^2$ then $c(2 - x)$: $c = \frac65$, $P(\frac12 < X < \frac32) = \frac45$, $E = 1.1$ (`2025-06-midsem-makeup` Q6).
    Uniform $\frac{k}{6}$ on $[-3, 3]$: $k = 1$, $E = 0$, $V = 3$ (`undated-midsem-makeup` Q4b).
    $ke^{-0.5x}$: $k = 0.5$, $P(-1.5 < X < 2.5) = 1 - e^{-1.25} = 0.7135$, and $[X] = 1$ means $1 \le X < 2$:
    $e^{-0.5} - e^{-1} = 0.2387$ (`2023-01-midsem-makeup-dse` Q3a). Laptop life, $\frac{1}{4.5}e^{-x/4.5}$ years:
    at most 2.5: 0.4262; 4 to 6: 0.1475; at least 6.75: 0.2231 (S5 page 39). $\frac{x}{4}$ on $[0, \sqrt8]$:
    $P(X < 1) = \frac18$, $E = 1.886$. $F = \frac{x^3}{8}$: $P(X > 1) = \frac78$, median $\sqrt[3]{4} = 1.587$.

Figures: (1) histogram bars narrowing to a curve; (2) $2e^{-2x}$ with the area from 1 to 3 shaded;
(3) the triangle density with the area 0.6 to 1.2 split at 1; (4) density above, CDF below, a shaded area linked to a height;
(5) $1 - x^2$ on $[0, 2]$ dipping below the axis.

Kept questions: 00:51:36 and 00:52:12 ($E(X^2) - \mu^2$ holds here too); 01:12:04 (follow the factor 4 through the
substitution); 01:13:54, 01:15:24, 01:17:54 (split where the formula changes, at 0; one shared point has area 0;
starting at 1 would lose the area from 0 to 1); 01:18:32 and 01:18:46 (a density may jump, and the variable is still continuous).

## 04-joint-and-marginal-distributions.md: "[Draft] Joint and marginal distributions"

Transcript 01:19:20 to 01:25:30 and 01:26:20 to 01:31:10; the going-over at 01:42:00. S5 pages 41 to 47, 52 to 56, 60 to 63.

1. **Two numbers from one person: age and education.** Table, rows $x$ = 0 none, 1 primary, 2 secondary, 3 college; columns age 30, 45, 70:
   .01 .02 .05 / .03 .06 .10 / .18 .21 .15 / .07 .08 .04. $P(X = 3, Y = 30) = 0.07$.
2. **Joint pmf.** $f(x, y) = P(X = x, Y = y)$, every value at least 0, all adding to 1. The comma means "and".
3. **Marginals: add across, add down.** Rows .08, .19, .54, .19; columns .29, .37, .34. Why the name: they are written in the margins.
4. **Reading regions.** Table $y$ = 0 to 3: $x = 0$: $0, \frac18, \frac14, \frac18$; $x = 1$: $\frac18, \frac14, \frac18, 0$.
   $P(1, 2) = \frac18$; $P(X \ge 1, Y \ge 2) = \frac18$; $P(X \le 1, Y \le 2) = \frac78$; $P(X + Y \ge 2) = \frac34$; $P(X \ge 1, Y \le 2) = \frac12$.
5. **Independent random variables.** $f(x, y) = g(x)h(y)$ for **every** pair. One failing cell is enough to refuse:
   $0.01 \ne 0.08 \times 0.29 = 0.0232$. To accept, check all cells. Example that passes: $x$ = 2, 4 by $y$ = 1, 3, 5:
   .10 .15 / .20 .30 / .10 .15, marginals .4 .6 and .25 .5 .25 (`2023-01-midsem-regular-dse` Q4b; S5 page 62).
   A quick refusal: a 0 cell whose row and column are not 0.
6. **A joint pmf given as a formula.** $c(x^2 + y + 1)$, $x$ = 0 to 3, $y$ = -1 to 2: sum 80, $c = \frac{1}{80}$;
   $P(X = 1, Y \ge 0) = \frac{9}{80}$; not independent since $f(0, -1) = 0$ (`2026-01-midsem-makeup` Q4; its
   conditional part is in post 06). $cxy$, $x$ = 1, 2, 3, $y$ = 1, 2: $c = \frac{1}{18}$, $g = \frac{x}{6}$, $h = \frac{y}{3}$ (`2025-01-midsem-regular` Q4a).
7. **Building the table yourself.** Three coin tosses, $X$ tails, $Y$ the payoff (3, 2 or 1 for the first tail on toss 1, 2 or 3; loss of 2 with
   no tail): $p(0, -2) = p(1, 1) = p(1, 2) = p(1, 3) = p(2, 2) = p(3, 3) = \frac18$, $p(2, 3) = \frac28$;
   marginal of $X$ $\frac18, \frac38, \frac38, \frac18$; $E(X) = 1.5$ (`2025-01-midsem-regular-dse` Q6). From independent marginals, multiply:
   $X$ = -1, 0, 1, 2 with .25 .15 .35 .25, $Y$ = 0 to 3 with .1 .2 .3 .4: $P(X < 1, Y < 2) = 0.4 \times 0.3 = 0.12$ (`2024-07-midsem-regular` Q6).
8. **$E(X)$, $E(Y)$, $E(XY)$ from a table.** Two machines: $x$ = 0: .10 .20 .10; $x$ = 1: .10 .30 .20. Marginals .4 .6 and .2 .5 .3;
   $E(X) = 0.6$, $E(Y) = 1.1$, $E(XY) = 0.7$, not $0.66$, and $P(0, 0) = 0.10 \ne 0.08$: not independent.
9. **Test yourself**, answers closed. Table with $2k$ and $k$ cells: $k = \frac{1}{30}$, $X$: .20, .50, $\frac{13}{60}$, $\frac{1}{12}$, $Y$: .50, $\frac{19}{60}$, $\frac{11}{60}$
   (`2023-07-midsem-regular` Q3a). 4 by 4 table: both marginals .28 .27 .22 .23, mean 1.4, variance 1.26 (`undated-midsem-makeup` Q5).
   $c(x^2 + y^2)$, $x$ = -1, 0, 1, 3, $y$ = -1, 2, 3: $c = \frac{1}{89}$, $\frac{5}{89}$, $\frac{29}{89}$, $P(X \ge 2 - Y) = \frac{79}{89}$ (S5 page 60).
   $K(2x + 3y)$, $x$ = 0 to 2, $y$ = 1 to 3: $K = \frac{1}{72}$, $X$: 18, 24, 30, $Y$: 15, 24, 33 over 72; $X + Y$ = 1 to 5: 3, 11, 24, 21, 13 over 72.
   S5 page 63 table: $\frac78$, $\frac{23}{64}$, $\frac{9}{32}$. Table .15 .15 / .20 .20 / .05 .10 / .05 .10: valid, not independent ($0.15 \ne 0.135$; `2023-01-midsem-makeup-dse` Q3b).

Figures: (1) the age table with row and column sums in the margins; (2) the same table as blocks whose areas are the probabilities;
(3) three small grids with different regions shaded; (4) an independent table beside a dependent one, each cell against its product.

Kept questions: 01:20:31 (a joint distribution needs no independence; it holds for any two variables on the same experiment);
01:28:08 (a marginal is a pmf: at least 0, adds to 1); 01:30:40 (equal in every cell, then independent).

## 05-joint-densities.md: "[Draft] Joint densities: two continuous variables"

Transcript 01:25:30 to 01:26:20 and 01:31:10 to 01:35:50. S5 pages 46, 47, 57 to 59, 61 to 64.

1. **From cells to a surface.** $f(x, y) \ge 0$, double integral 1, probability is the volume over a region.
2. **How to do a double integral.** The inner one first, treating the other letter as a constant. One slow example: $4xy$ on the unit square.
3. **Marginals: integrate the other variable out.** For $4xy$: $g = 2x$, $h = 2y$, independent; $P(X < 0.5, Y > 0.5) = 0.1875$;
   $E(X) = E(Y) = \frac23$, $E(XY) = \frac49$ (S5 page 57).
4. **Independence by factoring.** $f = g(x)h(y)$ everywhere, and the region must be a rectangle. $e^{-(x + y)} = e^{-x}e^{-y}$ for $x, y > 0$: marginals
   $e^{-x}$, $e^{-y}$; $P(X < 1) = 1 - e^{-1} = 0.6321$.
5. **Sums do not factor.** $x + y$ on the unit square: marginals $x + \frac12$, $y + \frac12$, not independent. $\frac{k(x + y)}{8}$ on $(0, 2)^2$: $k = 1$, marginals
   $\frac{x+1}{4}$, $\frac{y+1}{4}$, not independent (`2024-07-midsem-makeup` Q5).
6. **Regions that are not rectangles.** Draw the region first, then set the limits. $\frac{x + y}{3}$ on $0 < x < 2$, $0 < y < 1$:
   $P(X > Y) = \frac56$, marginals $\frac{2x+1}{6}$, $\frac{2 + 2y}{3}$ (`2024-09-endsem-regular` Q1c). $k(2x + y)$ on $2 < x < 5$, $0 < y < 4$:
   $k = \frac{1}{108}$, $P(Y > 3) = \frac{7}{24}$, $P(X > 4) = \frac{11}{27}$, $P(X + Y < 3) = \frac{5}{216}$ (`2023-01-midsem-regular-dse` Q4a).
7. **Exam questions**, answers closed. $6x^2y$ on the unit square: valid, $3x^2$, $2y$, $\frac{3}{32}$, independent, $\frac34, \frac23, \frac12$ (`2025-12-midsem-regular` Q4).
   $\frac{k}{2}e^{-(x+y)}$: $k = 2$, independent, $P(0 < X < 2, 0 < Y < 5) = 0.8588$ (`2024-02-midsem-makeup` Q3b).
   $\frac{c(x+y)}{2}$ on $0 < x < 2$, $0 < y < 3$: $c = \frac{2}{15}$, $\frac{2x+3}{10}$, $\frac{2+2y}{15}$, $P(X < 1, Y < 2) = 0.2$ (`2024-04-endsem-makeup` Q1).
   $Kxy$ on $(0, 2)^2$: $K = \frac14$ (S5 page 61).

Figures: (1) $4xy$ as a shaded square, darker where denser, with a rectangle marked; (2) slices: fix $x$, integrate along $y$, get $g(x)$;
(3) the region $X > Y$ inside the 2 by 1 rectangle, split at $x = 1$; (4) the small triangle $X + Y < 3$ in its rectangle.

Kept questions: 01:33:37 (independence says nothing about whether two graphs cross; the test is the product); 01:34:27 ($e^{-x-y} = e^{-x}e^{-y}$,
and $e^{-x}$ comes out of the integral over $y$).

## 06-conditional-distributions.md: "[Draft] Conditional distributions: one variable given the other"

Transcript 01:35:50 to 01:42:37. S5 pages 48 to 51, 54 to 56, 61.

1. **A patient has a fever. Is it flu?** Table: flu and fever .30, flu no fever .10, no flu and fever .10, neither .50. $P(\text{fever}) = 0.40$;
   $P(\text{flu} \mid \text{fever}) = 0.75$, $P(\text{no flu} \mid \text{fever}) = 0.25$. Target variable and observed variable, the words machine learning uses.
2. **The rule: joint over marginal.** $f(x \mid y) = \frac{f(x, y)}{h(y)}$, only where $h(y) > 0$. Take one row or column and rescale it to add to 1.
3. **It is a distribution.** Age given education: the college row, $x = 3$: .07 .08 .04 over .19 = .3684, .4211, .2105.
4. **Independence said again.** Independent when the conditional equals the marginal for every value. Link `ism/week-04/05-conditional-independence` for the version with a third variable.
5. **Given a range.** Add first, divide after: `2024-01-midsem-regular` Q3b: $P(X < 2 \mid Y < 2) = \frac{0.50}{0.65} = \frac{10}{13}$, $P(X < 2 \mid Y = 1) = \frac23$.
   `2026-01-midsem-makeup` Q4d: $\frac{60/80}{74/80} = \frac{30}{37} = 0.811$.
6. **When it is undefined.** Condition with probability 0: say so. `2024-04-endsem-regular` Q1: $k = 0.05$, $Y$ takes -1, -2, 3, so $P(Y < -3) = 0$ and the
   conditional has no value; read as $Y < 3$ it is $\frac{0.30}{0.75} = 0.40$.
7. **Continuous case.** $f(x \mid y) = \frac{f(x, y)}{h(y)}$. $\frac{x+y}{3}$: $f(x \mid y) = \frac{x + y}{2(1 + y)}$, $P(X > 1 \mid Y = 0.5) = \frac23$.
   This conditions on a value with probability 0, which works because it divides densities.
8. **Three variables.** The $x_1, x_2, y$ table of `2023-04-endsem-regular-dse` Q2a and `2023-04-endsem-makeup-dse` Q4b:
   $P(y = 1 \mid x_1 = 1, x_2 = 0) = \frac{0.02}{0.12} = \frac16$; $P(x_1 = 0 \mid x_2 = 1) = \frac{0.13}{0.48} = 0.2708$.
9. **Test yourself.** `undated-midsem-makeup` Q5: 0.2727, 0.4074. `2023-01-midsem-makeup-dse` Q3b: $\frac49$. `2023-01-midsem-regular-dse` Q4b: 0.5.
   `2024-07-midsem-regular` Q6c: $\frac{0.12}{0.30} = 0.4$. Two machines, $P(Y = 1 \mid X = 0) = 0.5$. $e^{-(x+y)}$, $P(X < 2 \mid Y < 5) = 0.8647$.

Figures: (1) the flu table, the fever column lifted out and rescaled; (2) a joint density square, the slice at $y = 0.5$, and the slice rescaled to area 1;
(3) independent against dependent: conditional rows all alike, or not. No student questions in this stretch.

## 07-the-bernoulli-and-binomial-distributions.md: "[Draft] The Bernoulli and binomial distributions"

Transcript 01:42:37 to 02:04:27, without 01:50:35 to 01:56:50 (counting, taught in `ism/week-02/09`). Also the recap in week 7's
transcript, 00:02:37 to 00:07:59, and its question at 00:20:51. S6 slides 2 to 29, 83 to 85. S6 slides 3 to 17 hold the derivations.

1. **One trial, two outcomes.** A named distribution saves building a table each time. Bernoulli: $X$ is 1 with probability $p$, 0 with $q = 1 - p$;
   $f(x) = p^xq^{1-x}$. $E(X) = p$, $V(X) = p - p^2 = pq$, largest at $p = 0.5$ where it is 0.25. Uses from slide 21 in one short list.
   In one trial success and failure are mutually exclusive.
2. **Three trials, by hand.** $p = 0.6$: the 8 strings, grouped by successes: .064, .288, .432, .216. The factor in front counts the strings.
3. **The binomial formula.** $P(X = x) = \binom{n}{x}p^xq^{n-x}$, $x$ = 0 to $n$ (link counting post). The values add to $(p + q)^n = 1$.
4. **Four conditions.** Fixed $n$; two outcomes; the same $p$; independent trials. Drawing without replacement breaks the last two; a small sample from a large group is close enough.
5. **Mean and variance**: $np$ and $npq$. Short reason: $X$ is a sum of $n$ independent Bernoulli variables (post 01's rules). The deck's algebra (slides 13 to 17) is not needed; one line says it gives the same.
6. **Water with the meal**, $n = 10$, $p = 0.6$: exactly 6: 0.2508; less than 9: 0.9536; none: 0.0001; at most 2: 0.0123; at least 3: 0.9877. The complement when the list is long.
7. **More from the deck.** Ten coins, 3 or fewer heads: $\frac{176}{1024} = 0.1719$. Product 6 on two dice, five rolls, at least 4: $p = \frac19$, $\frac{41}{59049} = 0.000694$.
   Guessing five questions with four choices: exactly 3: 0.0879; at most 3: $\frac{63}{64}$; at least 1: 0.7627; mean $\frac54$, variance $\frac{15}{16}$.
8. **Finding $n$ and $p$ from the mean and variance.** Divide: $\frac{npq}{np} = q$. Mean 4, variance $\frac43$: $q = \frac13$, $p = \frac23$, $n = 6$; $E(X^2) = \frac43 + 16 = \frac{52}{3}$;
   $P(6 < X < 9) = 0$, since $X$ stops at 6 (`2023-01-midsem-makeup-dse` Q4a, `2024-07-midsem-makeup` Q2). Mean 6, variance 4: $n = 18$, $p = \frac13$. If $n$ is not a whole number or $q$ is not between 0 and 1, no such binomial exists.
9. **Expected counts.** 1000 families of 5: 2 boys 312.5; at least 1 boy 968.75; at most 3 girls (so at least 2 boys) 812.5; both sexes 937.5 (`2023-01-midsem-regular-dse` Q5a).
   1000 samples of 20 with mean 2: $p = 0.1$, at least 3: 0.3231, about 323.
10. **Test yourself**, answers closed. Ten bus services, each late with probability .25: exactly one 0.1877, at least one 0.9437 (`2024-09-endsem-regular` Q1b). Mean 20, $n = 30$: variance 6.667, SD 2.582.
    Hit rate .2, at least one hit with probability over $\frac23$: 5 shots (0.6723; 4 give 0.5904). Four pink of ten at .15: 0.0401. Eight items, 10% defective: exactly 2: 0.1488, at most 1: 0.8131, mean 0.8, variance 0.72.

Figures: (1) the 8 strings for $n = 3$ grouped by count; (2) binomial bars for $n = 10$ at $p$ = 0.1, 0.5, 0.9; (3) $pq$ against $p$; (4) the water example with "at least 3" and its complement coloured.

Kept questions: 01:45:15 and 01:45:25 (a coin; spam or not); 02:00:47 (a real use); 02:01:30, 02:02:38, 02:03:07 (trains on time out of a known number: binomial if the trains are
independent, and one late train often delays the next; cars at a fuel station have no fixed $n$, so week 7's Poisson); 02:04:03 and week 7 00:20:51 (Bernoulli is the binomial with $n = 1$; the Poisson needs a large $n$).

## Course notes

What the class said about the exam:

- A simple problem expects you to work out $f(x)$; in a complicated one the distribution is given (00:19:14). A table is not compulsory but is advised (00:29:01).
- "Show that this is a density" is typical (00:50:13). Two integrals must be known (01:05:32); no hard integrals, though a small substitution can appear (01:13:18).
- Joint, marginal and conditional: simple problems only, finding $c$ among them (01:42:00).
- To remember: $E(b) = b$, $V(b) = 0$, $V(X) = E(X^2) - \mu^2$, Bernoulli $p$ and $pq$, $0! = 1$.
- Continuous practice problems are for home (01:19:13); so are the remaining joint examples (01:42:00). The best annotated slides may be shared from this class on (02:03:21).
- Joint distributions are the most asked topic: 12 of 13 past mid-sems.

Mistakes a reader could meet in their own notes, with the right fact:

- S5 page 29: the $F$ table leaves out $x = 2$, where $F = \frac69$.
- S5 page 39, problem 3 ($2e^{-2x}$): the printed answers use $e^{-3}$. Right: $P(X \le 1) = 1 - e^{-2} = 0.8647$, $P(1 < X < 3) = e^{-2} - e^{-6} = 0.1329$.
- S5 page 40, problem 5: the prime answer is $\frac{10}{15} = \frac23$, not $\frac{11}{15}$.
- S5 page 48: the numerator of the conditional rule is the joint $f(x, y)$.
- S5 page 62: one practice problem asks to show independence where the variables are not independent. Check the cells.
- In class, 0.01 was read once as 0.1, and $^nC_1$ was first said as 1; it is $n$.
- S6 slides 3 and 4: success and failure in one trial are mutually exclusive, not independent. Slide 14 drops $\binom{n}{x}$; slide 15 has it. Slide 26: $\frac{176}{1024}$ rounds to 0.1719.
- `2025-12-midsem-regular` Q3a: the printed table lacks one value. As printed $8k^2 + 9k = 1$, $k = 0.102$; the key answers another version of the table. Say which reading you use.

## Where the items sent on by week 5 went

| Item | Post |
| --- | --- |
| Expectation rules, fair game | 01 |
| Variance | 01 |
| Cumulative distribution function | 02, and 03 for the continuous case |
| Density | 03 |
| Joint and marginal | 04, 05 |
| Conditional | 06 |

## Shared terms

| Term | Defined in |
| --- | --- |
| fair game; variance and SD of a random variable; rules for $E$ and $V$ | 01 |
| cumulative distribution function (CDF), $F(x)$ | 02 |
| probability density function (density, pdf); continuous uniform distribution; exponential density (named only) | 03 |
| joint distribution, joint pmf; marginal distribution; independent random variables | 04 |
| joint density; double integral | 05 |
| conditional distribution; target variable, observed variable | 06 |
| Bernoulli trial, Bernoulli distribution in full; binomial distribution; success, failure | 07 |

Letters that clash: $F$ is the CDF here and names the F distribution in week 8; $p$ is a success probability here and "p-value" is a different thing in week 8;
$f$, $g$, $h$ are the joint and the two marginals; $k$, $c$, $K$ are constants to find.
