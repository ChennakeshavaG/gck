# Facts for "Nearest neighbours and locally weighted regression"

Fragments on purpose: facts only, no wording to reuse. The reader has met k-NN once (plain vote, k = 3, Java code): build on it, do not teach it again. Main path short: ties and the choice of k, weighted votes, predicting a number, one local fit. The rest is closed "deeper" blocks. Values from unrounded numbers unless said.

## Links (full addresses, use each once or more)
- k-NN, instance-based, lazy and eager learning, plain vote, `predict` in Java: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- feature scaling, min-max: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- Euclidean (L2) and Manhattan (L1) distance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/
- training and validation scores for several k: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- cross-validation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/
- bias and variance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- squared-error cost $J(\theta)$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- closed form, normal equation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- gradient descent step by hand: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/
- Gaussian basis functions: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/

## The problem
- k-NN: keep all rows; new row gets the majority label of its $k$ nearest. three things left open there: what if there is a tie; which $k$; should a far neighbour count as much as a near one
- then the same idea for a number instead of a label

## Distance first
- Euclidean: square root of the sum of squared differences. Manhattan: sum of absolute differences
- example: new point (3, 5), $k = 3$, six stored points:

| Point, class | Euclidean | Manhattan |
| --- | --- | --- |
| (1, 2) A | 3.61 | 5 |
| (2, 4) A | 1.41 | 2 |
| (4, 1) B | 4.12 | 5 |
| (5, 4) B | 2.24 | 3 |
| (4, 6) A | 1.41 | 2 |
| (6, 2) B | 4.24 | 6 |

- nearest three by both: (2, 4) A, (4, 6) A, (5, 4) B. answer A, 2 to 1
- the two do not always agree: from (0, 0), the point (3, 3) is at 4.24 and (0, 5) at 5 by Euclidean; 6 and 5 by Manhattan. nearest changes
- comparing distances only: the square root can be skipped, order stays the same
- scale the features first (link): otherwise the column with the biggest numbers decides who is near. minimum and maximum from the training rows; the new row scaled with those same numbers
- column of categories: a common choice is distance 0 when equal, 1 when different, beside number columns scaled to 0 to 1. for a number column: absolute difference divided by the column's range. **Gower distance**: the mean of these column distances
- short worked question, mixed columns. ranges in the training rows: age 20 to 60 (range 40), income 20 to 120 thousand (range 100). new customer: age 30, income 50, Urban. does the customer buy? $k = 3$

| Age, income, area | Buys | Gower distance |
| --- | --- | --- |
| 34, 60, Urban | Yes | $(0.1 + 0.1 + 0)/3 = 0.067$ |
| 32, 50, Rural | No | $(0.05 + 0 + 1)/3 = 0.350$ |
| 50, 70, Urban | Yes | $(0.5 + 0.2 + 0)/3 = 0.233$ |
| 40, 100, Rural | No | $(0.25 + 0.5 + 1)/3 = 0.583$ |

- (table cells short: put the working of one row in the text, only the results in the table). nearest three: rows 1, 3, 2. Yes, 2 to 1. by the two number columns alone row 2 (No) would be nearest: one mismatch counts as much as the whole range of a number column
- these four rows are part of a bigger table, whose ages and incomes give the ranges

## The answer can change with k. Figure `rings`
- new point (1, 1), eight stored points. reader works out the vote for $k = 3$, 5, 7 before the figure

| Point | Class | Distance |
| --- | --- | --- |
| X2 (0, 1) | Positive | 1 |
| X5 (1, 0) | Positive | 1 |
| X6 (1, 2) | Positive | 1 |
| X3 (0, 2) | Negative | $\sqrt{2} = 1.41$ |
| X7 (2, 2) | Negative | $\sqrt{2} = 1.41$ |
| X1 (-1, 1) | Negative | 2 |
| X4 (1, -1) | Negative | 2 |
| X8 (2, 3) | Positive | $\sqrt{5} = 2.24$ |

- $k = 3$: Positive, 3 to 0. $k = 5$: Positive, 3 to 2. $k = 7$: Negative, 4 to 3
- if one answer over the three values of $k$ is wanted: majority of the three answers, Positive (2 of 3)
- no value of $k$ is "correct" from this table alone

