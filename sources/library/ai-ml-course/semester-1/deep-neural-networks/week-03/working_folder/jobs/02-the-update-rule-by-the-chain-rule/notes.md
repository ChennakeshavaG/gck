# Facts for "Gradient descent for one neuron, derived with the chain rule"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the post before: linear neuron, identity activation, one-feature short form $x_i$, the error of a point drawn as a vertical gap: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- perceptron rule; bias as one more weight; the same gradient in two lines for a linear neuron; the same example with no half in the loss; why the perceptron rule is not the slope of the squared error: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- activation function: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- a line tilted by its weight, lifted by its bias, with sliders: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/
- chain rule and partial derivative refreshed, backpropagation, learning rate written $\alpha$, error written $\hat{y} - y$: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- cost function, average over rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- gradient descent as a walk downhill, contour map of the cost, $\alpha$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- same result with sums over all rows and the letter $\theta$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- same again, derived in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/

Later posts, to be named as coming later:
- all examples and all weights at once, in matrix form: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- loss as a bowl, how to choose the learning rate, this example's step in full: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- perceptron rule against gradient descent, then one neuron trained in TensorFlow: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- the same chain through hidden layers (week 6): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- worked by hand on a larger network (week 7): /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/

## What problem this solves
- neuron for regression (link): $\hat{y} = wx + b$. input times weight, plus bias. sum given out unchanged, no activation bending it (link)
- wanted: the $w$ and $b$ that bring predictions close to the targets
- gradient descent: change $w$ and $b$ a little at a time, in the direction that lowers the error
- size and direction of each change: from a derivative of the loss. found here one small step at a time
- same steps through more layers: how deep networks are trained

## The rule to be explained
- the perceptron's rule (link), for one example $i$ and one feature:

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}} + \eta \, e_i \, x_i \\
b_{\text{new}} &= b_{\text{old}} + \eta \, e_i
\end{aligned}
$$

- $e_i = y_i - \hat{y}_i$: error on example $i$, target minus prediction
- $x_i$: input of example $i$. one feature only here, so $i$ counts examples. the perceptron post used $x_i$ for input number $i$: different meaning. many features: $x_j^{(i)}$, feature $j$ of example $i$ (link, post before)
- $\eta$ (eta): **learning rate**, small positive number chosen before training
- no $x$ in the bias line: bias = weight on an input that is always 1 (link)
- positive input: prediction too low, weight goes up. too high, weight goes down
- that rule was given without deriving it from a loss
- here: start from a loss, find the change that lowers it fastest, arrive at a formula of the same shape
- condition that makes it possible: linear neuron, output $wx + b$, no step after it, so a derivative exists
- week 2 (link) reached this gradient in two lines, loss without a half. here every link of the chain by itself, half included

## Three quantities, computed in order

$$
\begin{aligned}
\hat{y}_i &= w x_i + b \\
e_i &= y_i - \hat{y}_i \\
L_i &= \tfrac{1}{2} e_i^2
\end{aligned}
$$

- $\hat{y}_i$ prediction. $y_i$ target, from the data. $e_i$ error. $L_i$ = **loss** for one example: one number for how wrong the neuron was on it
- loss depends on the weight only through the error: a function of $e_i$ alone
- why squared, 1: errors $-2$ and $+2$ equally bad, both square to 4. opposite signs cannot cancel when added
- why squared, 2: loss against the weight is a smooth bowl, one lowest point, a slope everywhere (condition: input not 0; with $x_i = 0$ the weight has no effect and the loss is flat). bowl drawn in a later post (link)
- why the half: cancels the 2 brought down by the square, in step 1. convenience only, the lowest point stays where it was
- over $N$ examples, average = cost (link):

$$
J = \frac{1}{2N} \sum_{i=1}^{N} e_i^2
$$

- matrix form of it: later post (link)
- all below: one example. index $i$ could be dropped; kept as a reminder that each quantity belongs to one row

