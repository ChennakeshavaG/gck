# Facts for "The perceptron rule against gradient descent, and one neuron trained in TensorFlow"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- perceptron rule, hand runs, epoch in a perceptron run, gates in NumPy, convergence theorem, why the rule is not the slope of the squared error: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- perceptron, step function: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- XOR, activation function: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- hidden layers bend the boundary: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/
- linear neuron, identity activation, bias as weight on a constant 1: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- update rule by the chain rule, three local derivatives: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- batch gradient descent, $\hat{y} = Xw$, the NumPy loop for any number of features: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- learning rate, loss bowl, one step by hand, trying several rates (grid search): /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- mean squared error and its root, RMSE: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- backpropagation in outline: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- z-score standardization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- training and test sets: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- batch, stochastic, mini-batch compared: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- a curve from linear regression, by adding powers of $x$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- correlation in pictures: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- variance and standard deviation: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/

Later posts, to be named as coming later:
- the next post, why scaling helps, scores, when to stop: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- week 4, stochastic gradient descent with numbers: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- week 4, data leakage: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- week 6, networks with a hidden layer: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/
- automatic differentiation in full, in the maths subject: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/03-computation-graphs-and-automatic-differentiation/

## What problem this solves
- two update rules met so far: perceptron's (link, week 2), gradient descent's (link, chain rule post). nearly the same formula. are they the same rule?
- short answer: same formula, different output $\hat{y}$, different origin
- then: gradient descent as a real program. TensorFlow, one neuron, 392 real cars, fuel economy from engine power
- each line of the program = a step already derived. each number it prints can be explained

## Two rules that look alike. Figure `rules`
- letters: $N$ examples (rows), $d$ inputs (features). here $d = 1$, so $x_i$ = the input of example $i$, $y_i$ its target
- error $e_i = y_i - \hat{y}_i$, target minus prediction. $w$ weight, $b$ bias, $\eta$ (eta) learning rate
- perceptron, one example at a time:

$$
\begin{aligned}
w &\leftarrow w + \eta \, (y_i - \hat{y}_i) \, x_i \\
b &\leftarrow b + \eta \, (y_i - \hat{y}_i)
\end{aligned}
$$

- batch gradient descent, all $N$ examples, then one move (link, matrix form; loss = half the mean squared error):

$$
\begin{aligned}
w &\leftarrow w + \frac{\eta}{N} \sum_{i=1}^{N} (y_i - \hat{y}_i) \, x_i \\
b &\leftarrow b + \frac{\eta}{N} \sum_{i=1}^{N} (y_i - \hat{y}_i)
\end{aligned}
$$

- both: learning rate times error times input
- `rules`: both as code, one box each, the sum and the division by $N$ underlined
- several inputs: the same line for every weight, each with its own input
- no $x$ in the bias line: bias = weight on an input that is always 1 (link), times 1 changes nothing
- gradient descent often written without the $\frac{1}{N}$: for a fixed $N$, dividing by it = a smaller learning rate, so it can be folded into $\eta$

## What really differs. Figure `outputs`
Gradient descent, one example at a time, on a linear neuron ($\hat{y} = wx + b$):
- loss of one example $L_i = \frac{1}{2}e_i^2$. slope $\partial L_i / \partial w = -e_i x_i$ (link, chain rule post). one step down:

$$
\begin{aligned}
w &\leftarrow w - \eta \, (-e_i x_i) \\
&= w + \eta \, (y_i - \hat{y}_i) \, x_i
\end{aligned}
$$

- symbol for symbol the perceptron's line
- name: **LMS rule** (least mean squares), also **Widrow-Hoff rule**, after the two engineers who published it in 1960. for a linear neuron
- updating after every example: **stochastic gradient descent** (links: week 4 with numbers; Machine Learning post, compared with batch)

