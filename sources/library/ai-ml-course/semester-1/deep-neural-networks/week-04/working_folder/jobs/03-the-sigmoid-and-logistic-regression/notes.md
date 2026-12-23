# Facts for "The sigmoid, and logistic regression as one neuron"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- a linear score is no probability; threshold at 0.5; decision boundary; positive class: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/
- the regression neuron, identity activation, bias as weight $w_0$ on a constant 1: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- design matrix $X$, one product for all examples: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- activation function, first look at the sigmoid: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- perceptron, step function, straight boundary: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- step and identity with their slopes, side by side: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- four parts of a learning problem: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- vanishing gradient: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- dot product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- hyperplane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- the bar in $P(y = 1 \mid x)$, conditional probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- logistic regression is a classifier despite its name: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/

Later posts, to be named as coming later:
- the loss, binary cross-entropy (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- stochastic gradient descent by hand, and this neuron in code: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- odds and log odds at length, in the Machine Learning subject: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/

## What problem this solves
- linear model: score is any real number. probability must be between 0 and 1 (link, post before)
- wanted: keep the linear score, turn it into a probability
- answer: one more step after the score, the **sigmoid**. any real number in, a number between 0 and 1 out
- output read as the chance of class 1. a threshold turns it into a class

## A linear score, then the sigmoid. Figure `squeeze`
- **logistic regression**: linear model for binary classification. weighted sum passed through the sigmoid, so the output is a probability
- step one, same as linear regression:

$$
z = w^T x + w_0
$$

- $x$: feature values of one example. $w$: one weight per feature. $T$: transpose, the column $w$ laid on its side as a row (link). $w^T x$: dot product, multiply matching entries and add (link). $w_0$: bias
- step two:

$$
\hat{y} = \sigma(z) = \frac{1}{1 + e^{-z}}
$$

- $\sigma$: Greek letter sigma, name of the sigmoid function. $e \approx 2.718$, base of the natural logarithm
- sigmoid seen in week 2 as one of several activation functions (link). its shape, slope, properties: here
- $\hat{y} = P(y = 1 \mid x)$: probability that the label is 1, given the features (link for the bar)
- from here on $\hat{y}$ is this probability. in the post before, in the 0.5 rule, it was the predicted class
- two classes, so chance of class 0 is $1 - \hat{y}$. the loss in the next post uses both
- everything up to $z$ is linear regression: same weights, same sum. the number regression called $\hat{y}$ is called $z$ here. only new step: the sigmoid
- Java: one more stage composed after the regression function, `linear.andThen(sigmoid)`, then a threshold
- name says "regression" because of the linear score. the model is a classifier (link)
- `squeeze`: chain of stages, top to bottom. features, weighted sum (these two = linear regression), sigmoid highlighted, threshold, class label

## Logits and odds
- $z$, the value before the sigmoid: the **logit**. after the sigmoid: a probability
- name from the logit function, which undoes the sigmoid
- **odds** of class 1: chance of class 1 divided by chance of class 0, $\hat{y} / (1 - \hat{y})$
- if $\hat{y} = \sigma(z)$, then

$$
z = \ln \frac{\hat{y}}{1 - \hat{y}}
$$

- so the logit = natural log of the odds
- $z = 0$: odds 1 to 1, probability 0.5
- $z = 2$: odds $e^2 \approx 7.39$ to 1, probability $7.39 / 8.39 = 0.881$
- more on odds: later post in the ML subject (link)
- question: does the formula have to be remembered, or can it be derived? take $1/(1 + e^{-z})$ as the definition, to be remembered. many functions squeeze a number into 0 to 1. the sigmoid is the one for which $z$ is the log of the odds. its slope is derived below

## All examples in one product
- week 3 (link): examples as rows of the design matrix $X$, a 1 in front of each row for the bias. all weights in one column $w = [w_0, w_1, \ldots, w_d]^T$
- $N$ examples, $d$ features: $X$ has $N$ rows, $d + 1$ columns
- same $X$, same $w$ here. one product gives every logit
- example: one feature, $w_0 = -0.5$, $w_1 = 0.2$. three examples, $x = 4$, 5, 2

$$
\begin{aligned}
z = Xw &= \begin{bmatrix} 1 & 4 \\ 1 & 5 \\ 1 & 2 \end{bmatrix} \begin{bmatrix} -0.5 \\ 0.2 \end{bmatrix} \\
&= \begin{bmatrix} -0.5 + 0.8 \\ -0.5 + 1.0 \\ -0.5 + 0.4 \end{bmatrix} = \begin{bmatrix} 0.3 \\ 0.5 \\ -0.1 \end{bmatrix}
\end{aligned}
$$

- then the sigmoid on each entry of $z$ on its own: $\hat{y} = \sigma(Xw)$, one probability per example
- two ways to write the model, same value. bias outside: $\sigma(w^T x + w_0)$, $w$ holds only the $d$ feature weights. bias folded in: $\sigma(w^T x)$, $x$ starts with a 1 and $w$ starts with $w_0$
- change from regression: the label vector. column $y$ of $N$ entries, each 0 or 1, $y \in \{0, 1\}^N$. in regression each entry could be any real number

## From logits to probabilities, worked
- same three logits. for $-0.1$ the exponent is $-(-0.1) = 0.1$

| $z$ | $e^{-z}$ | $1 + e^{-z}$ | $\hat{y}$ | class |
| --- | --- | --- | --- | --- |
| 0.3 | 0.741 | 1.741 | 0.574 | 1 |
| 0.5 | 0.607 | 1.607 | 0.622 | 1 |
| $-0.1$ | 1.105 | 2.105 | 0.475 | 0 |

- class: 1 when $\hat{y} \ge 0.5$
- logits near 0 give probabilities near 0.5: the model is unsure about all three
- larger logits: $\sigma(5) = 1/1.0067 = 0.993$. $\sigma(7) = 0.999$
- however large $z$, output below 1. raw linear score of 50: far outside a probability's range. $\sigma(50) = 1 - 1.9 \times 10^{-22}$. a calculator shows 1; the exact value is a little less
- deeper: a Java `double` or NumPy float64 has about 16 digits, so $1/(1 + e^{-z})$ comes out as exactly 1.0 from about $z = 37$ up. rounding, not the maths

## The shape of the sigmoid. Figure `shape`
- S-shaped curve. far left close to 0. rises fastest around $z = 0$, where it passes 0.5. far right close to 1
- its slope, the derivative $\sigma'(z)$: bell-shaped, highest at $z = 0$, value 0.25, nearly 0 at both ends
- short form, derived below:

$$
\sigma'(z) = \sigma(z)\,\bigl(1 - \sigma(z)\bigr)
$$

- `shape`: sigmoid left, its slope right, same vertical scale, so the bell looks small: never above 0.25
- question: why does each step up in $z$ push $\hat{y}$ up? $z$ grows, $e^{-z}$ shrinks towards 0, the bottom of the fraction shrinks towards 1, so the fraction rises towards 1. $z$ falls: $e^{-z}$ grows, the fraction falls towards 0

Two reasons for using it:
- output between 0 and 1, readable as a probability
- smooth, slope above 0 at every point and cheap to compute, so gradient descent can pass a gradient through it
- perceptron's step also separates two classes, but slope 0 everywhere except at the jump, where it has none: no direction for gradient descent (link)
- identity of regression: slope 1 everywhere (link). sigmoid: slope above 0, at most 0.25
- deeper: on the way back through a network the gradient is multiplied by this slope at every sigmoid, so by at most 0.25 each time. the weights multiply it too. unless the weights make up for it, the gradient shrinks layer by layer: one cause of the vanishing gradient in deep networks (link)

## The properties
- **range**: strictly between 0 and 1, written $(0, 1)$. never 0, never 1
- **monotonic**: always increasing. larger $z$, larger $\hat{y}$
- **smooth**: has a slope at every $z$
- **symmetry**: $\sigma(-z) = 1 - \sigma(z)$. example: $\sigma(-0.1) = 0.475 = 1 - 0.525 = 1 - \sigma(0.1)$
- **slope**: $\sigma'(z) = \sigma(z)(1 - \sigma(z))$
- ends: large $z$, output nearly 1, confident of class 1. very negative $z$, nearly 0, confident of class 0. $z = 0$: exactly 1/2, most unsure

Symmetry worked. first line: 1 written as a fraction with the same bottom. second line: top and bottom multiplied by $e^{z}$:

$$
\begin{aligned}
1 - \sigma(z) &= 1 - \frac{1}{1 + e^{-z}} = \frac{e^{-z}}{1 + e^{-z}} \\
&= \frac{1}{e^{z} + 1} = \sigma(-z)
\end{aligned}
$$

## The slope in four lines
- two facts from calculus. derivative of $1/u$ is $-u'/u^2$. derivative of $e^{-z}$ is $-e^{-z}$: chain rule, $e^{u}$ times $u'$, with $u = -z$, $u' = -1$
- here $u = 1 + e^{-z}$, so $u' = -e^{-z}$

$$
\begin{aligned}
\sigma'(z) &= -\frac{u'}{u^2} = \frac{e^{-z}}{(1 + e^{-z})^2} \\
&= \frac{1}{1 + e^{-z}} \cdot \frac{e^{-z}}{1 + e^{-z}} \\
&= \sigma(z) \cdot \frac{e^{-z}}{1 + e^{-z}} \\
&= \sigma(z)\,\bigl(1 - \sigma(z)\bigr)
\end{aligned}
$$