## Why the derivative needs a chain. Figure `chain`
- needed: $\partial L_i / \partial w$ = how fast the loss changes when the weight changes, all else held still (partial derivative)
- question to the reader first: why not differentiate $L_i$ by $w$ directly?
- answer: no $w$ written in $L_i = \frac{1}{2} e_i^2$. holds only $e_i$
  - $e_i$ holds $y_i$ and $\hat{y}_i$, still no $w$
  - only $\hat{y}_i = w x_i + b$ holds $w$
- so slope passed back link by link: loss to error, error to prediction, prediction to weight
- `chain`: four boxes top to bottom: w, ŷ = wx + b, e = y − ŷ, L = ½e². solid arrows down = forward. dashed arrows up = backward, each with the slope it multiplies by: × e, × (−1), × x. only the prediction box holds w
- **chain rule** (link): slope through a chain = product of the slopes of its links. condition: every link has a slope
- **local derivative**: slope of one link. output of one box against its own input, rest of the chain ignored
- three for the weight:

$$
\frac{\partial L_i}{\partial w} = \frac{\partial L_i}{\partial e_i} \cdot \frac{\partial e_i}{\partial \hat{y}_i} \cdot \frac{\partial \hat{y}_i}{\partial w}
$$

- memory aid: $\partial e_i$ and $\partial \hat{y}_i$ appear above and below, seem to cancel, leave $\partial L_i / \partial w$. not ordinary fractions, so not a proof. good check that the chain is joined correctly
- for a programmer: loss is a call around a call around a call. one factor per call, outermost first:

```java
loss(error(predict(w, x, b), y))
```

- this = the backward pass (link, week 1) of the smallest possible network. hidden layers: more links per layer (week 6, by hand in week 7, links)

## Step 1: the loss against the error
- derivative of $e^2$ is $2e$:

$$
\begin{aligned}
\frac{\partial L_i}{\partial e_i} &= \frac{\partial}{\partial e_i} \left( \tfrac{1}{2} e_i^2 \right) \\
&= \tfrac{1}{2} \cdot 2 e_i = e_i
\end{aligned}
$$

- 2 and half cancel: why the half is there
- result = the error itself. large error, steep loss

## Step 2: the error against the prediction. Figure `minus-one`
- question to the reader first: prediction goes up by 1, target fixed. what happens to the error?
- first move: replace $e_i$ by its definition $y_i - \hat{y}_i$. then differentiate each term by $\hat{y}_i$:

$$
\begin{aligned}
\frac{\partial e_i}{\partial \hat{y}_i} &= \frac{\partial (y_i - \hat{y}_i)}{\partial \hat{y}_i} \\
&= 0 - 1 = -1
\end{aligned}
$$

- why 0 for $y_i$: a number from the data, does not move when the prediction moves. partial derivative holds every other variable fixed, so $y_i$ is a constant here
- why $-1$: derivative of $-\hat{y}_i$ by $\hat{y}_i$
- plain meaning: prediction up by 1, error down by 1
- `minus-one`: error against prediction, target fixed at 5. straight line e = 5 − ŷ. from (0, 5) to (5, 0). dot at (2, 3), small step +1 across, −1 down. error zero where prediction = target

## Step 3: the prediction against the weight and the bias
- by $w$: $w x_i$ gives $x_i$, bias is a constant here, gives 0
- by $b$: $w x_i$ gives 0, $b$ gives 1

$$
\frac{\partial \hat{y}_i}{\partial w} = x_i, \qquad \frac{\partial \hat{y}_i}{\partial b} = 1
$$

- weight changed: prediction moves by that change times the input. bias changed: prediction moves by exactly that change, its input being 1

## The product
- bias: same chain, only the last link differs

$$
\begin{aligned}
\frac{\partial L_i}{\partial w} &= e_i \cdot (-1) \cdot x_i \\
&= -(y_i - \hat{y}_i) \, x_i \\[6pt]
\frac{\partial L_i}{\partial b} &= e_i \cdot (-1) \cdot 1 \\
&= -(y_i - \hat{y}_i)
\end{aligned}
$$