So the formula is the same. the difference: how $\hat{y}$ is computed
- `outputs`: left, the step of the perceptron: two flat parts, slope 0 on both, output 0 or 1. right, the identity of the linear neuron: slope 1, any output
- perceptron: weighted sum $z = wx + b$, then a step: $\hat{y} = 1$ when $z \ge 0$, else 0 (link)
- consequence 1: with targets 0 and 1 its error is only $-1$, 0 or 1. right answer: no change. wrong answer: weight moves by $\eta x_i$, up or down, however far $z$ was from 0
- linear neuron: error any size, step grows with it
- consequence 2: slope of the step is 0 on both flat parts, no slope at the jump. chain rule multiplies by it: product 0. gradient descent on the squared error would never move the weights of a step neuron (link, week 2)
- so the perceptron rule does not come from the squared error. written down directly, as a rule that corrects mistakes
- its own guarantee: finite set of rows, a straight line (flat boundary) can split the two classes: it stops after a finite number of updates. no such line: it never stops by itself (link)
- "not gradient descent" means exactly this: shape of the LMS update, but the squared error with a step output does not produce it
- deeper: it is gradient descent, one example at a time, on another loss: the **perceptron criterion**. only wrong rows count, each by how far its $z$ is from 0

| | Perceptron | Gradient descent |
| --- | --- | --- |
| Output | step: 0 or 1 | identity: any number |
| Error | $-1$, 0, 1 | any size |
| Rows per update | one | all $N$ (batch) or one (LMS) |
| Weights move | after a wrong answer | whenever the slope is not 0 |
| Comes from | fixing mistakes | slope of a loss |
| Trains | one neuron, separable classes | networks with slopes |

(three columns: keep the cells this short)

- last row = why deep networks use gradient descent: every function in the network has a usable slope, then backpropagation finds the slope for every weight (link). a hidden step neuron has no target of its own and passes back slope 0
- where the plus sign and the $x$ belong: beside the error $y - \hat{y}$. never beside a derivative: the derivative already holds the $x$, and takes a minus (link, week 2, shows what goes wrong)

## The program in one picture. Figure `pipeline`
- a Jupyter notebook: Python cells run one after another, each shows its output
- TensorFlow: Python library for building and training neural networks
- model: one neuron, no hidden layer, identity activation, $\hat{y} = wx + b$ (link)
- `pipeline`: seven steps: load, pick columns, split, scale, train (highlighted), test, plot
- training = a loop of 200 batch updates

## The data: horsepower in, MPG out
- Auto MPG: public table of cars from the 1970s and early 1980s, downloaded from the UC Irvine machine learning repository
- eight columns: MPG, cylinders, displacement, horsepower, weight, acceleration, model year, origin
- MPG = miles per gallon: how far a car goes on one US gallon of fuel
- missing horsepower values are typed as `?` in the file. `na_values="?"` in `pd.read_csv` reads them as missing, `dropna()` removes those rows. 392 cars left
- two columns kept. **horsepower = input $x$, MPG = target $y$**. fuel economy predicted from engine power, not the other way round
- first five cars:

| Car | Horsepower, $x$ | MPG, $y$ |
| --- | --- | --- |
| 1 | 130 | 18 |
| 2 | 165 | 15 |
| 3 | 150 | 18 |
| 4 | 150 | 16 |
| 5 | 140 | 17 |

(narrow, fits)

```python
X = df[["horsepower"]].values.astype("float32")
y = df[["mpg"]].values.astype("float32")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
```

- double brackets: keeps a table with one column, shape 392 by 1, as the scaler and the matrix product need
- `train_test_split`: shuffles the rows, keeps 20 percent back as the test set (link). 313 cars to train on, 79 to test
- `random_state=42`: fixes the shuffle, like a fixed seed in a unit test. every run gets the same split

## Scaling both columns. Figure `scaler`

```python
x_scaler = StandardScaler()
y_scaler = StandardScaler()

X_train_s = x_scaler.fit_transform(X_train)
X_test_s = x_scaler.transform(X_test)

y_train_s = y_scaler.fit_transform(y_train)
y_test_s = y_scaler.transform(y_test)
```

- `StandardScaler` (scikit-learn): z-score standardization (link). each value minus the column's mean, divided by its standard deviation. the training column then has mean 0, standard deviation 1
- `fit_transform`: learns the mean and standard deviation, then applies them. `transform`: applies numbers already learned
- question to the reader before the reason: why is `fit_transform` not called on the test rows?
- test cars stand for cars never seen. nothing about them, not even their average, may shape the model. breaking this = data leakage (link, later)
- test columns come out near mean 0 and standard deviation 1, not exactly
- `scaler`: training rows go into "fit mean and sd", the result goes to both "scale training" and "scale test". test rows not used to fit
- MPG scaled too. consequence: training loss is in standardized units. predictions must be turned back to MPG (`inverse_transform`) before a test error in miles per gallon
- why scaling helps gradient descent: next post (link). its effect on the learning rate: further down this post
- side effect: both training columns have mean 0, so the best line passes through $(0, 0)$, best bias 0. bias starts at 0, its slope there is 0 whatever $w$ is. so $b$ never moves here (apart from rounding), all learning is in $w$