- first line: two minus signs cancel. second: the square split into two fractions. third: first fraction is $\sigma(z)$. last: second fraction is $1 - \sigma(z)$, from the first line of the symmetry working
- peak: two numbers that add to 1 have the largest product when both are 0.5. $0.5 \times 0.5 = 0.25$, at $z = 0$
- at $z = 2$: $0.881 \times 0.119 = 0.105$
- cheap: once $\sigma(z)$ is known from the forward pass, one subtraction and one multiplication, no new exponential
- next post uses it for the gradient of the loss (link)

## Why the exponent is minus z. Figure `flip`
- question: one divided by "1 plus something positive" is below 1 anyway. $1/(1 + e^{z})$ also lies between 0 and 1. so what is the minus for?
- $1/(1 + e^{z})$ falls as $z$ grows. it equals $\sigma(-z)$, the mirror image
- with it, larger weighted sum = smaller chance of class 1
- with $e^{-z}$ the curve rises: larger score = larger chance of class 1, the natural way to read a score
- part of the definition for that reason. separate from the minus sign in the gradient descent update rule
- the choice does not limit what can be learned: a model on $1/(1 + e^{z})$ gives the same probabilities with the sign of every weight and of the bias flipped
- with the standard form: positive weight = when that feature rises and the others stay the same, the chance of class 1 rises
- `flip`: sigmoid solid, rising. other one dashed, falling. both between 0 and 1, both 0.5 at $z = 0$

