# Facts for "Joint and marginal distributions"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked with ≈.

## Links (full addresses, use each once or more)
- random variable, $X$ and $x$, discrete: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- probability function (pmf), its two conditions, expected value: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- rules for $E$ and $V$, $V(X) = E(X^2) - \mu^2$, product rule $E(XY) = E(X)E(Y)$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- table of counts, row and column totals: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- joint and marginal probability of events: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- independent events, product test: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- addition rule, events sharing no outcome: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- counting the numbers a joint distribution needs, Naive Bayes: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/
- named without a link, later posts of this week: joint densities (two continuous variables), conditional distributions

## Tables on a phone
- a joint table needs one column per value of the second variable, so four or five columns. the tables below were measured and fit at 320 px as typed. keep them exactly: short cells, no added "sum" column, no longer headers
- say in the sentence before each table which variable runs along the top

## What problem this solves
- so far one variable at a time: one pmf (link), one list of probabilities
- many questions are about two numbers from the same outcome: a person's age and education, a request's size and response time, a feature and its class
- two separate pmfs do not answer "how often do these two values occur together"
- needed: a probability for every pair of values

## Two numbers from one person
- one person picked at random from a population. $X$ = education: 0 none, 1 primary, 2 secondary, 3 college. $Y$ = age group: 30, 45, 70, read as three labels (young, middle, senior)
- both numbers come from the same person: one outcome, two random variables (link)
- ages along the top:

| $x$ | 30 | 45 | 70 |
| --- | --- | --- | --- |
| 0 none | .01 | .02 | .05 |
| 1 primary | .03 | .06 | .10 |
| 2 secondary | .18 | .21 | .15 |
| 3 college | .07 | .08 | .04 |

- $4 \times 3 = 12$ cells, one per pair. all 12 add to 1
- a cell from data: count of people in the cell over the count of everyone, a relative frequency (link table of counts)
- 30 and college: $P(X = 3, Y = 30) = 0.07$. 30 and no education: $P(X = 0, Y = 30) = 0.01$
- software comparison: `GROUP BY education, age`, each count divided by the total number of rows

## The joint pmf
- **joint probability mass function**, joint pmf:

$$
f(x, y) = P(X = x, Y = y)
$$

- the comma means "and": both at once, in the same outcome
- order matters in $f(3, 30)$: first the value of $X$, then of $Y$
- also written $p(x, y)$. the whole set of pairs with their probabilities: **joint distribution**, or bivariate distribution (two variables)
- two conditions, both needed:
  - $f(x, y) \ge 0$ for every pair
  - all values add to 1:

$$
\sum_x \sum_y f(x, y) = 1
$$

- double sum: a loop inside a loop, over every cell. finite table: any order of adding gives the same
- $m$ values of $X$, $n$ values of $Y$: $m \times n$ cells. some may be 0
- question a reader may have: must $X$ and $Y$ be independent, as in two separate experiments? no. any two random variables on the same experiment have a joint distribution, dependent or not. independence is a property some joint distributions have, further down

## Marginals: add across, add down. Figure `margins`
- question for the reader, before `margins`: probability of primary education, whatever the age? which cells?
- $P(X = 1) = 0.03 + 0.06 + 0.10 = 0.19$. age does not matter, so add along the row
- allowed because the three cells share no outcome: a person is in one age group only (addition rule, link)
- $P(Y = 45) = 0.02 + 0.06 + 0.21 + 0.08 = 0.37$. down the column
- `margins`: the table with every row sum at the right and every column sum at the bottom. the primary row and its sum filled, the 45 column and its sum in grey
- **marginal distribution** of $X$: the pmf of $X$ alone, from the joint. of $Y$: the same for $Y$

$$
\begin{aligned}
g(x) &= \sum_y f(x, y) \\
h(y) &= \sum_x f(x, y)
\end{aligned}
$$

- $g(x)$: $x$ fixed, sum over all $y$. $h(y)$: the other way. the variable summed over disappears
- $g$: .08, .19, .54, .19. $h$: .29, .37, .34. each adds to 1
- name: written in the margins of the table
- a single cell is a joint probability, not a marginal one
- a marginal is a pmf like any other: never negative (sums of non-negative numbers), adds to 1 (all cells, added row by row). mean and variance from it as usual
- check: the row sums add to 1, and so do the column sums
- software comparison: `GROUP BY education` alone

