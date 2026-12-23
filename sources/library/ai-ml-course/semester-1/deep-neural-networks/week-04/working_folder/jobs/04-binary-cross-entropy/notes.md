# Facts for "Binary cross-entropy: the loss for one neuron that says yes or no"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the post before: the sigmoid, its slope $\hat{y}(1 - \hat{y})$, logistic regression as one neuron, the five examples with their labels: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- BCE first met, two-row example, its two curves, facts about logs, why not MSE in brief: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- chain rule for a linear neuron, the update rule: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- the loss as a bowl, convex, learning rate: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- gradient of the squared-error cost for linear regression, same form: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/
- superscript $(i)$ for examples: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- mean squared error; exact meaning of convex: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- Bernoulli distribution: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/

Later posts, to be named as coming later:
- the four students worked by hand, stochastic gradient descent, this neuron in code (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- more than two classes, categorical cross-entropy (week 5): /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/

## What problem this solves
- logistic regression neuron (link, post before): weighted sum $z$, then $\hat{y} = \sigma(z)$, a number between 0 and 1, read as the chance of class 1
- random weights: wrong chances
- training needs a loss: one number for how wrong the chances are, which gradient descent can make smaller
- for a yes-or-no neuron: **binary cross-entropy**, BCE

## One loss for each kind of problem

| Problem | Output of the model | Usual loss |
| --- | --- | --- |
| Regression | a number | mean squared error (MSE) |
| Binary classification | the chance of class 1 | binary cross-entropy (BCE) |
| Multi-class classification | a chance for each class | categorical cross-entropy |

- MSE: average of the squared gaps between prediction and true value (link)
- BCE: first met in week 1 with two rows and its curve (link). here: where each part comes from
- categorical: same idea for more than two classes, week 5 (link)

## Two terms, one for each class. Figures `split`, `switch`
- loss of one example $i$:

$$
\begin{aligned}
\ell^{(i)} = -\big[\, & y^{(i)} \log \hat{y}^{(i)} \\
& + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \,\big]
\end{aligned}
$$

- superscript $(i)$: number of the example, not a power (link). subscript kept for a feature, $x_j^{(i)}$
- $y^{(i)}$: true label. 1 = positive class, 0 = negative class. always exactly 0 or 1
- $\hat{y}^{(i)}$: chance the model gives to class 1. strictly between 0 and 1 for a sigmoid output, so both logs exist. a chance, not a class
- $\log$: natural logarithm
- bracket matters: the minus in front applies to both terms
- question: the model gives one number. where is the chance of class 0? two classes, chances add to 1, so $1 - \hat{y}$
- `split`: two bars. chance of passing 0.8, chance of a re-sit 0.2. at 0.95, re-sit 0.05
- true label is a pair in the same way: $y$ for class 1, $1 - y$ for class 0. each multiplies the log of its own class's predicted chance
- question: a model is 80% sure a student passes. which number is $y$, which is $\hat{y}$? $\hat{y} = 0.8$. $y$ = whether the student really passes, 1 or 0, known only from the data
- $y$ is 0 or 1, so one of the two terms is always multiplied by 0
- `switch`: $y = 1$: only $-\log \hat{y}$ left. $y = 0$: only $-\log(1 - \hat{y})$ left
- two losses in one line, the label picks:
  - $y = 1$: $-\log \hat{y}$. large when $\hat{y}$ is far from 1
  - $y = 0$: $-\log(1 - \hat{y})$. large when $\hat{y}$ is far from 0
- Java: an `if` written as arithmetic: `y == 1 ? -log(yHat) : -log(1 - yHat)`. reason for multiplying instead of branching: one formula, can be summed over many examples and differentiated

Five examples from the end of the post before (link), right or wrong by the 0.5 rule:

| Example | $y$ | $\hat{y}$ | Class | Loss |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0.599 | 1, right | $-\log 0.599 = 0.512$ |
| 2 | 0 | 0.401 | 0, right | $-\log 0.599 = 0.512$ |
| 3 | 1 | 0.599 | 1, right | $-\log 0.599 = 0.512$ |
| 4 | 1 | 0.198 | 0, wrong | $-\log 0.198 = 1.619$ |
| 5 | 0 | 0.646 | 1, wrong | $-\log 0.354 = 1.038$ |

- example 2: $y = 0$, so the log is of $1 - 0.401 = 0.599$. example 5: $1 - 0.646 = 0.354$
- wrong ones cost about 3 times (example 4) and 2 times (example 5) a right one
- right ones still cost something: the model was barely sure. loss of exactly 0 only at $\hat{y} = 1$ for a positive, $\hat{y} = 0$ for a negative. a sigmoid gets close to these, never reaches them
- mean over the five = BCE of this small data set = 0.839

## How the log punishes a wrong answer. Figure `ladder`
- log of a number between 0 and 1: negative. $\log 1 = 0$. falls without limit towards 0 (reminder, link week 1)
- so the minus sign: every loss positive or zero, lower = better, as for every loss
- $-\log \hat{y}$ for a positive example: 0 for a perfect answer, grows without limit as $\hat{y}$ nears 0
- `ladder`: bars of the loss for $y = 1$. $\hat{y}$ = 0.9, 0.6, 0.5, 0.1, 0.01 give 0.105 (nearly right), 0.511, 0.693 (coin toss), 2.303, 4.605 (confidently wrong)
- 0.9 down to 0.6: loss up by 0.41. 0.1 down to 0.01: up by 2.30
- each division of $\hat{y}$ by 10 adds the same amount, $\log 10 = 2.303$. no ceiling
- sure of the wrong answer: punished far more than unsure
- the two cases against $\hat{y}$ are mirror images (curves drawn in week 1, link): $-\log \hat{y}$ falls to 0 at $\hat{y} = 1$. $-\log(1 - \hat{y})$ starts at 0 at $\hat{y} = 0$, rises without limit near 1. cross at $\hat{y} = 0.5$, both $\log 2 = 0.693$
- growth is logarithmic, not exponential, though without limit

## Building the formula from two penalties. Figure `build`
- no need to memorise. five steps, one per box of `build`, new part highlighted in each:
1. a penalty for each class: $-\log \hat{y}$ for class 1, $-\log(1 - \hat{y})$ for class 0
2. each penalty only for examples of its own class: times that class's true value, $y$ or $1 - y$
3. both kinds of mistake add to the loss: add the two products
4. both terms carry a minus: taken outside a bracket. one example's loss $\ell^{(i)}$ is complete
5. data set of $N$ examples: average the losses
- the average = the cost $J$, what training makes small:

$$
\begin{aligned}
J(w) = -\frac{1}{N} \sum_{i=1}^{N} \big[\, & y^{(i)} \log \hat{y}^{(i)} \\
& + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \,\big]
\end{aligned}
$$

- function of $w$: every $\hat{y}^{(i)} = \sigma(w^T x^{(i)})$ depends on the weights. labels and inputs fixed by the data. here $x$ starts with a 1 and $w$ with the bias $w_0$
- goal of training:

$$
w^* = \arg\min_{w} J(w)
$$

- **argmin**: the argument that gives the minimum. the $w$ at which $J$ is lowest, not the lowest $J$
- $\min_w J(w)$: a loss, a number such as 0.17. $\arg\min_w J(w)$: a set of weights
- Java: `Collections.min(list)` returns the smallest element. argmin = the index of that element
- star on $w^*$: the best weights

## Why not squared error
- question: squared error served linear regression. why not here?
- it can be computed: chances are continuous values between 0 and 1. the trouble is the sigmoid they come from
- two faults of squared error with a sigmoid output: slope almost 0 when the model is confidently wrong; not one bowl in the weights (next part)
- the slope that matters: loss against $z$. every weight's slope = that number times the weight's input (derived further down)
- squared error of one example $L = \frac{1}{2}(\hat{y} - y)^2$, chain rule:

$$
\frac{\partial L}{\partial z} = (\hat{y} - y) \cdot \hat{y}(1 - \hat{y})
$$

- $\hat{y} - y$: slope of $L$ against $\hat{y}$. $\hat{y}(1 - \hat{y})$: slope of the sigmoid (link, post before)
- BCE: the same slope is $\hat{y} - y$ alone (derived further down)
- positive example, $y = 1$, slope against $z$:

| $\hat{y}$ | Squared error | BCE | BCE stronger by |
| --- | --- | --- | --- |
| 0.01, confidently wrong | $-0.0098$ | $-0.99$ | 101 times |
| 0.1 | $-0.081$ | $-0.9$ | 11 times |
| 0.5 | $-0.125$ | $-0.5$ | 4 times |
| 0.9, nearly right | $-0.009$ | $-0.1$ | 11 times |

- first row = the problem. 1% chance for a true positive, squared error gives almost no slope: sigmoid nearly flat out there, its slope multiplies everything
- weights then hardly move, just when the model most needs correcting. BCE slope is largest there, close to $-1$
- second sign (week 1, link): labels 0 and 1, so $(\hat{y} - y)^2$ never passes 1. a completely wrong answer costs little

## One bowl in the weights. Figure `bowl`
- data: four students, hours studied 1, 2, 3, 4. first two failed, last two passed (next post works them by hand, link)
- `bowl`: cost against the weight on hours, bias held at $-5$. a slice through the cost. two panels, own vertical scales. squared error with the half, averaged over the four
- BCE slice: one bowl, lowest at weight about 2.13, cost 0.174
- squared-error slice: lowest near the same place, 2.07. stays at about 0.25 from the left edge ($-2$) to a weight of about 0. right side climbs, then levels off towards 0.25 again, mostly beyond the right edge of the picture
- start on the flat left part: almost no slope for gradient descent to follow
- gradient descent works well on one bowl: with a small enough learning rate, steps downhill from any start head for the bottom (link)
- **convex** (reminder, links): shaped like one bowl. any low point is the lowest of all, no smaller dips to get stuck in
- flat, then bending down, like the squared-error slice: not convex
- tempting but wrong: the two curves of the loss against $\hat{y}$ add up to a bowl. they are never added for one example, the label switches one off. what has to be a bowl: $J$ as a function of the weights, because gradient descent moves the weights

Deeper: why BCE is convex in the weights. Each case of the loss in terms of $z$, with $\hat{y} = 1/(1 + e^{-z})$:

$$
\begin{aligned}
-\log \hat{y} &= \log(1 + e^{-z}) \\
-\log(1 - \hat{y}) &= \log(1 + e^{z})
\end{aligned}
$$

- first: positive example. $-\log(1/a) = \log a$
- second: negative example. $1 - \hat{y} = e^{-z}/(1 + e^{-z})$. top and bottom divided by $e^{-z}$: $1/(1 + e^{z})$
- slopes against $z$. derivative of $\log(1 + u)$ = derivative of $u$ divided by $1 + u$:

$$
\begin{aligned}
\frac{d}{dz} \log(1 + e^{-z}) &= \frac{-e^{-z}}{1 + e^{-z}} \\
&= -(1 - \hat{y}) = \hat{y} - 1 \\
\frac{d}{dz} \log(1 + e^{z}) &= \frac{e^{z}}{1 + e^{z}} = \hat{y}
\end{aligned}
$$

- last step of the second: top and bottom divided by $e^{z}$
- both are $\hat{y} - y$, with $y = 1$ and $y = 0$: the BCE slope used in the table above
- $\hat{y} - 1$ and $\hat{y}$ differ by a constant, so the second derivative is the same for both: slope of the sigmoid, $\hat{y}(1 - \hat{y})$, positive for every $z$
- second derivative never negative = curves upward everywhere = convex. so both cases are convex in $z$
- $z = w^T x$ is a straight-line function of the weights. convex function of a straight-line function: convex
- sum of convex functions: convex. dividing by $N$ keeps it so. so $J(w)$ is convex in the weights, for any data

Deeper: convex does not promise a lowest point at finite weights
- data that a straight boundary splits perfectly, such as these four students, with the bias free too: cost falls towards 0 as the weights grow, never reaches a bottom
- in the slice the bias is fixed at $-5$, so the slice has a bottom
- next post: the weights growing, and stopping the training early (link)

## Where the formula comes from (deeper, suits an aside)
- source: **maximum likelihood**
- chance the model gives to an example's true label: $\hat{y}$ if $y = 1$, $1 - \hat{y}$ if $y = 0$
- both in one expression, since a power of 0 gives 1: $\hat{y}^{y}(1 - \hat{y})^{1 - y}$. the Bernoulli distribution, a variable with values 0 and 1 (link)
- condition: examples independent of each other. then the chance of all the labels = product over the examples = the **likelihood** of the weights:

$$
\mathcal{L}(w) = \prod_{i=1}^{N} \left(\hat{y}^{(i)}\right)^{y^{(i)}} \left(1 - \hat{y}^{(i)}\right)^{1 - y^{(i)}}
$$

- $\prod$: multiply over all $i$, as $\sum$ adds
- maximum likelihood = the weights that make the observed labels most likely
- product of many small numbers is awkward. log turns it into a sum:

$$
\begin{aligned}
\log \mathcal{L}(w) = \sum_{i=1}^{N} \big[\, & y^{(i)} \log \hat{y}^{(i)} \\
& + (1 - y^{(i)}) \log(1 - \hat{y}^{(i)}) \,\big]
\end{aligned}
$$

- log rises whenever its input rises, so the best weights stay the same
- sign flipped: largest becomes smallest. divided by $N$: an average. result: $J(w)$
- four students, all weights 0: every $\hat{y} = 0.5$, likelihood $0.5^4 = 0.0625$, $J = -\log(0.0625)/4 = 0.693$

## The gradient, and why the update is so simple. Figure `chain`
- same update rule as before (link, week 3):

$$
w \leftarrow w - \eta \, \frac{\partial J}{\partial w}
$$

- $\eta$: learning rate, a positive number. $\partial J / \partial w$: the **gradient**, one slope of the cost for each weight
- slope for one example by the chain rule, as for the linear neuron (link), one link more. $w_j$ reaches the loss through $z = w^T x$, then $\hat{y} = \sigma(z)$. three local slopes multiplied:

$$
\begin{aligned}
\frac{\partial \ell}{\partial \hat{y}} &= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})} \\
\frac{\partial \hat{y}}{\partial z} &= \hat{y}(1 - \hat{y}) \\
\frac{\partial z}{\partial w_j} &= x_j
\end{aligned}
$$

