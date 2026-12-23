# Facts for "One neuron for regression: the model and its symbols"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the perceptron, step function, a threshold turns a number into a class: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- artificial neuron, weights, bias, line with and without an intercept, slider demo: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/
- bias as one more weight: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- activation function in full, linearly separable, why linear layers collapse into one: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- hidden layer, shallow, deep, depth: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- $N$ rows, $d$ features, regression or classification: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- four parts of a learning problem, loss, mean squared error, binary cross-entropy, what linear means: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- linear neuron in short, backpropagation in outline: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- regression as a kind of supervised learning: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- linear regression in the Machine Learning subject, $\theta$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- residual: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- $\mathbb{R}$, line, plane, hyperplane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- dot product, vectorised code: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/

Later posts, to be named as coming later:
- the next post, objective and update rule derived: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- every prediction as one matrix product: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- step and identity drawn side by side with their slopes: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- what a hidden layer adds (week 6): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/
- backpropagation layer by layer (week 6): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- backpropagation worked by hand on a larger network (week 7): /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/

## What problem this solves
- known (link, perceptron): weighted sum, then yes or no. splits two classes with a straight boundary, nothing else
- many problems ask for a number: a price, a temperature, a salary
- same neuron, sum given out as it is, no step: gives a number
- that neuron = linear regression, written as a network. smallest network trained by the method that trains deep ones
- this post: the model and its symbols. how its weights are found: next post (link)

## The four parts, for regression. Figure `parts`
- every learning problem trained this way has four parts (link, week 1):

| Part | Here |
| --- | --- |
| Data | rows whose target $y$ is a number |
| Model | one neuron, no bend |
| Objective | half the squared error, $\frac{1}{2}(y - \hat{y})^2$ for one row |
| Learning algorithm | gradient descent |

- `parts`: the four as boxes, model highlighted. a loop: model passes $\hat{y}$ to the objective, objective passes the loss to the learning algorithm, that sends new $w$ and $b$ back to the model
- data and model: this post. objective and update rule: next post (link)

## Regression: predicting a number
- **regression** = supervised learning, target is a number on a continuous scale, not a class (link)
- in symbols:

$$
\begin{aligned}
&x \in \mathbb{R}^d, \quad y \in \mathbb{R} \\
&f : \mathbb{R}^d \to \mathbb{R}, \quad y \approx f(x)
\end{aligned}
$$

- $\mathbb{R}$ = all real numbers. $\mathbb{R}^d$ = all lists of $d$ real numbers (link). $\in$ = "is in"
- $x$: feature vector of one example, one real number per feature, $d$ features. $y$: one real number, the target
- $f$: what is to be learned. takes a list of $d$ numbers, returns one number. $f : \mathbb{R}^d \to \mathbb{R}$ says exactly that
- examples:
  - price of a house, from size, location (turned into numbers first), number of rooms
  - tomorrow's temperature, from past weather, season, humidity
  - future price of a stock, from past prices and trading volume
- question to the reader: why $\approx$ and not $=$?
- answer: real data carry noise. two people, same years of experience, different salaries, for reasons the data do not record. a function gives one output per input. so no function of experience alone returns both salaries
- aim: predictions close to the targets, a small error left on most examples (figure `fit`, later in the post)

## The model as one neuron. Figure `neuron`
- `neuron`: inputs in a column: 1, $x_1$, $x_2$, dots, $x_d$. weight on each connection: $w_0 = b$, $w_1$, $w_2$, $w_d$. node in two halves: $\Sigma$ (sum) and $f$. under it $f(z) = z$. output $\hat{y}$
- $d + 1$ inputs: $d$ features and the constant 1
- first half, the sum:

$$
\begin{aligned}
z = {} & w_0 \cdot 1 + w_1 x_1 \\
& + w_2 x_2 + \dots + w_d x_d
\end{aligned}
$$

- second half, the activation function $f$: function applied to the sum before it leaves the neuron (link). $\hat{y} = f(z)$ = the prediction
- $w_1$ to $w_d$: weights of the features. $w_0$: multiplies the constant 1, so added whatever the features are = the bias $b$
- why write the bias as a weight on an input that is always 1: one rule then treats all $d + 1$ numbers alike (link, bias as one more weight)
- regression: activation = the **identity function**, $f(z) = z$. output = input. so $\hat{y} = z$. other name: **linear activation**

