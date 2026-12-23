# Facts for "The sigmoid, the odds and the log odds"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- probability first, then a decision at a cut, posterior: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/
- two bell curves of equal spread give an S-shaped posterior with $\theta_0 = -14$, $\theta_1 = 2$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/04-generative-and-discriminative-models/
- hypothesis $h_\theta(x) = \theta^T x$, the added $x_0 = 1$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- the sigmoid met before, as a basis function: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- logistic regression named as a classifier: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- the same function inside one neuron, with its slope worked out: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- the bar in $P(y = 1 \mid x)$, conditional probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- a line cut at 0.5, its outputs above 1 and below 0: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/

Name without a link: the next post (the boundary and the cost of logistic regression), week 6 (coefficients with numbers, a penalty on the weights).

## What problem this solves
- weighted sum $\theta^T x = \theta_0 + \theta_1 x_1 + \dots + \theta_n x_n$: any number, from minus infinity to plus infinity
- wanted: a probability, between 0 and 1
- a line cut at 0.5 (link, post before): gave 1.17 and $-0.17$, no probabilities
- two questions: how to turn the sum into a probability. what the sum then means

## Any number in, a number between 0 and 1 out. Figure `squash`
- keep the weighted sum, call it $z = \theta^T x$. add one step after it
- **sigmoid function**, also **logistic function**:

$$
g(z) = \frac{1}{1 + e^{-z}} = \frac{e^z}{1 + e^z}
$$

- $e \approx 2.718$. second form: top and bottom of the first times $e^z$, since $e^{-z} e^z = 1$
- **logistic regression**: $h_\theta(x) = g(\theta^T x) = \dfrac{1}{1 + e^{-\theta^T x}}$
- a classifier, in spite of the name (link). "regression": the weighted sum of linear regression is still inside. "logistic": the function around it
- `squash`: dashed the sum $z$ itself, leaves the tinted band 0 to 1 on both sides. accent the sigmoid of the same $z$, stays in the band. at $z = 2$: 2 against 0.881

### The values. Figure `sigmoid`

| $z$ | $e^{-z}$ | $g(z)$ |
| --- | --- | --- |
| -4 | 54.598 | 0.018 |
| -2 | 7.389 | 0.119 |
| -1 | 2.718 | 0.269 |
| 0 | 1 | 0.5 |
| 1 | 0.368 | 0.731 |
| 2 | 0.135 | 0.881 |
| 4 | 0.018 | 0.982 |

- one by hand: $z = 1$: $e^{-1} = 0.368$. $1/1.368 = 0.731$
- large positive $z$: $e^{-z}$ near 0, $g$ near 1. large negative $z$: $e^{-z}$ huge, $g$ near 0
- never exactly 0 or 1 for a finite $z$, because $e^{-z}$ is always above 0 and finite
- always rises: larger $z$, larger $g(z)$. order of the rows is kept
- mirror rule: $g(-z) = 1 - g(z)$. check: $0.119 = 1 - 0.881$. reason: $1 - \frac{1}{1+e^{-z}} = \frac{e^{-z}}{1+e^{-z}} = \frac{1}{e^z + 1}$
- equal steps in $z$ are not equal steps in $g$: $z$ from 0 to 1 adds 0.231. from 3 to 4 adds 0.029 (0.953 to 0.982)
- the function and its slope inside a neuron: link, DNN

## Reading it as a probability
- $h_\theta(x) = P(y = 1 \mid x; \theta)$: probability of class 1, given the features $x$, with parameters $\theta$. the semicolon: $\theta$ is a fixed setting of the model
- two classes only: $P(y = 0 \mid x; \theta) = 1 - h_\theta(x)$
- 0.7 = of many candidates like this one, about 70 in 100 are class 1. condition: the model is right
- between 0 and 1 is not enough to be a true probability: a badly trained model also gives numbers between 0 and 1. training: next post
- worked, one feature CGPA $x$, target job offered, $\theta_0 = -14$, $\theta_1 = 2$ (the numbers of the two bell curves, link): $z = -14 + 2x$

| CGPA | $z$ | $h$ | odds |
| --- | --- | --- | --- |
| 6 | -2 | 0.119 | 0.135 |
| 7 | 0 | 0.5 | 1 |
| 8 | 2 | 0.881 | 7.389 |
| 9 | 4 | 0.982 | 54.598 |

- show the first three columns here. odds column later, under the coefficient

### Is all this done to bring the range down to 0 to 1?
- the sigmoid alone does that. odds and log odds are for something else: what the weighted sum means

