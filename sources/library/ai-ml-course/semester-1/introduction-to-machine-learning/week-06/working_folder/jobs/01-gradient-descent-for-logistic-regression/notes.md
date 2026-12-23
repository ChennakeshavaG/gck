# Facts for "Gradient descent for logistic regression"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- the cost (cross entropy), boundary, why not squared error, the NOT gate's loss, 0.693 yardstick (the post before): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/
- sigmoid $g$, output as a probability: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/
- gradient descent, learning rate, when to stop: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- update all parameters at once, why scaling makes it faster: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- one step by hand for linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/
- batch, stochastic, mini-batch: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- closed form of linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- filling a missing value: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- z-scores: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- chain rule: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- quotient rule: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- slope of the sigmoid: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/ and /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/04-backpropagation-through-a-sigmoid-layer/
- the same gradient for one neuron, proof that the cost is convex: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- the same step by hand, one row at a time: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/

Name without a link: the next post (reading the coefficients, a penalty on the weights, why weights can grow without end).

## What problem this solves
- model ready: $h = g(\theta^T x)$. cost chosen: cross entropy $J(\theta)$, mean over the rows
- open: which way to move each $\theta_j$, and how far, to lower $J$. all of it possible with a calculator

## Letters
- $m$ rows, $n$ features, $x_0 = 1$ in every row. $\theta$ listed with $\theta_0$ first. linear regression posts of weeks 3 and 4: $n$ for rows
- $x_j^{(i)}$: feature $j$ of row $i$. $(i)$ a row number, no power
- $h^{(i)} = g(\theta^T x^{(i)})$. error of row $i$: $h^{(i)} - y^{(i)}$, prediction minus label. sign matters

## The rule, first without its reason

$$
\theta_j \leftarrow \theta_j - \frac{\alpha}{m} \sum_{i=1}^{m} (h^{(i)} - y^{(i)})\, x_j^{(i)}
$$

- the part after $\alpha$: slope of $J$ with respect to $\theta_j$, a mean over the rows of error times feature
- for $\theta_0$ the feature is 1: slope = mean error = mean of $h$ minus share of rows with $y = 1$
- all $j$ from the same old $\theta$: errors computed once, before any parameter changes
- every row used in every step: batch gradient descent (link)
- side by side with linear regression:

| | Linear | Logistic |
| --- | --- | --- |
| $h$ | $\theta^T x$ | $g(\theta^T x)$ |
| cost | squared error | cross entropy |
| slope | mean of $(h - y)x_j$ | mean of $(h - y)x_j$ |
| closed form | yes | no |

- same rule on paper, different $h$ inside. (linear: cost with the half in front, $\frac{1}{2m}\sum(h - y)^2$)
- closed form for linear: $\theta = (X^T X)^{-1} X^T y$, when $X^T X$ can be inverted. slope = 0 there gives linear equations in $\theta$
- logistic: slope = 0 has $\theta$ inside the sigmoid, not linear, no general formula. so found by steps
- cost convex: no false valleys. with a small enough rate each step lowers $J$, until the slope is 0

### Is it a matrix multiplication?
- yes. $X$: one row per example, first column ones. $\theta^T x$ for all rows at once: $X\theta$. all slopes at once: $\frac{1}{m}X^T(h - y)$

$$
\theta \leftarrow \theta - \frac{\alpha}{m} X^T (h - y)
$$

- here $h$, $y$: columns of $m$ numbers. $h = g(X\theta)$, $g$ applied to each entry
- $X$ is $m \times (n+1)$, $X^T(h - y)$ has $n + 1$ numbers, one per parameter

## Where the rule comes from. Figure `chain`
- one row, natural log: $J = -[\,y \ln h + (1 - y)\ln(1 - h)\,]$, $h = g(z)$, $z = \theta^T x$
- $\theta_j$ changes $z$, $z$ changes $h$, $h$ changes $J$. chain rule (link): multiply the three slopes
- `chain`: the three links with their slopes. dashed frames: the two $h(1 - h)$ that cancel. "weight j" is $\theta_j$, "xj" is $x_j$

Slope 1, cost by $h$. derivative of $\ln h$ is $1/h$. of $\ln(1 - h)$: $-1/(1 - h)$:

