# Facts for "Gradient descent: walking down the cost curve"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- the five deliveries, lines through $(3, 7)$, the formulas for $J$ and its slope, which way to move, several valleys, contour lines and rings: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- cost $J(\theta)$, convex: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- the other method, one formula: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- partial derivatives, the slope formula derived line by line, updating all parameters together, the usual convergence test, why scaling shortens the walk: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- prediction as a weighted sum, $\theta^T x$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- hyperparameter: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- regularization penalty (only for the scikit-learn name clash): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- updates that read one row or a few, epochs with many updates: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- RMSE, R-squared: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- deeper: exact borders of the learning rate, why the minus direction is the best one: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/

## What problem this solves
- best line = lowest cost $J(\theta)$. known already: the slope of $J$ at a point says which way is down (link)
- closed form: one formula, but slow when the data has many features (link)
- **gradient descent**: a search. start from some parameters, measure the slope of $J$ there, move a little downhill, repeat
- needs only the slope at the current point. so: any number of features, and also models whose cost has no formula to solve, as long as the cost has a slope there
- most models trained today that learn weights learn them this way, or by a variant of it. a library hides the steps, which is why they are worth knowing
- parameters $\theta$: also written $\beta$ or $w$, also called regression coefficients or weights. same thing

## The example (from the lowest point post, reminder only, link)
- $x$ distance in km, $y$ time in minutes: (1, 4), (2, 3), (3, 7), (4, 11), (5, 10)
- only lines through $(3, 7)$, the mean distance and mean time, so the slope $\theta_1$ alone decides the line
- $J(\theta_1) = (\theta_1 - 2)^2 + 1$. slope of that curve $dJ/d\theta_1 = 2(\theta_1 - 2)$. worked out in that post, do not derive again
- two slopes: $\theta_1$, slope of the line through the dots. slope of $J$, steepness of the cost curve
- slope of $J$ positive: lowest point to the left. negative: to the right

## The idea: start anywhere, step downhill, repeat. Figure `start`
- the loop:
  1. choose starting parameters. any values can do. often random
  2. slope of $J$ at the current parameters
  3. move each parameter a small amount against its slope
  4. repeat 2 and 3 until the cost stops falling
- one pass through 2 and 3: an **iteration**
- picture: walking downhill in fog. the ground underfoot shows which way is down, the valley cannot be seen
- start here: flat line at 7 minutes, $\theta_1 = 0$, $J = 5$, slope of $J$ there $-4$, so the way down is to the right
- does the start matter? cost with several valleys: a random start is a weakness, it decides which valley is reached (link)
- linear regression with squared errors: cost convex, so every start reaches the same lowest cost, with a suitable learning rate. the start decides only how many iterations
- one use of a start that plainly does not fit: as the line improves, one sees that the method works
- `start`: top, five dots, starting line, best line. bottom, the starting line as one point on the cost curve with its tangent. that slope is all that is known about the way down

## Why the cost has a half in front. Figure `half`
$$
J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2
$$
- $n$ rows. $h_\theta(x^{(i)})$ prediction for row $i$. $y^{(i)}$ actual value. half the average squared gap
- the half is for the derivative, needed in every iteration
- derivative of $u^2$ is $2u$: a 2 comes to the front
- prediction as a weighted sum: $\theta^T x^{(i)}$ (link)

$$
\begin{aligned}
\frac{\partial J}{\partial \theta} &= \frac{1}{2n} \cdot 2 \sum_{i=1}^{n} \left( \theta^T x^{(i)} - y^{(i)} \right) x^{(i)} \\
&= \frac{1}{n} \sum_{i=1}^{n} \left( \theta^T x^{(i)} - y^{(i)} \right) x^{(i)}
\end{aligned}
$$

- $\partial J / \partial \theta$: partial derivative, slope of $J$ for one parameter with the others held fixed (explain before or right at the formula, link to the full algorithm post)
- why the extra $x^{(i)}$: the gap's own derivative with respect to $\theta$. $y^{(i)}$ is a fixed number from the data, derivative of a constant 0
- the 2 cancels the 2 underneath. left: the average of gap times input. line by line in the full algorithm post
- does the half move the lowest point? no. without it: cost $2(\theta_1 - 2)^2 + 2$, slope $4(\theta_1 - 2)$. with it: $(\theta_1 - 2)^2 + 1$, slope $2(\theta_1 - 2)$. both slopes zero at $\theta_1 = 2$
- lowest value differs, 2 against 1. position the same
- the half does halve every slope: same $\alpha$, each step half as long as without it. learning rates in this post assume the half
- lowest cost is 0 only when every dot lies on the line. here 1. gradient descent uses only the slope, never that value
- `half`: both curves, each height halved, lowest at 2 in both