## The weight and the bias move the S. Figure `steep`, demo `sliders`
- one feature: $\hat{y} = \sigma(wx + b)$, $b$ = the bias $w_0$ under its other name
- crosses 0.5 where $wx + b = 0$, so $x = -b/w$. condition: $w$ not 0
- that crossing = the decision boundary for one feature (link). one side $\hat{y} \ge 0.5$, class 1. other side class 0
- weight: how fast the probability changes near the boundary. larger $\lvert w \rvert$, steeper S
- from 0.05 to 0.95: $w = 3$ takes about 2 units of $x$, $w = 0.5$ about 12
- bias: slides the S sideways, steepness unchanged. $w = 1$: $b = -2$ crosses at $x = 2$, $b = 0$ at 0, $b = 2$ at $-2$
- `steep`: six small plots. top row $b = 0$, $w = 0.5$, 1, 3. bottom row $w = 1$, $b = -2$, 0, 2. dashed line at 0.5, ring at each crossing
- demo `sliders`: curve $\sigma(wx + b)$, a slider for $w$ from $-3$ to 3, a slider for $b$ from $-6$ to 6. starts at $w = 1.5$, $b = -3$, boundary $x = 2$. class 1 side shaded, ring at the crossing
- to try, before moving: where does the boundary go when $w$ doubles to 3? then a negative $w$, then $w = 0$
- after the demo, answers: $w = 3$: boundary from 2 to $-(-3)/3 = 1$. when $b$ is not 0, the weight moves the boundary as well as the steepness. negative $w$: S turned over, class 1 on the left. $w = 0$: flat at $\sigma(b)$, no boundary, same answer for every example

## From probability to label
- output never exactly 0 or 1, so the label comes from the threshold, 0.5 (link, the post before):

