# Facts for "Regularization, and ridge regression"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed.

## Links (full addresses, use each at least once)
- overfitting, underfitting, bias and variance of a model, model complexity: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- where regularization was first named; hyperparameter; validation rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- polynomial of degree M, its parameters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- mean squared error, R-squared, the mean line: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- the bias term $b$ of a linear model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- slope, intercept, $h_\theta(x)$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- the cost $J$ with its $1/2n$, SSE: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- gradient descent, learning rate: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- partial derivatives of $J$, the update for each parameter, L1 and L2 norms: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- L1 and L2 norms in more depth (optional reading): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/
- next post: lasso, and how the strength is chosen (held-back rows, cross-validation): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/
- `Ridge` and `Lasso` in scikit-learn code: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/

## What problem this solves
- overfitting: model fits its training rows very closely, predicts badly on rows not seen (link)
- three ways to reduce it, already known:
  - more rows. a high degree curve that wanders with 15 rows stays close to the pattern with 100
  - simpler model, such as a lower degree
  - stop training early, where the error on held-back rows is lowest
- fourth way, this post: **regularization**. all features stay. cost function charges for large parameters. training settles on smaller ones
- **ridge regression** = linear regression with one such charge: sum of the squared parameters
- same idea used later with logistic regression too

## Overfitting seen on a slider. Figure `fits`, demo `degree`
- made-up data: ten training rows, ten test rows. pattern: one full wave, $\sin(2\pi x)$, $x$ from 0 to 1, noise added
- polynomial of degree $M$: terms $x, x^2, \dots, x^M$, a parameter for each, plus $\theta_0$ (link). higher degree = more complex model
- errors: mean squared error (link), on training rows or on test rows
- `fits`: same ten training rows (filled dots), fits of degree 1, 4, 9. rings = test rows. dashed = the pattern

| Degree | Training error | Test error |
| --- | --- | --- |
| 1 | 0.25 | 0.22 |
| 4 | 0.08 | 0.05 |
| 9 | 0.00 | 0.81 |

- degree 1: both errors high = **underfitting**. features of a line do not capture the pattern, so little is learned even from the training rows. high bias, low variance (two terms explained below). cure: more complexity, e.g. a quadratic in place of a line
- degree 9: training error 0: ten parameters, ten rows with different $x$, so the curve can pass through every one. highest test error. low training error beside a high test error = **overfitting**. low bias, high variance. cause: features that are noisy or unrelated to the target, here the high powers of $x$, let the curve follow the noise
- degree 4: between them. moderate complexity, both errors low and close together
- demo `degree`: slider, degree 1 to 9, same rows. top: degree, largest weight ($\theta_0$ left out), both errors. middle: fit, dotted = pattern. below: both errors against degree. drag the track, or tap less, reset, more
- question to the reader before the demo: which degree has the lowest test error? while moving, also watch the largest weight
- all stops (answer comes after the demo):

| Degree | Test error | Largest weight |
| --- | --- | --- |
| 1 | 0.22 | 1.1 |
| 3 | 0.04 | 2.8 |
| 6 | 0.07 | 13 |
| 7 | 0.14 | 43 |
| 9 | 0.81 | 778 |

- test error lowest at degree 3, still low up to 6. training error keeps falling, to 0
- largest weight goes the other way: 2.8 at degree 3, 778 at degree 9. overfitted model here: very large parameters. regularization works on exactly those
- in both demos $x$ is first moved onto the range $-1$ to 1. the weights are for that scaled $x$

## Two words with two meanings each
- high bias, high variance: about a model. bias: how far a kind of model misses on average, over many training sets. variance: how much its predictions change from one training set to another (link)
- question worth asking: is this the bias term of a linear model? no. bias term = $\theta_0$, the constant $b$ (link). degree 1 line has a bias term and also a high bias: unrelated facts
- question worth asking: is this the variance of statistics? yes, the same formula, taken over the predictions that many trained models give for one input
- regularization: lowers the variance of a model, adds a little bias in exchange. worth it when the variance falls by more than the bias costs: for a model that overfits, with a well chosen strength. a model that already underfits gets worse

## The idea: large parameters cost something. Figure `two`
- running example: five plants. $x$ = water in a week, litres. $y$ = growth, cm