## The neuron and the loss in code

```python
w = tf.Variable(tf.random.normal([1, 1], stddev=0.01), dtype=tf.float32, name="weight")
b = tf.Variable(tf.zeros([1], dtype=tf.float32), name="bias")

def forward(X):
    return X @ w + b

def mse_loss(y_true, y_pred):
    return tf.reduce_mean(tf.square(y_true - y_pred))
```

- `tf.Variable`: a value TensorFlow may change during training
- `w`: 1 by 1 matrix, one random number near 0 (normal distribution, mean 0, standard deviation 0.01). `b`: starts at 0
- `forward` = the neuron. `X @ w` = matrix product: 313 by 1 times 1 by 1 gives 313 predictions at once. $\hat{y} = Xw$ (link, matrix form), bias added separately in place of a column of ones
- `mse_loss`: squares each error, takes the mean:

$$
L = \frac{1}{N} \sum_{i=1}^{N} (y_i - \hat{y}_i)^2
$$

- here $N = 313$
- no half here. the earlier posts of the week: $J = \frac{1}{2N} \sum e_i^2$. slope of $e^2$ is $2e$, slope of $\frac{1}{2}e^2$ is $e$. so every gradient twice as large:

$$
\frac{\partial L}{\partial w} = -\frac{2}{N} \sum_{i=1}^{N} e_i x_i
$$

- rate 0.05 with this loss moves the weights exactly as far as 0.1 with the half. lowest point the same