$$
\text{class} = \begin{cases} 1 & \text{if } \hat{y} \ge 0.5 \\ 0 & \text{if } \hat{y} < 0.5 \end{cases}
$$

- the 0.5 is on $\hat{y} = \sigma(z)$, the probability, not on $z$

| $\hat{y}$ | 0.9 | 0.7 | 0.3 | 0.2 | 0.5 |
| --- | --- | --- | --- | --- | --- |
| class | 1 | 1 | 0 | 0 | 1 |

- last one: exactly undecided, goes to 1 by the $\ge$

## Why the sigmoid alone is not enough. Figure `labels`
- a label is useful only if it matches the true label $y$ in the data
- five examples:

| example | $z$ | $\hat{y}$ | predicted | true $y$ |
| --- | --- | --- | --- | --- |
| 1 | 0.4 | 0.599 | 1 | 1 |
| 2 | $-0.4$ | 0.401 | 0 | 0 |
| 3 | 0.4 | 0.599 | 1 | 1 |
| 4 | $-1.4$ | 0.198 | 0 | 1 |
| 5 | 0.6 | 0.646 | 1 | 0 |

- the figure `labels` holds this whole table, wrong columns 4 and 5 outlined: show the figure, no second table
- three right, two wrong. example 4 is class 1, got 0.198. example 5 is class 0, got 0.646
- every logit was converted correctly. still two wrong: the weights that made the logits do not fit the data yet
- question: why can the sigmoid not do the job alone? it only turns scores into probabilities, nothing in it is learned. the weights are learned
- needed: a loss that measures how wrong the probabilities are, and gradient descent to make it small. linear regression used the mean squared error. here binary cross-entropy, next post (link)
- order: training first, on labelled examples. then the trained model classifies examples it has not seen. during training the probabilities are compared with the true labels to compute the loss

## Logistic regression is one neuron. Figure `neuron`
- inputs: constant 1 and features $x_1$ to $x_d$, each with its weight. sum gives $z$, sigmoid gives $\hat{y}$. here with the 1 folded into $x$:

$$
\begin{aligned}
z &= w_0 + w_1 x_1 + \cdots + w_d x_d = w^T x \\
\hat{y} &= \sigma(z)
\end{aligned}
$$

- question: why is the sigmoid called an activation? activation function = the function a neuron applies to its weighted sum before passing the result on (link). in this neuron that function is the sigmoid
- $z$, the logit: the **pre-activation**. $\hat{y}$: the **post-activation**
- regression neuron of week 3: same drawing, identity in place of the sigmoid (link)
- `neuron`: inputs in a column, weights on the connections, sum node, sigmoid node highlighted, output $\hat{y}$

## The decision rule on z alone. Figure `plane`
- sigmoid always increases and $\sigma(0) = 0.5$, so $\hat{y} \ge 0.5$ exactly when $z \ge 0$. with the 1 folded into $x$:

$$
\text{class} = \begin{cases} 1 & \text{if } w^T x \ge 0 \\ 0 & \text{if } w^T x < 0 \end{cases}
$$

- condition: this 0 belongs to the threshold 0.5. another threshold cuts $z$ at another value, boundary still straight
- boundary: $w^T x = 0$, one linear equation in the features. one feature: a point, $x = -b/w$. two: a line. three: a plane. in general: a hyperplane (link). condition: at least one feature weight not 0
- `plane`: neuron with two features, $z = 2 + x_1 - x_2$. boundary = line $z = 0$, highlighted. dashed parallel lines: $z = 2$, $\hat{y} = 0.88$, and $z = -2$, $\hat{y} = 0.12$. class 1 below and right, class 0 above and left
- check with two points: $(4, 4)$: $z = 2 + 4 - 4 = 2$, 0.88, class 1. $(2, 6)$: $z = 2 + 2 - 6 = -2$, 0.12, class 0
- straight boundary, like the perceptron (link). two differences: says how sure it is, for one trained neuron the further from the boundary the closer to 0 or 1. slope above 0 everywhere, so gradient descent can train it

## The four parts (link, week 1)

| Part | For binary classification |
| --- | --- |
| Data | $N$ examples of $d$ features, each labelled 0 or 1 |
| Model | one neuron, sigmoid as activation |
| Objective | binary cross-entropy (link) |
| Learning | stochastic gradient descent (link) |

