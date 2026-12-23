# Facts for "The loss bowl, the learning rate, and one step by hand"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the post before last: chain rule, the two slopes $-e\,x$ and $-e$, update rule, why the half: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- the post before: all rows as one matrix product, batch gradient descent, contour rings stretched in one direction: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- epoch; this same step taken without the half in the loss: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- squares and absolute values compared: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- slope, minimum, the bowl for two parameters as rings on a contour map: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- best weights from one formula: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- same update rule in the Machine Learning notation; demo with a learning rate track and a step button: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- largest learning rate that converges, for any bowl: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/
- parameter against hyperparameter, validation data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- larger worked step, three patients, two features each: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/

Later posts, to be named as coming later:
- demo that trains one neuron on car data with a rate you set: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- stopping rules one by one, feature scaling: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- the three patients again, in this subject (week 4): /library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/
- learning-rate schedule (week 6): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/

## What problem this solves
- known (link, chain rule post): how to change the weight of one neuron so its loss shrinks

$$
w_{\text{new}} = w_{\text{old}} - \eta \, \frac{\partial L}{\partial w}
$$

- $\partial L / \partial w$: slope of the loss as $w$ changes, all else held fixed. $\eta$ (eta): learning rate, a positive number. bias $b$: same rule, with $\partial L / \partial b$
- $\hat{y} = wx + b$. error $e = y - \hat{y}$, target minus prediction. loss of one example $L = \frac{1}{2}e^2$
- open: why this loss, and what $\eta$ does. both come down to the shape of the loss
- then one step worked by hand, and checked

## Why the loss is half the squared error. Figures `errors`, `corner`
Two things the loss needs:
- a slope at every point = **differentiable**. gradient descent moves along the slope
- an error below the target counts as badly as one above

Squaring removes the sign. three predictions, targets 1, 2, 3:

| $y$ | $\hat{y}$ | $e$ | $e^2$ |
| --- | --- | --- | --- |
| 1 | 1.2 | $-0.2$ | 0.04 |
| 2 | 1.9 | 0.1 | 0.01 |
| 3 | 2.8 | 0.2 | 0.04 |

(narrow cells, fits)

- plain errors add to 0.1. hides three misses of 0.1 to 0.2. more rows: opposite signs can cancel to nearly 0 for a line that fits badly
- squares add to 0.09. every miss adds. half the mean: $0.09 / 6 = 0.015$ = cost $J$ of these three predictions (cost = average loss over the rows)
- squaring also makes large errors count much more: error 0.2 costs four times as much as 0.1
- `errors`: bars for the plain errors, both directions from zero; bars for the squares, all one direction. squares drawn at five times the scale of the errors, so they can be seen (say so in the caption)

Why not the absolute error $\lvert e \rvert$:
- also removes the sign. adds to 0.5 here
- fails the other need: corner at $e = 0$, slope jumps from $-1$ to $+1$, no slope at that point. $e = 0$ is the point training aims for
- everywhere else its slope is $-1$ or $+1$: which way to go, not how close the bottom is. so steps (fixed rate) do not shrink as the error does
- slope of $\frac{1}{2}e^2$ is $e$: large for a large error, falls smoothly to 0 with it
- `corner`: the two curves side by side, V with a corner, smooth U
- deeper: absolute error is still used at times. program picks a value, such as 0, for the slope at the corner. steps that do not shrink remain a problem, so the rate has to be lowered on the way
- deeper: a reason from statistics. if the noise in the targets is normal (Gaussian), independent, the same spread for every row, then the weights that minimise the squared error are the weights that make the observed data most probable. name: **maximum likelihood**. squared error = the maximum likelihood loss under Gaussian noise

Why the half:
- convenience. derivative of $e^2$ is $2e$, half cancels the 2, so $\partial L / \partial e = e$ (link, chain rule post)
- halving a loss does not move its lowest point
- more on squares and absolute values: link, cost function

## The loss is a bowl. Figure `bowl`
- one example, $x = 2$, target $y = 5$. bias held at 0 for now. model $\hat{y} = wx$, loss depends on $w$ alone:

$$
\begin{aligned}
L(w) &= \tfrac{1}{2}(5 - 2w)^2 \\
&= 2\,(w - 2.5)^2
\end{aligned}
$$

