# Facts for "The boundary and the cost of logistic regression"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- sigmoid $g$, log odds, "z is the log odds", steepness of the S, coefficients (the post before): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/
- the six candidates, probability first, then a cut: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/
- sign of a weighted sum, boundary as point, line, plane, hyperplane. squared error charges easy right rows, a far row moves the line: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/
- squared-error cost of linear regression, convex: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- squared features, still linear in $\theta$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- walk downhill, several valleys: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- gradient descent, learning rate: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- ridge penalty: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- lasso penalty: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/
- the same boundary for one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- the same cost for one neuron, called binary cross-entropy there: where it comes from (maximum likelihood), proof that it is convex: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/

Name without a link: week 6 (gradient descent for this cost, worked by hand. a penalty on the weights. choosing the threshold).

## What problem this solves
- the model is ready: $h_\theta(x) = g(\theta^T x)$, $g(z) = 1/(1 + e^{-z})$, output read as $P(y = 1 \mid x)$ (link, post before)
- two questions open. where does the answer change from 0 to 1? how are good $\theta$ found: what does training make small?

## Letters
- here: $m$ rows, $n$ features. the regularization posts and the regression posts of weeks 3 and 4 use $n$ for rows and $d$ for features. say it once, in one line, when $m$ first appears
- $x_0 = 1$ always, so $\theta^T x = \theta_0 + \theta_1 x_1 + \dots + \theta_n x_n$
- $\theta$ given as a list: $\theta_0$ first

## The boundary: where theta transpose x is 0. Figure `straight`
- rule: predict 1 when $h_\theta(x) \ge 0.5$, else 0. exactly 0.5 counted as 1 by convention
- $g(0) = 0.5$ and $g$ always rises, so $g(z) \ge 0.5$ exactly when $z \ge 0$
- so: predict 1 when $\theta^T x \ge 0$. no sigmoid needed for the class, only for the probability
- **decision boundary**: the set of $x$ with $\theta^T x = 0$. output there exactly 0.5
- worked: $\theta = (-3, 1, 1)$, $h_\theta(x) = g(-3 + x_1 + x_2)$. predict 1 when $-3 + x_1 + x_2 \ge 0$, so $x_1 + x_2 \ge 3$
- question to the reader first: which class do (1, 1), (1, 2), (2, 2) get?

| point | $z$ | $h$ |
| --- | --- | --- |
| (1, 1) | -1 | 0.269 |
| (1, 2) | 0 | 0.5 |
| (2, 2) | 1 | 0.731 |

- classes: 0, 1 (on the boundary, by the convention), 1
- made-up weights, not fitted to the six candidates
- to draw the line: $x_1 = 0$ gives $x_2 = 3$. $x_2 = 0$ gives $x_1 = 3$. join (0, 3) and (3, 0)
- `straight`: that line, the predict 1 side tinted, the three points with their $h$
- the sigmoid is curved, the boundary straight: along any line $\theta^T x$ = constant, $h$ is the same
- one feature: a point. two: a line. three: a plane. more: a hyperplane. condition: at least one of $\theta_1, \dots, \theta_n$ is not 0. if all are 0: same answer for every row
- multiplying all of $\theta$, $\theta_0$ too, by a positive number: same boundary, steeper S, surer probabilities. (-6, 2, 2) at (2, 2): $z = 2$, $h = 0.881$ in place of 0.731
- single neuron, same boundary: link DNN

### Another threshold
- predict 1 when $h \ge t$, $t$ strictly between 0 and 1. log odds of both sides (the log odds rise with $h$, order kept):

$$
\theta^T x \ge \ln \frac{t}{1 - t}
$$

- a parallel line. $t = 0.5$: $\ln 1 = 0$, the rule above
- $t = 0.7$: $\ln(0.7/0.3) = 0.847$, so $x_1 + x_2 \ge 3.847$. (2, 2) has sum 4, still 1. (1, 2) now 0
- $t = 0.3$: $-0.847$, so $x_1 + x_2 \ge 2.153$
- higher threshold: fewer rows called 1. $\theta$ untouched. choosing $t$: week 6