## The training loop, and what the tape does. Figure `tape`
(use `tape` as the figure's name: other pages link to it)

```python
X_train_tf = tf.constant(X_train_s, dtype=tf.float32)
y_train_tf = tf.constant(y_train_s, dtype=tf.float32)

eta = 0.05
epochs = 200
for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        y_pred = forward(X_train_tf)
        loss = mse_loss(y_train_tf, y_pred)
    dw, db = tape.gradient(loss, [w, b])
    w.assign_sub(eta * dw)
    b.assign_sub(eta * db)
```

- first two lines: the scaled training columns as TensorFlow arrays, fixed values
- each time round: predict all 313 cars, measure the loss, find both gradients, move both parameters once
- `assign_sub`: subtract in place. `w.assign_sub(eta * dw)` is `w -= eta * dw`, i.e. $w \leftarrow w - \eta \, \partial L / \partial w$
- both gradients found before either parameter moves
- full program also stores each loss, prints it at epoch 1 and every 20th epoch

Question: is `tape.gradient` built in, does it work out the derivatives? yes
- inside the `with` block `tf.GradientTape` records every operation that involves `w` or `b`, in order
- `tape.gradient(loss, [w, b])` walks the record backwards, multiplies by the local slope of each operation: the chain rule (link, chain rule post)
- so the loss must be computed inside the block. outside it nothing is recorded
- **automatic differentiation**: working out derivatives from a record of the computation (link, in full in the maths subject). every deep learning library has it. for a network's loss it is backpropagation, done for you
- `tape`: four boxes: x, w, b; ŷ = w·x + b; e = y - ŷ; L = mean(e²). solid arrows down = forward. dashed arrows up = backward, each with its local slope: 2e/N, -1, x (and 1 for b). bottom, highlighted: dL/dw = -2/N · sum(e·x)
- why learn the hand derivation then: it shows what the call returns, and lets a wrong gradient or a strange loss curve be recognised

Same loop without TensorFlow, hand-derived gradients (goes on from the scaling code, needs `import numpy as np`):

```python
x, y = X_train_s[:, 0], y_train_s[:, 0]   # 313 standardized values each
w, b, eta = 0.0, 0.0, 0.05
for epoch in range(1, 201):
    y_hat = w * x + b                      # forward pass
    e = y - y_hat                          # target minus prediction
    loss = np.mean(e ** 2)                 # MSE, no half
    dw = -2 * np.mean(e * x)               # -e*x, doubled for the missing half
    db = -2 * np.mean(e)                   # -e, doubled
    w -= eta * dw
    b -= eta * db
```

- from $w = 0.0128$, first weight of the TensorFlow run: the same printed losses, to within 0.000001
- from $w = 0$, as written: first loss exactly 1 (apart from rounding), settles at the same 0.387881
- one feature only, so no `X.T`. any number of features: the NumPy loop in the matrix form post (link)
- where the tape is worth it: many layers, where hand gradients would take pages

## Epochs: one pass over the data. Figure `epochs`
(use exactly "Epochs: one pass over the data" as the heading of this section: other pages link to it)
- **epoch**: one pass over all the training rows. each row used once. same meaning in the perceptron runs (link)
- an update (also: a step, an iteration) = one change of the weights. an epoch is not the same thing as an update
- how many updates in one epoch: depends on how many rows are read before each move

| Method | Rows per update | Updates per epoch, 313 rows |
| --- | --- | --- |
| batch | all 313 | 1 |
| one at a time (LMS) | 1 | 313 |
| mini-batch of 32 | 32 | 10 |

(short headers, for example "Rows read" and "Updates")

- 313 / 32 = 9.78, so 10: nine full groups of 32 and a last one of 25. mini-batch: small group of rows per update (link, week 4)
- perceptron: also one row at a time, but only the wrong rows change the weights
- `epochs`: a strip = the 313 training rows, a diamond = one update. batch: one diamond at the end. one at a time: a diamond after each row
- this program: batch descent, one epoch = one update, 200 epochs = 200 updates. one at a time, the same 200 epochs: $313 \times 200 = 62{,}600$ updates
- every row is read once per epoch in each method: reading cost about the same, number of updates very different
- the one-point example worked by hand (link, learning rate post): one row, one update, so one epoch of a data set with one row

Question: a new learning rate, do the epochs start again? yes
- each rate gets its own full run: same starting weights, same 200 epochs. then the loss curves are compared (grid search, link)

Question: are there standard learning rates?
- 0.1, 0.01, 0.001: common first tries, because they have worked on many problems. habits, not standards
- a rule of thumb: small data, small rate; large data, larger rate. not a law. the loss is a mean, so more rows of the same kind do not by themselves change how large a step is safe
- what sets the safe range more directly: the scale of the features
- these standardized columns, this loss: any rate above 0 and below 1 settles. above 1 the loss grows (shown below)
- raw horsepower, this loss without the half:
  - steepness of the bowl in $w$ (how fast its slope changes) = 2 × mean of $x^2$
  - a step is safe only while $\eta$ is below 2 / steepness, so below about 1 / mean of $x^2$
  - horsepower around 100, $x^2$ around 10,000: rate below about 0.0001
  - steepness in $b$ is only 2 (its input is always 1), about 10,000 times less. at so small a rate the bias moves a tiny part of the way each epoch: a very long time to settle
  - that is why both columns are standardized first

## Reading the output

| Epoch | Training MSE |
| --- | --- |
| 1 | 1.020252 |
| 20 | 0.399420 |
| 40 | 0.388051 |
| 60 | 0.387883 |
| 80 to 200 | 0.387881 |

- standardized units. each loss measured before that epoch's update
- three questions to the reader before the explanations: why does it start near 1? why does it stop at 0.388? why so fast?

Why it starts near 1:
- $w$ near 0, $b = 0$: every prediction near 0 = the mean of standardized MPG
- MSE of predicting the mean = the **variance**, mean squared distance from the mean (link). standardized column: variance 1
- 1.02 and not 1.00: random starting weight about $+0.013$ tilts the line slightly the wrong way. more horsepower goes with fewer miles per gallon

Why it stops at 0.388:
- **correlation coefficient** $r$: number from $-1$ to 1, how closely points follow a straight line, sign = rising or falling (link, pictures). for two standardized columns: mean of $x$ times $y$
- both columns standardized on the same rows, $b = 0$. multiply out the loss: mean of $y^2$ is 1, mean of $xy$ is $r$, mean of $x^2$ is 1

$$
\begin{aligned}
L(w) &= 1 - 2rw + w^2 \\
&= (1 - r^2) + (w - r)^2
\end{aligned}
$$

- second line: completing the square. first part fixed, second part is 0 at $w = r$
- so best weight $w = r$, lowest MSE of any straight line $1 - r^2$
- $1 - r^2 = 0.388$ gives $r^2 = 0.612$, $r = -0.78$ on the training cars (negative: line falls)
- meaning: one standard deviation more horsepower, prediction 0.78 of a standard deviation less MPG. in raw units about 0.16 MPG less per extra horsepower (the plotted line falls 29 MPG over 179 horsepower)
- flat curve = the bottom of the bowl. training has **converged**. no learning rate, no number of epochs takes a straight line lower on these rows
- a rate too small looks different: curve still sloping down at epoch 200

How fast it gets there:
- slope $\partial L / \partial w = 2(w - r)$. one update:

$$
\begin{aligned}
w_{\text{new}} - r &= w - 2\eta \, (w - r) - r \\
&= (1 - 2\eta)(w - r)
\end{aligned}
$$

- each epoch multiplies the distance from the best weight by $1 - 2\eta$. at 0.05: 0.9
- extra loss above 0.388 = that distance squared: multiplied by $0.9^2 = 0.81$
- extra loss: 0.632 at epoch 1, 0.0115 at epoch 20, 0.0002 at epoch 40. looks flat from about epoch 40. by epoch 80 no change in six decimals
- same line explains the learning rate (standardized columns, loss without the half):
  - $\eta = 0.5$: factor 0, best weight in one epoch
  - between 0.5 and 1: factor negative, crosses the best weight each time, still settles
  - $\eta = 1$: factor $-1$, swings from side to side for ever, loss stuck
  - above 1: distance grows, diverges
- with the half in the loss the factor is $1 - \eta$

The test error:
- 79 test cars, predictions turned back to MPG with `inverse_transform`: MSE 22.15 MPG squared
- square root, RMSE (link): 4.7. typical prediction about 4.7 MPG off
- training 0.388 is in standardized units, so 0.388 and 22.15 cannot be compared as they stand
- what 0.388 says: the line leaves about 39 percent of the variance of the training cars' MPG unexplained, explains about 61 percent

## The two plots. Figures `loss`, `fit`
- `loss`: training loss over 200 epochs, printed values as rings. falls fast from 1.020, on the dashed line 0.388 from about epoch 40
- flat long before 200: training could have stopped much earlier. when to stop: next post (link)
- `fit`: 34 made-up cars with the shape of the real plot, best straight line through them. at 229 horsepower the car does 14 MPG, line says 8: 6 MPG too low
- the program's own plot: line from about 33 MPG at 46 horsepower to about 4 MPG at 225. steeper than in the figure
- no test car does under about 10 MPG. test cars level off at 12 to 15 MPG at high horsepower. line far too low there
- points follow a curve. one neuron with the identity can only draw a straight line. more training does not help
- a curve needs a bend: activation function and hidden layer (links, week 2). such networks trained in week 6 (link)
- another way: horsepower squared as a second input, polynomial regression (link)

## Beside the perceptron program of week 2
- that program: perceptron rule on three gates (link). OR learned in 5 epochs, AND in 7
- XOR never: after 100 epochs predicts 1, 0, 0, 0 for targets 0, 1, 1, 0. one of four right, accuracy 0.25 (link)
- no derivative anywhere in that program
- car program: gradient descent rule. error of any size, each step from the slope of the loss. the same method can train the hidden layers that XOR needs

## Try it. Demo `trainlive`
- the same neuron on the 34 made-up cars, standardized the same way, same loss, batch updates, start $w = 0$, $b = 0$
- upper panel: cars and line, in horsepower and MPG. dashed: starting line, the mean. lower panel: training MSE after each epoch, dashed line = lowest a straight line can reach
- controls: learning rate track from 0.001 to 1.5 with buttons "lower" and "higher", "1 epoch", "20 epochs", "start again". a new rate starts the run again. at most 200 epochs
- try 1: rate 0.05, tap "20 epochs" a few times, loss flattens on the dashed line
- try 2: before running 0.5, 1 and 1.5, predict each with the factor $1 - 2\eta$
- try 3: 0.001: still far from the bottom after 200 epochs (MSE 0.63)
- after the demo, the answers: made-up cars a little closer to a line, lowest MSE about 0.33, not 0.388. 0.5 arrives in one epoch. 1 swings for ever between two slopes, MSE stuck at 1. 1.5: factor $-2$, runs away

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_i$, $y_i$, $\hat{y}_i$ | "x i", "y i", "y hat i": input, target, prediction of example $i$ |
| $e_i$ | "e i": the error, target minus prediction |
| $w$, $b$ | "w", "b": the weight, the bias |
| $z$ | "z": the weighted sum, before the step |
| $N$, $d$ | "capital N", "d": number of examples, number of inputs |
| $\eta$ | "eta": the learning rate |
| $\leftarrow$ | "becomes" |
| $L_i$ | "L i": loss of one example, half its squared error |
| $L$ | "L": the program's loss, mean squared error, no half |
| $J$ | "J": the cost of the earlier posts, with the half |
| $\partial L / \partial w$ | "partial L by partial w": slope of the loss as only $w$ changes |
| $r$ | "r": the correlation coefficient |

## To remember
- perceptron rule = same formula as gradient descent on one linear neuron, one example at a time (LMS, Widrow-Hoff). batch: sum over all $N$, divided by $N$
- difference = the output. step: error $-1$, 0 or 1, slope 0, so the rule cannot come from the slope of the squared error. gradient descent needs slopes, and with them trains deep networks
- epoch = one pass over the training rows. batch: 1 update per epoch. one at a time: one per row
- `tf.GradientTape` records the forward pass, runs the chain rule backwards: automatic differentiation. `assign_sub` = the update
- loss without the half: gradients doubled, 0.05 acts like 0.1
- fit the scaler on the training rows only
- standardized columns: training MSE starts near 1, stops at $1 - r^2$, here 0.388. flat there = converged. test RMSE 4.7 MPG
- each epoch multiplies the distance from the best weight by $1 - 2\eta$
- one neuron = a straight line. these cars follow a curve

## Test yourself
1. linear neuron, $w = 0.5$, $b = 1$, $\eta = 0.1$. one example $x = 2$, $y = 4$. one LMS update; is the new prediction closer to 4? then a perceptron, same $w$, $b$, $\eta$, same $x$, target 0: apply its rule. why could that step not come from gradient descent on the squared error? -> LMS: $\hat{y} = 0.5 \times 2 + 1 = 2$, $e = 2$. $w = 0.5 + 0.1 \times 2 \times 2 = 0.9$, $b = 1 + 0.1 \times 2 = 1.2$. new $\hat{y} = 3.0$, closer. perceptron: $z = 2 \ge 0$, $\hat{y} = 1$, $e = 0 - 1 = -1$. $w = 0.5 - 0.2 = 0.3$, $b = 1 - 0.1 = 0.9$. now $z = 1.5$, still at least 0, answer still 1: more corrections needed on later passes. step has slope 0 on both sides of the jump, chain gives 0, gradient descent would not move the weights (link, week 2)
2. 313 rows, 200 epochs, batch descent. how many updates? same epochs with the LMS rule? -> 200, one per epoch. $313 \times 200 = 62{,}600$, one per row per epoch
3. three runs of this program. (a) loss still falling steadily at epoch 200. (b) flat at 0.388 since about epoch 60. (c) rises every epoch. match: rate too small, converged, rate too large. what to change? -> (a) too small: raise it, or run longer. (b) converged: lowest MSE of a straight line here, more epochs or another rate change nothing. better fit needs a different model. (c) too large: lower it, below 1 for these standardized columns
4. someone puts the half into `mse_loss`, keeps $\eta = 0.05$. gradients? lowest point? speed? which rate gives back the original run? -> gradients halve. lowest point does not move: every loss value halved, same best $w$ and $b$. slower: distance shrinks by $1 - \eta = 0.95$ per epoch, not 0.9. rate 0.1 gives the original run
5. training loss starts at 1.020, not 1.000. use the lowest value 0.388 and best weight $r = -0.78$ to explain the extra 0.02. first loss from $w = 0$? -> extra loss above the lowest = distance from the best weight, squared. start about $+0.0128$, wrong side of 0. distance $0.0128 + 0.7824 = 0.795$, squared 0.632. $0.388 + 0.632 = 1.020$. from $w = 0$: distance 0.7824, squared 0.612, $0.388 + 0.612 = 1$: the variance of a standardized column
6. from memory, draw the chain the tape records for one neuron, from $w$, $x$, $b$ to the loss. local slope beside each backward arrow. multiply for $\partial L / \partial w$, one row -> forward: $\hat{y} = wx + b$, then $e = y - \hat{y}$, then $e^2$. backward: $2e$, then $-1$, then $x$ (1 for $b$). product $-2ex$. mean over the $N$ rows: $-\frac{2}{N} \sum e_i x_i$. with $\frac{1}{2}e^2$: $-ex$ (link, chain rule post)