- stochastic gradient descent: weights updated after each example, not after the whole data set. each update is much cheaper on large data. batch gradient descent would also work for a model this small
- this neuron and its training in code: two posts on (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $z$ | "z": the weighted sum; the logit, or pre-activation |
| $\sigma(z)$ | "sigma of z": the sigmoid of $z$ |
| $\sigma'(z)$ | "sigma prime of z": the slope of the sigmoid at $z$ |
| $\hat{y}$ | "y hat": the predicted probability of class 1; the post-activation |
| $P(y = 1 \mid x)$ | "probability that y is 1, given x" |
| $w^T x$ | "w transpose x": the dot product of weights and features |
| $w_0$, $b$ | "w zero", "b": two names for the bias |
| $e$ | about 2.718, base of the natural logarithm |
| $\ln$ | "natural log": undoes $e$ to a power |
| $X$ | "capital X": the design matrix, one example per row, a 1 in front |
| $N$, $d$ | number of examples, number of features |

## To remember
- $z = w^T x + w_0$ as in linear regression, then $\hat{y} = 1/(1 + e^{-z})$, read as $P(y = 1 \mid x)$. before the sigmoid: logits. after: probabilities
- sigmoid: strictly between 0 and 1, always increasing, smooth, 0.5 at $z = 0$. $\sigma(-z) = 1 - \sigma(z)$
- slope $\sigma(z)(1 - \sigma(z))$, at most 0.25, at $z = 0$
- minus sign in $e^{-z}$: curve rises, larger score = larger chance of class 1
- class 1 when $\hat{y} \ge 0.5$, same as $z \ge 0$. boundary $w^T x = 0$, a hyperplane
- sigmoid only converts scores. good weights come from training, by making binary cross-entropy small
- one neuron: $z$ pre-activation, $\hat{y}$ post-activation

## Test yourself
1. with $e \approx 2.718$, find $\sigma(1)$ and $\sigma(-1)$ by hand. check the symmetry. class of each? -> $e^{-1} = 1/2.718 = 0.368$, $\sigma(1) = 1/1.368 = 0.731$. $\sigma(-1) = 1/3.718 = 0.269 = 1 - 0.731$. classes 1 and 0
2. one feature, $w_0 = -3$, $w_1 = 2$. $z$, $\hat{y}$, class for $x = 1$, 1.5, 2? boundary? where does it go if $w_1$ becomes 4? -> $z = -1$, 0, 1. $\hat{y} = 0.269$, 0.5, 0.731. classes 0, 1, 1 (0.5 goes to class 1). boundary $x = 3/2 = 1.5$. with 4: $x = 3/4 = 0.75$, S twice as steep
3. given $\sigma(2) = 0.881$, find $\sigma'(2)$. where is the slope largest, what value? why could gradient descent not train the neuron with the perceptron's step in place of the sigmoid? -> $0.881 \times 0.119 = 0.105$. at $z = 0$, $0.25$. step flat on both sides of its jump, slope 0 wherever it exists. gradient of the loss is multiplied by that slope on its way to the weights, so it is 0 and the weights never move
4. regression neuron (identity) or sigmoid neuron, and is a threshold applied? price of a flat. is a card payment fraud. tomorrow's temperature. is an email spam -> flat, temperature: numbers on a scale, regression neuron, no threshold. fraud, spam: yes or no, sigmoid neuron, threshold 0.5
5. "The model gave this example 0.999, so it must be right." what is wrong? -> high output = the model is confident, not that it is right. right or wrong depends on the true label. example 5 above got 0.646 for class 1 and is class 0. with badly fitting weights a wrong answer can get 0.999 too. the loss of the next post punishes such confident wrong answers heavily (link)
6. draw from memory: logistic regression as one neuron, three features. label weights, both nodes, pre-activation, post-activation. write the decision rule under it -> inputs 1, $x_1$, $x_2$, $x_3$, weights $w_0$ to $w_3$, sum node giving $z = w_0 + w_1 x_1 + w_2 x_2 + w_3 x_3$ (pre-activation, logit), sigmoid node giving $\hat{y} = \sigma(z)$ (post-activation). class 1 if $\hat{y} \ge 0.5$, same as $z \ge 0$, otherwise class 0. compare with the figure `neuron`