## One step: the update rule. Figure `steps`
$$
\theta_1 := \theta_1 - \alpha \frac{dJ}{d\theta_1}
$$
- **update rule**: new value of a parameter from its old value
- $:=$ "becomes". right side computed with the old $\theta_1$, stored as the new one. in Java: `theta1 = theta1 - alpha * slope;`
- slope of $J$ taken at the old value
- $\alpha$, alpha: **learning rate**, a small positive number that scales the step
- three iterations from the flat line, $\alpha = 0.25$:

| step | old $\theta_1$ | slope of $J$ | new $\theta_1$ | $J$ |
| --- | --- | --- | --- | --- |
| 1 | 0 | $-4$ | $0 - 0.25 \times (-4) = 1$ | 2 |
| 2 | 1 | $-2$ | $1 - 0.25 \times (-2) = 1.5$ | 1.25 |
| 3 | 1.5 | $-1$ | $1.5 - 0.25 \times (-1) = 1.75$ | 1.0625 |

- $J$ at the start 5
- learning rate often called the step size. but step = $\alpha$ times slope, so its size changes: 1, 0.5, 0.25 here, since the slope of $J$ halves each time
- near the bottom slope near 0, steps shrink by themselves, $\alpha$ unchanged. condition: a rate small enough to settle, a smooth cost
- more parameters: each $\theta_j$ has its own slope, same rule

$$
\theta_j := \theta_j - \alpha \frac{\partial J}{\partial \theta_j}
$$

- $j$ from 0 to $d$: the intercept, and one weight for each of $d$ features. all slopes computed from the old values, before any parameter is changed (link)
- `steps`: three panels, one per iteration, with the sum written in each

## Why the minus sign does the right thing on both sides. Figure `minus`
- $\alpha$ always positive, so the direction comes from the sign of the slope alone
- right of the lowest point: slope positive, a positive number subtracted, $\theta_1$ down
- left: slope negative, minus times minus is plus, $\theta_1$ up
- both towards the lowest point
- figure's numbers, $\alpha = 0.25$: left $1 - 0.25 \times (-2) = 1.5$. right $3 - 0.25 \times (+2) = 2.5$
- another: slope $+1.73$, about the tan of 60 degrees: new $\theta_1 - 1.73\alpha$, smaller. slope $-1.73$: $\theta_1 + 1.73\alpha$, larger
- at the lowest point slope 0: nothing changes

## Each step on the contour map is a new line. Figure `map`
- both free now: intercept $\theta_0$ and slope $\theta_1$. each line = one point on the contour map of the cost. larger ring, higher cost (link)
- start: $\hat{y} = 10 - x$, so $\theta_0 = 10$, $\theta_1 = -1$. falls with distance while the delivery times rise. on the ring of cost 10
- question to the reader before the figure: next point inside that ring or outside? answer: inside, the cost falls towards the centre
- $\alpha = 0.1$:

| step | line (rounded) | $J$ |
| --- | --- | --- |
| 0 | $10 - x$ | 10 |
| 1 | $10 - 0.4x$ | about 8.4 |
| 20 | $7.5 + 0.2x$ | about 4.8 |
| 60 | $4.3 + 1.1x$ | about 2.0 |
| 300 | $1.05 + 1.98x$ | about 1.00 |

- first step changes $\theta_1$ only: at the start the five gaps (prediction minus actual: 5, 5, 0, $-5$, $-5$) add to 0, so the slope for $\theta_0$ is 0
- step 20: nearly flat, misses most dots. step 60: rises. step 300: almost the best line, $\hat{y} = 1 + 2x$
- why hundreds of steps: after the first step the path runs along the floor of a long narrow valley, where the slope is small. feature scaling makes the rings rounder, the walk shorter (links: feature scaling, full algorithm)
- question readers ask: at the centre, is $\theta_1$ zero? no. centre = where $J$ is smallest. on this path $\theta_1$ passes 0 near step 14 and keeps rising to 2. $\theta_1$ is a weight, it multiplies $x$ in $\hat{y} = \theta_0 + \theta_1 x$. best value = what the data needs, here 2 minutes per km
- same picture with house prices (thousands of dollars against square feet, rough numbers): start $900 - 0.1x$, falls while prices rise. later a flat line. near the end about $250 + 0.1x$
- `map`: top, four lines (start, steps 20, 60, 300) over the dots. bottom, the same four as points on the rings $J = 2, 5, 10$, with the path