| Rows | $x$ | $y$ |
| --- | --- | --- |
| training A | 1.0 | 1.5 |
| training B | 1.6 | 2.4 |
| test | 0.4 | 0.9 |
| test | 2.2 | 2.7 |
| test | 2.8 | 3.5 |

- a line can always pass through two points with different $x$. least squares finds $\hat{y} = 1.5x$, training error 0
- on the three test plants it misses by 0.3, 0.6, 0.7. squares: $0.09 + 0.36 + 0.49 = 0.94$ = its test SSE (sum of squared errors)
- flatter line $\hat{y} = 0.65 + x$: misses both training plants by 0.15. test misses 0.15, 0.15, 0.05. test SSE $0.0225 + 0.0225 + 0.0025 = 0.0475$
- `two`: both lines on the same five plants, misses marked. filled = training, hollow = test. figure rounds 0.0475 to 0.05
- regularization: a small penalty added to the cost, growing with the size of the parameters. closest fit is then no longer sure to be the cheapest line
- so the cost itself controls the complexity, automatically, no feature taken out
- works well when there are many features and each adds a little to the prediction
- other route: remove features, by hand or by a selection method

## Slope and sensitivity. Figure `slope`
- $h_\theta(x) = \theta_0 + \theta_1 x$: the parameters are all that training estimates. $\theta_1, \theta_2, \dots$ also called **weights**
- $\theta_1$ = slope: change of the prediction when $x$ goes up by one unit (link)
- `slope`: slopes 1, 3 and 0.3. one step across, dashed: up 1, up 3, up 0.3
- large slope: small change in $x$, large change in the prediction = a sensitive model. small slope: less sensitive
- to pass exactly through noisy training rows a flexible model usually needs large weights: the degree 9 curve
- a large weight alone does not prove overfitting: a truly steep pattern needs a steep line, and the size of a weight depends on the units of its feature
- aim of the penalty: bring slopes down. price: a small miss on some training rows

## The ridge cost function. Figure `zoom`
- `zoom`: the two training plants close up. steep line: no misses, slope 1.5. flatter line: misses each by 0.15, slope 1
- ridge scores a line on both: its misses on training rows, and its slope

$$
\begin{aligned}
J(\theta) = {} & \frac{1}{2n}\sum_{i=1}^{n}\left(h_\theta(x^{(i)}) - y^{(i)}\right)^2 \\
& + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2
\end{aligned}
$$

- first part: usual cost (link): squared misses over the $n$ training rows, averaged, halved. measures fit to the data
- second part: **penalty**, or regularization term: squares of the weights $\theta_1$ to $\theta_d$ of the $d$ features, added, times $\lambda/2$
- $\lambda$, lambda: **regularization strength**. $\lambda \ge 0$. how much a unit of squared weight costs against a unit of fit. hyperparameter: chosen before training, not learned by it (link)
- $\lambda = 0$: cost of plain linear regression
- minimising: pulls the weights towards zero, fitted line turns towards flat. smaller slope, less sensitive
- as $\lambda$ grows, the sum of squared weights at the minimum never rises. one single weight can still go up for a while when features are correlated
- weights come close to zero, in general never exactly zero at any finite $\lambda$. exact zero only by coincidence, or when the fit itself asks for 0
- lasso, penalty on absolute values: does reach zero (link, next post)
- other name: Tikhonov regularization

### Two alphas (suits an aside)
- scikit-learn calls the regularization strength `alpha`: `Ridge(alpha=1.0)`. plays the part of $\lambda$ here. $\alpha$ on these pages = always the learning rate of gradient descent
- for ridge the two numbers are not the same: scikit-learn's `Ridge` cost = SSE + alpha times the sum of squared weights, no $1/2n$ in front
- multiply the cost above by $2n$: SSE + $n\lambda$ times the sum of squares. lowest point does not move. so `alpha` $= n\lambda$, $n$ = number of rows it is fitted on
- checked on the two plants: $\lambda = 1$ and `Ridge(alpha=2)` both give slope 0.124, intercept 1.789
- for lasso the two are the same number. code: link, webinar post

## Worked example: 2.25 against 1.045. Figure `cost`
- question worth asking: why add the penalty at all? without it the closest fit to the training rows always wins, including an overfitted one