### Why the identity suits a number. Figure `identity`
- `identity`: two panels, same scale. left $f(z) = z$, line through the origin, slope 1. right its slope $f'(z) = 1$, flat line at height 1 for every $z$
- question before the reasons: what would go wrong with the perceptron's step function here?
- reason 1, the range. identity: output can be any real number, large, small, positive, negative. step: 1 when $z \ge 0$, else 0. two values only. suits yes or no, cannot give a price (link, perceptron)
- reason 2, the slope. identity: slope 1 at every point, so differentiable everywhere (has a slope at every point)
  - gradient descent needs the slope of the loss for each weight. on its way back to the weights that slope is multiplied by the activation's slope
  - times 1: passed on unchanged
  - step: flat everywhere except at the jump, slope 0 there; at the jump, no slope at all. times 0: weights get no direction to move in
  - both drawn side by side in a later post (link, week 3 perceptron rule)
- condition: identity is right for the output neuron that predicts a number. between layers it would let the layers collapse into one (link, activation function)
- one neuron with the identity = exactly the linear regression model: weighted sum of the features plus a bias

## One input: a line
- $d = 1$: $\hat{y} = wx + b$. school line $y = mx + c$ with new names

| Line | Neuron | What it is |
| --- | --- | --- |
| $m$ | $w$ | slope |
| $c$ | $b$ | intercept, the value at $x = 0$ |

- changing $w$ turns the line, changing $b$ moves it up or down (link: drawn with sliders in the week 2 post on the artificial neuron)
- the Machine Learning subject, same model, other letters (link):

| Here | Machine Learning posts |
| --- | --- |
| $w_j$ | $\theta_j$ (theta) |
| $b$ or $w_0$ | $\theta_0$, the intercept |
| $\hat{y} = w^T x$ | $h_\theta(x) = \theta^T x$ |
| learning rate $\eta$ (eta) | $\alpha$ (alpha) |

- learning rate: the number that sets the size of each training step. used from the next post on

## From one feature to many
- one weighted term per feature:

$$
\begin{aligned}
\hat{y} = {} & w_0 + w_1 x_1 + w_2 x_2 \\
& + \dots + w_d x_d
\end{aligned}
$$

| Task | Features | Numbers learned |
| --- | --- | --- |
| Salary | years of experience | 2: $w_0, w_1$ |
| Crop yield | rainfall, fertilizer | 3: $w_0, w_1, w_2$ |
| Energy use | temperature, hour, day | 4: $w_0$ to $w_3$ |

- bias learned in every case. $d$ features: $d + 1$ numbers learned
- shape of the model: 1 feature, a line. 2 features, a flat plane over the two feature axes. more, a hyperplane, the same flat shape in more dimensions (link)

## Symbols for many examples. Figure `index`
- data set: $N$ examples (rows), $d$ features each (link, week 1). one value needs two numbers: which example, which feature
- feature: subscript. example: superscript in brackets
- $x_j^{(i)}$ = value of feature $j$ in example $i$. $y^{(i)}$ = target of example $i$
- `index`: four rows of a crop yield table. $x_1$ rainfall in mm, $x_2$ fertilizer in kg, $y$ yield in tonnes. rows: (120, 30, 3.1), (85, 25, 2.4), (140, 40, 3.8), (60, 20, 1.9). highlighted cell: row 3, column $x_2$, holds 40
- question before the answer: what are $x_2^{(3)}$ and $y^{(3)}$? -> 40 and 3.8
- brackets: a label, not a power. $x^{(2)}$ = example 2. $x^2$ = $x$ squared
- no subscript: $x^{(i)}$ = whole row of example $i$, vector of its $d$ features
- other way of writing, used in week 2 (link, bias as one more weight): $x_{ij}$, two subscripts, $i$ the example, $j$ the feature. same value as $x_j^{(i)}$. this week's posts use $x_j^{(i)}$
- question often asked about

$$
\hat{y}_i = \sum_{j=1}^{d} w_j x_{ij} + b
$$

  - where does the $i$ come from, when the sum runs over $j$ only?
  - sum runs over the features, $j$. $i$ stays fixed: the sum is the prediction for one example, example $i$
  - feature $j$ has one value in each of the $N$ examples, so a second index has to say which. weight $w_j$ has no $i$: same weights for every example