## The learning rate: too small, too large, about right. Figure `rates`
- question before the figure: large steps or small steps, which is better? small: safe, slow. large: quick, may miss the bottom
- same start, $\theta_1 = 0$, $J = 5$, three rates:
  - too small, $\alpha = 0.05$: every step goes the right way, but very many iterations. after ten steps $\theta_1$ about 1.30, $J$ about 1.49
  - too large, $\alpha = 1.1$: jumps past the lowest point to the other arm, each landing higher. $\theta_1$: 0, 4.4, $-0.88$, 5.46. $J$: 5, 6.76, 9.29, 12.9
  - about right, $\alpha = 0.25$: after ten steps $J$ is 1.00
- neither too small nor too large: sometimes called the Goldilocks principle
- **converges**: settles at the lowest point. **diverges**: moves away without limit
- on this curve each update multiplies the distance to the lowest point, $\theta_1 - 2$, by $1 - 2\alpha$. why: subtract 2 from both sides of $\theta_1 - \alpha \times 2(\theta_1 - 2)$. exact borders:

| $\alpha$ | Each step | The walk |
| --- | --- | --- |
| below 0.5 (and above 0) | stops short | converges |
| exactly 0.5 | lands on the lowest point | done in one step |
| above 0.5, below 1 | overshoots, lands lower | converges |
| exactly 1 | overshoots, same height | never settles |
| above 1 | overshoots, lands higher | diverges |

- so jumping past the bottom is not by itself a failure
- exactly 1 from this start: $\theta_1$ goes 0, 4, 0, 4, with $J = 5$ each time
- borders belong to this curve only. steeper curve, smaller borders. so a suitable rate depends on the data
- how is it chosen? a hyperparameter: set before training, training cannot learn it from the data (link). trial: train with several rates, keep the one with the best fit
- is 0.01 a default? a common first try when nothing is known, and the default starting rate of scikit-learn's `SGDRegressor`. 0.05 is another common try, too small for the deliveries. neither is a rule. no rule gives good hyperparameters for every problem
- name clash: in scikit-learn this rate is `eta0`. its `alpha` is something else, the strength of the regularization penalty (link)
- some books write the learning rate $\eta$, eta
- how to check a rate: print $J$ after every iteration. when every update uses all the rows and the rate suits, $J$ falls each time. rises: lower $\alpha$. still far from settled after many iterations: raise $\alpha$
- `rates`: three panels, one per rate, points of each walk on the cost curve

## How the learning rate changes the fitted line. Figure `fits`, then demo `step`
- each iteration gives one line
- 0.05: lines fan out slowly, the tenth still well short of the dots (slope about 1.30, best 2)
- 0.25: the fourth line (slope 1.875) hard to tell from the best one
- 1.1: lines swing to slopes 4.4, $-0.88$, 5.46. further from the best line each time
- `fits`: the line after each step for the three rates, dashed line = start
- demo `step`: set the learning rate on the track, or with "lower" and "higher" (0.05 to 1.2, steps of 0.05). "step" does one update. "start again", or a new rate, starts the walk again from the flat line. upper plot: path on the cost curve. lower plot: the line over the dots
- to find in it: the rate that reaches the bottom in one step. a rate that jumps past and still gets there. the smallest rate on the track that makes $J$ grow
- answers, after the demo: 0.5. anything from 0.55 to 0.95. 1.05
- why 0.5 works in one step: $1 - 2\alpha = 0$. special to this curve. with more than one parameter, in general no single rate does it for all of them

## When to stop. Figure `stop`
- $\alpha = 0.25$: each step halves the distance to the lowest point, so ever closer, never exactly there. a **stopping rule** ends the walk. three in use:
  1. a score that is good enough. train until the score reaches a target. classifier: accuracy. regression: an error such as RMSE, or R-squared (link). score taken on rows kept out of training: near perfect on the training rows can be overfitting (link)
  2. a fixed number of epochs. **epoch**: one pass over all the training rows. here every update uses all rows, so one epoch = one iteration. not so when an update reads only some rows (link). the number, perhaps 100 or 200, comes from experience with similar runs
  3. a threshold $\epsilon$, epsilon. compare the cost before and after an iteration, stop when the change is smaller than $\epsilon$. a small number, set by how much error the application can accept