- the two slopes together = the **gradient** of the loss for one example
- minus sign in both: from step 2
- reading the sign, prediction too low: $e_i > 0$. slope for $b$ negative: raising $b$ lowers the loss. slope for $w$ negative too when $x_i > 0$: raising $w$ lowers it. when $x_i < 0$ the slope for $w$ is positive, $w$ must go down

## Worked example. Figure `pass`
- $x = 2$, $y = 5$, start $w = 1$, $b = 0$
- forward: $\hat{y} = 1 \times 2 + 0 = 2$. $e = 5 - 2 = 3$. $L = \frac{1}{2} \times 3^2 = 4.5$
- backward, multiplying on the way:
  - slope of $L$ with respect to itself: 1
  - times $e = 3$: 3 at the error
  - times $-1$: $-3$ at the prediction
  - times $x = 2$: $\partial L / \partial w = -6$
  - times 1: $\partial L / \partial b = -3$
- `pass`: panel 1 forward, value on each node (w 1, b 0, ŷ 2, e 3, L 4.5). panel 2 backward over the same chain, node holds slope of L (1, 3, −3, then −6 at w and −3 at b), found from the node on its right times the local derivative on the arrow

### Check by nudging
- slope $-6$ says: raise $w$ a little, loss falls by about 6 times that amount
- $w$ from 1 to 1.01: $\hat{y} = 2.02$, $e = 2.98$, $L = \frac{1}{2} \times 2.98^2 = 4.4402$
- fall 0.0598. expected $6 \times 0.01 = 0.06$
- why not exact: loss is a curve, slope $-6$ holds exactly only at $w = 1$
- this loss drawn as a curve, with that slope: later post (link, loss bowl)

## The update rule
- slopes known, what now? turn them into a change of the parameters
- training starts from random (or zero) weight and bias, almost certainly a bad fit. only way to a better fit: change them. gradient says which way is downhill
- gradient descent (link): each parameter one small step against its slope:

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}} - \eta \, \frac{\partial L_i}{\partial w} \\
b_{\text{new}} &= b_{\text{old}} - \eta \, \frac{\partial L_i}{\partial b}
\end{aligned}
$$

- $\eta$: scales the step. same number as $\alpha$ in the Machine Learning posts and week 1 (links). choosing it, too small, too large: later post (link)
- minus sign = downhill. negative slope: loss falls as the parameter rises, so the parameter is raised. positive slope: lowered
- put the slopes in. two minus signs make a plus:

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}} - \eta \, \big( -(y_i - \hat{y}_i) \, x_i \big) \\
&= w_{\text{old}} + \eta \, (y_i - \hat{y}_i) \, x_i \\[6pt]
b_{\text{new}} &= b_{\text{old}} - \eta \, \big( -(y_i - \hat{y}_i) \big) \\
&= b_{\text{old}} + \eta \, (y_i - \hat{y}_i)
\end{aligned}
$$

- weight: moves by learning rate times error times its own input. bias: learning rate times error
- same shape as the perceptron's rule, now from the loss of a linear neuron
- the perceptron's own rule cannot come from the squared error this way: output passes through a step, slope 0 everywhere except at the jump, no slope there. product always 0 (links: week 2, and the later comparison)
- example, $\eta = 0.1$: $w = 1 + 0.1 \times 3 \times 2 = 1.6$. $b = 0 + 0.1 \times 3 = 0.3$
- check: new $\hat{y} = 1.6 \times 2 + 0.3 = 3.5$, new $e = 1.5$, new $L = \frac{1}{2} \times 1.5^2 = 1.125$, down from 4.5. this step in full in a later post (link)
- both slopes from the old $w$ and $b$, then both updated together
- one step is not the end: predict again, measure again, step again. stop when the error is below a chosen threshold or no longer falls
- loss falls at a step only when $\eta$ is small enough (link, later post)
- whole procedure = the gradient descent algorithm. the two formulas = its **update rules**: how each parameter is updated

