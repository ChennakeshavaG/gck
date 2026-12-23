# Facts for "The gradient, worked out, and the full algorithm"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- update rule, learning rate, why the half is in the cost, stopping rules, epoch: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- contour map, rings, local and global minima, convex cost: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- cost $J(\theta)$, residual: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- prediction as a weighted sum, $x_0 = 1$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- z-score standardization, min-max normalization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- hyperparameter: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- IID: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- Euclidean distance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- features that repeat each other, no single best line: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- L2 penalty: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- L1 penalty: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/
- same iteration by hand, two features: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/
- deeper, norms: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/
- deeper, every line of the derivation, gradient in matrix form, why against the gradient is best, exact limit of the rate: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/
- chain rule, slowly: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- partial derivatives and gradient, slowly: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/

## What problem this solves
- known already (link, do not re-explain): update rule $\theta_j := \theta_j - \alpha \, \partial J / \partial \theta_j$
- missing: $\partial J / \partial \theta_j$ as a formula a program can compute from the rows
- three more pieces complete the algorithm: all parameters updated together, a test for convergence, scaled features for a short walk

## The example. Figure `data`
- the same five deliveries. $x$ distance in km, $y$ time in minutes: (1, 4), (2, 3), (3, 7), (4, 11), (5, 10)
- both parameters free. current line, does not fit yet: $\hat{y} = 2 + x$, so $\theta_0 = 2$, $\theta_1 = 1$. $J = 4$
- gap of row $i$: prediction minus actual, $h_\theta(x^{(i)}) - y^{(i)}$. same order as in the gradient descent post. the figures label it "error": say once that error and gap are the same thing here
- the residual is actual minus prediction, the opposite sign. squaring removes the difference in the cost
- gaps here: $-1, +1, -2, -5, -3$. negative: line too low
- `data`: dots, the line $2 + x$, the five gaps with their numbers. at 4 km the line is 5 minutes too low

## One partial derivative per parameter. Figure `slices`
- two parameters, so two slopes of $J$ at every point
- **partial derivative**: slope of a function along one input, the other inputs held fixed
- curly $\partial$ in place of $d$: other inputs exist and are held fixed
- computed like any derivative, other inputs treated as numbers. $f(a, b) = a^2 b$: $b$ fixed gives $2ab$ (as $7a^2$ gives $14a$). $a$ fixed gives $a^2$
- **gradient**, $\nabla J$, "nabla J": the list of all the partial derivatives. at the line $2 + x$: $(-2, -8)$ (worked out further down)
- $d$ features: $d + 1$ parameters, $d + 1$ entries
- where the gradient is not zero, it points in the direction in which the cost rises fastest, and gradient descent steps the opposite way. reason: deeper (link)
- `slices`: the cost at the line $2 + x$ cut two ways through the same point. top: line's slope fixed at 1, intercept moves, slope of $J$ is $-2$. bottom: intercept fixed at 2, line's slope moves, slope of $J$ is $-8$, four times as steep. same scales in both panels

## The chain rule, a refresher. Figure `chain`
- why needed: the cost squares a gap, and the gap contains the parameters. two layers
- **chain rule**: for a function inside a function. derivative of the outer (taken at the inner value) times derivative of the inner

$$
\frac{d}{dt} \, u^2 = 2u \, \frac{du}{dt}
$$

- $u$: any expression in $t$ that has a derivative
- $u = 3t + 1$: derivative of $u^2$ is $2(3t + 1) \times 3$. at $t = 1$: $2 \times 4 \times 3 = 24$
- check: $t$ from 1 to 1.01, $u^2$ from 16 to 16.2409. change 0.2409 over 0.01, about 24
- `chain`: $t = 1$, $u = 4$, $u^2 = 16$. $u$ changes 3 times as fast as $t$, $u^2$ changes 8 times as fast as $u$, so 24 times as fast as $t$

## The derivation, step by step. Figure `row`
- `row` first, one delivery, 4 km in 11 minutes: line's slope 1, prediction $2 + 1 \times 4 = 6$ (changes 4 times as fast, because of the 4 km), gap $6 - 11 = -5$ (as fast as the prediction), squared gap 25 (changes $2 \times (-5) = -10$ times as fast). product: $4 \times 1 \times (-10) = -40$
- then the same in symbols, every row, any parameter. prediction written as the sum $\sum_k \theta_k x_k^{(i)}$ with $x_0^{(i)} = 1$ (link):

$$
\frac{\partial J}{\partial \theta_j} = \frac{\partial}{\partial \theta_j} \left[ \frac{1}{2n} \sum_{i=1}^{n} \left( \sum_{k=0}^{d} \theta_k x_k^{(i)} - y^{(i)} \right)^2 \right]
$$