- $\epsilon = 0.01$, $\alpha = 0.25$:

| step | $J$ | fell by |
| --- | --- | --- |
| 1 | 2 | 3 |
| 2 | 1.25 | 0.75 |
| 3 | 1.0625 | 0.1875 |
| 4 | 1.0156 | 0.0469 |
| 5 | 1.0039 | 0.0117 |
| 6 | 1.0010 | 0.0029 |

- step 5 still fell by more than 0.01. stops at step 6
- stopping there is taken as convergence: close enough to the lowest point, not exactly on it
- caution: a small change shows that the steps have become small, not that the bottom is near. a tiny learning rate gives tiny changes from the start: with $\alpha = 0.0005$ the first step lowers $J$ from 5 by about 0.008, under 0.01, and the walk would stop after one step, still almost at the flat line
- the usual form of the test looks at how far the parameters moved: full algorithm post (link)
- `stop`: $J$ after each iteration, falls fast then flattens, step 6 marked

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\theta_0$, $\theta_1$, $\theta_j$ | "theta nought", "theta one", "theta j": intercept, slope of the line, any one parameter |
| $J(\theta)$ | "J of theta": the cost, half the average squared gap |
| $dJ/d\theta_1$ | "d J by d theta one": slope of the cost curve |
| $\partial J/\partial \theta_j$ | "partial J by partial theta j": slope of $J$ for that parameter, others held fixed |
| $:=$ | "becomes": store the right side as the new value |
| $\alpha$ | "alpha": learning rate |
| $\epsilon$ | "epsilon": stopping threshold |
| $h_\theta(x^{(i)})$, $y^{(i)}$ | "h theta of x i", "y i": prediction and actual value for row $i$ |
| $n$, $d$ | number of rows, number of features |

## To remember
- start from some parameters, repeat $\theta_j := \theta_j - \alpha \, \partial J / \partial \theta_j$
- minus sign: against the slope of $J$. step = $\alpha$ times slope, so steps shrink near the bottom
- rate too small: very many iterations. too large: jumps past the lowest point, can diverge
- updates that use all the rows, suitable rate: $J$ falls in every iteration
- rate is a hyperparameter, found by trying several values
- stop on a good enough score, after a fixed number of epochs, or when the cost changes by less than $\epsilon$

## Test yourself
1. deliveries, slope of $J$ is $2(\theta_1 - 2)$. start $\theta_1 = 4$, $\alpha = 0.25$, two updates. $\theta_1$ and $J$ after each? -> slope $+4$, $\theta_1 = 4 - 1 = 3$, $J = 2$. slope $+2$, $\theta_1 = 3 - 0.5 = 2.5$, $J = 1.25$
2. from $\theta_1 = 0$ with $\alpha = 0.75$, three updates. $\theta_1$ after each? converges? how does the path differ from $\alpha = 0.25$? -> slopes $-4$, $+2$, $-1$. $\theta_1$: 3, 1.5, 2.25. converges: each step jumps past 2 and lands half as far from it. with 0.25 the path stays on one side
3. three runs on other data, every update on all rows, $J$ after each iteration. A: 40, 39.6, 39.2. B: 40, 55, 81. C: 40, 22, 13. what does each show about its rate? how to find a better one? -> A: falls very slowly, probably too small. B: rises, too large. C: falls fast and the falls shrink, suitable. hyperparameter, not learned: run again with other values
4. $\alpha = 0.25$ from $\theta_1 = 0$: cost 5, 2, 1.25, 1.0625, 1.0156. $\epsilon = 0.1$ on the change in cost. stops at which step? -> falls 3, 0.75, 0.1875, 0.047. first below 0.1 is the fourth: step 4
5. on a contour map of the cost a point moves from a large ring to a small one. what happened to its line? $\theta_0$ and $\theta_1$ at the centre for the deliveries? -> cost fell, line fits the dots better. $\theta_0 = 1$, $\theta_1 = 2$. $J$ is smallest there, the parameters are not zero
6. draw from memory a U-shaped cost curve twice. first: four steps with a rate that is too small. second: three steps with a rate that is too large -> first: four points close together on one arm, far from the bottom. second: points on alternate arms, each higher than the last