## Error written the other way round
- also common: $e = \hat{y} - y$, prediction minus target. Machine Learning posts, many books, and week 1's loss (links)
- this week: target minus prediction. same update either way:

| | $e = y - \hat{y}$ | $e = \hat{y} - y$ |
| --- | --- | --- |
| Step 1 | $e$ | $e$ |
| Step 2 | $-1$ | $+1$ |
| Step 3 | $x$ | $x$ |
| Gradient | $-e\,x$ | $e\,x$ |
| Update | $w + \eta\,e\,x$ | $w - \eta\,e\,x$ |

- in full, gradient: $-(y - \hat{y})\,x$ and $(\hat{y} - y)\,x$, the same number. update: $w + \eta(y - \hat{y})\,x$ and $w - \eta(\hat{y} - y)\,x$, the same step
- numbers from the example: $e = 3$ or $-3$. loss 4.5 both. gradient $-3 \times 2 = -6$ or $(-3) \times 2 = -6$. new $w$ = 1.6 both
- why: a number and its negative have the same square, so same loss, so same gradient, same update
- only the place of the minus moves: target minus prediction, minus appears in step 2 and the update ends with a plus. prediction minus target, no minus in step 2, the minus of the update rule stays

## What an update does to the line. Figures `move`, `steps`
- one input: neuron = straight line, slope $w$, intercept $b$ (link, sliders)
- `move`: left, bias fixed at 1, weights 0, 0.5, 1: line tilts about the point where it meets the vertical axis. right, weight fixed at 0.5, biases 0, 1, 2: line lifts, no tilt. highlighted line ($w = 0.5$, $b = 1$) the same in both
- each pair $w$, $b$ = one candidate line. its errors = vertical gaps between points and line (one drawn in the post before, link)
- best line here = smallest average loss. gradient descent goes from candidate to candidate, small tilt and lift each time
- `steps`: six points, four panels. $\eta = 0.02$, start at zero

| Updates | $w$, $b$ | $J$ |
| --- | --- | --- |
| 0 | 0, 0 | 9.92 |
| 1 | 0.34, 0.08 | 4.64 |
| 3 | 0.74, 0.18 | 1.06 |
| 1,000 | 0.91, 0.97 | 0.03 |

- $J$ = average loss over the six points
- each update here uses all six points: six slopes for $w$ averaged, six for $b$ averaged, then one step. as one matrix product: later post (link)
- first update tilts the flat line up: every point lies above it, so every error positive; points with large $x$ give large slopes for $w$
- early updates mostly tilt. bias catches up slowly
- after 1,000: $\hat{y} = 0.91x + 0.97$. best line for these points: $\hat{y} = 0.909x + 0.987$. very close
- $J$ does not reach 0: the six points do not lie on one line
- same walk on a contour map of the cost: Machine Learning post (link)

## Beyond this neuron
- steps did not depend on one input, nor on these numbers. needed: a loss with a slope, and a prediction with a slope for each weight. so it holds for linear regression in machine learning, and for any neuron trained this way
- more features: $\partial \hat{y} / \partial w_j = x_j$ for $j = 1$ to $d$. each weight moves by $\eta \, e \, x_j$: own input times the shared error. all at once: later post (link)
- another loss: step 1 changes. an activation function (link): one more link, its own slope as a factor. chain rule stays
- hidden layers: longer chain, more links per layer. deeper: a weight that reaches the loss along several paths gets the sum over the paths. run backward = backpropagation (weeks 6 and 7, links)
- same result with sums over all rows and $\theta$: two Machine Learning posts (links)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_i$, $y_i$ | "x i", "y i": input and target of example $i$ |
| $\hat{y}_i$ | "y hat i": the prediction for example $i$ |
| $w$, $b$ | "w", "b": the weight, the bias |
| $e_i$ | "e i": the error, target minus prediction |
| $L_i$ | "L i": the loss of one example, half the squared error |
| $J$ | "J": the cost, the average loss over $N$ examples |
| $\partial L / \partial w$ | "partial L by partial w": how fast the loss changes when only $w$ changes |
| $\eta$ | "eta": the learning rate |
| $w \leftarrow \dots$ | "w becomes": new value computed from the old one |