**Ties, two kinds**
- tie in the vote: $k = 6$ gives 3 to 3. odd $k$ rules this out only with two classes and equal votes; with three classes $k = 3$ can give 1, 1, 1
- tie in distance at the cut: $k = 4$ must take one of X3 and X7, both at 1.41. harmless here, both Negative. with different classes the choice could decide the answer
- a rule must be fixed beforehand. usual ones: take a smaller $k$; let nearer neighbours count more (next part); for a distance tie, let in all the tied rows
- scikit-learn: vote tie goes to the class first in sorted order, so here $k = 6$ gives Negative ("Negative" sorts before "Positive"); distance tie at the cut: when neighbours $k$ and $k + 1$ are equally far and have different labels, its documentation warns that the result depends on the order of the training rows

**Choosing k**
- small $k$: low bias, high variance. one mislabelled row can decide the answer. $k = 1$ copies every quirk; training score 100 percent as long as no two identical rows have different labels
- large $k$: high bias, low variance. far rows vote; the boundary gets smoother. $k = n$ (all rows, equal votes): every new point gets the most common class of the training set (here 4 to 4, not even that)
- larger $k$ resists outliers better
- choice: score several $k$ on validation rows, or by cross-validation; plot error against $k$; take the lowest. rule of thumb for where to start looking: $k$ near $\sqrt{n}$. no guarantee

## Closer neighbours count more. Figure `votes`
- **distance-weighted vote**: each of the $k$ neighbours votes with a weight that falls as distance grows; common choice $\frac{1}{d^2}$. add weights per class, largest sum wins
- same eight points, $k = 7$:
  - Positive: three at distance 1, $1 + 1 + 1 = 3$
  - Negative: $\frac{1}{2} + \frac{1}{2} + \frac{1}{4} + \frac{1}{4} = 1.5$
  - Positive, though it has fewer votes. plain vote said Negative
- reason: a neighbour twice as far has a quarter of the weight
- $k = 6$, the tied vote: 3 against $0.5 + 0.5 + 0.25 = 1.25$. Positive; no tie
- $k = 8$, all rows: $3.2$ against $1.5$. so the exact $k$ matters less; using all rows becomes possible, at more work per answer
- $d = 0$: division by zero. usual rule: a stored row at exactly the new point gives its own label (several such rows: they vote)
- ties are rarer, not impossible
- scikit-learn: `KNeighborsClassifier(n_neighbors=7, weights="distance")` uses $\frac{1}{d}$, not $\frac{1}{d^2}$. here also Positive, 3 against 2.41

## Predicting a number
- **k-nearest neighbours regression**: the answer is the mean of the neighbours' $y$ values
- six houses, price in thousands of dollars; query 2000 sq ft; $k = 3$

| Size, sq ft | Price | Distance |
| --- | --- | --- |
| 1500 | 300 | 500 |
| 1800 | 350 | 200 |
| 1900 | 400 | 100 |
| 2200 | 500 | 200 |
| 2500 | 520 | 500 |
| 3000 | 600 | 1000 |

- nearest: 1900, 1800, 2200. mean $(400 + 350 + 500)/3 = 416.67$
- weighted by $\frac{1}{d^2}$: weights $\frac{1}{100^2}$, $\frac{1}{200^2}$, $\frac{1}{200^2}$; multiply all by $200^2$: 4, 1, 1. allowed since a weighted mean does not change when all weights are multiplied by one number
- numerator $4 \times 400 + 350 + 500 = 2450$, divided by $4 + 1 + 1 = 6$: 408.33
- limit: a mean, weighted or not (weights not negative), never leaves the range of the neighbours' prices. a house of 3500 sq ft, $k = 3$: $(500 + 520 + 600)/3 = 540$, less than the 3000 sq ft house. ignores that price rises with size

## Locally weighted regression. Figure `local`, then figure `curve`
- fix for that: fit a line near the query, not a mean. linear regression (link): one line for all rows. **locally weighted regression**: a new line for every query, where near rows count more
- weight of a row from a **kernel**: a function that turns a distance into a weight, largest at distance 0 and falling with distance (a different use of the word from the kernels of convolution layers). common: the Gaussian kernel

$$
K(d) = e^{-d^2 / (2\tau^2)}
$$

- $\tau$, the **bandwidth**: how far "near" reaches. $d = \tau$: 0.607; $2\tau$: 0.135; $3\tau$: 0.011. at $d = 0$: 1, so no division by zero
- the usual cost $J(\theta)$, each row's squared error multiplied by its weight $w^{(i)} = K(d^{(i)})$, $d^{(i)}$ = distance from row $i$ to the query:

$$
J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} w^{(i)}
\left( h_\theta(x^{(i)}) - y^{(i)} \right)^2
$$

- (break this over two lines with `aligned` if wider than about 30 characters)
- the $\frac{1}{2n}$ is kept from the usual cost. dividing by $n$ or not does not move the lowest point; in gradient descent it only changes how big a learning rate is needed
- all weights 1: ordinary linear regression. a row with weight near 0 can be missed badly at almost no cost
- some versions add up only the $k$ nearest rows

**The fit by hand: same houses, query 2000, $\tau = 200$**
- step that saves work: measure size from the query in hundreds of sq ft, $u = (x - 2000)/100$. the query is then $u = 0$, and the line $\theta_0 + \theta_1 u$ has the value $\theta_0$ there: the intercept is the prediction

| Size | $u$ | Weight |
| --- | --- | --- |
| 1500 | $-5$ | 0.044 |
| 1800 | $-2$ | 0.607 |
| 1900 | $-1$ | 0.882 |
| 2200 | 2 | 0.607 |
| 2500 | 5 | 0.044 |
| 3000 | 10 | 0.000 |

- one weight in full: 1800, $d = 200$: $e^{-200^2/(2 \times 200^2)} = e^{-0.5} = 0.607$
- lowest cost: both slopes of $J$ zero (link: closed form). gives two equations, the usual ones with $w$ inside every sum:

$$
\begin{aligned}
\theta_0 \textstyle\sum w + \theta_1 \sum wu &= \textstyle\sum wy \\
\theta_0 \textstyle\sum wu + \theta_1 \sum wu^2 &= \textstyle\sum wuy
\end{aligned}
$$

- the five sums, with the three-decimal weights: $\sum w = 2.184$; $\sum wu = -0.882$; $\sum wy = 904.83$; $\sum wu^2 = 7.938$; $\sum wuy = -122.30$

$$
\begin{aligned}
2.184\,\theta_0 - 0.882\,\theta_1 &= 904.83 \\
-0.882\,\theta_0 + 7.938\,\theta_1 &= -122.30
\end{aligned}
$$

- remove $\theta_0$: second times 2.184 plus first times 0.882: $16.559\,\theta_1 = 530.96$, so $\theta_1 = 32.07$ (thousand dollars per 100 sq ft)
- back into the first: $\theta_0 = (904.83 + 0.882 \times 32.07)/2.184 = 427.25$
- prediction at 2000: 427.25. in the original $x$: $-214.07 + 0.3207x$
- why higher than the weighted mean: weighted mean price is 414.29, but the weighted mean size is 1960, 40 below the query. the line adds the missing 40 sq ft: $40.4 \times 0.3207 = 12.96$
- one line for all six rows, equal weights: $2.44 + 0.2058x$, so 414.12 at 2000. (414.12 and 414.29 being close is chance)

| Method | Price at 2000 |
| --- | --- |
| mean of 3 nearest | 416.67 |
| weighted mean of 3 | 408.33 |
| one line | 414.12 |
| local line | 427.25 |

- not known from this which is closest to the true price: needs held-back houses
- the line is used for this one query, then thrown away. next query: new weights, new line. asked at every size, the answers join into a curve, though each fit is straight: figure `curve`

**Bandwidth**
- same query:

| $\tau$ | Price at 2000 |
| --- | --- |
| 100 | 432.37 |
| 200 | 427.25 |
| 400 | 420.33 |
| 10,000 | 414.13 |

- very wide: all weights near 1, the one line for all rows (414.12). narrow: few rows decide, high variance. too narrow: hardly any row has weight, and the fit is not reliable; a line needs at least two different sizes with weight that is not practically 0
- same role as $k$: chosen by validation

**In Java**
```java
// Weighted line through the rows, read at the query q.
static double predict(double[] x, double[] y,
                      double q, double tau) {
  double s = 0, a = 0, b = 0, c = 0, d = 0;
  for (int i = 0; i < x.length; i++) {
    double u = x[i] - q;   // the query is at 0
    double k = Math.exp(-u * u / (2 * tau * tau));
    s += k;
    a += k * u;
    b += k * y[i];
    c += k * u * u;
    d += k * u * y[i];
  }
  return (b * c - a * d) / (s * c - a * a);
}
```
- the six houses, `q` 2000, `tau` 200: returns 427.25 (rounded)
- the return line is $\theta_0$ from the two equations solved once and for all