### The same table as areas. Figure `blocks`
- `blocks`: square of area 1. height of a row = its marginal $g(x)$. each row cut in proportion to its three cells. area of a block = its joint probability. age 30 filled. strip at the bottom: everyone, cut at .29, .37, .34. dashed line: where .29 falls
- question for the reader, before `blocks`: if age had nothing to do with education, where would the cuts fall in each row?
- answer: at the same places in every row, on the dashed line. they do not
- share of age 30 in the row: none $\frac{.01}{.08} = 0.125$, primary $\frac{.03}{.19} \approx 0.158$, secondary $\frac{.18}{.54} \approx 0.333$, college $\frac{.07}{.19} \approx 0.368$. everyone 0.29
- education tells something about age here

## Reading a region. Figure `regions`
- any question about $X$ and $Y$ together: find the cells that satisfy it, add them. nothing else

$$
P(\text{condition}) = \sum_{\text{cells that fit}} f(x, y)
$$

- values of $y$ along the top:

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1/8 | 1/4 | 1/8 |
| 1 | 1/8 | 1/4 | 1/8 | 0 |

- wanted: $P(X = 1, Y = 2)$, $P(X \ge 1, Y \ge 2)$, $P(X \le 1, Y \le 2)$, $P(X + Y \ge 2)$, $P(X \ge 1, Y \le 2)$
- question for the reader, before `regions`: mark the cells for $X + Y \ge 2$
- $P(X = 1, Y = 2) = \frac18$: one cell
- $X \ge 1$ leaves $x = 1$. $Y \ge 2$ leaves 2 and 3. $\frac18 + 0 = \frac18$
- $X \le 1, Y \le 2$: everything except the $y = 3$ column. $1 - (\frac18 + 0) = \frac78$. by adding: $0 + \frac18 + \frac14 + \frac18 + \frac14 + \frac18 = \frac78$
- $X + Y \ge 2$: cells (0,2), (0,3), (1,1), (1,2), (1,3): $\frac14 + \frac18 + \frac14 + \frac18 + 0 = \frac34$. not a rectangle: a condition on the sum is tested cell by cell
- $X \ge 1, Y \le 2$: $\frac18 + \frac14 + \frac18 = \frac12$
- `regions`: three copies of the table, the cells for the second, third and fourth question filled

## Independent random variables. Figure `compare`
- reminder: events $A$ and $B$ independent when $P(A \cap B) = P(A)P(B)$ (link)
- $X$ and $Y$ **independent** when, for **every** pair of values:

$$
f(x, y) = g(x)\,h(y)
$$

- in words: every cell = its row sum times its column sum. same as: each event $X = x$ independent of each event $Y = y$
- meaning: knowing one variable does not change the probabilities of the other
- age and education, first cell: $f(0, 30) = 0.01$. $g(0)h(30) = 0.08 \times 0.29 = 0.0232$. not equal, so not independent. done, no other cell needed
- the two verdicts need different work:
  - to refuse: one failing cell
  - to accept: every cell checked
  - one matching cell proves nothing
- two tables, $y$ along the top. first:

| $x$ | 1 | 3 | 5 |
| --- | --- | --- | --- |
| 2 | .10 | .20 | .10 |
| 4 | .15 | .30 | .15 |

  - $g$: .4, .6. $h$: .25, .5, .25
  - $.4 \times .25 = .10$, $.4 \times .5 = .20$, $.6 \times .25 = .15$, $.6 \times .5 = .30$. all six match: independent
- second, defective items: $X$ from machine A (0 or 1), $Y$ from machine B (0, 1 or 2):

| $x$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| 0 | .10 | .20 | .10 |
| 1 | .10 | .30 | .20 |

  - $g$: .4, .6. $h$: .2, .5, .3
  - question for the reader, before `compare`: $f(0, 1) = 0.20$ and $0.4 \times 0.5 = 0.20$. independent?
  - no. $f(0, 0) = 0.10$, $0.4 \times 0.2 = 0.08$. the match in the middle column is a coincidence