## Curved boundaries from squared features. Figure `ring`
- add features computed from the old ones: $x_1^2$, $x_2^2$
- $h_\theta(x) = g(\theta_0 + \theta_1 x_1 + \theta_2 x_2 + \theta_3 x_1^2 + \theta_4 x_2^2)$, long: on its own lines
- worked: $\theta = (-1, 0, 0, 1, 1)$: predict 1 when $-1 + x_1^2 + x_2^2 \ge 0$, so $x_1^2 + x_2^2 \ge 1$
- boundary: circle of radius 1 round the origin. outside, and on it: 1. inside: 0

| point | $z$ | $h$ |
| --- | --- | --- |
| (0, 0) | -1 | 0.269 |
| (1, 0) | 0 | 0.5 |
| (1, 1) | 1 | 0.731 |

- features here can be negative: read them as scaled, centred at 0
- `ring`: the circle, the outside tinted, the three points
- further terms, such as $x_1^2 x_2$, $x_1^2 x_2^2$, $x_1^3 x_2$: boundaries of irregular shape
- still a linear model in $\theta$: each $\theta_j$ multiplies a number known from the row. straight in the space of $(x_1, x_2, x_1^2, x_2^2)$, curved when drawn over $(x_1, x_2)$. link week 4

## When it does not suit
- the true boundary is complicated, and nobody knows which terms to add. plain $x_1, x_2$ give only a straight line
- far more features than rows: usually many boundaries split the training rows perfectly, and most of them predict new rows badly
- many or high powers: same danger, overfitting (link)
- then: a penalty on the weights, or another kind of model, such as a decision tree or a neural network

### Is that why ridge and lasso were used, because of many features?
- they are used against overfitting. many features, or high powers of a feature, are common causes of it. links ridge, lasso

## Training: the same six steps, one of them changed
- training set: $m$ rows $(x^{(i)}, y^{(i)})$, each $y^{(i)}$ 0 or 1. $(i)$ is a row number, no power

| Step | Linear | Logistic |
| --- | --- | --- |
| 1. start with some $\theta$ | same | same |
| 2. set $\alpha$, $\lambda$ | same | same |
| 3. predict | $\theta^T x$ | $g(\theta^T x)$ |
| 4. measure the cost | squared error | cross entropy |
| 5. find the slopes | of that cost | of that cost |
| 6. update $\theta$ | same rule | same rule |

- repeat 3 to 6 until the cost stops falling
- $\alpha$: learning rate, size of a step (link gradient descent). $\lambda$: strength of the penalty, if one is used
- step 3 has the sigmoid (post before). the new choice is step 4: rest of this post. steps 5 and 6 with numbers: week 6

## Why not squared error? Figure `shapes`
- worked for linear regression because the cost is **convex**: one bowl, the straight segment between any two points of the graph lies on or above it. no false valleys (link)
- there $h$ is $\theta^T x$. now $h$ is a sigmoid of it, and the bowl is lost
- one row: $x = 1$, $y = 1$, one parameter $\theta$, no constant. $h = g(\theta)$. $J(\theta) = \frac{1}{2}(g(\theta) - 1)^2$

| $\theta$ | $h$ | $J$ |
| --- | --- | --- |
| -6 | 0.0025 | 0.498 |
| -3 | 0.0474 | 0.454 |
| 0 | 0.5 | 0.125 |

