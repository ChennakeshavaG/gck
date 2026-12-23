---
title: "Nearest neighbours and locally weighted regression"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Weighted votes, predicting numbers, and fitting a line near the query instead of across all the data."
---

In the [earlier post on instance-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), k-NN kept every training row and classified a new point by the majority vote of its $k$ nearest neighbours. We wrote a `predict` method in Java and left three things open: what happens when there is a tie, how to pick $k$, and whether a far neighbour should really count as much as a near one. This post closes all three, then extends the same idea to predicting a number instead of a label, and finally replaces the average with a small regression fitted right where the query sits.

## Finding the nearest neighbours

[Euclidean distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/) is the square root of the sum of squared differences between two points. Manhattan distance is the sum of absolute differences. Both measure how far apart two rows are, but they do not always agree on which row is closest.

Suppose six points are stored and a new point arrives at (3, 5) with $k = 3$.

| Point, class | Euclidean | Manhattan |
|---|---|---|
| (1, 2) A | 3.61 | 5 |
| (2, 4) A | 1.41 | 2 |
| (4, 1) B | 4.12 | 5 |
| (5, 4) B | 2.24 | 3 |
| (4, 6) A | 1.41 | 2 |
| (6, 2) B | 4.24 | 6 |

The three nearest by both metrics are (2, 4) A, (4, 6) A and (5, 4) B. The vote is A, two to one. The two distances agree here, but they do not always. From the origin, the point (3, 3) is 4.24 by Euclidean and 6 by Manhattan, while (0, 5) is 5.00 and 5. The nearest point changes depending on the metric.

When you only need to compare distances, you can skip the square root: if $a^2 < b^2$ then $a < b$ (for positive values), so the ordering stays the same and the work is cheaper.

### Scale the features first

A column whose numbers are spread over a wide range will dominate the distance calculation unless you [scale the features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) beforehand. Apply the minimum and maximum from the training rows to bring each column into the range 0 to 1, and scale a new row with those same training-set numbers.

### Mixed columns and Gower distance

When one column is a category (like "Urban" or "Rural") and another is a number, you need a way to combine them. A common choice: for a category column, the distance is 0 when two rows match and 1 when they differ. For a number column, it is the absolute difference divided by that column's range in the training data. The **Gower distance** is the mean of these column distances.

Here is a short example. The training data has ages from 20 to 60 (range 40) and incomes from 20 to 120 thousand (range 100). A new customer arrives: age 30, income 50, Urban. With $k = 3$, does the customer buy?

Take the first row, (34, 60, Urban, Yes). The age difference is $\lvert 30 - 34 \rvert / 40 = 0.1$. The income difference is $\lvert 50 - 60 \rvert / 100 = 0.1$. The area matches, so 0. The Gower distance is $(0.1 + 0.1 + 0)/3 = 0.067$.

| Age, income, area | Buys | Gower |
|---|---|---|
| 34, 60, Urban | Yes | 0.067 |
| 32, 50, Rural | No | 0.350 |
| 50, 70, Urban | Yes | 0.233 |
| 40, 100, Rural | No | 0.583 |

The three nearest are rows 1, 3 and 2. The vote is Yes, two to one. Notice that by the two number columns alone, row 2 (No) would be nearest to the query. One mismatch on a category column counts as much as the entire range of a number column, so it pushes row 2 further away. These four rows are part of a larger table whose ages and incomes give the ranges used above.

## The answer can change with k

Here are eight stored points around a new point at (1, 1). Before looking at the answer, work out the majority vote for $k = 3$, then $k = 5$, then $k = 7$.

| Point | Class | Distance |
|---|---|---|
| X2 (0, 1) | Positive | 1 |
| X5 (1, 0) | Positive | 1 |
| X6 (1, 2) | Positive | 1 |
| X3 (0, 2) | Negative | 1.41 |
| X7 (2, 2) | Negative | 1.41 |
| X1 (-1, 1) | Negative | 2 |
| X4 (1, -1) | Negative | 2 |
| X8 (2, 3) | Positive | 2.24 |

```figure
rings
Eight points around the new point at (1, 1), with rings at distance 1, 1.41 and 2. Triangles are Positive, squares are Negative. The vote tallies for k equals 3, 5 and 7 are shown below.
```

At $k = 3$ the three nearest are all Positive: 3 to 0. At $k = 5$ three Positive and two Negative come in: still Positive, 3 to 2. At $k = 7$ four Negative neighbours outnumber three Positive: Negative, 4 to 3. The answer flips as $k$ grows. If you wanted one answer across all three, you could take the majority of the three outcomes: Positive wins two out of three. But no single value of $k$ is "correct" from this table alone.

### Ties, two kinds

There are two ways a tie can appear.

**A tie in the vote.** At $k = 6$ there are three Positive and three Negative votes. Using an odd $k$ prevents this only when there are exactly two classes and every vote counts the same; with three classes, $k = 3$ can produce a 1, 1, 1 split.

**A tie in distance at the cut.** At $k = 4$ you must take one of X3 and X7, both at distance 1.41. Here both are Negative, so it makes no difference. With different classes the choice could decide the answer.

A rule must be fixed before prediction. Common ones: fall back to a smaller $k$; let nearer neighbours count more (the next section); or when rows tie at the boundary, let all of them in. In scikit-learn, a vote tie is broken in favour of the class that comes first in sorted order, so at $k = 6$ it would pick Negative ("Negative" sorts before "Positive"). For a distance tie at the cut, when neighbours $k$ and $k + 1$ are equally far with different labels, the documentation warns that the result depends on the order of the training rows.

### Choosing k

A small $k$ gives low [bias but high variance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). A single mislabelled row can decide the answer. At $k = 1$ the classifier copies every quirk in the training set: its training score is 100 percent as long as no two identical rows carry different labels.

A large $k$ gives high bias but low variance. Distant rows get a vote, and the decision boundary smooths out. Taken to the extreme, $k = n$ (every row, equal votes) predicts the most common class of the entire training set for every new point. (Here even that fails: the eight points are 4 to 4.) Larger $k$ also resists outliers better.

To choose: [score several values of k](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) on held-out validation rows, or by [cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/). Plot the error against $k$ and take the lowest. A common rule of thumb for where to start looking is $k$ near $\sqrt{n}$, but there is no guarantee.

## Closer neighbours count more

A **distance-weighted vote** gives each of the $k$ neighbours a weight that falls as distance grows. A common choice is $1/d^2$: a neighbour twice as far away has a quarter of the weight. Add up the weights per class, and the largest sum wins.