**What it costs**
- lazy, like k-NN: no training step; all rows kept; each query visits every row and solves a fit
- suits: data that bends, few features, enough rows near every query. suits data that keeps arriving: a new row is stored and counts at once, no retraining
- poor for: many features (few rows are near), very many rows with fast answers needed
- one line for all rows: eager; rows can be thrown away after training

## Deeper, each in a closed `details class="answers"` block, short

**The same fit in matrix form**
- $W$: diagonal matrix with $w^{(1)}, \dots, w^{(n)}$ on its diagonal; $X$ with a column of ones

$$
\theta = (X^T W X)^{-1} X^T W y
$$

- $W$ = identity: the normal equation. needs $X^T W X$ to have an inverse; with one feature and weights above 0, true when the sizes are not all the same

**One gradient step instead of the closed form**
- price of a gadget from size (cm) and warranty (months). query: 7 cm, 18 months. eight stored gadgets:

| Gadget | Size, warranty | Price |
| --- | --- | --- |
| P0 | 4, 6 | 6.0 |
| P1 | 6, 12 | 7.5 |
| P2 | 7, 24 | 12.0 |
| P3 | 8, 6 | 8.0 |
| P4 | 10, 12 | 9.0 |
| P5 | 12, 24 | 11.0 |
| P6 | 5, 24 | 10.5 |
| P7 | 9, 18 | 10.0 |

- min-max: size $(x - 4)/8$, warranty $(x - 6)/18$. query becomes (0.375, 0.6667)
- 4 nearest, Euclidean, with bandwidth $\tau = 2$ (scaled units):

| Gadget | Scaled | Distance |
| --- | --- | --- |
| P7 | 0.625, 0.6667 | 0.2500 |
| P2 | 0.375, 1 | 0.3333 |
| P1 | 0.25, 0.3333 | 0.3560 |
| P6 | 0.125, 1 | 0.4167 |

- plain mean of the four prices: $(10 + 12 + 7.5 + 10.5)/4 = 10.0$
- local model $h = \theta_0 + \theta_1 x_1 + \theta_2 x_2$, start $\theta = (1.5, 0.8, 0.4)$, learning rate $\alpha = 0.1$
- cost here: half the weighted sum of squared errors over the 4 rows: the cost above without the division by $n$ (say so in one sentence; it only changes the size of the learning rate). so each update subtracts $\alpha$ times the sum of weight times error times feature. averaging over the 4 rows instead would give a step a quarter as long

| Gadget | Weight | Prediction, error |
| --- | --- | --- |
| P7 | 0.992 | 2.267, $-7.733$ |
| P2 | 0.986 | 2.200, $-9.800$ |
| P1 | 0.984 | 1.833, $-5.667$ |
| P6 | 0.979 | 2.000, $-8.500$ |

- weight times error: $-7.673$, $-9.665$, $-5.578$, $-8.318$
- gradient: for $\theta_0$ (feature 1) $-31.233$; for $\theta_1$ (times scaled size) $-10.854$; for $\theta_2$ (times scaled warranty) $-24.957$
- new: $\theta_0 = 1.5 + 3.1233 = 4.6233$; $\theta_1 = 0.8 + 1.0854 = 1.8854$; $\theta_2 = 0.4 + 2.4957 = 2.8957$
- prediction at the query: before $1.5 + 0.8 \times 0.375 + 0.4 \times 0.6667 = 2.0667$; after 7.2608
- why not 10.0: one step from a far start, not a finished fit. finished weighted fit on these four rows: 9.61. also a different method: k-NN averages equally; the local line weights and follows the slope
- bandwidth 2 is wide here: scaled distances are at most $\sqrt{2}$, so the four weights are almost equal

**Radial basis functions: bumps fixed in advance. Figure `bumps`**
- **radial basis function**: a function whose value depends only on the distance from a centre. Gaussian one: the Gaussian basis function (link)
- model: a constant plus one bump per centre, each times its own parameter:

$$
\begin{aligned}
h_\theta(x) &= \theta_0 + \sum_{j=1}^{m} \theta_j \phi_j(x) \\
\phi_j(x) &= e^{-d(x, \mu_j)^2 / (2 s_j^2)}
\end{aligned}
$$