- **not convex**: $-3$ is halfway between $-6$ and $0$. average of the ends: $(0.498 + 0.125)/2 = 0.311$. the curve there is at 0.454, above the segment. a bowl never allows that
- **flat where it should be steep**: at $\theta = -6$ the true class is 1 and the model says 0.0025. slope there only $-0.0025$. a gradient descent step is $\alpha$ times the slope, so $\theta$ hardly moves
- cross entropy for the same row: slope $-0.998$ there, about 400 times as large
- reason for the flatness: slope of the squared error holds the slope of the sigmoid, $h(1 - h)$, as a factor: $(h - 1)\,h(1 - h) = -0.9975 \times 0.0025 \times 0.9975 = -0.0025$. link DNN for the working
- `shapes`: both costs over $\theta$ from $-8$ to 8. top: squared error, dashed segment from $-6$ to 0, curve above it. bottom: cross entropy, no flat part on the wrong side. the two upright scales differ (0 to 0.5, 0 to 8): compare the written slopes, not the drawn steepness
- cross entropy is flat only where the model is right, large $\theta$
- also a ceiling: squared error of one row (before the half) never passes 1, however sure the wrong answer

### Two ways down (deeper)
- one row has no false valley. two rows can
- rows $x = 10, y = 1$ and $x = 1, y = 0$. one $\theta$, no constant. half the mean squared error
- lowest cost 0.079 at $\theta = 0.195$. a hump at $\theta = -0.467$, height 0.283. left of the hump the cost sinks to 0.25 as $\theta$ goes to minus infinity
- start at $-2$: descent with small steps walks left, away from the best value, for ever
- cross entropy on the same two rows: one bowl, lowest at $\theta = 0.281$. the same start reaches it, with small enough steps

## The cost of one row. Figure `penalty`
- what is wanted: sure and right: about 0. sure and wrong: very large

$$
\text{cost} = \begin{cases}
-\ln h & \text{if } y = 1 \\
-\ln(1 - h) & \text{if } y = 0
\end{cases}
$$

- $h$ short for $h_\theta(x)$ of that row. natural logarithm, often written log
- each case: minus the log of the probability given to the class that really happened
- why the log: $\ln 1 = 0$, no charge for full trust in the right class. as the probability goes to 0 the log falls without limit
- why the minus: the log of a number between 0 and 1 is negative ($\ln 0.3 = -1.204$, $\ln 0.1 = -2.303$). a cost must grow when the answer gets worse
- question to the reader first: $y = 1$, $h$ falls from 0.9 to 0.1. how much more does the row cost? about 22 times: 0.105 to 2.303

| $h$ | cost, $y = 1$ | cost, $y = 0$ |
| --- | --- | --- |
| 0.99 | 0.010 | 4.605 |
| 0.9 | 0.105 | 2.303 |
| 0.7 | 0.357 | 1.204 |
| 0.5 | 0.693 | 0.693 |
| 0.3 | 1.204 | 0.357 |
| 0.1 | 2.303 | 0.105 |
| 0.01 | 4.605 | 0.010 |

- second column read upside down = third: same rule for the other class, $1 - h$ in place of $h$
- $h$ near 0 with $y = 1$: no limit. a row right and unsure still costs: 0.357 at 0.7
- `penalty`: both curves over $h$. solid $y = 1$, dashed $y = 0$. they cross at 0.5, both 0.693 $= \ln 2$
- a far row on its own right side: $h$ near 1, cost near 0, slope near 0. so it hardly pulls the boundary, unlike with a least squares line (link, a line as a classifier). a far row with the wrong label costs a lot and does pull

## One formula: cross entropy
- $y$ is 0 or 1, so it can switch the two cases:

$$
-\big[\, y \ln h + (1 - y) \ln(1 - h) \,\big]
$$

- $y = 1$: $1 - y = 0$, second term gone, $-\ln h$ left. $y = 0$: first term gone, $-\ln(1 - h)$ left
- the average over $m$ rows, **cross entropy**, also **log loss**, **binary cross-entropy**:

$$
\begin{aligned}
J(\theta) = -\frac{1}{m} \sum_{i=1}^{m} \big[\, & y^{(i)} \ln h^{(i)} \\
& + (1 - y^{(i)}) \ln(1 - h^{(i)}) \,\big]
\end{aligned}
$$