- `compare`: both tables, in each cell the joint probability with the product under it. failing cells filled
- quick refusal: a cell that is 0 while its row sum and its column sum are both above 0. product above 0, cell 0. in the eighths table: $f(0, 0) = 0$ but $g(0)h(0) = \frac12 \times \frac18$. no zero cell does not mean independent
- deeper: with the right row and column sums, checking $(m - 1)(n - 1)$ cells is enough, all but the last row and last column. the rest follow by subtraction

### What the marginals leave out
- joint gives both marginals, always. marginals do not give the joint, in general
- example: machines table, and the table of products $.08, .20, .12$ and $.12, .30, .18$. same marginals .4, .6 and .2, .5, .3. different joints
- only with independence known: multiply, and the joint is there
- numbers to store or learn, $m$ by $n$ table: $mn - 1$ free values for the joint (last one fixed by the total 1). with independence $(m - 1) + (n - 1)$. age and education: 11 against 5. grows fast with more variables, the reason behind the Naive Bayes assumption (link; there it is independence within each class)

## Mean of X, of Y, of XY
- machines table again
- from the marginals: $E(X) = 0(.4) + 1(.6) = 0.6$. $E(Y) = 0(.2) + 1(.5) + 2(.3) = 1.1$
- for something computed from both, weight by the joint:

$$
E(XY) = \sum_x \sum_y x\,y\,f(x, y)
$$

- cells with $x = 0$ or $y = 0$ give 0. left: $1 \cdot 1 \cdot 0.30 + 1 \cdot 2 \cdot 0.20 = 0.7$
- $E(X)E(Y) = 0.6 \times 1.1 = 0.66$. not 0.7
- independent variables always give $E(XY) = E(X)E(Y)$ (link rules). so a difference is another proof of dependence. equality is not a proof of independence
- check on the independent table: $E(X) = 3.2$, $E(Y) = 3$, $E(XY) = 9.6 = 3.2 \times 3$
- $E(X + Y) = E(X) + E(Y) = 1.7$ for the machines, independent or not

## A joint pmf given as a formula
- method: value at every pair, total, constant from total = 1, then check no value is negative. write the table first

### Compromised servers
- $X$ = servers compromised (0 to 3), $Y$ = severity score ($-1$ to 2). $f(x, y) = c(x^2 + y + 1)$, 0 for other pairs. wanted: $c$, $P(X = 1, Y \ge 0)$, independent or not
- $x^2 + y + 1$ in each cell, to be multiplied by $c$. $y$ along the top:

| $x$ | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 2 | 3 |
| 1 | 1 | 2 | 3 | 4 |
| 2 | 4 | 5 | 6 | 7 |
| 3 | 9 | 10 | 11 | 12 |

- row sums 6, 10, 22, 42. total 80. $80c = 1$, $c = \frac{1}{80}$. positive, no cell negative: valid
- $P(X = 1, Y \ge 0) = \frac{2 + 3 + 4}{80} = \frac{9}{80}$
- column sums 14, 18, 22, 26. $f(0, -1) = 0$, but $g(0) = \frac{6}{80}$ and $h(-1) = \frac{14}{80}$ are not 0. not independent, by the quick refusal
- a value of $Y$ may be negative, a probability may not

### A product
- $f(x, y) = cxy$, $x = 1, 2, 3$, $y = 1, 2$, 0 for other pairs. wanted: $c$, both marginals
- total: $(1 + 2 + 3)(1 + 2) = 18$, $c = \frac{1}{18}$
- $g(x) = \frac{x(1 + 2)}{18} = \frac{x}{6}$ for $x = 1, 2, 3$. $h(y) = \frac{y(1 + 2 + 3)}{18} = \frac{y}{3}$ for $y = 1, 2$
- $g(x)h(y) = \frac{xy}{18} = f(x, y)$ for every pair: independent
- general: $f$ = (something in $x$ only) times (something in $y$ only), over a full rectangle of pairs, means independent. "full rectangle": every listed $x$ goes with every listed $y$. a sum such as $x^2 + y + 1$ is not of that form

## Building the table yourself