$$
\begin{aligned}
\frac{dJ}{dh} &= -\frac{y}{h} + \frac{1 - y}{1 - h} \\
&= \frac{h - y}{h(1 - h)}
\end{aligned}
$$

- common denominator: numerator $-y(1 - h) + (1 - y)h = -y + yh + h - yh = h - y$

Slope 2, sigmoid. quotient rule on $1/(1 + e^{-z})$: top 1 has derivative 0, bottom has derivative $-e^{-z}$:

$$
\begin{aligned}
g'(z) &= \frac{0 \cdot (1 + e^{-z}) - 1 \cdot (-e^{-z})}{(1 + e^{-z})^2} \\
&= \frac{e^{-z}}{(1 + e^{-z})^2}
\end{aligned}
$$

- add and subtract 1 on top, split in two:

$$
\begin{aligned}
&\frac{1 + e^{-z}}{(1 + e^{-z})^2} - \frac{1}{(1 + e^{-z})^2} \\
&= g(z) - g(z)^2 \\
&= g(z)\,(1 - g(z))
\end{aligned}
$$

- so $dh/dz = h(1 - h)$. 0.25 at $z = 0$ (the largest), 0.105 at $z = 2$, 0.018 at $z = 4$

Slope 3: $\partial z / \partial \theta_j = x_j$: only the term $\theta_j x_j$ holds $\theta_j$

Product:

$$
\frac{h - y}{h(1 - h)} \cdot h(1 - h) \cdot x_j = (h - y)\,x_j
$$

- allowed because $0 < h < 1$ for any finite $z$, so $h(1 - h)$ is not 0
- $J$ over $m$ rows is a mean, so its slope is the mean of the row slopes
- $g(1 - g)$ is the slope of the sigmoid, one link. it is not the slope of the cost
- gain of the cancelling: a row surely wrong ($h$ near 0, $y = 1$) has error near $-1$, a full push. squared error keeps the factor $h(1 - h)$, near 0 there (link, post before)
- worth following once. for hand work only the rule is needed

## One step by hand. Figure `sums`
- job offers, two features: $x_1$ CGPA, $x_2$ IQ score divided by 15 (100 becomes 6.7). $y = 1$: offered. $m = 6$
- $\alpha = 0.3$, $\theta = (0.5, 0.5, 0.5)$, no penalty

| Row | $x_1$, $x_2$ | $y$ |
| --- | --- | --- |
| 1 | 5.5, 6.7 | 1 |
| 2 | 5, 7 | 0 |
| 3 | 8, 6 | 1 |
| 4 | 9, 7 | 1 |
| 5 | 6, 8 | 0 |
| 6 | 7.5, 7.3 | 0 |

- work in four moves, always this order:
  1. $z$ and $h$ for every row
  2. error $h - y$ for every row
  3. for each $j$: error times $x_j$, summed over the rows
  4. divide by $m$, times $\alpha$, subtract from the old value
- then the cost, to see whether it helped
- move 1, row 1: $z = 0.5 + 0.5 \times 5.5 + 0.5 \times 6.7 = 6.6$. $h = 1/(1 + e^{-6.6}) = 0.9986$

| Row | $z$ | $h$ |
| --- | --- | --- |
| 1 | 6.6 | 0.9986 |
| 2 | 6.5 | 0.9985 |
| 3 | 7.5 | 0.9994 |
| 4 | 8.5 | 0.9998 |
| 5 | 7.5 | 0.9994 |
| 6 | 7.9 | 0.9996 |

- question to the reader before the figure: which rows will push the weights, and up or down? rows 2, 5, 6: label 0, $h$ near 1, error near 1. slopes positive, so all three weights go down
- `sums`: moves 2 to 4 as one table. tinted: rows 2, 5, 6. products use unrounded errors, so the last digit can differ from a product of the printed ones
- sums: 2.9955, 18.4727, 22.2685. divided by 6: 0.4992, 3.0788, 3.7114. times 0.3: 0.1498, 0.9236, 1.1134
- new $\theta = (0.350, -0.424, -0.613)$

$$
\begin{aligned}
\theta_0 &= 0.5 - 0.1498 = 0.350 \\
\theta_1 &= 0.5 - 0.9236 = -0.424 \\
\theta_2 &= 0.5 - 1.1134 = -0.613
\end{aligned}
$$