- $h^{(i)} = h_\theta(x^{(i)})$: output for row $i$. the minus and the $1/m$ apply to both terms
- a function of $\theta$: the rows are fixed, $h^{(i)}$ changes with $\theta$
- convex in $\theta$, for any rows: no false valleys. proof, and origin in maximum likelihood (the $\theta$ that makes the seen labels most probable): link DNN
- convex does not promise a lowest point at finite $\theta$: when a boundary splits the classes perfectly the cost keeps falling towards 0 as the weights grow. week 6
- mean or total: this course divides by $m$. some questions ask for the total loss, without $1/m$. read which one is asked. same best $\theta$ either way
- training: $\theta$ that makes $J(\theta)$ smallest, by gradient descent. afterwards a new row: $h = g(\theta^T x)$, then the cut

### On the six candidates. Figure `sixrows`
- six candidates, job offered or not (link). probabilities given there, not computed from some $\theta$ here

| Row, $y$ | $h$ | cost |
| --- | --- | --- |
| 1, $y = 1$ | 0.80 | $-\ln 0.80 = 0.223$ |
| 2, $y = 0$ | 0.40 | $-\ln 0.60 = 0.511$ |
| 3, $y = 1$ | 0.75 | $-\ln 0.75 = 0.288$ |
| 4, $y = 1$ | 0.95 | $-\ln 0.95 = 0.051$ |
| 5, $y = 0$ | 0.35 | $-\ln 0.65 = 0.431$ |
| 6, $y = 0$ | 0.40 | $-\ln 0.60 = 0.511$ |

- for $y = 0$ the log is of $1 - h$: the usual slip is to take $\ln 0.40$
- sum 2.015. $J = 2.015/6 = 0.336$
- `sixrows`: bars. triangle: $y = 1$, job. square: $y = 0$, no job. rows 2 and 6 cost most. dashed: the mean
- all six are right at the 0.5 cut, yet $J$ is not 0: cross entropy measures how sure as well as which side
- yardstick: 0.5 for every row gives $J = \ln 2 = 0.693$ on any two-class data. 0.336 is better than that
- one sure mistake: row 5 with $h = 0.99$ in place of 0.35: cost 4.605, $J$ rises from 0.336 to 1.031

## Worked questions
### A NOT gate: what is the loss now?
- NOT: input 0 gives 1, input 1 gives 0. model $h = g(w_0 + w_1 x)$, now $w_0 = 0$, $w_1 = 1$. $w$ here is $\theta$ by another letter
- $x = 0$, $y = 1$: $z = 0$, $h = 0.5$, cost $-\ln 0.5 = 0.693$
- $x = 1$, $y = 0$: $z = 1$, $h = 0.731$, cost $-\ln(1 - 0.731) = -\ln 0.269 = 1.313$
- total loss $0.693 + 1.313 = 2.006$. mean 1.003
- above the 0.693 yardstick: worse than saying 0.5 twice. $w_1$ has the wrong sign: more input should mean less chance of 1. one step of training: week 6

### An AND gate: which values of the constant work?
- $h = g(w_0 + 7.5x + 7.5y)$. $x$ and $y$ are both inputs here. label 1 only for (1, 1). class 1 when $h \ge 0.5$, so when the sum is $\ge 0$

| input | sum | needed |
| --- | --- | --- |
| (0, 0) | $w_0$ | below 0 |
| (0, 1), (1, 0) | $w_0 + 7.5$ | below 0 |
| (1, 1) | $w_0 + 15$ | 0 or more |

- so $w_0 < 0$, $w_0 < -7.5$, $w_0 \ge -15$. first follows from the second
- answer: $-15 \le w_0 < -7.5$
- ends: at $-15$, (1, 1) gives exactly 0.5, counted as 1. at $-7.5$, (0, 1) gives exactly 0.5, wrongly 1
- check $w_0 = -10$: $g(-10) \approx 0$, $g(-2.5) = 0.076$, $g(5) = 0.993$