### From independent marginals: multiply
- independence must be given or argued. without it the joint cannot be found from marginals
- small: $X$ = 1, 2 with .7, .3. $Y$ = -2, 5, 8 with .3, .5, .2. rows: .21, .35, .14 and .09, .15, .06. check: rows add to .7 and .3
- full: $X$ and $Y$ independent. $X$ = -1, 0, 1, 2 with .25, .15, .35, .25. $Y$ = 0, 1, 2, 3 with .1, .2, .3, .4. wanted: joint table, $P(X < 1, Y < 2)$
- in thousandths, $y$ along the top:

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| -1 | 25 | 50 | 75 | 100 |
| 0 | 15 | 30 | 45 | 60 |
| 1 | 35 | 70 | 105 | 140 |
| 2 | 25 | 50 | 75 | 100 |

- example cell: $f(-1, 0) = .25 \times .1 = 0.025$
- four cells: $0.025 + 0.05 + 0.015 + 0.03 = 0.12$
- shorter: $P(X < 1)P(Y < 2) = 0.4 \times 0.3 = 0.12$. with independence the product holds for any condition on $X$ alone together with any condition on $Y$ alone, not only single values. not for a condition mixing them, such as $X + Y \ge 2$

### From an experiment: three coin tosses. Figure `tosses`
- fair coin, three tosses. $X$ = number of tails. $Y$ = payoff: win 3 if the first tail is on toss 1, 2 if on toss 2, 1 if on toss 3. no tail: lose 2, so $Y = -2$
- wanted: joint pmf, marginal of $X$, $E(X)$
- method: list the 8 equally likely outcomes, write $(x, y)$ beside each, collect equal pairs

| Outcome | $x$ | $y$ |
| --- | --- | --- |
| HHH | 0 | -2 |
| HHT | 1 | 1 |
| HTH | 1 | 2 |
| THH | 1 | 3 |
| HTT | 2 | 2 |
| THT | 2 | 3 |
| TTH | 2 | 3 |
| TTT | 3 | 3 |

- question for the reader, before `tosses`: which pair comes from two outcomes?
- `tosses`: outcomes placed in their cells, sums at the edges
- $f(2, 3) = \frac28$, from THT and TTH. the other six filled cells $\frac18$ each. 9 cells are 0
- $g$: $\frac18, \frac38, \frac38, \frac18$. $h$ for $-2, 1, 2, 3$: $\frac18, \frac18, \frac28, \frac48$
- $E(X) = \frac{0 + 3 + 6 + 3}{8} = 1.5$
- not independent: $f(0, 3) = 0$ with $g(0) = \frac18$, $h(3) = \frac48$. no tails and winning 3 cannot happen together

## Figures, in order
- `margins`: age and education with row sums and column sums
- `blocks`: the same table as areas, cuts not lined up
- `regions`: three questions, three sets of filled cells
- `compare`: independent table above a dependent one, cell against product
- `tosses`: eight outcomes in their cells

## Symbols
- $f(x, y)$: "f of x and y", joint pmf, probability that $X = x$ and $Y = y$
- $P(X = x, Y = y)$: "probability that X is x and Y is y", the comma is "and"
- $g(x)$: "g of x", marginal pmf of $X$, a row sum here. also written $p(x)$ or $f_X(x)$
- $h(y)$: "h of y", marginal pmf of $Y$, a column sum here. also $p(y)$ or $f_Y(y)$
- $\sum_x \sum_y$: "sum over x and over y", every cell
- $E(XY)$: "expected value of X times Y"
- $c$, $k$, $K$: constant to be found
- $m$, $n$: number of values of $X$, of $Y$

## To remember
- joint pmf: one probability per pair, none negative, total 1
- marginal: add over the other variable. it is a pmf
- a region: find the cells, add them
- independent: every cell equals row sum times column sum. one failure refuses, one match proves nothing
- joint gives marginals. marginals give the joint only with independence
- $E(XY)$ needs the joint, $E(X)$ and $E(Y)$ need only marginals

## Test yourself
1. joint table with an unknown $k$, $x$ along the top. $k$, both marginals