- one feature only: feature index dropped, example number often moves down: $x_i$, $y_i$, $\hat{y}_i$. next post uses this short form (link)

## One example as a dot product. Figure `dot`
- $w = [w_0, w_1, \dots, w_d]^T$, column of weights. $x = [1, x_1, \dots, x_d]^T$, column of inputs, constant 1 first
- $T$ = **transpose**: row becomes column, column becomes row (link). a column can so be printed on one line
- two columns cannot be multiplied as they stand. $w^T$ is a row. row times column of the same length: multiply matching entries, add the products = the **dot product** (link)

$$
\begin{aligned}
\hat{y} &= w^T x \\
&= w_0 \cdot 1 + w_1 x_1 + \dots + w_d x_d
\end{aligned}
$$

- worked example: $w = [0.5, 2, -1]^T$, $x = [1, 3, 2]^T$. let the reader try first
  - first input = constant 1, so $w_0 = 0.5$ = bias. features $x_1 = 3$, $x_2 = 2$, weights 2 and $-1$
  - $0.5 \times 1 + 2 \times 3 + (-1) \times 2 = 0.5 + 6 - 2 = 4.5$. $\hat{y} = 4.5$
- `dot`: the row, the column, one matching pair highlighted (2 and 3). below, the three products and their sum
- second form, bias kept outside. now $w$ and $x$ hold only the $d$ feature entries:

$$
\hat{y} = w^T x + b = \sum_{j=1}^{d} w_j x_j + b
$$

- same number: $b$ is $w_0$, its input is 1. example: $2 \times 3 + (-1) \times 2 + 0.5 = 4.5$
- form with the 1 inside: every parameter is a weight. used later to write all predictions as one matrix product (link)
- in Java, a loop:

```java
double yHat = 0;
for (int j = 0; j < w.length; j++) {
    yHat += w[j] * x[j];   // x[0] is 1, so w[0] is the bias
}
```

- numerical libraries: the vector form as one call, much faster than a loop written by hand when the vectors are long (link, dot product)

## Why the model is called linear
- **linear**: prediction = weighted sum of the inputs. each input times a fixed number, results added (plus the bias). no squares of inputs, no products of two inputs, no other function of them. same meaning as in week 1 (link)
- result: $x_1$ up by 1, other features unchanged: $\hat{y}$ changes by $w_1$, always, whatever the values of the features. slope the same everywhere
- what linear regression assumes about the data: a **linear relationship** between inputs and target. apart from noise, the target goes up or down at a steady rate as each feature changes, the others held fixed
- not the same as **linearly separable**: term of classification. two classes, one straight line or flat boundary splits them (link). a regression target has no classes to split, so the term does not apply

## The fitted line and the true line. Figure `fit`
- `fit`: 16 made-up points, years of experience 0 to 10 across, salary up. dashed line = true. highlighted line = fitted. points off both. line with end ticks = one point's error
- **true relationship**: rule that produced the points. known here only because the data are made up: salary = 2 + 1.5 × experience, random noise added to each point
- **fitted line**: line a learning algorithm finds from the points alone. here salary = 2.96 + 1.20 × experience
- why they differ: 16 noisy points do not pin the true line down exactly. with more points the two usually come closer (condition: the true relationship is a line, as here)
- two kinds of gap:
  - point to fitted line, measured up and down = that point's **error**, $y - \hat{y}$, target minus prediction. same as the residual of the Machine Learning posts (link). positive for a point above the line, negative below. the loss is built from these, training makes them small
  - fitted line to true line: cannot be measured on real data, true relationship unknown. all there is: the data, and the fitted line as an estimate of the relationship
- sign: week 1 wrote the error as $\hat{y} - y$. squared, both give the same loss. this week: $y - \hat{y}$ (next post shows both lead to the same rule)