- why line 2: $5 - 2w = -2(w - 2.5)$, squared gives $4(w - 2.5)^2$, half of it 2
- each $w$ = one line through the origin = one loss. all losses against $w$ = a curve, a parabola, U-shaped: the **loss bowl**

| $w$ | $\hat{y}$ | $e$ | $L$ |
| --- | --- | --- | --- |
| 1 | 2 | 3 | 4.5 |
| 2.5 | 5 | 0 | 0 |
| 3.5 | 7 | $-2$ | 2 |

(narrow cells, fits)

- `bowl`: top, the point and those three lines. bottom, the same three as dots on the curve, $w = 2.5$ at the bottom

Many examples:
- each adds a valley of its own. when the inputs $x$ are not all the same, the valleys add up to one bowl over $w$ and $b$
- (all inputs the same: a flat-bottomed valley, many equally good pairs $w$, $b$)
- cost $J$ of a linear neuron with squared error is **convex**: no smaller dips where training could get stuck. with inputs that differ: one bowl, a single lowest point
- two weights: the curve becomes a surface, the **error surface** (link: same bowl as rings on a contour map). more weights: cannot be drawn, behaves the same way
- condition: linear neuron. a network with hidden layers and activation functions that bend is in general not one bowl

Is the bottom, where the slope is 0, the minimum? yes, for a bowl
- two ways to get there:
  - closed form: write the slope as a formula, set it to 0, solve. best weights in one calculation (link)
  - gradient descent: never solves that equation. measures the slope where it stands, steps downhill, repeats until the slope is close to 0
- why networks are trained the second way: with hidden layers and bending activations there is in general no formula for the lowest point

## The minus sign points downhill from either side. Figure `minus`
- slope of this bowl: $dL/dw = 4(w - 2.5) = 4w - 10$
- left, $w = 1$: slope $-6$. subtracting $\eta$ times a negative number adds to $w$. step goes right, to the bottom. with $\eta = 0.1$: $1 - 0.1 \times (-6) = 1.6$
- right, $w = 4$: slope $+6$. subtracting lowers $w$. step goes left, to the bottom. $4 - 0.1 \times 6 = 3.4$
- `minus`: both, tangents and step arrows on one bowl
- so starting weights cannot send training the wrong way. on a bowl, with a small enough rate, every start ends at the same bottom. start decides only how many steps
- same rule in the Machine Learning notation: link, gradient descent

## The learning rate sets the size of each step. Figures `rates`, `curves`
(use exactly "The learning rate sets the size of each step" as a heading: other pages link to it)
- step = $\eta$ times the slope. slope gives the direction and a rough size, $\eta$ scales it
- question to the reader before the figure: what happens on this bowl if the step is very large?
- `rates`: four rates, same start $w = 1$, same bowl, bias still held at 0

| $\eta$ | What it does | $L$, from 4.5 |
| --- | --- | --- |
| 0.02 | crawls | 1.96 after 5 steps |
| 0.1 | arrives | 0.03 after 5 steps |
| 0.45 | zigzags | 0.48 after 5 steps |
| 0.55 | diverges | 9.33 after 2 steps |

(as a list if the table is too wide)

- too small, 0.02: right way, little ground each time
- about right, 0.1: $w$ goes 1, 1.6, 1.96, 2.18, 2.31, 2.38. steps shrink by themselves, slope flattens near the bottom. rate stays the same
- large, 0.45: jumps past the bottom each time ($w$ = 1, 3.7, 1.54, ...), lands a little lower than before. loss still falls, along a zigzag
- too large, 0.55: each jump lands higher than it started ($w$ = 1, 4.3, 0.34, losses 4.5, 6.48, 9.33). training **diverges**: weights run off without limit

Where the line between them is:
- slope $4(w - 2.5)$ = four times the distance from the bottom. the 4 is $x^2$, with $x = 2$
- step moves $w$ by $4\eta$ times that distance. so the distance is multiplied by $1 - 4\eta$ each step
- converges when the factor is between $-1$ and 1: for $0 < \eta < 0.5$. above 0.5 diverges. exactly 0.5: factor $-1$, jumps between $w = 1$ and $w = 4$ for ever, loss stays 4.5
- factor positive ($\eta < 0.25$): stays on its side. factor 0 ($\eta = 0.25$): bottom in one step. factor negative: crosses each time
- steeper bowl: smaller limit. no single rate suits every problem (link: limit for any bowl)
- the guarantee, with all its conditions: loss convex, differentiable, with a lowest point, learning rate small enough for how steep it is. then gradient descent gets as close to the lowest point as wanted. too large a rate: a bowl guarantees nothing