- $i$ counts the $n$ rows. $k$ counts the $d + 1$ terms of one prediction. $j$: the one parameter whose slope is wanted
- step 1: constant $1/(2n)$ stays in front. derivative of a sum = sum of the derivatives. $u^{(i)}$: the inner bracket, the gap of row $i$

$$
\frac{\partial J}{\partial \theta_j} = \frac{1}{2n} \sum_{i=1}^{n} \frac{\partial}{\partial \theta_j} \left( u^{(i)} \right)^2
$$

- step 2: chain rule

$$
\frac{\partial}{\partial \theta_j} \left( u^{(i)} \right)^2 = 2 \, u^{(i)} \, \frac{\partial u^{(i)}}{\partial \theta_j}
$$

- step 3: inside the gap, $y^{(i)}$ is a number from the data, every term $\theta_k x_k^{(i)}$ with $k \neq j$ is held fixed. derivative of a constant 0, all drop out. left: $\theta_j x_j^{(i)}$, derivative $x_j^{(i)}$

$$
\frac{\partial u^{(i)}}{\partial \theta_j} = x_j^{(i)}
$$

- step 4: steps 2 and 3 into step 1. the 2 cancels the 2 in $1/(2n)$, the reason for the half in the cost (link, not again)

$$
\frac{\partial J}{\partial \theta_j} = \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

- in words: average over the rows of gap times that row's value of feature $j$
- $x_j^{(i)}$: the feature's contribution. a row with a large $x_j$ (positive or negative): its prediction moves further when $\theta_j$ changes, so its gap counts for more
- meaning of the result: how fast the cost changes when $\theta_j$ changes slightly
- holds for this cost: squared gaps, prediction a weighted sum. another cost or model has its own derivative

## The update for each parameter. Figure `grad`
- `grad`, table at the line $2 + x$:

| km | min | 2 + km | gap | gap × km |
| --- | --- | --- | --- | --- |
| 1 | 4 | 3 | $-1$ | $-1$ |
| 2 | 3 | 4 | 1 | 2 |
| 3 | 7 | 5 | $-2$ | $-6$ |
| 4 | 11 | 6 | $-5$ | $-20$ |
| 5 | 10 | 7 | $-3$ | $-15$ |

- the figure holds this table: do not type it again. sums $-10$ and $-40$. means $-2$ (slope of $J$ for the intercept) and $-8$ (for the line's slope)
- two different $-40$: here the sum of the last column. in `row`, one row's squared gap. the 4 km row gives $-20$ here, half of its $-40$ there, since the 2 has cancelled
- the update:

$$
\theta_j := \theta_j - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

- $\alpha$ learning rate, $:=$ "becomes"
- intercept: feature $x_0 = 1$, so its slope is the plain mean of the gaps. $\theta_1$: each gap times $x_1$. $\theta_2$: times $x_2$, and so on
- one feature, two equations:

$$
\begin{aligned}
\theta_0 &:= \theta_0 - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) \\
\theta_1 &:= \theta_1 - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x^{(i)}
\end{aligned}
$$

- two features: three equations, alike except for the last factor (worked by hand: link)
- $\alpha = 0.1$: $\theta_0 = 2 - 0.1 \times (-2) = 2.2$. $\theta_1 = 1 - 0.1 \times (-8) = 1.8$. $J$ from 4 to 1.22
- both slopes negative: the line is too low on average. largest gaps on the long deliveries, where $x$ is large, so $\theta_1$ moves four times as far as $\theta_0$
- other letters for the same equations: weights $w_j$ for $\theta_j$ (also $\beta_j$), $w_j'$ for the new value. two features: $\hat{y} = w_0 + w_1 x_1 + w_2 x_2$

## All parameters at once. Figure `both`
- **simultaneous update**: every partial derivative computed from the old parameters, only then any parameter changed
- why: the gradient describes the cost surface at one point, so all its entries must be measured at that point
- `both`, from $(\theta_0, \theta_1) = (2, 1)$, $\alpha = 0.1$. all at once: slopes $-2$ and $-8$, both at $(2, 1)$, new point $(2.2, 1.8)$. one at a time: $\theta_0$ first, 2.2. slope for $\theta_1$ then measured at $(2.2, 1)$: $-7.4$, new point $(2.2, 1.74)$
- $(2.2, 1)$ is neither the old line nor the new one
- the one-at-a-time result is a different method, not gradient descent as defined. it can also reach the bottom: here its cost after the step is about 1.16, against 1.22. so do not say it always does worse. it no longer follows the gradient, and its result depends on the order of the parameters
- in code: gaps computed once at the start of the iteration, stored, every update reads them. code block in full:

```java
// One iteration. x[i][0] is 1 for every row.
double[] error = new double[n];
for (int i = 0; i < n; i++) {
    error[i] = predict(theta, x[i]) - y[i];
}

double[] next = new double[d + 1];
for (int j = 0; j <= d; j++) {
    double slope = 0;
    for (int i = 0; i < n; i++) {
        slope += error[i] * x[i][j];
    }
    next[j] = theta[j] - alpha * slope / n;
}
theta = next;  // all parameters change together
```

- `predict`: the weighted sum of `theta` and one row
- same shape as an animation loop that computes every particle's next position from the previous frame, then swaps the frames
- the full algorithm:
  1. choose starting values for $\theta$
  2. compute the gaps, then all the partial derivatives, from the current $\theta$
  3. change all the parameters together
  4. repeat 2 and 3 until convergence

## Testing for convergence. Figure `length`
- three stopping rules known: a good enough score, a fixed number of epochs, a threshold on the change in cost (link, one line)
- the threshold can be put on the parameters too. after a simultaneous update both the old and the new vector of parameters are at hand

$$
\left\| \theta_{new} - \theta_{old} \right\|_2 < \epsilon
$$

- double bars with a 2: L2 norm of the difference, its straight-line length (defined in the next part)
- $\epsilon$, epsilon: the threshold. length below it: stop, convergence assumed. otherwise another iteration
- `length`: from $(2, 1)$ to $(2.2, 1.8)$. length $\sqrt{0.2^2 + 0.8^2} = \sqrt{0.68} \approx 0.82$. with $\epsilon = 0.05$ the walk goes on
- question readers ask: is $\epsilon$ a constant? yes, one constant for the whole run. like the learning rate a hyperparameter, set before training (link). not computed from the data. someone who knows the application sets it, or trial and error
- how much error the application accepts decides how tight it must be. examples: a rough screening test might accept a margin of 20 percent. radar data sent to aircraft, not even 1 percent. these percentages are errors of the result, not values of $\epsilon$: $\epsilon$ here is in the units of the parameters
- caution: a short step shows a small gradient or a small rate, not that the bottom is near. example in the scaling part

## L1 and L2 norms. Figure `norms`
- **norm**: a rule that gives a vector one number for its size
- **L2 norm**: square root of the sum of the squared entries. straight-line length from the start of the vector to its end, Euclidean distance (link)

$$
\|v\|_2 = \sqrt{v_1^2 + v_2^2 + \ldots}
$$

- **L1 norm**: sum of the absolute values

$$
\|v\|_1 = |v_1| + |v_2| + \ldots
$$

- $v_1, v_2, \ldots$: the entries of $v$
- $(3, 4)$: L2 $\sqrt{9 + 16} = 5$. L1 $3 + 4 = 7$
- the step $(0.2, 0.8)$: L1 1.0, L2 about 0.82
- squaring lets the largest entry dominate the L2 norm. L1 counts every entry in proportion to its size
- `norms`: $(3, 4)$ on a grid. straight line 5, route along the grid 7
- both return as penalties on the size of the parameters. L2: often chosen to hold overfitting down (link). L1: often chosen when picking features and a model that is easy to read matter, since it can set some parameters to exactly 0 (link). L1 also holds overfitting down
- more: norms in depth (link)

## Why feature scaling shortens the walk. Figure `scale`, then demo `scaling`
- question to the reader before the figure: distance column standardized, does gradient descent need fewer steps, more, or the same number? answer: fewer
- z-score: $z = (x - \mu) / \sigma$. $\mu = 3$ mean of the column, $\sigma = \sqrt{2} \approx 1.41$ its standard deviation, dividing by $n$ (link). the column becomes $-1.41, -0.71, 0, 0.71, 1.41$. mean 0, standard deviation 1
- best line: $\hat{y} = 7 + 2.83z$, the same line as $1 + 2x$. start: $10 - x$, the same line as $7 - 1.41z$. $J = 10$ there. (start and km walk are those of the gradient descent post)
- distance in km: rings long and narrow. cost rises steeply across the valley, hardly at all along it. the rate has to suit the steep direction: above about 0.17 this walk diverges. along the valley floor the slope of $J$ is tiny, small rate times tiny slope is a very short step
- distance standardized: rings are circles, cost equally steep in every direction from the lowest point, so against the gradient is straight towards it. larger rates are safe: anything below 2 converges here. at $\alpha = 1$ the first step lands on the lowest point
- same start, $\alpha = 0.1$:

| column | steps until $J$ is below 1.01 | $J$ after 33 steps |
| --- | --- | --- |
| distance in km | 195 | about 3.46 |
| distance standardized | 33 | about 1.009 |