- $\mu_j$ centre of bump $j$, $s_j$ its width, $d(x, \mu_j)$ distance from $x$ to the centre, $m$ number of bumps
- made-up numbers, not learned from any data (the caption says so too): centres 2, 5, 8; width 1.5; $\theta = (1, 2, 3, 1)$. at $x = 5$: bumps $e^{-9/4.5} = 0.135$, 1, 0.135. $1 + 2 \times 0.135 + 3 + 1 \times 0.135 = 4.41$
- against the local fit: there the bump sits on the query and everything is worked out per query. here centres and widths are chosen first (often some training rows, or cluster centres), the $\theta$s are learned once by ordinary linear regression, then the rows can be dropped. so eager
- each bump acts near its centre only: still a local method in that sense

## Remember
- k-NN: scale first; $k$ by validation; small $k$ high variance, large $k$ high bias
- two kinds of tie: vote, distance at the cut. weighting by $\frac{1}{d^2}$ settles most vote ties
- number: mean of the neighbours, or weighted mean; stays inside their range
- locally weighted regression: a new weighted line per query; $K(d) = e^{-d^2/(2\tau^2)}$; $\tau$ sets the reach; lazy
- by hand: measure from the query, then the intercept is the answer

## Test yourself (answers in the closed aside)
1. The eight points X1 to X8. New point (0, 0). Plain vote with $k = 5$? Weighted by $\frac{1}{d^2}$? Answer: distances X2 1, X5 1, X1 1.41, X4 1.41, X3 2. plain: Negative, 3 to 2. weighted: Positive 2, Negative $0.5 + 0.5 + 0.25 = 1.25$: Positive
2. Same new point, $k = 3$. What goes wrong? Answer: X1 and X4 tie for third place at 1.41. both Negative, so here Positive wins 2 to 1 either way
3. Houses, 2300 sq ft, $k = 2$: mean, and mean weighted by $\frac{1}{d^2}$? Answer: 2200 at 100, 2500 at 200. mean 510. weights 4 and 1: $(4 \times 500 + 520)/5 = 504$
4. Gaussian kernel, $\tau = 50$. Weight of a row at distance 100? Answer: $e^{-2} = 0.135$
5. A k-NN classifier scores 100 percent on training rows and 71 on validation rows, with $k = 1$. What to try? Answer: larger $k$; overfitting, high variance
6. Which fits: a film recommender where new ratings must count at once, with no retraining. lazy or eager? Answer: lazy, such as k-NN
7. From the post on scaling: age 18 to 70 and income 12,000 to 98,000, unscaled. Which column decides the neighbours? Answer: income
8. Draw from memory: the six houses, the kernel under the axis centred at 2000, the local line. Where is the prediction read? Answer: on the line, above the query; not on any stored dot

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $k$ | "k": number of neighbours used |
| $n$ | "n": number of stored rows |
| $d$ | "d": distance from a row to the new point |
| $K(d)$ | "K of d": kernel, the weight at distance $d$ |
| $\tau$ | "tau": bandwidth, how far "near" reaches |
| $w^{(i)}$ | "w i": weight of row $i$ for this query |
| $J(\theta)$ | "J of theta": the cost |
| $\theta_0$, $\theta_1$ | "theta zero, theta one": intercept and slope |
| $u$ | "u": size measured from the query, in hundreds of sq ft |

(in the closed blocks only: $W$, $\alpha$ "alpha" the learning rate, $\phi_j$ "phi j" bump $j$, $\mu_j$ "mu j" its centre, $s_j$ "s j" its width)

## Figures, once each
- `rings`: the new point (1, 1), eight points, rings at distance 1, 1.41 and 2; below, the votes for $k = 3$, 5, 7. triangle = Positive, square = Negative (say this in the caption). with "The answer can change with k", after the question to the reader
- `votes`: the seven votes at $k = 7$ as bars, counted equally and by one over distance squared. with weighted votes
- `local`: houses and the local line above; below, the kernel centred on 2000 and each house's weight as a bar. hollow dot = prediction, 427. just before or after the fit by hand
- `curve`: the local fits asked at every size, joined, against the dashed one line for all rows. after the fit. $\tau = 200$
- `bumps`: three bumps below, 1 plus their sum above, hollow dot at $x = 5$. in the closed radial basis block (figures work inside `details`)
- captions must not name colours