Question: why have a learning rate at all?
- raw slope has no reason to be the right step. leaving $\eta$ out = setting $\eta = 1$. scale of the data then decides the step
- on the worked example below, $\eta = 1$: prediction from 2 to 17, loss from 4.5 to 72

Question: how is the rate chosen?
- best rate not known in advance. try several, each in its own full training run from the same start
- record the loss after every **epoch** = one pass through all the training rows (link). compare the curves
- other view: loss reached after a fixed number of epochs, plotted against the rate
- common first set: 0.001, 0.01, 0.1, 1.0. each 10 times the one before
- `curves`: cost against epochs 0 to 20, those four rates, both $w$ and $b$ trained, start $w = 1$, $b = 0$, three examples $(2, 5)$, $(3, 6)$, $(2, 4)$ (same three worked by hand below). every curve starts at 3.67
  - 1.0: 113 after one epoch, off the chart
  - 0.1: 0.51 after one epoch, falls fastest
  - 0.01: still falling, 0.34 at epoch 20
  - 0.001: hardly moved, 2.83 at epoch 20
- two rules for reading such curves:
  - loss rises, or becomes NaN ("not a number", what a computer gives after numbers overflow): lower the rate
  - loss falls too slowly: raise it
- here: keep 0.1
- **grid search**: try every value on a fixed list, keep the best. several settings to choose: every combination
- some runs lower the rate as training goes on: a **learning rate schedule** (link, week 6)

Question: is the learning rate learned? no
- **hyperparameter**: setting chosen before training, not learned from the data (link)
- weights and bias: **parameters**, learned by training
- to try rates: demo in the Machine Learning gradient descent post (learning rate track, step button). demo in the later post on car data (links)

## One step by hand. Figures `step`, `line`
- the point from the bowl, bias now trained as well
- input $x = 2$, target $y = 5$. start $w = 1$, $b = 0$, as if picked at random. $\eta = 0.1$
- slopes (link, chain rule post): $\partial L / \partial w = -e\,x$, $\partial L / \partial b = -e$
- question to the reader before the figure: new prediction above 5 or below it?
- steps:
  - predict: $\hat{y} = 1 \times 2 + 0 = 2$. error $e = 5 - 2 = 3$
  - loss: $\frac{1}{2} \times 3^2 = 4.5$
  - slopes: $\partial L / \partial w = -3 \times 2 = -6$. $\partial L / \partial b = -3$
  - update: $w = 1 - 0.1 \times (-6) = 1.6$. $b = 0 - 0.1 \times (-3) = 0.3$
  - check, with the new pair: $\hat{y} = 1.6 \times 2 + 0.3 = 3.5$. $e = 1.5$. $L = \frac{1}{2} \times 1.5^2 = 1.125$
- `step`: those five as boxes
- $-6$ = slope of the bowl at $w = 1$, seen above
- both slopes negative, so both parameters go up
- prediction from 2 to 3.5, still below 5. loss from 4.5 to 1.125, a fall of 75 percent. error halved, 3 to 1.5; loss is its square, so a quarter is left
- `line`: line before (dashed) and after. weight tilted it, bias lifted it. gap to the point from 3 to 1.5
- both moved, better than $w$ alone at this rate: $b$ held at 0 gives $w = 1.6$, $\hat{y} = 3.2$, $L = \frac{1}{2} \times 1.8^2 = 1.62$, against 1.125
- one example: one update reads every training row once, so this step is also epoch 1
- the week 2 post took the same step without the half in the loss (link): slopes twice as large, $\eta = 0.05$, same new $w$ and $b$

## The same step with other learning rates
- bias moves too, so the factor on the error changes. both updates put into the new prediction:

$$
\begin{aligned}
\hat{y}_{\text{new}} &= w_{\text{new}}\,x + b_{\text{new}} \\
&= (w + \eta\,e\,x)\,x + (b + \eta\,e) \\
&= \hat{y} + \eta\,e\,(x^2 + 1)
\end{aligned}
$$

- line 2: plus signs because $-\eta \times (-e\,x) = +\eta\,e\,x$
- line 3: $wx + b$ collected, the old prediction
- new error:

$$
\begin{aligned}
e_{\text{new}} &= y - \hat{y}_{\text{new}} \\
&= e\,(1 - \eta\,(x^2 + 1))
\end{aligned}
$$

- $x = 2$: every step multiplies the error by $1 - 5\eta$

| $\eta$ | $e$ after | $\hat{y}$ after | $L$ after |
| --- | --- | --- | --- |
| 0.01 | 2.85 | 2.15 | 4.06 |
| 0.1 | 1.5 | 3.5 | 1.125 |
| 0.2 | 0 | 5 | 0 |
| 0.5 | $-4.5$ | 9.5 | 10.125 |
| 1 | $-12$ | 17 | 72 |

(narrow cells, fits)

- 0.2: factor 0, one step lands on the target
- 0.5: overshoots to 9.5, loss more than doubles
- 1 = "no learning rate": loss 16 times the start (factor $-4$, squared)
- same test as for the bowl, factor between $-1$ and 1: here $0 < \eta < 0.4$
- why 0.4 here and 0.5 before, same point: bias moves as well, so each step changes the prediction more
- one example can be fitted exactly, so a rate can reach loss 0 in one step. many examples: usually no line passes through them all

## More than one row: where 1/N comes from
(use exactly "More than one row: where 1/N comes from" as a heading: another page links to it)
- several examples, each its own error. still $w = 1$, $b = 0$:

| $(x, y)$ | $\hat{y}$ | $e$ | $e^2$ |
| --- | --- | --- | --- |
| $(2, 5)$ | 2 | 3 | 9 |
| $(3, 6)$ | 3 | 3 | 9 |
| $(2, 4)$ | 2 | 2 | 4 |

(narrow cells, fits)

- first two rows: squares add to 18. half from the loss, half from averaging over two rows: $18 / (2 \times 2) = 4.5$
- all three: squares add to 22. $22 / (2 \times 3) = 3.667$
- any number of rows:

$$
J = \frac{1}{2N} \sum_{i=1}^{N} \left( y_i - \hat{y}_i \right)^2
$$

- $N$ number of rows. $y_i$, $\hat{y}_i$ target and prediction of row $i$. $J$ = average of the per-row losses $L_i = \frac{1}{2}e_i^2$
- why divide by $N$: cost and its slope stay about the same size for 3 rows or 3,000 rows of the same kind. without it the slope grows with the number of rows, and a rate that suited a small data set is far too large for a big one

One step on all three rows, $\eta = 0.1$:
- slope of $J$ = average of the per-row slopes. each row gives $e_i x_i$: 6, 9, 4

$$
\begin{aligned}
\frac{\partial J}{\partial w} &= -\frac{1}{3}(6 + 9 + 4) \\
&= -6.333 \\
\frac{\partial J}{\partial b} &= -\frac{1}{3}(3 + 3 + 2) \\
&= -2.667
\end{aligned}
$$

$$
\begin{aligned}
w &= 1 - 0.1 \times (-6.333) \\
&= 1.633 \\
b &= 0 - 0.1 \times (-2.667) \\
&= 0.267
\end{aligned}
$$

- new predictions 3.533, 5.167, 3.533. errors 1.467, 0.833, 0.467. cost from 3.667 to 0.511
- = epoch 1 of the 0.1 curve in the figure of cost against epochs
- one update that reads every row = **batch gradient descent**. same step for any number of rows and features as one matrix product: link, matrix form
- larger worked problem, three patients, two features: links, Machine Learning post, and week 4 of this subject