### Training reports a cost of 0. What must be true?
- setting: logistic regression, parameters $\theta_0, \theta_1$, $J(\theta_0, \theta_1) = 0$. true or false, with reason:
- a) new rows will be predicted without error. false: $J$ looks at the training rows only. a perfect fit there is often overfitting
- b) $h_\theta(x^{(i)}) = y^{(i)}$ for every training row. true: every row's cost is 0 or more, so a mean of 0 needs each to be 0, and a row costs 0 only when $h = y$
- c) $\theta_0$ and $\theta_1$ must both be 0. false: then every $h = 0.5$ and $J = 0.693$
- d) $J$ cannot be 0. expected answer: false, since the question says it was reached. the care needed: with finite $\theta$, $h$ is never exactly 0 or 1, so strictly $J$ is always above 0. it comes as close to 0 as one likes when a boundary splits the classes perfectly, and a computer may then print 0 by rounding. write the answer and this reason

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $h_\theta(x)$, $h$ | "h theta of x": the output, $g(\theta^T x)$, read as the probability of class 1 |
| $\theta^T x$, $z$ | "theta transpose x", "z": the weighted sum. 0 on the boundary |
| $t$ | "t": the threshold on $h$, 0.5 unless said |
| $m$, $n$ | number of rows, number of features |
| $x^{(i)}$, $y^{(i)}$ | "x i", "y i": features and label of row $i$ |
| $h^{(i)}$ | "h i": the output for row $i$ |
| $J(\theta)$ | "J of theta": the cost, here the mean cross entropy |
| $\ln$ | "natural log": undoes $e$ to a power |
| $\alpha$, $\lambda$ | "alpha": learning rate. "lambda": strength of a penalty |

## To remember
- predict 1 when $\theta^T x \ge 0$. boundary $\theta^T x = 0$: straight in the features given. squared features bend it. another threshold: a parallel boundary, $\theta^T x = \ln\frac{t}{1-t}$
- squared error on a sigmoid: not convex, flat when surely wrong
- one row: $-\ln h$ when $y = 1$, $-\ln(1 - h)$ when $y = 0$
- cross entropy: the mean of these, convex in $\theta$. 0.693 = saying 0.5 for every row
- next: the slopes of this cost and gradient descent by hand

## Test yourself
1. $\theta = (-4, 1, 2)$. boundary? class and $h$ of (1, 1) and (2, 2)? -> $x_1 + 2x_2 = 4$. (1, 1): $z = -1$, 0.269, class 0. (2, 2): $z = 2$, 0.881, class 1
2. same model, threshold 0.9: new boundary? class of (2, 2)? -> $\ln 9 = 2.197$, so $x_1 + 2x_2 = 6.197$. (2, 2) gives 6: class 0
3. write $\theta$ for a circle of radius 2 round the origin, predict 1 outside, features $1, x_1, x_2, x_1^2, x_2^2$ -> $(-4, 0, 0, 1, 1)$, or any positive multiple
4. three rows: $y = 1, h = 0.9$. $y = 0, h = 0.2$. $y = 1, h = 0.3$. costs, total, $J$? which row is wrong at 0.5? -> 0.105, $-\ln 0.8 = 0.223$, 1.204. total 1.532, $J = 0.511$. the third
5. why not squared error with a sigmoid? two reasons -> not convex: false valleys possible. almost no slope when surely wrong
6. salary, or loan repaid: which cost for each? -> squared error. cross entropy
7. draw from memory both cost curves over $h$. mark where they cross -> $-\ln h$ falls to 0 at $h = 1$. $-\ln(1 - h)$ rises from 0 at $h = 0$. cross at $h = 0.5$, height 0.693