| | Plant A | Plant B |
| --- | --- | --- |
| water $x$ | 1.0 | 1.6 |
| growth $y$ | 1.5 | 2.4 |
| steep, $1.5x$ | 1.5 | 2.4 |
| flatter, $0.65 + x$ | 1.65 | 2.25 |
| flatter miss, $y - \hat{y}$ | $-0.15$ | $+0.15$ |

- to keep the arithmetic short: constant factors $1/2n$ and $1/2$ left out here. cost = squared misses added + $\lambda$ times squared slope. $\lambda = 1$

$$
\begin{aligned}
J_{\text{steep}} &= 0 + 1 \times 1.5^2 = 2.25 \\
J_{\text{flatter}} &= (-0.15)^2 + 0.15^2 + 1 \times 1^2 \\
&= 0.045 + 1 = 1.045
\end{aligned}
$$

- flatter line is now cheaper
- $\lambda = 0$: costs 0 and 0.045. steep line cheaper
- constant factors put back, $n = 2$, $\lambda = 1$: steep $2.25/2 = 1.125$. flatter $0.045/4 + 1/2 = 0.51125$. same order
- the factors never matter for the order at $\lambda = 0$, but they do change how strong a given $\lambda$ is: see the very large and small section
- `cost`: cost of each line as a bar, fit part and penalty part, for lambda 0 and lambda 1

## Why the intercept is not penalised. Figure `shift`
- sum starts at $j = 1$: $\theta_0$, intercept, left out
- $\theta_0$ multiplies $x_0$, always 1: no feature attached to it
- it moves the whole line up or down: adds no sensitivity
- `shift`: two lines, same slope, different intercepts. a step across raises both by the same amount

### Scale the features first
- all weights share one penalty sum, so their features should share one scale
- water in millilitres in place of litres: same steep line has slope 0.0015, squared 0.00000225: almost no penalty. same line, same predictions, other units, other penalty
- so scale every feature before ridge (link)

## The penalty as a length: the L2 norm. Figure `norm`
- weights 3 and 4: penalty sum $9 + 16 = 25$. distance of the point $(3, 4)$ from zero: 5
- that distance = L2 norm of the weight vector (link): square each entry, add, take the square root
- penalty sum = L2 norm, squared:

$$
\begin{aligned}
\sum_{j=1}^{d}\theta_j^2 &= \lVert \theta_{1:d} \rVert_2^2 \\
&= \sum_{j=1}^{d}(\theta_j - 0)^2
\end{aligned}
$$

- $\theta_{1:d}$: vector of the weights $\theta_1$ to $\theta_d$, without $\theta_0$
- last form: squared distance between the weight vector and the zero vector. ridge pulls the weight vector towards the zero vector
- so ridge is also called **L2 regularization**. sum of absolute values = L1 norm, the penalty of lasso. for 3 and 4 it is 7
- `norm`: two weights as a point in a plane, length 5, penalty sum 25

## A very large and a very small strength. Figure `lambda`, demo `strength`
- `lambda`: the line with the lowest full ridge cost (constant factors included) of all lines, on the two training plants, three strengths

| $\lambda$ | Line | Test SSE |
| --- | --- | --- |
| 0 | $1.5x$ | 0.94 |
| 0.045 | $0.65 + x$ | 0.0475 |
| 1 | $1.79 + 0.12x$ | 3.15 |
| $10^{10}$ | 1.95, flat | 4.07 |

- the last row is not drawn in the figure
- middle strength: lowest error on the test plants. its line = the flatter line of the worked example
- why $\lambda = 1$ gives a much flatter line here than in the worked example: there, only two given lines were compared, to show that a penalty can change which is cheaper. here, the cheapest of all lines. also: with constant factors and $n = 2$, multiply the full cost by 4: SSE + $2\lambda$ times squared slope, so the penalty counts twice as much against the fit as in the short form
- very small $\lambda$: almost the overfitted line. little gained
- very large $\lambda$, e.g. $10^{10}$: weights forced almost to zero. in effect only $\theta_0$ is left: flat line at the mean growth of the training plants, $(1.5 + 2.4)/2 = 1.95$ cm. test SSE 4.07, worse than no penalty at all (0.94). underfitting
- polynomial collapses the same way: $\theta_1$ and up all almost zero, flat line
- the penalty is meant for the large weights, the ones that make a model sensitive. a strength that flattens every weight is too high
- so $\lambda$ has to be tuned: try several values, keep the one with the lowest error on rows held back from training. not the test rows: those are for one final score. that search, and cross-validation (a more careful form), in the next post (link)
- demo `strength`: same wave data, degree 9 all the time. slider changes $\lambda$: 0, then from 1e-7, ten times larger at each stop, up to 100. 1e-7 = 0.0000001. faint curve = fit with no penalty
- to try: find the stop with the lowest test error, then go to 100
- answer after the demo:

| $\lambda$ | Training error | Test error | Largest weight |
| --- | --- | --- | --- |
| 0 | 0.00 | 0.81 | 778 |
| 0.00001 | 0.02 | 0.09 | 15 |
| 0.001 | 0.06 | 0.05 | 3.2 |
| 0.1 | 0.25 | 0.22 | 0.9 |
| 100 | 0.68 | 0.68 | 0.0 |

(four columns are too wide for the page: drop one column or give the numbers in text)

- test error lowest at $\lambda = 0.001$: 0.05, largest weight 3.2, against 0.81 and 778 with no penalty
- a degree 9 model with the right penalty predicts about as well as the degree 3 model did (0.05 and 0.04)
- at 100: flat curve, both errors 0.68
- training error only rises as $\lambda$ grows: with no penalty it is already as low as this model can make it
- here the demo picks $\lambda$ by its test rows, only to show the effect. a real choice uses held-back rows

### More noise, larger strength
- similar data, 20 training rows from the same wave, degree 15, scaled columns, scikit-learn's `alpha`. 30 random data sets at each noise level. best `alpha` = lowest error on new rows. middle value (median) of the 30:

| Noise (standard deviation) | Best alpha, about |
| --- | --- |
| 0.05 | 0.00002 |
| 0.25 | 0.001 |
| 0.5 | 0.02 |

- noisier rows: more to gain from not following them closely, so the best penalty is larger
- true for this experiment, model and number of rows fixed. single data sets vary around these values

## The gradient step for ridge. Figure `shrink`
- fitted by gradient descent as before (link): each parameter moves against the partial derivative of $J$ (link)
- question worth asking: does the update come from differentiating this cost? yes
- fit part: same derivative as with no penalty
- penalty part: derivative of $\theta_j^2$ is $2\theta_j$, so derivative of $\frac{\lambda}{2}\theta_j^2$ is $\lambda\theta_j$. the $1/2$ is there to cancel that 2
- name the fit part's derivative first, so that lines stay short:

$$
g_j = \frac{1}{n}\sum_{i=1}^{n}\left(h_\theta(x^{(i)}) - y^{(i)}\right)x_j^{(i)}
$$

- for $j = 0$: $x_0^{(i)} = 1$, so $g_0$ is the plain mean of prediction minus truth

$$
\begin{aligned}
\theta_0 &\leftarrow \theta_0 - \alpha\, g_0 \\
\theta_j &\leftarrow \theta_j - \alpha\left[g_j + \lambda\theta_j\right] \\
&= \theta_j(1 - \alpha\lambda) - \alpha\, g_j
\end{aligned}
$$

- second and third lines: for $j = 1$ to $d$. $\alpha$: learning rate. $x_j^{(i)}$: value of feature $j$ in row $i$
- step from line 2 to line 3: multiply out the bracket, collect the two terms with $\theta_j$. $\lambda\theta_j$ is inside the bracket, so it is multiplied by $\alpha$ too
- all parameters updated at once, from the same old values
- $\theta_0$: update unchanged, not in the penalty
- every other weight: one change, factor $(1 - \alpha\lambda)$. each step first multiplies the weight by a number a little below 1, then takes the usual step from the data
- condition: factor between 0 and 1 needs $0 < \alpha\lambda < 1$. above 1 the factor is negative and the weight changes sign. above 2 the shrink part alone makes the weight grow. so a large $\lambda$ needs a small $\alpha$