## Odds
- **odds** = probability of the event over probability of no event

$$
\text{odds} = \frac{p}{1 - p}
$$

- defined for $p$ below 1
- $p = 0.8$: $0.8/0.2 = 4$, said "4 to 1": 4 offers for each refusal, among such candidates
- back again: $p = \text{odds}/(1 + \text{odds})$. $4/5 = 0.8$
- 1 = both equally likely. above 1: event more likely. below 1: less likely. from 0 up, no upper end
- lopsided round 1: all of "less likely" sits between 0 and 1, all of "more likely" from 1 to infinity. 0.8 gives 4, 0.2 gives 0.25

## Log odds. Figure `scales`
- **log odds**, also **logit** = natural logarithm of the odds, $\ln \frac{p}{1-p}$
- $\ln$ undoes $e$ to a power: $\ln(e^a) = a$. $\ln 1 = 0$
- defined for $p$ strictly between 0 and 1

| $p$ | odds | log odds |
| --- | --- | --- |
| 0.1 | 0.111 | -2.197 |
| 0.2 | 0.25 | -1.386 |
| 0.5 | 1 | 0 |
| 0.7 | 2.333 | 0.847 |
| 0.8 | 4 | 1.386 |
| 0.9 | 9 | 2.197 |
| 0.99 | 99 | 4.595 |

- runs over all numbers, minus infinity to plus infinity, the same range as $\theta^T x$
- even round 0: 0.2 and 0.8 are $-1.386$ and $1.386$. reason: odds of no event are $1/\text{odds}$, and $\ln(1/a) = -\ln a$
- `scales`: three number lines, the same five chances joined. end ticks: the scale stops there. accent: 0.2 and 0.8, uneven round 1 on the odds line, even round 0 on the log odds line
- name: $p/(1-p)$ is the odds. some books and slides call it "odds ratio". an **odds ratio** properly compares two odds, one divided by the other

## The log odds are the weighted sum
- question to the reader first: put $p = g(z)$ into the odds. what is left?
- $p = \dfrac{1}{1+e^{-z}}$ and $1 - p = \dfrac{e^{-z}}{1+e^{-z}}$

$$
\begin{aligned}
\frac{p}{1-p} &= \frac{1/(1+e^{-z})}{e^{-z}/(1+e^{-z})} \\
&= \frac{1}{e^{-z}} = e^z
\end{aligned}
$$

- $1 + e^{-z}$ is in both, cancels
- log of both sides:

$$
\begin{aligned}
\ln \frac{p}{1-p} &= z \\
&= \theta_0 + \theta_1 x_1 + \dots + \theta_n x_n
\end{aligned}
$$

- check with $z = 2$: $p = 0.881$, $0.881/0.119 = 7.39 = e^2$, $\ln 7.39 = 2$ (from unrounded $p$: 7.389)
- meaning: $\theta^T x$ is the log odds of class 1. logistic regression is linear in the log odds. not linear in $p$: $p$ follows the S
- so sigmoid: log odds to probability. logit: probability to log odds. each undoes the other
- an assumption of the model: that the true log odds are a weighted sum of the features. it need not hold for real data

### Why was the log taken?
- to undo the exponential: $\ln(e^z) = z$
- allowed: both sides are positive, and the same thing is done to both
- the log always rises, so the order of the values is kept. it does change the spacing
- natural log fits base $e$. another base gives the same thing times a constant

## What a coefficient says
- $x_j$ one unit larger, all other features unchanged: log odds go up by $\theta_j$, odds are multiplied by $e^{\theta_j}$

$$
\frac{\text{odds after}}{\text{odds before}} = \frac{e^{z + \theta_j}}{e^{z}} = e^{\theta_j}
$$

- this is an odds ratio
- condition: the other features can stay unchanged. with both $x$ and $x^2$ as features, one cannot move alone
- $\theta_j > 0$: factor above 1, odds rise. $\theta_j = 0$: factor 1, no effect. $\theta_j < 0$: factor below 1, odds fall
- $\theta_0$: log odds when all features are 0
- check in the CGPA table, $\theta_1 = 2$, factor $e^2 = 7.389$: 7 to 8: odds 1 to 7.389. 8 to 9: 7.389 to 54.598. same factor each time
- probability does not rise by a fixed amount: 0.5 to 0.881 is 0.381. 0.881 to 0.982 is 0.101
- more numbers, with two features: week 6