- first one worked. derivative of $\log \hat{y}$ is $1/\hat{y}$. of $\log(1 - \hat{y})$ is $-1/(1 - \hat{y})$. then a common bottom:

$$
\begin{aligned}
\frac{\partial \ell}{\partial \hat{y}} &= -\frac{y}{\hat{y}} + \frac{1 - y}{1 - \hat{y}} \\
&= \frac{-y(1 - \hat{y}) + (1 - y)\hat{y}}{\hat{y}(1 - \hat{y})} \\
&= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}
\end{aligned}
$$

- top: the two $y\hat{y}$ terms cancel, $\hat{y} - y$ left
- second: slope of the sigmoid (link, post before)
- third: $z = w_0 x_0 + w_1 x_1 + \cdots + w_d x_d$, only one term contains $w_j$. bias $w_0$: $x_0 = 1$
- product. $\hat{y}(1 - \hat{y})$ once below, once above, cancels:

$$
\begin{aligned}
\frac{\partial \ell}{\partial w_j} &= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})} \cdot \hat{y}(1 - \hat{y}) \cdot x_j \\
&= (\hat{y} - y)\, x_j
\end{aligned}
$$

- why sigmoid and BCE are paired: the sigmoid's slope, which shrank the squared-error slope in the table, is cancelled exactly by the loss
- left: the error, prediction minus label, times the input
- `chain`: forward pass down in solid arrows, backward pass up in dashed arrows, each with its local slope. numbers: a failed student, $x = [1, 1]$ (the 1 for the bias, 1 hour), $y = 0$, both weights 0. $z = 0$, $\hat{y} = 0.5$, loss 0.693
- its three slopes: $0.5 / 0.25 = 2$, then 0.25, then 1. product $0.5 = (0.5 - 0) \times 1$. both inputs are 1, so both weights get the slope 0.5. first step of the next post (link)
- cost = average over $N$ examples, so its slope = average of their slopes:

$$
\frac{\partial J}{\partial w_j} = \frac{1}{N} \sum_{i=1}^{N} (\hat{y}^{(i)} - y^{(i)})\, x_j^{(i)}
$$

- $x_j^{(i)}$: feature $j$ of example $i$
- same form as the gradient for linear regression, squared error with the half in front (link, three patients). only $\hat{y}$ differs: there $w^T x$, here $\sigma(w^T x)$
- so the training loop of week 3 carries over with one extra line, the sigmoid
- next post: this gradient one example at a time = stochastic gradient descent (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $y$ | "y": the true label, 0 or 1 |
| $\hat{y}$ | "y hat": the predicted chance of class 1 |
| $\log$ | "log": the natural logarithm here |
| $\ell^{(i)}$ | "l of example i": the loss of example $i$ |
| $J(w)$ | "J of w": the cost, the average loss over the $N$ examples |
| $\arg\min_w$ | "arg min over w": the weights at which the cost is lowest |
| $w^*$ | "w star": those best weights |
| $\mathcal{L}(w)$ | "L of w": the likelihood of the weights |
| $\prod$ | "product": multiply over all examples |
| $\eta$ | "eta": the learning rate |
| $\partial J / \partial w$ | "partial J by partial w": the gradient, one slope per weight |
| $x_j^{(i)}$ | "x j of example i": feature $j$ of example $i$ |
| $N$, $d$ | number of examples, number of features |

## To remember
- one example, $y$ the label (0 or 1), $\hat{y}$ the predicted chance of class 1:

$$
\ell = -\left[\, y \log \hat{y} + (1 - y)\log(1 - \hat{y}) \,\right]
$$

- label switches one term off. $y = 1$: $-\log \hat{y}$. $y = 0$: $-\log(1 - \hat{y})$
- 0 only for a perfect answer, no limit for a confident wrong one. the minus makes it positive
- cost $J(w)$ = average over the examples. training looks for $w^* = \arg\min_w J(w)$
- sigmoid with squared error: almost no slope when confidently wrong, not one bowl. BCE: convex in the weights
- comes from maximum likelihood: log of the chance given to the true labels, sign flipped, averaged
- gradient for one example $(\hat{y} - y)\,x_j$ per weight, because the sigmoid's slope cancels. same form as linear regression

## Test yourself
1. $\hat{y} = 0.7$ for two examples, one with $y = 1$, one with $y = 0$. loss of each, BCE of the pair? -> $-\log 0.7 = 0.357$. $-\log 0.3 = 1.204$. mean $(0.357 + 1.204)/2 = 0.780$
2. positive example, $\hat{y} = 0.2$. loss, and slope against $z$, under BCE and under $\frac{1}{2}(\hat{y} - y)^2$. which pushes the weights harder? -> BCE: loss $-\log 0.2 = 1.609$, slope $0.2 - 1 = -0.8$. squared error: loss $0.8^2/2 = 0.32$, slope $-0.8 \times 0.2 \times 0.8 = -0.128$. BCE, about 6 times harder
3. write BCE from memory, building it from two penalties, saying what each step adds -> penalties $-\log \hat{y}$ and $-\log(1 - \hat{y})$. times $y$ and $1 - y$. added. minus outside a bracket. averaged over $N$: $J$
4. in the figure `bowl`, BCE cost is 0.877 at weight 1, 0.181 at 2, 0.365 at 3. among these three weights: $\min J$? $\arg\min J$? -> 0.181, the lowest cost. 2, the weight that gives it
5. four students, after the first step $w = [-0.25, -0.25]$. take the student with 4 hours who passed, $x = [1, 4]$, $y = 1$, $\eta = 0.5$. $z$, $\hat{y}$, gradient, new weights? -> $z = -0.25 - 0.25 \times 4 = -1.25$. $\hat{y} = \sigma(-1.25) = 0.2227$. error $0.2227 - 1 = -0.7773$. then

$$
\begin{aligned}
\text{gradient} &= -0.7773 \times [1, 4] \\
&= [-0.777, -3.109] \\
w &= [-0.25, -0.25] \\
&\quad - 0.5 \times [-0.777, -3.109] \\
&= [0.139, 1.305]
\end{aligned}
$$

6. week 3: gradient of $\frac{1}{2}(y - \hat{y})^2$ for a linear neuron is $-(y - \hat{y})\,x$. show it is the same expression as the BCE gradient. what differs between the two neurons? -> $-(y - \hat{y})\,x = (\hat{y} - y)\,x$. differs: $\hat{y}$ is $w^T x$ with squared error there, $\sigma(w^T x)$ with BCE here. the sigmoid's slope cancels against the loss, so the result looks the same