### Two steps by hand, `shrink`
- $\alpha = 0.1$, $\lambda = 1$, factor 0.9. start at the steep line, $\theta_0 = 0$, $\theta_1 = 1.5$
- step 1: every miss is 0, so $g_0 = g_1 = 0$. plain gradient descent would not move. ridge: $1.5 \times 0.9 = 1.35$. $\theta_0$ stays 0
- step 2: line $1.35x$ predicts 1.35 and 2.16, under both plants, by 0.15 and 0.24
- $g_1 = (-0.15 \times 1.0 - 0.24 \times 1.6)/2 = -0.534/2 = -0.267$. data part $-\alpha g_1 = +0.0267$, about 0.027
- shrink: $1.35 \times 0.9 = 1.215$. slope after step 2: $1.215 + 0.0267 = 1.2417$, about 1.24
- $\theta_0$ in step 2: $g_0 = -0.195$, so $\theta_0 = 0.0195$: intercept starts to rise, with no shrink
- steps continue until shrinking and the pull of the data balance: slope 0.12, intercept 1.79, the $\lambda = 1$ line of the table above
- `shrink`: number line for the slope: 1.5 to 1.35, then to 1.215, then back up to 1.24
- large weight loses more per step than a small one: a tenth of 1.5 is 0.15, a tenth of 0.1 is 0.01. ridge brings large weights down most
- multiplying by 0.9 never gives exactly zero: why ridge weights stop short of zero

## Remember
- overfitting: low training error beside a high test error, often with large weights
- ridge adds $\lambda/2$ times the sum of squared weights to the cost. that sum = squared L2 norm of the weights
- $\lambda$: hyperparameter, `alpha` in scikit-learn (for ridge `alpha` $= n\lambda$). 0: no penalty. very large: only $\theta_0$ left, a flat model. $\theta_0$ is never penalised
- features scaled first
- gradient descent: each weight times $(1 - \alpha\lambda)$, then the usual step. weights shrink towards zero, do not reach it

## Symbols
- $\theta_0$: "theta nought". intercept, not penalised
- $\theta_j$: "theta j". weight of feature $j$, a slope
- $h_\theta(x)$, $\hat{y}$: "h theta of x", "y hat". prediction
- $x^{(i)}$, $y^{(i)}$: "x i", "y i". input and true value of row $i$
- $n$, $d$: number of training rows, number of features
- $J(\theta)$: "J of theta". cost, here with the penalty in it
- $\lambda$: "lambda". regularization strength
- $\alpha$: "alpha". learning rate
- $g_j$: "g j". derivative of the fit part for parameter $j$
- $\lVert \theta_{1:d} \rVert_2$: "L2 norm of theta one to d". length of the weight vector
- in the figures $\lambda$ is written out as "lambda"

## Test yourself
1. line P passes through both of its training rows, slope 2. line Q misses them by 0.3 and $-0.4$, slope 1. constant factors left out: ridge cost of each for $\lambda = 1$ and for $\lambda = 0.05$? which is cheaper each time?
   - $\lambda = 1$: P $0 + 4 = 4$. Q $0.09 + 0.16 + 1 = 1.25$. Q cheaper. $\lambda = 0.05$: P $0.05 \times 4 = 0.2$. Q $0.25 + 0.05 = 0.3$. P cheaper
2. weight $\theta_1 = 2$, $\alpha = 0.1$, $\lambda = 0.5$. the sum in its update, divided by $n$ ($g_1$), is $-0.4$. $\theta_1$ after one ridge step?
   - factor $1 - 0.05 = 0.95$, weight shrinks to 1.9. data part adds 0.04. result 1.94
3. model A: training error 0.02, test error 0.90. model B: 0.60 and 0.62. both ridge models of the same degree on the same data. whose $\lambda$ is too small, whose too large, and the name of each condition?
   - A: overfitting, $\lambda$ too small. B: underfitting, $\lambda$ too large
4. $\lambda = 10^{10}$: the model predicts the mean of $y$ for every row. its R-squared on the training rows?
   - 0. it is the mean line, so its squared misses equal the total sum of squares (link, scoring post)
5. draw from memory: two training rows, a steep line through both, a flatter line. mark what the fit part of the cost measures and what the penalty measures
   - fit part: distances from the rows to the line, straight up or down, squared. penalty: slope of each line, squared
6. ridge fitted with $\lambda = 0.01$ on 200 rows. which `alpha` gives the same model in scikit-learn?
   - $200 \times 0.01 = 2$