### Worked question: how do the coefficients relate to the log odds of the target? Answer in five lines
1. $p = P(y = 1 \mid x) = 1/(1 + e^{-z})$ with $z = \theta^T x$
2. $1 - p = e^{-z}/(1 + e^{-z})$, so the odds are $p/(1-p) = e^z$
3. $\ln \frac{p}{1-p} = z = \theta_0 + \theta_1 x_1 + \dots + \theta_n x_n$
4. so $\theta_j$ = change in the log odds for one unit more of $x_j$, others unchanged
5. so the odds are multiplied by $e^{\theta_j}$

## The weight sets the steepness. Figure `weights`
- one feature, no constant: $g(wx) = 1/(1 + e^{-wx})$, $w$ = the weight
- worked question: sketch $w = 1, 10, 100$, and say what large weights do to the model. ask before the figure

| $x$ | $w = 1$ | $w = 10$ | $w = 100$ |
| --- | --- | --- | --- |
| 0.1 | 0.525 | 0.731 | 1.000 |
| 0.5 | 0.622 | 0.993 | 1.000 |

- not exactly 1: at $x = 0.1$, $w = 100$: $g(10) = 0.99995$
- all three pass 0.5 at $x = 0$: $w \times 0 = 0$
- `weights`: $w = 1$ almost a gentle straight line here, $w = 10$ an S, $w = 100$ nearly a step. rings at $x = 0.1$
- slope at the middle is $w/4$: 0.25, 2.5, 25
- larger weight: surer, sooner. a row only 0.1 from the boundary gets 0.525 or almost 1
- the classes at the 0.5 cut are the same for all three (any $w > 0$): only the sureness changes
- $w < 0$: falls instead of rising. $w = 0$: flat at 0.5
- "large" depends on the units of the feature: CGPA out of 10 or out of 100 changes the weight tenfold, same model
- why large weights go with overfitting, short: the model is almost certain even for rows right beside the boundary, where the classes mix. it follows the training rows too closely, and is surely wrong on some new ones. a penalty on the weights keeps them small: week 6

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $z$ | "z": the weighted sum $\theta^T x$, the log odds of class 1 |
| $g(z)$ | "g of z": the sigmoid of $z$ |
| $h_\theta(x)$ | "h theta of x": the output of the model, here $g(\theta^T x)$ |
| $P(y = 1 \mid x; \theta)$ | "the probability that y is 1, given x, with parameters theta" |
| $p$ | "p": short for that probability |
| $\ln$ | "natural log": undoes $e$ to a power |
| $e^{\theta_j}$ | "e to the theta j": what the odds are multiplied by for one unit more of $x_j$ |

## To remember
- logistic regression: weighted sum, then the sigmoid. output strictly between 0 and 1, read as $P(y = 1 \mid x)$
- odds $= p/(1-p)$. log odds $= \ln$ of that
- log odds $= \theta^T x$: linear in the log odds, not in the probability
- one unit more of $x_j$, others unchanged: log odds plus $\theta_j$, odds times $e^{\theta_j}$
- larger weights: steeper S, surer model
- next: where the answer changes from 0 to 1, and what training makes small

## Test yourself
1. $p = 0.75$: odds and log odds? -> 3, and $\ln 3 = 1.099$
2. log odds 0: $p$? and $z = 0.3$: $p$? -> 0.5. $1/(1 + 0.741) = 0.574$
3. $z = -14 + 2x$, CGPA 6.5: $z$, $h$, odds? then CGPA 7.5: by what factor did the odds change? -> $-1$, 0.269, 0.368. at 7.5: $z = 1$, 0.731, odds 2.718. factor $2.718/0.368 = 7.39 = e^2$
4. "a coefficient of 0.7 means one unit more raises the probability by 0.7." what is wrong? -> it raises the log odds by 0.7, other features unchanged. odds times $e^{0.7} = 2.014$, about double. the change in probability depends on where the row starts. from $p = 0.5$: odds 1 to 2.014, $p = 0.668$
5. a model gives $h = 0.881$ for a row. what does it give for a row whose $z$ has the opposite sign? -> $1 - 0.881 = 0.119$
6. linear regression or logistic regression: next month's salary, and whether a loan is repaid? what does $\theta^T x$ mean in each? -> salary: linear, $\theta^T x$ is the predicted salary. loan: logistic, $\theta^T x$ is the log odds of repayment
7. draw from memory $g(wx)$ for $w = 1$, 10, 100 on one pair of axes. mark the point all three share -> gentle, S, nearly a step. shared point: $x = 0$, height 0.5