## When to stop
- question: are the weights after one step the final model? no. one step only shows that the loss falls
- repeat, each time from the new weights, until predictions are as close to the targets as they will get
- single example: until $y - \hat{y} \approx 0$
- three rows: cost cannot reach 0, no straight line passes through all three points (two of them have $x = 2$ and different targets). best line $\hat{y} = 1.5x + 1.5$, cost 0.083. stop when close to that
- close can take much longer than the figure of cost against epochs suggests. rate 0.1: 0.104 after 20 epochs. within 0.001 of 0.083: about 450 epochs more
- why: bowl long and shallow in one direction, the stretched rings (link, matrix form). feature scaling makes them rounder (link, later post)
- in practice a stopping rule decides "close": small gradient, small change in the loss, a limit on epochs, or rising loss on held-back data. each one explained in the later post (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $w$, $b$ | "w", "b": the weight, the bias |
| $y$, $\hat{y}$ | "y", "y hat": the target, the prediction |
| $e$ | "e": the error, target minus prediction |
| $\lvert e \rvert$ | "absolute value of e": its size without the sign |
| $L$ | "L": the loss of one example, half the squared error |
| $J$ | "J": the cost, the average loss over all rows |
| $N$ | "capital N": the number of rows |
| $\partial L / \partial w$ | "partial L by partial w": slope of the loss as only $w$ changes |
| $dL/dw$ | "d L by d w": the same slope when $w$ is the only variable |
| $\eta$ | "eta": the learning rate |

## To remember
- loss $\frac{1}{2}e^2$: squaring removes the sign, gives a slope everywhere. half cancels the 2 in the derivative
- absolute error: corner at 0, no slope there, slope of size 1 everywhere else, so steps do not shrink near the bottom
- linear neuron, squared error: convex. inputs that differ: one bowl, one lowest point. minus sign moves the weights towards it from either side
- learning rate scales every step. too small crawls, large zigzags, too large diverges. limit depends on how steep the bowl is
- rate = hyperparameter. try several, plot loss against epochs, keep the one that falls fastest without rising
- one step, $x = 2$, $y = 5$, $w = 1$, $b = 0$, $\eta = 0.1$: $w = 1.6$, $b = 0.3$, loss 4.5 to 1.125
- $N$ rows: $J = \frac{1}{2N}\sum e_i^2$. its slope = average of the rows' slopes

## Test yourself
1. three errors 0.5, $-0.5$, 1. plain sum, sum of absolute values, half the mean squared error? what does the plain sum get wrong? -> 1. 2. squares $0.25 + 0.25 + 1 = 1.5$, half the mean $1.5 / 6 = 0.25$. plain sum: 0.5 and $-0.5$ cancel, only the third error left, two misses ignored
2. why must the loss be differentiable for gradient descent, and what does the bowl shape add? -> steps follow the slope, so a slope is needed at every point the weights can reach. bowl (convex, one lowest point): no smaller dips, slope 0 only at the bottom, steps lead there from any start, if the rate is small enough
3. one example $x = 1$, $y = 4$, start $w = 1$, $b = 1$, $\eta = 0.1$. one step: prediction, error, loss, both slopes, new $w$ and $b$, new loss. then from $e_{\text{new}} = e\,(1 - \eta\,(x^2 + 1))$: which rates lower the loss here? -> $\hat{y} = 2$, $e = 2$, $L = 2$. slopes $-2 \times 1 = -2$ and $-2$. $w = 1.2$, $b = 1.2$. new $\hat{y} = 2.4$, $e = 1.6$, $L = \frac{1}{2} \times 1.6^2 = 1.28$. check $2 \times (1 - 0.1 \times 2) = 1.6$. factor $1 - 2\eta$, between $-1$ and 1 for $0 < \eta < 1$: those rates lower the loss. 0.5 lands exactly on the target
4. three runs, same data, loss at the start and after each epoch. A: 3.67, 3.62, 3.57, 3.53. B: 3.67, 113, 3584. C: 3.67, 0.51, 0.15, 0.11. rates 0.001, 0.1, 1.0. match, and what to change for the two that are not right? -> A 0.001: falls very slowly, raise. B 1.0: rises, lower. C 0.1: keep. (first epochs of the curves in the figure of cost against epochs)
5. $\partial L / \partial w = -e\,x$. which of the three local derivatives of the chain rule gives the minus sign? why is $y$ a constant there? -> the middle one, $\partial e / \partial \hat{y} = -1$, since $e = y - \hat{y}$. $y$ is a number from the data, fixed for that example. partial derivative holds everything else fixed, so $y$ differentiates to 0 (link, chain rule post)
6. $\eta$ left out of the update rule. which rate is that? one step on $x = 2$, $y = 5$, $w = 1$, $b = 0$? -> $\eta = 1$. error times $1 - 5 = -4$: 3 to $-12$. $w = 1 + 3 \times 2 = 7$, $b = 3$. prediction 2 to 17, far past 5. loss 4.5 to 72
7. from memory, draw the loss bowl against $w$. start to the right of the bottom, tangent there, sign of its slope, then the step for a small rate and for one that is too large -> tangent rises to the right, slope positive, step moves $w$ left. small rate: short step, stays on the right arm, closer to the bottom. too large: over the bottom, onto the left arm, higher than the start