## No hidden layer yet. Figure `hidden`
- `hidden`: left, this week, three inputs joined straight to one output neuron. right, week 6, a hidden layer of three nodes between
- this week's network: input layer, one output neuron, nothing between
- by the week 1 definitions (link): not even shallow, which needs one hidden layer. depth 1: only the output layer computes
- why start here: small enough to train by hand. one weighted sum, one loss, a slope for each weight in three short steps (next post)
- question: is squared error the loss of every neural network? no. standard for regression. a classifier uses another, such as binary cross-entropy (link)
- question: is the loss measured at every hidden layer? no. at the output: only there does the data give the right value. hidden layers are trained by passing the error back with the chain rule = backpropagation (link). layer by layer in week 6, by hand in week 7 (links). next post: the same backward pass for this smallest network

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\mathbb{R}$, $\mathbb{R}^d$ | "R", "R d": all real numbers; all lists of $d$ real numbers |
| $f : \mathbb{R}^d \to \mathbb{R}$ | "f from R d to R": takes $d$ numbers, gives one |
| $\approx$ | "is approximately equal to" |
| $d$ | "d": the number of features |
| $N$ | "capital N": the number of examples, the rows |
| $w_j$ | "w j": the weight of feature $j$ |
| $w_0$, $b$ | "w zero", "b": the bias, two names for one number |
| $z$ | "z": the weighted sum, bias included |
| $f(z) = z$ | "f of z equals z": the identity activation |
| $y$, $\hat{y}$ | "y", "y hat": the target, the prediction |
| $x_j^{(i)}$ | "x j of example i": value of feature $j$ in example $i$ |
| $w^T x$ | "w transpose x": the dot product of weights and inputs |

## To remember
- regression: predict a number. learn $f : \mathbb{R}^d \to \mathbb{R}$ with $y \approx f(x)$. $\approx$ because of noise
- linear regression = one neuron, identity activation $f(z) = z$. any real number can come out. slope 1 passes the gradient on unchanged
- bias = weight $w_0$ on an input that is always 1. $d$ features: $d + 1$ numbers learned
- one feature: a line. weight = slope, bias = intercept
- $x_j^{(i)}$: subscript the feature, bracketed superscript the example
- one prediction = dot product $\hat{y} = w^T x$
- linear = weighted sum of the inputs. linearly separable = classification term, does not describe a regression model

## Test yourself
1. monthly rent of a flat from area, floor, distance to the nearest metro station, age. write the neuron's formula. how many numbers does training learn? -> $\hat{y} = w_0 + w_1 x_1 + w_2 x_2 + w_3 x_3 + w_4 x_4$, $x_1$ area, $x_2$ floor, $x_3$ distance, $x_4$ age. five: four weights and the bias $w_0$
2. $w = [2, 0.5, -1]^T$, $x = [1, 6, 1.5]^T$, first input the constant 1. work out $w^T x$. which number is the bias? $\hat{y}$ if the bias were 0? -> $2 \times 1 + 0.5 \times 6 + (-1) \times 1.5 = 2 + 3 - 1.5 = 3.5$. bias $w_0 = 2$. with bias 0: $3 - 1.5 = 1.5$
3. 100 houses, features in this order: size, rooms, age. what is $x_3^{(42)}$? in $w_1 x_{i1} + w_2 x_{i2} + w_3 x_{i3} + b$, which index changes from term to term, which stays fixed, and why? -> age of house 42. $j$, the feature, runs 1 to 3. $i$ fixed: prediction for one house, house $i$
4. "linear relationship" or "linearly separable"? (a) electricity use rises by about the same amount for every extra degree. (b) plot of two blood test results, one straight line puts every healthy patient on one side, every sick patient on the other. (c) a neuron predicts a house price as a weighted sum of size and age -> (a) linear relationship. (b) linearly separable, two classes split by a line. (c) linear relationship, assumed by the model. a price has no classes
5. house price neuron with the step function in place of the identity. two things that go wrong -> output only 0 or 1, cannot be a price. slope 0 everywhere except at the jump, where there is none: gradient descent gets no direction for the weights. identity: slope 1 everywhere
6. this week's network: how many hidden layers, what depth, is it deep? -> none. depth 1, only the output layer computes. not deep, not even shallow, which needs one hidden layer
7. draw from memory the neuron for two features: inputs with the constant, weights, the two halves of the neuron, output. mark the bias -> three input circles 1, $x_1$, $x_2$. connections $w_0$, $w_1$, $w_2$. node with a sum half and an $f$ half, $f(z) = z$. output $\hat{y}$. $w_0$, on the constant 1, is the bias. compare with the figure of one neuron in this post