Using the same eight points with $k = 7$, the three Positive neighbours are all at distance 1, so each contributes $1/1^2 = 1$:

$$
\text{Positive: } 1 + 1 + 1 = 3
$$

The four Negative neighbours are at distances $\sqrt{2}$, $\sqrt{2}$ (the 1.41 in the table), 2 and 2:

$$
\begin{aligned}
\text{Negative: } &\tfrac{1}{(\sqrt{2})^2}
  + \tfrac{1}{(\sqrt{2})^2} \\
  &+ \tfrac{1}{2^2}
  + \tfrac{1}{2^2} \\
  &= 0.5 + 0.5 \\
  &\quad + 0.25 + 0.25 \\
  &= 1.5
\end{aligned}
$$

Positive wins, 3 to 1.5, even though it has fewer votes. The plain vote at $k = 7$ said Negative.

```figure
votes
The seven votes at k equals 7, counted equally and weighted by one over the distance squared. With equal votes, Negative leads 4 to 3. With weights, Positive leads 3 to 1.5.
```

At $k = 6$, where the plain vote was tied 3 to 3, the weighted tally is 3 against $0.5 + 0.5 + 0.25 = 1.25$: Positive, no tie. At $k = 8$ (all rows), Positive totals $3 + 1/5 = 3.2$ against 1.5: still Positive. The exact choice of $k$ matters less with weights, and using all rows becomes possible, at the cost of more work per query.

If a stored row sits exactly on the new point ($d = 0$), the formula divides by zero. The usual rule is to give that row's label directly. If several rows land on the same spot, they vote among themselves.

Ties are rarer with weights but not impossible. In scikit-learn, `KNeighborsClassifier(n_neighbors=7, weights="distance")` uses $1/d$ rather than $1/d^2$. On these eight points it also gives Positive: 3 against 2.41.

## Predicting a number

**k-nearest neighbours regression** works the same way, except the answer is a number instead of a class: take the mean of the neighbours' $y$ values.

Six houses, with price in thousands of dollars. The query is 2000 sq ft, $k = 3$.

| Size (sq ft) | Price | Dist |
|---|---|---|
| 1500 | 300 | 500 |
| 1800 | 350 | 200 |
| 1900 | 400 | 100 |
| 2200 | 500 | 200 |
| 2500 | 520 | 500 |
| 3000 | 600 | 1000 |

The three nearest are 1900, 1800 and 2200. The plain mean is $(400 + 350 + 500)/3 = 416.67$.

For a weighted mean with $1/d^2$, the raw weights are $1/100^2$, $1/200^2$ and $1/200^2$. Multiply all three by $200^2$ to get 4, 1 and 1. This is allowed because a weighted mean does not change when every weight is scaled by the same number. The numerator is $4 \times 400 + 350 + 500 = 2450$, divided by $4 + 1 + 1 = 6$: **408.33**.

There is a hard limit here. A mean, weighted or not (as long as no weight is negative), can never leave the range of the neighbours' values. Ask about a house of 3500 sq ft with $k = 3$: the answer is $(500 + 520 + 600)/3 = 540$, which is less than the 3000 sq ft house. The method ignores the fact that price rises with size; it cannot extrapolate.

## Locally weighted regression

The fix is to fit a line near the query instead of averaging. Ordinary [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) finds one line through all the rows. **Locally weighted regression** fits a new line for every query, where nearby rows count more than distant ones.

The weight of each row comes from a **kernel**: a function that turns a distance into a weight, largest at distance 0 and falling with distance. (This is a different use of the word from the kernels of convolution layers.) A common choice is the Gaussian kernel:

$$
K(d) = e^{-d^2 / (2\tau^2)}
$$

The parameter $\tau$ is the **bandwidth**: it controls how far "near" reaches. At $d = 0$ the weight is 1, so there is no division-by-zero problem. At $d = \tau$ it drops to 0.607. At $2\tau$ it is 0.135. By $3\tau$ it is just 0.011.

The [usual cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) $J(\theta)$ is modified so that each row's squared error is multiplied by its weight $w^{(i)} = K(d^{(i)})$, where $d^{(i)}$ is the distance from row $i$ to the query:

$$
\begin{aligned}
J(\theta) = \frac{1}{2n}
  &\sum_{i=1}^{n} w^{(i)} \\
  &\bigl(h_\theta(x^{(i)})
  - y^{(i)}\bigr)^2
\end{aligned}
$$

The $1/(2n)$ is kept from the standard cost. Dividing by $n$ or not does not move the minimum; in [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) it only changes how large a learning rate you need. When all weights are 1, this is ordinary linear regression. A row with a weight near 0 can be predicted badly at almost no cost. Some versions sum only over the $k$ nearest rows.

### The fit by hand

We will use the same six houses with a query of 2000 sq ft and $\tau = 200$.

A step that saves work: measure size from the query in hundreds of square feet, $u = (x - 2000)/100$. The query is then $u = 0$, and the fitted line $\theta_0 + \theta_1 u$ has the value $\theta_0$ there. So the intercept is the prediction.

| Size | $u$ | Weight |
|---|---|---|
| 1500 | $-5$ | 0.044 |
| 1800 | $-2$ | 0.607 |
| 1900 | $-1$ | 0.882 |
| 2200 | 2 | 0.607 |
| 2500 | 5 | 0.044 |
| 3000 | 10 | 0.000 |

```figure
local
Six houses plotted as size against price, with a fitted line through the nearby ones. Below, the Gaussian kernel centred at 2000 and each house's weight as a bar. The hollow dot marks the prediction at 427.
```

Take the 1800 row as a worked example. Its distance from the query is 200, so:

$$
e^{-200^2/(2 \times 200^2)}
  = e^{-0.5} = 0.607
$$