## To remember
- $\hat{y} = wx + b$, $e = y - \hat{y}$, $L = \frac{1}{2}e^2$. no $w$ in the loss, so its slope goes through a chain
- three local derivatives: $\partial L / \partial e = e$. $\partial e / \partial \hat{y} = -1$. $\partial \hat{y} / \partial w = x$, and $\partial \hat{y} / \partial b = 1$
- product: $\partial L / \partial w = -(y - \hat{y})\,x$. $\partial L / \partial b = -(y - \hat{y})$
- step against the slope: $w \leftarrow w + \eta (y - \hat{y})\,x$. $b \leftarrow b + \eta (y - \hat{y})$
- error as $\hat{y} - y$: minus sign moves from step 2 to the update rule. same update

## Test yourself
1. $w = 2$, $b = -1$, one example $x = 3$, $y = 4$. work out $\hat{y}$, $e$, $L$, $\partial L / \partial w$, $\partial L / \partial b$. one step with $\eta = 0.1$, new prediction? -> $\hat{y} = 2 \times 3 - 1 = 5$. $e = 4 - 5 = -1$. $L = 0.5$. $\partial L / \partial w = -e\,x = 3$. $\partial L / \partial b = -e = 1$. prediction too high, both slopes positive (input positive), both parameters go down. $w = 2 - 0.1 \times 3 = 1.7$, $b = -1 - 0.1 \times 1 = -1.1$. new prediction $1.7 \times 3 - 1.1 = 4.0$, exactly the target, new loss 0. exact hit = coincidence of these numbers. with a small enough rate a step usually only brings the prediction closer
2. worked example ($x = 2$, $y = 5$, $w = 1$, $b = 0$). from $\partial L / \partial b$, predict the change in loss when $b$ goes from 0 to 0.01. then compute and compare -> slope $-3$, fall of about $3 \times 0.01 = 0.03$. with $b = 0.01$: $\hat{y} = 2.01$, $e = 2.99$, $L = 4.47005$, a fall of 0.02995
3. a colleague writes $e = \hat{y} - y$, gets $+1$ in step 2. mistake? their update rule for $w$? -> no mistake. same loss. step 1 gives $\hat{y} - y$, product $(\hat{y} - y)\,x$, same number as $-(y - \hat{y})\,x$. update $w \leftarrow w - \eta(\hat{y} - y)\,x$, same step
4. week 1's loss $E = (\hat{y} - y)^2$, no half. redo for one linear neuron: $\partial E / \partial w$, update rule, comparison -> steps 1 and 2 together: $\partial E / \partial \hat{y} = 2(\hat{y} - y)$. step 3 still $x$. $\partial E / \partial w = 2(\hat{y} - y)\,x$. update $w \leftarrow w - 2\eta(\hat{y} - y)\,x$. same direction, twice as long. dropping the half = doubling the learning rate. so week 2's step on the same example, no half and $\eta = 0.05$, also gave $w = 1.6$, $b = 0.3$ (link)
5. one example with $x = 0$. which of $w$, $b$ does the update change (error not 0), and why? -> only $b$. weight's change $\eta \, e \, x = 0$: input 0, weight had no effect on the prediction. bias's change $\eta \, e$ has no $x$
6. draw from memory the chain from $w$ to $L$. local derivative beside each link. for $x = 2$, $y = 5$, $w = 1$, $b = 0$: value and slope of $L$ on each node -> $w \to \hat{y} \to e \to L$, $b$ also into $\hat{y}$. local derivatives $x$ (1 for $b$), $-1$, $e$. values: $w = 1$, $b = 0$, $\hat{y} = 2$, $e = 3$, $L = 4.5$. slopes of $L$: 1 at $L$, 3 at $e$, $-3$ at $\hat{y}$, $-6$ at $w$, $-3$ at $b$