- rounded to one place: 0.4, -0.4, -0.6. keep three or four places while working
- $\theta_1$, $\theta_2$ move much further than $\theta_0$: same errors, multiplied by numbers near 7 rather than by 1

### How were the new weights computed?
- the column sums of the table: nothing else goes in

## Did the step help? Figures `sides`, `zigzag`
- $J$: from 3.651 to 3.429. fell, a little. far above 0.693, the cost of saying 0.5 for every row
- before: every $h$ near 1, all six called 1. three right
- after: $z$ from -7.76 to -6.06, every $h$ below 0.003, all six called 0. again three right. now rows 1, 3, 4 surely wrong
- `sides`: boundary before ($x_1 + x_2 = -1$) and after ($0.350 - 0.424x_1 - 0.613x_2 = 0$). both far from the points. the line hardly moved, the side called 1 changed over. triangles: $y = 1$. squares: $y = 0$

### Is the same calculation repeated?
- yes: from the new weights, new $h$, new errors, new sums. a loop in code
- step 2: errors now near $-1$ for rows 1, 3, 4. $\theta$ becomes $(0.500, 0.699, 0.369)$, $J = 3.777$, higher than at the start
- step 3: $\theta = (0.350, -0.225, -0.745)$, $J = 3.116$
- jumps from side to side: all called 1, all called 0, all called 1. 0.3 is too large a rate for features near 7
- `zigzag`: $J$ over 10 steps. rate 0.3: up and down between about 2.3 and 4.1. rate 0.05: 3.651, 2.480, 1.379, 0.715, then slowly to 0.628 at step 10
- same rows, same start, one change of rate
- keep a table: iteration, $J$, and other scores such as accuracy. stop when $J$ has stopped falling (change below a small limit) or after a set number of iterations. keep the weights with the lowest $J$ and good other scores, best judged on rows not used for training
- $J$ rising from step to step: lower the rate first
- caution: when a straight boundary splits the classes perfectly, $J$ has no lowest point at finite weights: keeps falling towards 0. true of these six rows (for example by the side of $x_1 - 4x_2 = -21.5$). so a limit on the steps or a penalty is needed: next post

### Why is the walk slow without scaling?
- after the first drop, rate 0.05 creeps: $J = 0.470$ after 100 steps
- features far from 0 or on different scales stretch the bowl into a narrow valley. rate limited by the steep direction, progress slow along the flat one (link week 4)
- z-scores for both features, same starting model, rate 1: $J = 0.077$ after 100 steps. with raw features even 0.3 jumps about
- so: scale first, then choose the rate

### The same step in NumPy

```python
import numpy as np

X = np.array([[1, 5.5, 6.7], [1, 5, 7], [1, 8, 6],
              [1, 9, 7], [1, 6, 8], [1, 7.5, 7.3]])
y = np.array([1, 0, 1, 1, 0, 0])
theta = np.array([0.5, 0.5, 0.5])
alpha = 0.3

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

def cost(theta):
    h = sigmoid(X @ theta)
    return -np.mean(y * np.log(h) + (1 - y) * np.log(1 - h))

for step in range(1, 4):
    error = sigmoid(X @ theta) - y       # one error per row
    slope = X.T @ error / len(y)         # one slope per parameter
    theta = theta - alpha * slope        # all at once
    print(step, theta.round(3), cost(theta).round(3))
```

- prints: `1 [ 0.35  -0.424 -0.613] 3.429`, `2 [0.5   0.699 0.369] 3.777`, `3 [ 0.35  -0.225 -0.745] 3.116`
- `@`: matrix product. `X.T`: transpose

## Mean or sum
- course rule: mean, with $1/m$. some questions give the sum: $w_j \leftarrow w_j - \eta \sum_i (h^{(i)} - y^{(i)}) x_j^{(i)}$
- also written $w_j \leftarrow w_j + \eta \sum_i (y^{(i)} - h^{(i)}) x_j^{(i)}$: same thing, two signs turned
- $\eta$ ("eta"): learning rate by another letter. $w$: $\theta$ by another letter
- same direction, step $m$ times as long. read which one is asked, write down which one is used. gates below: sum, and total loss

## Two gates, one step each. Figure `gates`
### NOT gate
- input 0 gives 1, input 1 gives 0. $h = g(w_0 + w_1 x)$, $w_0 = 0$, $w_1 = 1$, $\eta = 1$. loss worked in the post before: total 2.006