- condition: exact circles only because there is one feature. with several features scaling makes the scales alike and usually makes the rings rounder, but features that nearly repeat each other still leave a valley
- the more the scales of the columns differ, the narrower the valley. distance in metres: the rate would have to stay below about 0.0000002
- the lowest cost is the same, 1, and the same line. scaling changes the walk, not the best fit (true for plain linear regression with an intercept, no penalty)
- scaling here: z-score standardization or min-max normalization (link)
- threshold test, $\epsilon = 0.05$, $\alpha = 0.1$. km: stops at step 70, on $3.77 + 1.23x$, $J$ about 1.70, far from the best line: steps are short because the valley is flat. standardized: stops at step 22, $J$ about 1.09. scaling makes the test safer, a smaller $\epsilon$ helps too
- `scale`: both maps on one scale, intercept across, weight on the distance column up. rings $J = 2, 5, 10$. top km: path jumps once, then creeps. bottom standardized: straight to the centre
- demo `scaling`: both walks, same starting line, same rate. "step", "10 steps", "start again", rate by track or "lower" / "higher" (0.05 to 1, steps of 0.05). shows both costs
- to find in it, before the answers: which cost falls faster at 0.1. the first rate at which the cost of the km walk rises. the rate at which the standardized walk arrives in one step
- answers, after the demo: standardized. 0.20. 1.00

## What else affects convergence
- whether gradient descent converges, and how soon. scaling is one of five things:
  - features chosen: two columns that nearly repeat each other stretch the surface into a valley, even when scaled. so feature selection comes first. exact repeats: no single lowest point (link)
  - rows: should be independent and identically distributed, IID (link). with updates that read all the rows, the walk goes down the same way without it, but the lowest point may then be a poor fit for new rows
  - starting parameters: convex cost of linear regression, suitable rate: every start reaches the lowest cost, after more or fewer iterations. other models: the start can decide which valley (link)
  - hyperparameters $\alpha$ and $\epsilon$, set before the run
  - feature scaling: normalization or standardization

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\partial J / \partial \theta_j$ | "partial J by partial theta j": slope of $J$ for that parameter, others held fixed |
| $\nabla J$ | "nabla J": the gradient, all the partial derivatives in a list |
| $h_\theta(x^{(i)}) - y^{(i)}$ | "h theta of x i, minus y i": gap of row $i$, prediction minus actual |
| $x_j^{(i)}$ | "x j, i": value of feature $j$ in row $i$. $x_0$ is always 1 |
| $\alpha$ | "alpha": learning rate |
| $\epsilon$ | "epsilon": threshold of the convergence test |
| $\lVert v \rVert_2$, $\lVert v \rVert_1$ | "L2 norm of v", "L1 norm of v" |
| $\mu$, $\sigma$ | "mu", "sigma": mean and standard deviation of a column |

## To remember
- slope of $J$ for $\theta_j$: average over the rows of gap times feature $j$. for $\theta_0$ the feature is 1
- all parameters updated together, from gaps computed with the old parameters
- stop when $\| \theta_{new} - \theta_{old} \|_2 < \epsilon$. $\epsilon$ is a hyperparameter, set for the application
- L2 norm: square root of the sum of squares. L1 norm: sum of absolute values
- features on similar scales: usually rounder rings, a shorter walk, a larger rate is safe

## Test yourself
1. line $\hat{y} = x$ ($\theta_0 = 0$, $\theta_1 = 1$), five deliveries, $\alpha = 0.1$. five gaps, both partial derivatives, both parameters after one update? -> gaps $-3, -1, -4, -7, -5$, mean $-4$. times $x$: $-3, -2, -12, -28, -25$, mean $-14$. $\theta_0 = 0 + 0.4 = 0.4$. $\theta_1 = 1 + 1.4 = 2.4$
2. differentiate $(5 - 2t)^2$ with the chain rule. value at $t = 1$? -> $u = 5 - 2t$: $2u \times (-2) = -4(5 - 2t)$. at $t = 1$: $-12$
3. L1 and L2 norms of $(-6, 8)$? then: parameters move from $(1.5, 1.9)$ to $(1.47, 1.94)$, $\epsilon = 0.1$. does the loop stop? -> L1 $6 + 8 = 14$. L2 $\sqrt{36 + 64} = 10$. change $(-0.03, 0.04)$, L2 norm 0.05, below 0.1: stops
4. a loop computes the slope for `theta[0]`, stores the new value in `theta[0]`, then computes the slope for `theta[1]`. which rule does it break, how to repair? -> simultaneous update. second slope measured with a new $\theta_0$ and an old $\theta_1$. compute and store all gaps first, both new values from them, then assign both
5. table with age, 18 to 70, and income, 12,000 to 98,000. contour map of the cost, what gradient descent does on it, the repair? -> very long narrow ellipses, incomes far larger numbers than ages. rate must be tiny or the walk diverges, then it creeps along the valley. scale both columns first
6. draw from memory the two contour maps of the same data, unscaled and scaled, with the path on each -> unscaled: long narrow ellipses, path drops into the valley, creeps along its floor in many small steps. scaled: circles, path straight to the centre in few steps