To find the line that minimises $J(\theta)$, we set both partial derivatives to zero (the [closed-form approach](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). That gives two equations, the usual normal equations with $w$ inside every sum:

$$
\begin{aligned}
\theta_0 \textstyle\sum w
  + \theta_1 \sum wu
  &= \textstyle\sum wy \\
\theta_0 \textstyle\sum wu
  + \theta_1 \sum wu^2
  &= \textstyle\sum wuy
\end{aligned}
$$

Computing the five sums from the three-decimal weights:

$$
\begin{aligned}
\textstyle\sum w &= 2.184 \\
\textstyle\sum wu &= -0.882 \\
\textstyle\sum wy &= 904.83 \\
\textstyle\sum wu^2 &= 7.938 \\
\textstyle\sum wuy &= -122.30
\end{aligned}
$$

Plugging in:

$$
\begin{aligned}
2.184\,\theta_0
  - 0.882\,\theta_1
  &= 904.83 \\
-0.882\,\theta_0
  + 7.938\,\theta_1
  &= -122.30
\end{aligned}
$$

To eliminate $\theta_0$, multiply the second equation by 2.184 and add 0.882 times the first. This gives $16.559\,\theta_1 = 530.96$, so $\theta_1 = 32.07$ (thousands of dollars per 100 sq ft). Back-substitute into the first equation, with $N$ for the numerator:

$$
\begin{aligned}
N &= 904.83 + 0.882 \times 32.07 \\
  &= 933.12 \\
\theta_0 &= \frac{N}{2.184} = 427.25
\end{aligned}
$$

The prediction at 2000 sq ft is **427.25**. In the original scale, the line is $-214.07 + 0.3207x$.

Why is this higher than a weighted mean? The weighted mean of the prices is 414.29, but the weighted mean of the sizes is 1960, which is 40 below the query. The line accounts for that gap: $40.4 \times 0.3207 = 12.96$, pushing the prediction up.

For comparison, one line fitted through all six rows with equal weights gives $2.44 + 0.2058x$, which is 414.12 at 2000. (The near-match of 414.12 and 414.29 is coincidence.)

| Method | Price at 2000 |
|---|---|
| Mean of 3 nearest | 416.67 |
| Weighted mean of 3 | 408.33 |
| One line, all rows | 414.12 |
| Local line | 427.25 |

We cannot tell from this which is closest to the true price: that needs held-out houses.

The locally fitted line is used for this one query and then thrown away. For the next query, the kernel shifts, the weights change, and a new line is solved. If you ask for a prediction at every size and join the answers, the result is a smooth curve, even though each individual fit is a straight line.

```figure
curve
The local fits asked at every size, joined into a curve, against the dashed single line fitted to all six rows. The curve is steep between 1800 and 2200 and flatter beyond.
```

### Bandwidth

The bandwidth $\tau$ plays the same role as $k$: it controls how local the fit is.

| $\tau$ | Price at 2000 |
|---|---|
| 100 | 432.37 |
| 200 | 427.25 |
| 400 | 420.33 |
| 10,000 | 414.13 |

A very wide bandwidth makes all weights nearly 1, which gives almost the single line through all rows (414.12). A narrow bandwidth lets only a few rows decide, giving high variance. Too narrow and hardly any row has meaningful weight; a line needs at least two different sizes with weight that is not practically zero. Like $k$, $\tau$ is chosen by validation.

### In Java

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

In the code, `k` is a row's kernel weight (not the number of neighbours), and `s`, `a`, `b`, `c`, `d` are the five sums in the order listed above. The return line is $\theta_0$ from the two normal equations, solved once and for all as a closed-form expression. For the six houses with `q` = 2000 and `tau` = 200, it returns 427.25 (rounded).

### What it costs

Locally weighted regression is lazy, like k-NN: there is no training step, all rows are kept, and each query visits every row and solves a fit. It suits data that bends, problems with few features, and situations where there are enough rows near every query. It also suits data that keeps arriving: a new row is simply stored and counts at once, with no retraining.

It is a poor fit for many features (where few rows are "near" in high-dimensional space), or for very many rows when fast answers are needed. By contrast, one line for all rows is [eager](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): the rows can be thrown away after training.

<details class="answers">
<summary>Deeper: the same fit in matrix form</summary>

Let $W$ be the diagonal matrix with $w^{(1)}, \dots, w^{(n)}$ on its diagonal, and let $X$ have a column of ones prepended as usual. The solution is:

$$
\theta = (X^T W X)^{-1}
  X^T W y
$$

When $W$ is the identity matrix, this is the [normal equation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/). The inverse of $X^T W X$ exists when, for one feature with weights above zero, the sizes are not all the same.

</details>

<details class="answers">
<summary>Deeper: one gradient step instead of the closed form</summary>

A gadget's price depends on its size (cm) and warranty (months). The query is 7 cm, 18 months. Eight stored gadgets:

| Gadget | Size, warranty | Price |
|---|---|---|
| P0 | 4, 6 | 6.0 |
| P1 | 6, 12 | 7.5 |
| P2 | 7, 24 | 12.0 |
| P3 | 8, 6 | 8.0 |
| P4 | 10, 12 | 9.0 |
| P5 | 12, 24 | 11.0 |
| P6 | 5, 24 | 10.5 |
| P7 | 9, 18 | 10.0 |

[Min-max scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/): size becomes $(x - 4)/8$, warranty becomes $(x - 6)/18$. The query scales to (0.375, 0.6667).

Take the 4 nearest by Euclidean distance, with bandwidth $\tau = 2$ (in scaled units):

| Gadget | Scaled | Dist |
|---|---|---|
| P7 | 0.625, 0.6667 | 0.2500 |
| P2 | 0.375, 1 | 0.3333 |
| P1 | 0.25, 0.3333 | 0.3560 |
| P6 | 0.125, 1 | 0.4167 |

The plain mean of the four prices (10, 12, 7.5 and 10.5) is $40/4 = 10.0$.

For a local model $h = \theta_0 + \theta_1 x_1 + \theta_2 x_2$, start at $\theta = (1.5, 0.8, 0.4)$ with learning rate $\alpha = 0.1$. The cost is half the weighted sum of squared errors over the 4 rows (without dividing by $n$, unlike the formula above; the only effect is that you need a different learning-rate scale). Each update subtracts $\alpha$ times the sum of weight times error times feature. Averaging over the 4 rows instead would give a step a quarter as long.

| Gadget | Weight | Pred, error |
|---|---|---|
| P7 | 0.992 | 2.267, $-7.733$ |
| P2 | 0.986 | 2.200, $-9.800$ |
| P1 | 0.984 | 1.833, $-5.667$ |
| P6 | 0.979 | 2.000, $-8.500$ |

The product of weight times error for each row: $-7.673$, $-9.665$, $-5.578$, $-8.318$.

The gradient components are: for $\theta_0$ (feature is 1) the sum is $-31.233$; for $\theta_1$ (times the scaled size) it is $-10.854$; for $\theta_2$ (times the scaled warranty) it is $-24.957$.

Updated parameters:

$$
\begin{aligned}
\theta_0 &= 1.5 + 3.1233 = 4.6233 \\
\theta_1 &= 0.8 + 1.0854 = 1.8854 \\
\theta_2 &= 0.4 + 2.4957 = 2.8957
\end{aligned}
$$

Prediction at the query before the step:

$$
\begin{aligned}
&1.5 + 0.8 \times 0.375 \\
&\quad + 0.4 \times 0.6667 = 2.0667
\end{aligned}
$$

After the step it is 7.2608.

This is still far from 10.0 because one [gradient step from a distant start](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) is not a finished fit. A fully converged weighted fit on these four rows gives 9.61. That also differs from the plain mean of 10.0 because the local line weights rows and follows the slope rather than averaging equally. The bandwidth of 2 is wide here: scaled distances are at most $\sqrt{2}$, so the four weights are almost equal.

</details>

<details class="answers">
<summary>Deeper: radial basis functions</summary>

A **radial basis function** is any function whose value depends only on the distance from a fixed centre. The [Gaussian basis function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) is one example. Instead of moving a kernel to every query, you can place bumps at fixed centres and learn how much each contributes.

The model is a constant plus one bump per centre, each multiplied by its own parameter:

$$
\begin{aligned}
h_\theta(x) &= \theta_0
  + \sum_{j=1}^{m} \theta_j \phi_j(x) \\
\phi_j(x) &= e^{-d(x,\mu_j)^2
  / (2 s_j^2)}
\end{aligned}
$$

Here $\mu_j$ is the centre of bump $j$, $s_j$ is its width, $d(x, \mu_j)$ is the distance from $x$ to that centre, and $m$ is the number of bumps.

As an illustration with made-up numbers (not learned from data): centres at 2, 5 and 8, all with width 1.5, and $\theta = (1, 2, 3, 1)$. At $x = 5$ the three bumps evaluate to $e^{-9/4.5} = 0.135$, 1, and 0.135. The prediction is:

$$
\begin{aligned}
&1 + 2 \times 0.135 + 3 \times 1 \\
&\quad + 1 \times 0.135 = 4.41
\end{aligned}
$$

```figure
bumps
Three Gaussian bumps with centres at 2, 5 and 8, shown below. Above, their weighted sum plus 1. The hollow dot marks the value 4.41 at x equals 5. Values are made up for illustration, not learned from data.
```

The difference from locally weighted regression is structural. In the local approach, the kernel sits on the query and everything is solved per query. Here the centres and widths are chosen in advance (often placed at some of the training rows, or at cluster centres), and the $\theta$ values are learned once by ordinary linear regression. After training the rows can be dropped, so this method is eager. Each bump still acts near its centre only, so it remains local in that sense.

</details>

## Symbols

| Symbol | How to say it |
|---|---|
| $k$ | "k": number of neighbours used |
| $n$ | "n": number of stored rows |
| $d$ | "d": distance from a row to the new point |
| $K(d)$ | "K of d": kernel, the weight at distance $d$ |
| $\tau$ | "tau": bandwidth, how far "near" reaches |
| $w^{(i)}$ | "w i": weight of row $i$ for this query |
| $J(\theta)$ | "J of theta": the cost |
| $\theta_0$, $\theta_1$ | "theta zero, theta one": intercept and slope |
| $u$ | "u": size measured from the query, in hundreds of sq ft |

In the closed blocks only: $W$ is the diagonal weight matrix; $\alpha$ ("alpha") is the learning rate; $\phi_j$ ("phi j") is bump $j$; $\mu_j$ ("mu j") is its centre; $s_j$ ("s j") is its width.

## What to remember

- k-NN: scale first; choose $k$ by validation; small $k$ means high variance, large $k$ means high bias.
- Two kinds of tie: vote and distance at the cut. Weighting by $1/d^2$ settles most vote ties.
- For a number: take the mean of the neighbours, or a weighted mean; it stays inside their range.
- Locally weighted regression: a new weighted line per query; $K(d) = e^{-d^2/(2\tau^2)}$; $\tau$ sets the reach; lazy.
- By hand: measure from the query, then the intercept is the answer.

## Test yourself

1. The eight points X1 to X8. New point (0, 0). Plain vote with $k = 5$? Weighted by $1/d^2$?
2. Same new point (0, 0), $k = 3$. What goes wrong?
3. Houses, query 2300 sq ft, $k = 2$: the plain mean, and the mean weighted by $1/d^2$?
4. Gaussian kernel, $\tau = 50$. Weight of a row at distance 100?
5. A k-NN classifier scores 100% on training rows and 71% on validation rows, with $k = 1$. What would you try?
6. A film recommender where new ratings must count at once, with no retraining. Lazy or eager?
7. From the [post on scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/): age 18 to 70 and income 12,000 to 98,000, unscaled. Which column decides the neighbours?
8. Draw from memory: the six houses, the kernel under the axis centred at 2000, the local line. Where is the prediction read?

> **Answers.**
>
> 1. Distances: X2 is 1, X5 is 1, X1 is 1.41, X4 is 1.41, X3 is 2. Plain vote: Negative, 3 to 2. Weighted: Positive gets $1 + 1 = 2$; Negative gets $1/2 + 1/2 + 1/4 = 1.25$. Positive wins.
> 2. X1 and X4 tie for third place at distance 1.41. Both are Negative, so either way Positive wins 2 to 1. The problem is the tie in distance, not the outcome here.
> 3. 2200 is at distance 100, 2500 is at distance 200. Plain mean: $(500 + 520)/2 = 510$. Weights: $1/100^2$ and $1/200^2$, which become 4 and 1 when both are multiplied by $200^2$. Weighted mean: $(4 \times 500 + 520)/5 = 504$.
> 4. $e^{-100^2/(2 \times 50^2)} = e^{-2} = 0.135$.
> 5. Increase $k$. The model is overfitting: high variance, low bias.
> 6. Lazy, such as k-NN. A new row is stored and counts immediately.
> 7. Income. Its range (86,000) dwarfs the age range (52), so distance differences are dominated by income.
> 8. The prediction is read on the local line, directly above the query point, not on any stored dot.

## Figures

```html figure=rings
<svg viewBox="0 0 300 348" role="img" aria-label="Eight labelled points round the new point (1, 1), with rings at distances 1, 1.41 and 2. The 3 nearest are all Positive. The 5 nearest are 3 Positive and 2 Negative. The 7 nearest are 3 Positive and 4 Negative, so the answer turns to Negative.">
  <style>.rings-ring { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .rings-pos { fill: var(--accent); stroke: var(--accent); } .rings-neg { fill: var(--bg); stroke: var(--fg); } .rings-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <circle class="rings-ring" cx="146" cy="138" r="62"/>
  <circle class="rings-ring" cx="146" cy="138" r="87.7"/>
  <circle class="rings-ring" cx="146" cy="138" r="124"/>
  <text class="fig-note" x="213" y="142" text-anchor="start">1</text>
  <text class="fig-note" x="238.7" y="142" text-anchor="start">1.41</text>
  <text class="fig-note" x="275" y="142" text-anchor="start">2</text>
  <rect class="rings-neg" x="17" y="133" width="10" height="10"/>
  <text class="fig-note" x="32" y="142" text-anchor="start">X1</text>
  <path class="rings-pos" d="M84 132 l6 10.5 h-12 z"/>
  <text class="fig-note" x="94" y="142" text-anchor="start">X2</text>
  <rect class="rings-neg" x="79" y="71" width="10" height="10"/>
  <text class="fig-note" x="75" y="69" text-anchor="end">X3</text>
  <rect class="rings-neg" x="141" y="257" width="10" height="10"/>
  <text class="fig-note" x="155" y="256" text-anchor="start">X4</text>
  <path class="rings-pos" d="M146 194 l6 10.5 h-12 z"/>
  <text class="fig-note" x="155" y="194" text-anchor="start">X5</text>
  <path class="rings-pos" d="M146 70 l6 10.5 h-12 z"/>
  <text class="fig-note" x="155" y="92" text-anchor="start">X6</text>
  <rect class="rings-neg" x="203" y="71" width="10" height="10"/>
  <text class="fig-note" x="217" y="69" text-anchor="start">X7</text>
  <path class="rings-pos" d="M208 8 l6 10.5 h-12 z"/>
  <text class="fig-note" x="218" y="18" text-anchor="start">X8</text>
  <circle class="rings-new" cx="146" cy="138" r="5"/>
  <text class="fig-text" x="146" y="158" text-anchor="middle">new</text>
  <text class="fig-note" x="12" y="294" text-anchor="start">k = 3</text>
  <path class="rings-pos" d="M72 284 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M90 284 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M108 284 l6 10.5 h-12 z"/>
  <text class="fig-text" x="288" y="294" text-anchor="end">Positive</text>
  <text class="fig-note" x="12" y="316" text-anchor="start">k = 5</text>
  <path class="rings-pos" d="M72 306 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M90 306 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M108 306 l6 10.5 h-12 z"/>
  <rect class="rings-neg" x="121" y="307" width="10" height="10"/>
  <rect class="rings-neg" x="139" y="307" width="10" height="10"/>
  <text class="fig-text" x="288" y="316" text-anchor="end">Positive</text>
  <text class="fig-note" x="12" y="338" text-anchor="start">k = 7</text>
  <path class="rings-pos" d="M72 328 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M90 328 l6 10.5 h-12 z"/>
  <path class="rings-pos" d="M108 328 l6 10.5 h-12 z"/>
  <rect class="rings-neg" x="121" y="329" width="10" height="10"/>
  <rect class="rings-neg" x="139" y="329" width="10" height="10"/>
  <rect class="rings-neg" x="157" y="329" width="10" height="10"/>
  <rect class="rings-neg" x="175" y="329" width="10" height="10"/>
  <text class="fig-text" x="288" y="338" text-anchor="end">Negative</text>
</svg>
```

```html figure=votes
<svg viewBox="0 0 300 158" role="img" aria-label="The seven votes at k = 7. Counted equally: Positive 3, Negative 4. Weighted by one over the distance squared: Positive 3, Negative 1.5, made of 0.5, 0.5, 0.25 and 0.25.">
  <style>.votes-pos { fill: var(--accent); } .votes-neg { fill: var(--muted); } .votes-gap { stroke: var(--surface); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="18" text-anchor="start">each counts 1</text>
  <text class="fig-note" x="76" y="42" text-anchor="end">Positive</text>
  <rect class="votes-pos" x="84" y="30" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="130" y1="30" x2="130" y2="46"/>
  <rect class="votes-pos" x="130" y="30" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="176" y1="30" x2="176" y2="46"/>
  <rect class="votes-pos" x="176" y="30" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="222" y1="30" x2="222" y2="46"/>
  <text class="fig-note" x="229" y="42" text-anchor="start">3</text>
  <text class="fig-note" x="76" y="66" text-anchor="end">Negative</text>
  <rect class="votes-neg" x="84" y="54" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="130" y1="54" x2="130" y2="70"/>
  <rect class="votes-neg" x="130" y="54" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="176" y1="54" x2="176" y2="70"/>
  <rect class="votes-neg" x="176" y="54" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="222" y1="54" x2="222" y2="70"/>
  <rect class="votes-neg" x="222" y="54" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="268" y1="54" x2="268" y2="70"/>
  <text class="fig-text" x="275" y="66" text-anchor="start">4</text>
  <text class="fig-note" x="8" y="98" text-anchor="start">each counts 1 / distance squared</text>
  <text class="fig-note" x="76" y="122" text-anchor="end">Positive</text>
  <rect class="votes-pos" x="84" y="110" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="130" y1="110" x2="130" y2="126"/>
  <rect class="votes-pos" x="130" y="110" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="176" y1="110" x2="176" y2="126"/>
  <rect class="votes-pos" x="176" y="110" width="46" height="16" data-value="1" data-dim="w"/>
  <line class="votes-gap" x1="222" y1="110" x2="222" y2="126"/>
  <text class="fig-text" x="229" y="122" text-anchor="start">3</text>
  <text class="fig-note" x="76" y="146" text-anchor="end">Negative</text>
  <rect class="votes-neg" x="84" y="134" width="23" height="16" data-value="0.5" data-dim="w"/>
  <line class="votes-gap" x1="107" y1="134" x2="107" y2="150"/>
  <rect class="votes-neg" x="107" y="134" width="23" height="16" data-value="0.5" data-dim="w"/>
  <line class="votes-gap" x1="130" y1="134" x2="130" y2="150"/>
  <rect class="votes-neg" x="130" y="134" width="11.5" height="16" data-value="0.25" data-dim="w"/>
  <line class="votes-gap" x1="141.5" y1="134" x2="141.5" y2="150"/>
  <rect class="votes-neg" x="141.5" y="134" width="11.5" height="16" data-value="0.25" data-dim="w"/>
  <line class="votes-gap" x1="153" y1="134" x2="153" y2="150"/>
  <text class="fig-note" x="160" y="146" text-anchor="start">1.5</text>
</svg>
```

```html figure=local
<svg viewBox="0 0 300 274" role="img" aria-label="Six houses, size against price, and below them the weight of each house for a query of 2000 square feet: 0.04, 0.61, 0.88, 0.61, 0.04 and 0.00. The line fitted with those weights gives 427 at 2000.">
  <style>.local-line { fill: none; stroke: var(--accent); stroke-width: 2; } .local-dot { fill: var(--muted); } .local-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .local-bar { fill: var(--accent); }</style>
  <line class="fig-line" x1="40" y1="176" x2="290" y2="176"/>
  <line class="fig-line" x1="40" y1="16" x2="40" y2="176"/>
  <line class="fig-line" x1="36" y1="152.6" x2="40" y2="152.6"/>
  <text class="fig-note" x="33" y="156.6" text-anchor="end">300</text>
  <line class="fig-line" x1="36" y1="113.6" x2="40" y2="113.6"/>
  <text class="fig-note" x="33" y="117.6" text-anchor="end">400</text>
  <line class="fig-line" x1="36" y1="74.6" x2="40" y2="74.6"/>
  <text class="fig-note" x="33" y="78.6" text-anchor="end">500</text>
  <line class="fig-line" x1="36" y1="35.6" x2="40" y2="35.6"/>
  <text class="fig-note" x="33" y="39.6" text-anchor="end">600</text>
  <path class="local-line" d="M51.8 168 L210.6 32.9"/>
  <circle class="local-dot" cx="54.7" cy="152.6" r="3.5"/>
  <circle class="local-dot" cx="98.8" cy="133.1" r="3.5"/>
  <circle class="local-dot" cx="113.5" cy="113.6" r="3.5"/>
  <circle class="local-dot" cx="157.6" cy="74.6" r="3.5"/>
  <circle class="local-dot" cx="201.8" cy="66.8" r="3.5"/>
  <circle class="local-dot" cx="275.3" cy="35.6" r="3.5"/>
  <line class="fig-line" x1="128.2" y1="108" x2="128.2" y2="250" stroke-dasharray="3 3"/>
  <circle class="local-new" cx="128.2" cy="103" r="5"/>
  <text class="fig-text" x="120.2" y="93" text-anchor="end">427</text>
  <text class="fig-text" x="181.2" y="36.4" text-anchor="end">local line</text>
  <path class="fig-line" d="M40 249.4 L43.7 249.1 L47.4 248.7 L51 248.2 L54.7 247.5 L58.4 246.7 L62.1 245.5 L65.7 244.1 L69.4 242.4 L73.1 240.3 L76.8 237.9 L80.4 235 L84.1 231.8 L87.8 228.2 L91.5 224.4 L95.1 220.3 L98.8 216 L102.5 211.8 L106.2 207.7 L109.9 203.9 L113.5 200.6 L117.2 197.8 L120.9 195.7 L124.6 194.4 L128.2 194 L131.9 194.4 L135.6 195.7 L139.3 197.8 L142.9 200.6 L146.6 203.9 L150.3 207.7 L154 211.8 L157.6 216 L161.3 220.3 L165 224.4 L168.7 228.2 L172.4 231.8 L176 235 L179.7 237.9 L183.4 240.3 L187.1 242.4 L190.7 244.1 L194.4 245.5 L198.1 246.7 L201.8 247.5 L205.4 248.2 L209.1 248.7 L212.8 249.1 L216.5 249.4 L220.1 249.6 L223.8 249.7 L227.5 249.8 L231.2 249.9 L234.9 249.9 L238.5 250 L242.2 250 L245.9 250 L249.6 250 L253.2 250 L256.9 250 L260.6 250 L264.3 250 L267.9 250 L271.6 250 L275.3 250 L279 250 L282.6 250 L286.3 250 L290 250"/>
  <line class="fig-line" x1="40" y1="250" x2="290" y2="250"/>
  <rect class="local-bar" x="51.7" y="247.540" width="6" height="2.460" data-value="0.0439" data-dim="h"/>
  <rect class="local-bar" x="95.8" y="216.034" width="6" height="33.966" data-value="0.6065" data-dim="h"/>
  <rect class="local-bar" x="110.5" y="200.580" width="6" height="49.420" data-value="0.8825" data-dim="h"/>
  <rect class="local-bar" x="154.6" y="216.034" width="6" height="33.966" data-value="0.6065" data-dim="h"/>
  <rect class="local-bar" x="198.8" y="247.540" width="6" height="2.460" data-value="0.0439" data-dim="h"/>
  <text class="fig-note" x="290" y="204" text-anchor="end">weight of a house</text>
  <text class="fig-note" x="49.7" y="241" text-anchor="middle">0.04</text>
  <text class="fig-note" x="90.8" y="211" text-anchor="end">0.61</text>
  <text class="fig-note" x="165.6" y="219" text-anchor="start">0.61</text>
  <text class="fig-note" x="110.5" y="192.6" text-anchor="end">0.88</text>
  <text class="fig-note" x="201.8" y="241" text-anchor="middle">0.04</text>
  <text class="fig-note" x="275.3" y="244" text-anchor="middle">0.00</text>
  <text class="fig-note" x="54.7" y="266" text-anchor="middle">1500</text>
  <text class="fig-text" x="128.2" y="266" text-anchor="middle">2000</text>
  <text class="fig-note" x="201.8" y="266" text-anchor="middle">2500</text>
  <text class="fig-note" x="275.3" y="266" text-anchor="middle">3000</text>
</svg>
```

```html figure=curve
<svg viewBox="0 0 300 200" role="img" aria-label="The six houses with two predictions at every size. One line for all rows is straight. The local fits, joined up, make a curve: steep between 1800 and 2200 square feet, flatter after that.">
  <style>.curve-local { fill: none; stroke: var(--accent); stroke-width: 2; } .curve-dot { fill: var(--muted); }</style>
  <line class="fig-line" x1="40" y1="176" x2="290" y2="176"/>
  <line class="fig-line" x1="40" y1="16" x2="40" y2="176"/>
  <line class="fig-line" x1="36" y1="152.6" x2="40" y2="152.6"/>
  <text class="fig-note" x="33" y="156.6" text-anchor="end">300</text>
  <line class="fig-line" x1="36" y1="113.6" x2="40" y2="113.6"/>
  <text class="fig-note" x="33" y="117.6" text-anchor="end">400</text>
  <line class="fig-line" x1="36" y1="74.6" x2="40" y2="74.6"/>
  <text class="fig-note" x="33" y="78.6" text-anchor="end">500</text>
  <line class="fig-line" x1="36" y1="35.6" x2="40" y2="35.6"/>
  <text class="fig-note" x="33" y="39.6" text-anchor="end">600</text>
  <path class="fig-line" d="M44.4 153.9 L285.6 22.2" stroke-dasharray="5 4"/>
  <path class="curve-local" d="M47.4 156.8 L50.3 155.3 L53.2 153.8 L56.2 152.2 L59.1 150.7 L62.1 149.1 L65 147.5 L67.9 145.9 L70.9 144.3 L73.8 142.7 L76.8 141 L79.7 139.3 L82.6 137.6 L85.6 135.9 L88.5 134 L91.5 132.2 L94.4 130.2 L97.4 128.2 L100.3 126.1 L103.2 123.9 L106.2 121.6 L109.1 119.2 L112.1 116.8 L115 114.3 L117.9 111.8 L120.9 109.2 L123.8 106.7 L126.8 104.2 L129.7 101.8 L132.6 99.3 L135.6 97 L138.5 94.7 L141.5 92.5 L144.4 90.4 L147.4 88.4 L150.3 86.4 L153.2 84.6 L156.2 82.8 L159.1 81.1 L162.1 79.5 L165 78.1 L167.9 76.7 L170.9 75.4 L173.8 74.2 L176.8 73.1 L179.7 72 L182.6 71.1 L185.6 70.2 L188.5 69.3 L191.5 68.5 L194.4 67.7 L197.4 66.8 L200.3 65.9 L203.2 65 L206.2 64 L209.1 63 L212.1 61.8 L215 60.7 L217.9 59.5 L220.9 58.3 L223.8 57 L226.8 55.8 L229.7 54.6 L232.6 53.4 L235.6 52.2 L238.5 51 L241.5 49.8 L244.4 48.5 L247.4 47.3 L250.3 46.1 L253.2 44.9 L256.2 43.6 L259.1 42.4 L262.1 41.2 L265 39.9 L267.9 38.7 L270.9 37.5 L273.8 36.2 L276.8 35 L279.7 33.7 L282.6 32.5"/>
  <circle class="curve-dot" cx="54.7" cy="152.6" r="3.5"/>
  <circle class="curve-dot" cx="98.8" cy="133.1" r="3.5"/>
  <circle class="curve-dot" cx="113.5" cy="113.6" r="3.5"/>
  <circle class="curve-dot" cx="157.6" cy="74.6" r="3.5"/>
  <circle class="curve-dot" cx="201.8" cy="66.8" r="3.5"/>
  <circle class="curve-dot" cx="275.3" cy="35.6" r="3.5"/>
  <text class="fig-text" x="135.6" y="62.9" text-anchor="end">local fits</text>
  <text class="fig-note" x="204.7" y="98" text-anchor="start">one line</text>
  <line class="fig-line" x1="137.6" y1="63.9" x2="151.6" y2="80.7"/>
  <line class="fig-line" x1="219.4" y1="86" x2="219.4" y2="60.3"/>
  <text class="fig-note" x="54.7" y="192" text-anchor="middle">1500</text>
  <text class="fig-note" x="128.2" y="192" text-anchor="middle">2000</text>
  <text class="fig-note" x="201.8" y="192" text-anchor="middle">2500</text>
  <text class="fig-note" x="275.3" y="192" text-anchor="middle">3000</text>
</svg>
```

```html figure=bumps
<svg viewBox="22 0 268 242" role="img" aria-label="Below, three Gaussian bumps with centres 2, 5 and 8 and heights 2, 3 and 1. Above, their sum plus 1, a smooth curve that is 4.41 at 5.">
  <style>.bumps-sum { fill: none; stroke: var(--accent); stroke-width: 2; } .bumps-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <line class="fig-line" x1="26" y1="112" x2="286" y2="112"/>
  <path class="bumps-sum" d="M26 73.5 L28.6 71.9 L31.2 70.2 L33.8 68.4 L36.4 66.6 L39 64.8 L41.6 63 L44.2 61.1 L46.8 59.3 L49.4 57.4 L52 55.6 L54.6 53.8 L57.2 52 L59.8 50.3 L62.4 48.7 L65 47.1 L67.6 45.6 L70.2 44.2 L72.8 42.9 L75.4 41.6 L78 40.5 L80.6 39.4 L83.2 38.3 L85.8 37.3 L88.4 36.4 L91 35.5 L93.6 34.7 L96.2 33.8 L98.8 33 L101.4 32.2 L104 31.4 L106.6 30.6 L109.2 29.7 L111.8 28.8 L114.4 28 L117 27.1 L119.6 26.2 L122.2 25.3 L124.8 24.4 L127.4 23.5 L130 22.7 L132.6 21.9 L135.2 21.2 L137.8 20.5 L140.4 20 L143 19.6 L145.6 19.2 L148.2 19.1 L150.8 19 L153.4 19.2 L156 19.5 L158.6 19.9 L161.2 20.6 L163.8 21.4 L166.4 22.3 L169 23.4 L171.6 24.6 L174.2 26 L176.8 27.5 L179.4 29.1 L182 30.7 L184.6 32.4 L187.2 34.2 L189.8 36 L192.4 37.8 L195 39.6 L197.6 41.4 L200.2 43.1 L202.8 44.8 L205.4 46.5 L208 48.1 L210.6 49.7 L213.2 51.2 L215.8 52.6 L218.4 54 L221 55.4 L223.6 56.7 L226.2 57.9 L228.8 59.1 L231.4 60.3 L234 61.5 L236.6 62.6 L239.2 63.7 L241.8 64.8 L244.4 65.9 L247 67 L249.6 68.1 L252.2 69.2 L254.8 70.2 L257.4 71.3 L260 72.4 L262.6 73.4 L265.2 74.5 L267.8 75.5 L270.4 76.6 L273 77.6 L275.6 78.5 L278.2 79.5 L280.8 80.4 L283.4 81.3 L286 82.1"/>
  <text class="fig-text" x="286" y="18" text-anchor="end">1 + all three</text>
  <line class="fig-line" x1="26" y1="220" x2="286" y2="220"/>
  <path class="fig-line" d="M26 202.7 L28.6 201.2 L31.2 199.6 L33.8 197.9 L36.4 196.2 L39 194.5 L41.6 192.8 L44.2 191.1 L46.8 189.5 L49.4 187.9 L52 186.4 L54.6 184.9 L57.2 183.6 L59.8 182.3 L62.4 181.2 L65 180.3 L67.6 179.5 L70.2 178.8 L72.8 178.4 L75.4 178.1 L78 178 L80.6 178.1 L83.2 178.4 L85.8 178.8 L88.4 179.5 L91 180.3 L93.6 181.2 L96.2 182.3 L98.8 183.6 L101.4 184.9 L104 186.4 L106.6 187.9 L109.2 189.5 L111.8 191.1 L114.4 192.8 L117 194.5 L119.6 196.2 L122.2 197.9 L124.8 199.6 L127.4 201.2 L130 202.7 L132.6 204.2 L135.2 205.7 L137.8 207 L140.4 208.3 L143 209.5 L145.6 210.6 L148.2 211.7 L150.8 212.6 L153.4 213.5 L156 214.3 L158.6 215 L161.2 215.7 L163.8 216.3 L166.4 216.8 L169 217.2 L171.6 217.6 L174.2 218 L176.8 218.3 L179.4 218.6 L182 218.8 L184.6 219 L187.2 219.2 L189.8 219.3 L192.4 219.4 L195 219.5 L197.6 219.6 L200.2 219.7 L202.8 219.7 L205.4 219.8 L208 219.8 L210.6 219.9 L213.2 219.9 L215.8 219.9 L218.4 219.9 L221 219.9 L223.6 220 L226.2 220 L228.8 220 L231.4 220 L234 220 L236.6 220 L239.2 220 L241.8 220 L244.4 220 L247 220 L249.6 220 L252.2 220 L254.8 220 L257.4 220 L260 220 L262.6 220 L265.2 220 L267.8 220 L270.4 220 L273 220 L275.6 220 L278.2 220 L280.8 220 L283.4 220 L286 220"/>
  <text class="fig-note" x="78" y="172" text-anchor="middle">height 2</text>
  <text class="fig-note" x="78" y="235" text-anchor="middle">2</text>
  <path class="fig-line" d="M26 219.8 L28.6 219.7 L31.2 219.6 L33.8 219.5 L36.4 219.4 L39 219.3 L41.6 219.1 L44.2 219 L46.8 218.8 L49.4 218.5 L52 218.2 L54.6 217.9 L57.2 217.5 L59.8 217 L62.4 216.5 L65 215.9 L67.6 215.2 L70.2 214.4 L72.8 213.5 L75.4 212.6 L78 211.5 L80.6 210.3 L83.2 209 L85.8 207.5 L88.4 206 L91 204.3 L93.6 202.5 L96.2 200.6 L98.8 198.5 L101.4 196.4 L104 194.1 L106.6 191.8 L109.2 189.3 L111.8 186.9 L114.4 184.3 L117 181.8 L119.6 179.2 L122.2 176.7 L124.8 174.3 L127.4 171.9 L130 169.6 L132.6 167.4 L135.2 165.4 L137.8 163.5 L140.4 161.8 L143 160.4 L145.6 159.2 L148.2 158.2 L150.8 157.6 L153.4 157.1 L156 157 L158.6 157.1 L161.2 157.6 L163.8 158.2 L166.4 159.2 L169 160.4 L171.6 161.8 L174.2 163.5 L176.8 165.4 L179.4 167.4 L182 169.6 L184.6 171.9 L187.2 174.3 L189.8 176.7 L192.4 179.2 L195 181.8 L197.6 184.3 L200.2 186.9 L202.8 189.3 L205.4 191.8 L208 194.1 L210.6 196.4 L213.2 198.5 L215.8 200.6 L218.4 202.5 L221 204.3 L223.6 206 L226.2 207.5 L228.8 209 L231.4 210.3 L234 211.5 L236.6 212.6 L239.2 213.5 L241.8 214.4 L244.4 215.2 L247 215.9 L249.6 216.5 L252.2 217 L254.8 217.5 L257.4 217.9 L260 218.2 L262.6 218.5 L265.2 218.8 L267.8 219 L270.4 219.1 L273 219.3 L275.6 219.4 L278.2 219.5 L280.8 219.6 L283.4 219.7 L286 219.8"/>
  <text class="fig-note" x="156" y="151" text-anchor="middle">height 3</text>
  <text class="fig-note" x="156" y="235" text-anchor="middle">5</text>
  <path class="fig-line" d="M26 220 L28.6 220 L31.2 220 L33.8 220 L36.4 220 L39 220 L41.6 220 L44.2 220 L46.8 220 L49.4 220 L52 220 L54.6 220 L57.2 220 L59.8 220 L62.4 220 L65 220 L67.6 220 L70.2 220 L72.8 220 L75.4 220 L78 220 L80.6 220 L83.2 220 L85.8 220 L88.4 220 L91 220 L93.6 220 L96.2 220 L98.8 219.9 L101.4 219.9 L104 219.9 L106.6 219.9 L109.2 219.9 L111.8 219.8 L114.4 219.8 L117 219.8 L119.6 219.7 L122.2 219.7 L124.8 219.6 L127.4 219.5 L130 219.4 L132.6 219.3 L135.2 219.2 L137.8 219 L140.4 218.8 L143 218.6 L145.6 218.4 L148.2 218.1 L150.8 217.8 L153.4 217.5 L156 217.2 L158.6 216.8 L161.2 216.3 L163.8 215.8 L166.4 215.3 L169 214.8 L171.6 214.2 L174.2 213.5 L176.8 212.8 L179.4 212.1 L182 211.4 L184.6 210.6 L187.2 209.8 L189.8 209 L192.4 208.1 L195 207.3 L197.6 206.4 L200.2 205.6 L202.8 204.8 L205.4 204 L208 203.2 L210.6 202.5 L213.2 201.8 L215.8 201.2 L218.4 200.6 L221 200.1 L223.6 199.7 L226.2 199.4 L228.8 199.2 L231.4 199 L234 199 L236.6 199 L239.2 199.2 L241.8 199.4 L244.4 199.7 L247 200.1 L249.6 200.6 L252.2 201.2 L254.8 201.8 L257.4 202.5 L260 203.2 L262.6 204 L265.2 204.8 L267.8 205.6 L270.4 206.4 L273 207.3 L275.6 208.1 L278.2 209 L280.8 209.8 L283.4 210.6 L286 211.4"/>
  <text class="fig-note" x="260" y="193" text-anchor="middle">height 1</text>
  <text class="fig-note" x="234" y="235" text-anchor="middle">8</text>
  <circle class="bumps-new" cx="156" cy="19.5" r="4"/>
  <text class="fig-text" x="156" y="39.5" text-anchor="middle">4.41</text>
</svg>
```