| $x$, $y$ | $h$ | error |
| --- | --- | --- |
| 0, 1 | 0.5 | -0.5 |
| 1, 0 | 0.731 | 0.731 |

- sums: for $w_0$: $-0.5 + 0.731 = 0.231$. for $w_1$: $-0.5 \times 0 + 0.731 \times 1 = 0.731$
- new: $w_0 = 0 - 0.231 = -0.231$, $w_1 = 1 - 0.731 = 0.269$
- new $h$: 0.442 and 0.509. total loss $-\ln 0.442 - \ln(1 - 0.509) = 0.815 + 0.712 = 1.528$ (unrounded $h$), down from 2.006
- yet both inputs now on the wrong side of 0.5. a lower loss does not promise more right answers after each step. $w_1$ is on its way down to a negative value. after 4 steps both are right: $w = (0.137, -0.975)$, $h$ 0.534 and 0.302

### OR gate
- 1 unless both inputs are 0. $h = g(w_0 + w_1 x_1 + w_2 x_2)$, all weights 0, $\eta = 1$
- every $z = 0$, every $h = 0.5$. total loss $4 \ln 2 = 2.773$

| $x_1$, $x_2$ | $y$ | error |
| --- | --- | --- |
| 0, 0 | 0 | 0.5 |
| 0, 1 | 1 | -0.5 |
| 1, 0 | 1 | -0.5 |
| 1, 1 | 1 | -0.5 |

- sums: $w_0$: $0.5 - 1.5 = -1$. $w_1$: rows (1, 0) and (1, 1) only: $-1$. $w_2$: rows (0, 1) and (1, 1): $-1$
- new weights 1, 1, 1
- new $h$: 0.731, 0.881, 0.881, 0.953. costs 1.313, 0.127, 0.127, 0.049. total 1.616
- (0, 0) went the wrong way: three rows of class 1 outvote it on $w_0$. later steps bring $w_0$ below 0. all four right after 5 steps
- starting from all zeros is fine here: one unit, convex cost
- `gates`: ring before, filled dot after, on a track from 0 to 1. triangle or square at the end: the wanted answer, 1 or 0. (1, 0) moves exactly as (0, 1), so left out

## A full question: will the team qualify?
- five teams, three features, label: qualified for the next round

| Team, $y$ | batsmen | runs, wickets |
| --- | --- | --- |
| A, 1 | 7 | 820, 40 |
| B, 0 | 5 | 840, 44 |
| C, 1 | missing | 860, 48 |
| D, 1 | 8 | 880, 52 |
| E, 0 | 4 | 900, 56 |

### Fill the gap
- mean of 7, 5, 8, 4: $24/4 = 6$. median also 6 (midway between 5 and 7). either suits: numbers, no outlier. mode useless: all differ (link)

### Scale runs and wickets
- z-score: (value - mean) / standard deviation (link). batsmen left as it is, as the question says
- runs: mean 860, deviations -40, -20, 0, 20, 40, variance $4000/5 = 800$, sd 28.28
- wickets: mean 48, deviations -8, -4, 0, 4, 8, variance $160/5 = 32$, sd 5.66
- sd here divides by the number of rows, 5. dividing by 4 gives other z-scores: say which
- both columns become -1.41, -0.71, 0, 0.71, 1.41. identical, since both rise in even steps

### One step
- $\theta = (0.1, 0.1, 0.1, 0.2)$, $\alpha = 0.1$, mean slopes. order: constant, batsmen, runs, wickets
- $s$: the shared z-score. so $z = 0.1 + 0.1 \times \text{batsmen} + 0.3s$
- team A: $0.1 + 0.7 + 0.3 \times (-1.41) = 0.377$

| Team | $z$ | $h$, error |
| --- | --- | --- |
| A | 0.377 | 0.593, -0.407 |
| B | 0.387 | 0.596, 0.596 |
| C | 0.700 | 0.668, -0.332 |
| D | 1.113 | 0.753, -0.247 |
| E | 0.923 | 0.716, 0.716 |

- products, from the rounded errors:

| Team | times batsmen | times $s$ |
| --- | --- | --- |
| A | -2.849 | 0.574 |
| B | 2.980 | -0.423 |
| C | -1.992 | 0 |
| D | -1.976 | -0.175 |
| E | 2.864 | 1.010 |
| Sum | -0.973 | 0.985 |

- sum of errors 0.326. mean slopes: 0.065, -0.195, 0.197, 0.197
- times 0.1, subtracted: new $\theta = (0.0935, 0.1195, 0.0803, 0.1803)$
- slope negative for batsmen, so that weight goes up

### Cost after the step
- with the new $\theta$, not the old: usual slip
- $h$: 0.637, 0.624, 0.692, 0.775, 0.719. costs 0.451, 0.978, 0.368, 0.255, 1.269
- $J = 3.321/5 = 0.664$. before: 0.674. fell a little

### Team D
- $z = 0.0935 + 0.1195 \times 8 + 0.0803 \times 0.71 + 0.1803 \times 0.71 = 1.235$
- $h = 0.775$: by this model about a 77% chance to qualify. above 0.5: yes
- all five teams are above 0.5, B and E wrongly. one step is no trained model
- z-scores rounded or not: last digit moves (with full z-scores $\theta = (0.0935, 0.1196, 0.0802, 0.1802)$). both fine

## Slips to avoid
- error the wrong way round, label minus prediction, with a minus in the rule
- $\theta_1$ updated from errors that already use the new $\theta_0$
- sum where the mean is asked, or the reverse
- $\log_{10}$ in place of $\ln$
- forgetting that $x_0 = 1$: $\theta_0$ takes the plain sum of errors
- old parameters used for the cost after the step

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $h^{(i)}$ | "h i": output for row $i$, $g(\theta^T x^{(i)})$ |
| $h^{(i)} - y^{(i)}$ | "h i minus y i": the error of row $i$ |
| $x_j^{(i)}$ | "x j i": feature $j$ of row $i$. $x_0^{(i)} = 1$ |
| $\theta_j$, $w_j$ | "theta j", "w j": a parameter |
| $\alpha$, $\eta$ | "alpha", "eta": the learning rate |
| $m$ | number of rows |
| $g'(z)$ | "g prime of z": slope of the sigmoid |
| $\frac{\partial J}{\partial \theta_j}$ | "partial J by theta j": slope of the cost along $\theta_j$, others held still |
| $X^T$ | "X transpose": rows and columns swapped |

## To remember
- slope for $\theta_j$: mean of (prediction minus label) times $x_j$. same form as linear regression, with the sigmoid inside $h$
- $h(1 - h)$ cancels between the cost and the sigmoid
- four moves: $h$, errors, sums, update. then the cost with the new values
- no closed form. convex, so no false valleys
- $J$ jumping up and down: rate too large. scale the features first

## Test yourself
1. second step on the six job rows, for $\theta_0$ only: the errors now sum to $-2.992$. new $\theta_0$? -> mean $-0.4987$, times 0.3 $= -0.1496$. $0.350 + 0.150 = 0.500$
2. two rows, one feature: $x = 2, y = 0$ and $x = -1, y = 1$. $\theta = (0, 0)$, $\alpha = 0.4$, mean slopes. new $\theta$, and $J$ before and after? -> $h$ both 0.5, errors 0.5 and -0.5. slopes: 0 and $(1 + 0.5)/2 = 0.75$. $\theta = (0, -0.3)$. $z$: -0.6, 0.3. $h$: 0.354, 0.574. $J$ from 0.693 to $(0.437 + 0.554)/2 = 0.496$
3. AND gate, all weights 0, $\eta = 1$, summed slopes: new weights? -> errors 0.5, 0.5, 0.5, -0.5. sums: 1, 0, 0. weights $(-1, 0, 0)$
4. the rule looks the same for linear and logistic regression. what differs, and why does only one have a closed form? -> $h$ is $\theta^T x$ or $g(\theta^T x)$. with the sigmoid, slope = 0 is not a linear equation in $\theta$
5. $J$ over five steps: 3.4, 3.8, 3.1, 3.9, 2.8. what is wrong, two repairs? -> rate too large, steps jump across the valley. lower rate. scale features
6. draw from memory the chain from $\theta_j$ to $J$ with its three slopes, and mark what cancels -> $x_j$, $h(1 - h)$, $(h - y)/(h(1 - h))$. the two $h(1 - h)$