| $y$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | .15 | .30 | .05 | 0 |
| 1 | .05 | .15 | $2k$ | .05 |
| 2 | 0 | .05 | .10 | $k$ |

   -> $0.90 + 3k = 1$, $k = \frac{1}{30}$, no cell negative. $X$, columns: .20, .50, $\frac{13}{60}$, $\frac{1}{12}$. $Y$, rows: .50, $\frac{19}{60}$, $\frac{11}{60}$
2. $y$ along the top. marginals, mean and variance of $X$

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | .11 | .09 | .01 | .07 |
| 1 | .09 | .11 | .06 | .01 |
| 2 | .01 | .06 | .11 | .04 |
| 3 | .07 | .01 | .04 | .11 |

   -> both marginals .28, .27, .22, .23 (table is symmetric). $E(X) = .27 + .44 + .69 = 1.4$. $E(X^2) = .27 + .88 + 2.07 = 3.22$. $V = 3.22 - 1.96 = 1.26$. same for $Y$
3. $f(x, y) = c(x^2 + y^2)$, $x = -1, 0, 1, 3$, $y = -1, 2, 3$. $c$, $P(X = 0, Y \le 2)$, $P(X \le 1, Y > 2)$, $P(X \ge 2 - Y)$ -> rows for $y = -1, 2, 3$: $2, 5, 10$; $1, 4, 9$; $2, 5, 10$; $10, 13, 18$. total 89, $c = \frac{1}{89}$. $\frac{1 + 4}{89} = \frac{5}{89}$. $\frac{10 + 9 + 10}{89} = \frac{29}{89}$. last is $X + Y \ge 2$: leaves out $2, 5, 1, 2$, so $\frac{89 - 10}{89} = \frac{79}{89}$
4. $f(x, y) = K(2x + 3y)$, $x = 0, 1, 2$, $y = 1, 2, 3$. $K$, marginals, $P(X = 2, Y \le 2)$, pmf of $X + Y$, independent or not -> rows $3, 6, 9$; $5, 8, 11$; $7, 10, 13$. total 72, $K = \frac{1}{72}$. $X$: 18, 24, 30 over 72. $Y$: 15, 24, 33 over 72. $\frac{7 + 10}{72} = \frac{17}{72}$. $X + Y$ = 1 to 5: 3, 11, 24, 21, 13 over 72, cells with equal sum collected. not independent: $f(0, 1) = \frac{3}{72} = \frac{4}{96}$, product $\frac{18}{72} \times \frac{15}{72} = \frac{5}{96}$
5. all cells in 64ths, $x$ along the top. $P(X \le 1)$, $P(Y \le 3)$, $P(X \le 1, Y \le 3)$

| $y$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| 1 | 0 | 4 | 2 |
| 2 | 0 | 4 | 2 |
| 3 | 2 | 8 | 1 |
| 4 | 4 | 8 | 1 |
| 5 | 4 | 8 | 0 |
| 6 | 6 | 8 | 2 |

   -> $\frac{16 + 40}{64} = \frac78$. $\frac{6 + 6 + 11}{64} = \frac{23}{64}$. $\frac{0 + 4 + 0 + 4 + 2 + 8}{64} = \frac{18}{64} = \frac{9}{32}$
6. $x$ along the top. valid joint pmf? independent?

| $y$ | 1 | 2 |
| --- | --- | --- |
| 1 | .15 | .15 |
| 2 | .20 | .20 |
| 3 | .05 | .10 |
| 4 | .05 | .10 |

   -> none negative, total 1: valid. $X$: .45, .55. $Y$: .30, .40, .15, .15. $f(1, 1) = 0.15$, $0.45 \times 0.30 = 0.135$: not independent
7. find the error: "$P(X = 0, Y = 1) = P(X = 0)P(Y = 1)$ in the machines table, so $X$ and $Y$ are independent" -> one matching cell. every cell must match, and $f(0, 0) = 0.10 \ne 0.08$
8. which is needed, the joint or only the marginals: (a) $E(X + Y)$ (b) $E(XY)$ (c) $P(X = Y)$ -> (a) marginals enough. (b) joint, unless $X$ and $Y$ are known to be independent. (c) the same as (b)
9. from memory: draw a 2 by 3 joint table of your own with its margins, for two independent variables -> pick two pmfs, write them in the margins, multiply into the cells. check: the cells add back to the margins
