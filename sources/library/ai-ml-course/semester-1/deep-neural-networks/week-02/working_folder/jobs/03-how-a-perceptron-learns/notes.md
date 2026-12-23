# Facts for "Logic gates, and how a perceptron learns its weights"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the perceptron, step, logic gate, truth table, AND by hand, one condition per row, decision boundary, vertical line when $w_2 = 0$: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- bias as $w_0$ on an input 1, linearly separable, chain rule, a worked chain with slopes: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- gradient descent, learning rate written $\alpha$, minus sign on both sides of the lowest point: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/

Later posts, to be named as coming later:
- XOR, why no line exists, activation functions, sigmoid: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- update rule by the chain rule, link by link: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- loss bowl, learning rate in full, the same one step with a half in the loss: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- the two rules side by side, then one neuron trained on real data: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- the sigmoid neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/

## What problem this solves
- known (link, perceptron): $z = w_1 x_1 + w_2 x_2 + b$, output $\hat{y} = 1$ if $z \ge 0$, else 0. AND weights were picked by hand
- other gates: same perceptron, other numbers
- two inputs, four rows: by hand is possible. a hundred inputs or thousands of rows: not. need a method that finds the weights from the rows
- the method: perceptron learning algorithm. after each wrong row, a small change to the weights
- its rule looks like gradient descent, which trains almost every larger network. different rule. the difference explains why later networks drop the step

## OR from its truth table, one condition per row
- OR: 1 when at least one input is 1. question to the reader first: write its truth table, look for $w_1$, $w_2$, $b$
- same method as for AND (link, perceptron post): rows with target 0 need $z < 0$, rows with target 1 need $z \ge 0$

| Row, target | $z$ | OR needs |
| --- | --- | --- |
| (0, 0), 0 | $b$ | $b < 0$ |
| (0, 1), 1 | $w_2 + b$ | $w_2 + b \ge 0$ |
| (1, 0), 1 | $w_1 + b$ | $w_1 + b \ge 0$ |
| (1, 1), 1 | $w_1 + w_2 + b$ | $w_1 + w_2 + b \ge 0$ |

- pick $b = -1$: meets the first. then $w_1 \ge 1$ and $w_2 \ge 1$. fourth then holds by itself: $w_1 + w_2 - 1 \ge 1$
- fourth never adds anything for OR: from rows 2 and 3, $w_1 \ge -b$ and $w_2 \ge -b$, so $w_1 + w_2 + b \ge -b > 0$
- take $w_1 = w_2 = 2$, $b = -1$: $z = -1, 1, 1, 3$. outputs 0, 1, 1, 1 = OR
- $w_1 = w_2 = 1$, $b = -0.5$ also meets all four: $z = -0.5, 0.5, 0.5, 1.5$. it is the first set halved. multiplying all three numbers by the same positive number changes no output (link, perceptron post)
- any numbers that meet all four conditions compute OR
- the method works for any gate. if no numbers meet all the conditions, no single perceptron computes the gate: XOR (link, later)

## NAND and NOR: the same lines, turned round. Figure `gates`
- **NAND** ("not AND"): 0 only when both inputs are 1. **NOR** ("not OR"): 1 only when both are 0

| Gate | $w_1$, $w_2$, $b$ | $z$ for the four rows |
| --- | --- | --- |
| AND | $1, 1, -1.5$ | $-1.5, -0.5, -0.5, 0.5$ |
| OR | $1, 1, -0.5$ | $-0.5, 0.5, 0.5, 1.5$ |
| NAND | $-1, -1, 1.5$ | $1.5, 0.5, 0.5, -0.5$ |
| NOR | $-1, -1, 0.5$ | $0.5, -0.5, -0.5, -1.5$ |

- rows in table order (0, 0), (0, 1), (1, 0), (1, 1). outputs, 1 where $z \ge 0$: AND 0, 0, 0, 1. OR 0, 1, 1, 1. NAND 1, 1, 1, 0. NOR 1, 0, 0, 0. each matches its gate
- `gates`: four small plots of the four corners. triangle = target 1, square = target 0. shaded side = perceptron says 1. AND and NAND share one line, shading on opposite sides. OR and NOR share another
- OR mirrors AND. AND: three rows of class 0, one of class 1, line cuts off (1, 1). OR: one row of class 0, three of class 1, line cuts off (0, 0)
- rule: all three numbers times $-1$ turns every $z$ into $-z$. line $z = 0$ stays. every output flips, **as long as no row sits exactly on the line**
- why the condition: a row with $z = 0$ keeps $z = 0$ and still gives 1. example: $w = (1, 1)$, $b = -1$ computes OR with $z = -1, 0, 0, 1$. negated, $w = (-1, -1)$, $b = 1$ gives $z = 1, 0, 0, -1$, outputs 1, 1, 1, 0 = NAND, not NOR

### NOT has one input
- **NOT**: 0 gives 1, 1 gives 0. one weight and a bias: $z = w_1 x_1 + b$
- conditions: input 0 needs $b \ge 0$. input 1 needs $w_1 + b < 0$
- $w_1 = -1$, $b = 0$: $z = 0$ and $-1$, outputs 1 and 0 = NOT
- one input: decision boundary = a single point on the axis (when $w_1 \ne 0$). here $x_1 = 0$, where the input 0 sits. counts as 1 because $z = 0$ does
- $b = 0.5$: point moves to $x_1 = 0.5$, halfway between the inputs. also NOT

## The bias as one more weight. Figure `neuron0`
- one-line reminder with link (week 1 post): bias = a weight $w_0$ on an extra input $x_0$ that is always 1. $d$ = number of inputs

$$
\begin{aligned}
z &= w_0 x_0 + w_1 x_1 + \dots + w_d x_d \\
  &= \mathbf{w}^\top \tilde{\mathbf{x}}
\end{aligned}
$$

- $\mathbf{w} = (w_0, w_1, \dots, w_d)$: bias and the $d$ weights. $\tilde{\mathbf{x}} = (1, x_1, \dots, x_d)$: input with a 1 in front. $\mathbf{w}^\top \tilde{\mathbf{x}}$: dot product, multiply matching entries and add
- $w_0 = b$, same thing. some books mix the two: draw a weight $b$ on the input 1, write $w_0 x_0$ in the formula. some call the sum $h$: same as $z$
- `neuron0`: neuron with inputs $x_0 = 1$ (highlighted, weight $w_0 = b$), $x_1$, $x_2$. arrow: forward
- why it helps here: one update rule then covers the weights and the bias
- in the rest of the post: $b$ for the bias, and $\mathbf{w}$, written $w$ in the tables, for the other weights only, as in $w = (1, 1)$, $b = -1$

## The perceptron learning algorithm. Figure `push`
- finds the weights from the rows. steps:
  1. weights and bias start at 0, or at small random numbers. choose a learning rate $\eta$
  2. rows one at a time. compute $z$ and $\hat{y}$
  3. $\hat{y} = y$: change nothing. $\hat{y} \ne y$: change every weight and the bias by the rule
  4. after the last row: anything changed in this pass? then go through all rows again. a whole pass with no change: stop
- **epoch**: one pass through all the rows
- rule:

$$
\begin{aligned}
w_i &\leftarrow w_i + \eta\,(y - \hat{y})\,x_i \\
b &\leftarrow b + \eta\,(y - \hat{y})
\end{aligned}
$$

- arrow = "becomes": right side with the old values, stored as the new
- $y$: target of the row, many books write $t$. $\hat{y}$: what the perceptron said. $x_i$: input $i$ of that row. $\eta$ ("eta"): **learning rate**, small positive number, size of each change. same role as $\alpha$ in gradient descent (link)
- bias line = weight line with $x_0 = 1$
- the next row uses the changed weights at once, inside the same epoch
- comparison for a programmer: a failing test suite. fix each failing test as it comes up. one fix can break a test that passed. so run the whole suite again. stop when a full run passes

### Why the change goes the right way
- $y$ and $\hat{y}$ are 0 or 1, so $y - \hat{y}$ is $+1$, $-1$ or 0
- 0: row right, nothing changes
- $+1$: said 0, should say 1. each weight grows by $\eta x_i$, bias by $\eta$. $z$ of this row rises
- $-1$: said 1, should say 0. same amounts subtracted. $z$ of this row falls
- input 0: adds nothing to $z$, so its weight had no part in the mistake. rule leaves it alone
- how far $z$ moves. let $c = \eta(y - \hat{y})$, the change ("c" for change). new weight $w_i + c x_i$, new bias $b + c$. put into the sum for the same row:

$$
\begin{aligned}
z_{\text{new}} &= \sum_{i=1}^{d} (w_i + c x_i)\, x_i + b + c \\
&= z + c\,(x_1^2 + \dots + x_d^2 + 1)
\end{aligned}
$$

- bracket: squares plus 1, so at least 1. $z$ always moves the way the target asks
- row (1, 0), $c = +1$: bracket $1 + 0 + 1 = 2$, $z$ rises by 2. row (0, 0), $c = -1$: bracket 1, $z$ falls by 1
- `push`: two updates from the OR run further down. row (1, 0): $z$ from $-1$ to $+1$, across 0. row (0, 0): $z$ from 0 to $-1$
- one update may not carry $z$ across 0. row still wrong in the next epoch, pushed again
- a change for one row also moves $z$ of other rows, can turn a right one wrong
- **learning rate, start at 0**: every weight, the bias and so every $z$ is $\eta$ times a number that does not depend on $\eta$. other $\eta$: $z$ rescaled, signs the same, same outputs, same epochs. so hand runs use $\eta = 1$, whole numbers
- condition: start at 0 and exact arithmetic. random start: $\eta$ matters, sets the size of the changes against the starting weights
- deeper: floating point can break it. AND from 0 with $\eta = 0.1$ in Python stops in epoch 4, by hand (and with $\eta = 1$ in Python) in epoch 6. reason: rows landing exactly on $z = 0$, a rounding error of $10^{-17}$ decides the side

## NOT, learned by hand. Figure `notrun`
- $\eta = 1$, start $w_1 = 0$, $b = 0$. rows: input 0 target 1, input 1 target 0

| Epoch, input, target | $z$, $\hat{y}$ | $w_1$, $b$ after |
| --- | --- | --- |
| 1, input 0, target 1 | 0, 1 | $0$, $0$ (right) |
| 1, input 1, target 0 | 0, 1 | $-1$, $-1$ (wrong, $c = -1$) |
| 2, input 0, target 1 | $-1$, 0 | $-1$, $0$ (wrong, $c = +1$) |
| 2, input 1, target 0 | $-1$, 0 | $-1$, $0$ (right) |
| 3, input 0, target 1 | 0, 1 | $-1$, $0$ (right) |
| 3, input 1, target 0 | $-1$, 0 | $-1$, $0$ (right) |

- epoch 2 update moves only the bias: that row's input is 0
- epoch 3 changes nothing: stop. $w_1 = -1$, $b = 0$, the same as found by hand
- `notrun`: three number lines for $x_1$: start, after update 1, after update 2. shaded = says 1. accent mark = threshold point. accent outline = row on the wrong side: the square at the start, the triangle after update 1, none after update 2

## OR, learned by hand. Figure `orrun`, then demo `orsteps`
- $\eta = 1$, everything starts at 0, rows in table order. question first: which row will cause the most updates?
- only the wrong rows:

| Epoch, row | $z$, $\hat{y}$, $y$ | $w$, $b$ after |
| --- | --- | --- |
| 1, (0, 0) | 0, 1, 0 | (0, 0), $-1$ |
| 1, (0, 1) | $-1$, 0, 1 | (0, 1), 0 |
| 2, (0, 0) | 0, 1, 0 | (0, 1), $-1$ |
| 2, (1, 0) | $-1$, 0, 1 | (1, 1), 0 |
| 3, (0, 0) | 0, 1, 0 | (1, 1), $-1$ |

- $c$ in the five updates: $-1, +1, -1, +1, -1$. rows not listed were right when visited
- epoch 4: $z = -1, 0, 0, 1$, outputs 0, 1, 1, 1, all right, stop
- `orrun`: six panels, start and after each of the five updates. no line at the start, then none again ($b = -1$, says 0 everywhere), then $x_2 = 0$, $x_2 = 1$, $x_1 + x_2 = 0$, $x_1 + x_2 = 1$. rows on the wrong side as accent outlines
- answer to the question: (0, 0), three of the five. both inputs 0, so only the bias can change for it. updates for the other rows raise the bias again
- final line $x_1 + x_2 = 1$ goes straight through (0, 1) and (1, 0). they have $z = 0$ and count as 1
- algorithm stops as soon as every row is right. does not look for a line with room on both sides, as $b = -0.5$ had
- follow the rule the question gives for $z = 0$. here $z = 0$ gives 1. with "1 only when $z > 0$" the steps differ: OR then makes 4 updates, the first at row (0, 1), and stops in epoch 4 at $w = (1, 1)$, $b = 0$, $z = 0, 1, 1, 2$. right under that rule, wrong under this one

### Demo `orsteps`
- the same run, one row per tap. small table on top: the four rows, grey band behind the one being checked, its $z$ and $\hat{y}$. line under it: new weights when the row was wrong. plot below: line and shaded side. row the current line gets wrong = red outline
- to try: tap next, watch the line move after each wrong row. back = one row back. end = last state. arrow keys work too

## The other gates by the same rule
- $\eta = 1$, start 0, rows in table order, $z = 0$ gives 1. "stops in epoch" counts the last one, with no change

| Gate | Updates, stops in | $w$, $b$ at the end |
| --- | --- | --- |
| OR | 5, epoch 4 | (1, 1), $-1$ |
| NOR | 4, epoch 4 | $(-1, -1)$, 0 |
| NAND | 10, epoch 6 | $(-2, -1)$, 2 |
| AND | 11, epoch 6 | (2, 1), $-3$ |

- final $z$: NOR $0, -1, -1, -2$. NAND $2, 1, 0, -1$. AND is a question at the end, do not give its steps here
- NOR updates in order: (0, 1) gives (0, $-1$), $-1$. (0, 0) gives (0, $-1$), 0. (1, 0) gives ($-1$, $-1$), $-1$. (0, 0) gives ($-1$, $-1$), 0
- NAND, $w$ and $b$ after each epoch: ($-1$, $-1$), $-1$. ($-2$, $-1$), 0. ($-2$, $-1$), 1. ($-2$, $-2$), 1. ($-2$, $-1$), 2. unchanged in epoch 6

## Outputs $-1$ and $+1$
- classical form: targets and outputs $-1$ and $+1$ in place of 0 and 1. also called **bipolar**. $\hat{y} = 1$ if $z \ge 0$, else $-1$. often written $\hat{y} = \operatorname{sign}(\mathbf{w}^\top \tilde{\mathbf{x}})$, with sign of 0 taken as $+1$ here
- same rule, $t$ for the target: $w_i \leftarrow w_i + \eta(t - \hat{y})x_i$, $b \leftarrow b + \eta(t - \hat{y})$
- difference: $t - \hat{y}$ is now $+2$, $-2$ or 0. so each change is $2\eta$ times the input
- OR, inputs still 0 and 1, targets $-1, 1, 1, 1$, $\eta = 1$, start 0. only the wrong rows:

| Epoch, row | $z$, $\hat{y}$, $t$ | $w$, $b$ after |
| --- | --- | --- |
| 1, (0, 0) | 0, 1, $-1$ | (0, 0), $-2$ |
| 1, (0, 1) | $-2$, $-1$, 1 | (0, 2), 0 |
| 2, (0, 0) | 0, 1, $-1$ | (0, 2), $-2$ |
| 2, (1, 0) | $-2$, $-1$, 1 | (2, 2), 0 |
| 3, (0, 0) | 0, 1, $-1$ | (2, 2), $-2$ |

- epoch 4: $z = -2, 0, 0, 2$, outputs $-1, 1, 1, 1$, no change, stop
- every number twice the 0 and 1 run. same rows wrong, same line $x_1 + x_2 = 1$. holds because both runs start at 0
- deeper: some books write $w_i \leftarrow w_i + \eta\,t\,x_i$ after a wrong row (bias: $+\eta t$). change is then $\eta$ times the input, half as large, numbers equal to the 0 and 1 run

### Inputs $-1$ and $+1$ as well
- now $-1$ stands for false in the inputs too. an input of $-1$ is not 0: it does move its weight, by minus the change
- OR, rows $(-1, -1)$, $(-1, 1)$, $(1, -1)$, $(1, 1)$, targets $-1, 1, 1, 1$, $\eta = 1$, start 0:

| Epoch 1, row | $z$, $\hat{y}$, $t$ | $w$, $b$ after |
| --- | --- | --- |
| $(-1, -1)$ | 0, 1, $-1$ | (2, 2), $-2$ |
| $(-1, 1)$ | $-2$, $-1$, 1 | (0, 4), 0 |
| $(1, -1)$ | $-4$, $-1$, 1 | (2, 2), 2 |
| $(1, 1)$ | 6, 1, 1 | (2, 2), 2 (right) |

- first row in full: change $1 \times (-1 - 1) = -2$. each weight $0 + (-2)(-1) = 2$. bias $0 - 2 = -2$
- epoch 2: $z = -2, 2, 2, 6$, all right, stop. 3 updates in place of 5
- different points, so a different run and a different line: $2x_1 + 2x_2 + 2 = 0$, that is $x_1 + x_2 = -1$

## When the algorithm stops
- **perceptron convergence theorem**: finite set of rows, linearly separable, any positive $\eta$, any start: a finite number of updates, then every row right, stop
- **linearly separable** (link, week 1; defined in full in the next post, link): one straight line splits the two classes. more inputs: one flat plane or hyperplane
- gives only an upper limit on the updates. limit depends on how wide the gap between the classes is, compared with how large the inputs are. does not say which of the many correct lines
- not linearly separable: never stops by itself. stopping means a whole pass with every row right, and that would be a separating line
- XOR, 1 when exactly one input is 1: no line (link, later). every epoch makes changes. so a program needs a limit on the number of epochs
- deeper: XOR by hand, $\eta = 1$, start 0: after epoch 2 $w = (-1, 0)$, $b = 0$. epochs 3, 4, 5 and so on: all four rows wrong when visited, $w$ and $b$ go through $(-1, 0), -1$; $(-1, 1), 0$; $(0, 1), 1$; $(-1, 0), 0$, back where the epoch began. a loop for ever

## The whole algorithm in NumPy
- a short program trains one perceptron on AND, OR and XOR. code in full, copy exactly:

```python
import numpy as np

def step(z):
    """Perceptron step activation: returns 1 if z >= 0, otherwise 0."""
    return np.where(z >= 0, 1, 0)

def train_perceptron(X, y, epochs=100, eta=0.1, seed=42):
    """
    Trains a single perceptron using the classical perceptron update rule:

        w_new = w_old + eta * (y - y_hat) * x
        b_new = b_old + eta * (y - y_hat)

    This is NOT gradient descent. It is the specialized perceptron learning rule.
    """
    rng = np.random.default_rng(seed)
    w = rng.normal(0, 0.01, size=X.shape[1])
    b = 0.0

    for epoch in range(epochs):
        errors = 0

        for xi, target in zip(X, y):
            z = np.dot(xi, w) + b
            y_hat = step(z)

            update = eta * (target - y_hat)

            # Perceptron update rule
            w += update * xi
            b += update

            errors += int(update != 0)

        if errors == 0:
            print(f"Converged after {epoch + 1} epochs.")
            break

    return w, b

def evaluate(name, X, y, w, b):
    y_hat = step(X @ w + b)

    print(f"\n{name} gate")
    print("Inputs:\n", X)
    print("Targets  :", y)
    print("Predicted:", y_hat)
    print("Accuracy :", np.mean(y_hat == y))
```

```python
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=np.float32)

gates = {
    "AND": np.array([0, 0, 0, 1]),
    "OR":  np.array([0, 1, 1, 1]),
    "XOR": np.array([0, 1, 1, 0]),
}

for name, y in gates.items():
    w, b = train_perceptron(X, y, epochs=100, eta=0.1)
    evaluate(name, X, y, w, b)
```

- line by line:
  - `np.where(z >= 0, 1, 0)`: the step. 1 where the condition holds, 0 elsewhere. works on one number or a whole array
  - `np.random.default_rng(seed)`: random generator. same seed, same numbers each run. so all three gates start from the same weights
  - `rng.normal(0, 0.01, size=X.shape[1])`: start weights, normal distribution, mean 0, standard deviation 0.01. `X.shape[1]` = number of columns = number of inputs, 2. gives about 0.0030 and $-0.0104$
  - `b = 0.0`: bias starts at 0
  - outer loop: epochs, at most 100. `errors = 0`: a fresh count each epoch
  - `zip(X, y)`: a row and its target together
  - `np.dot(xi, w) + b`, then `step(z)`: $z$ and $\hat{y}$
  - `update = eta * (target - y_hat)`: the $c$ of this post. 0 for a right row, so the next two lines then change nothing. no `if` needed
  - `w += update * xi`, `b += update`: the rule
  - `errors += int(update != 0)`: counts wrong rows
  - `errors == 0`: a whole epoch without a change, stop. 100 epochs used up: loop just ends, nothing printed
  - `X @ w + b`: all four sums at once. matrix times vector, plus the bias on each
  - `np.mean(y_hat == y)`: comparison gives True or False per row, mean counts them as 1 and 0. so: share of rows right = accuracy
- printed for AND (run and checked):

```text
Converged after 7 epochs.

AND gate
Inputs:
 [[0. 0.]
 [0. 1.]
 [1. 0.]
 [1. 1.]]
Targets  : [0 0 0 1]
Predicted: [0 0 0 1]
Accuracy : 1.0
```

- all three:

| Gate | Stopped | Predicted, accuracy |
| --- | --- | --- |
| AND | after 7 epochs | 0 0 0 1, 1.0 |
| OR | after 5 epochs | 0 1 1 1, 1.0 |
| XOR | never, all 100 used | 1 0 0 0, 0.25 |

- XOR targets 0 1 1 0: one row of four right
- final numbers, rounded: AND $w = (0.203, 0.190)$, $b = -0.3$. OR $w = (0.103, 0.190)$, $b = -0.1$. XOR $w = (-0.097, -0.010)$, $b = 0$
- XOR is no bug and no matter of more epochs: weights stop wherever the last correction left them
- epoch counts differ from the hand runs (6 and 4): start is random, not 0, and $\eta = 0.1$

## Gradient descent, and the rule written correctly
- perceptron rule: one learning rule. almost every other network: gradient descent (link). each weight moves against the slope of the error:

$$
w_j^{\text{new}} = w_j^{\text{old}} - \eta\,\frac{\partial E}{\partial w_j}
$$

- $E$: error. $\partial E / \partial w_j$: partial derivative, how fast $E$ changes as $w_j$ alone changes
- minus: step goes downhill. slope positive ($E$ rises as $w_j$ grows): $w_j$ lowered. slope negative: $w_j$ raised (link, gradient descent)
- common slip: a plus sign and an extra input, $w_j + \eta\,(\partial E/\partial w_j)\,x_j$. wrong twice. plus: uphill. extra $x_j$: input counted a second time, the derivative already contains it

### Where the input belongs
- linear neuron, no step: $\hat{y}_i = \sum_{j=0}^{d} w_j x_{ij}$. $x_{ij}$: input $j$ of row $i$. $x_{i0} = 1$ carries the bias. $N$ rows. mean squared error:

$$
E = \frac{1}{N} \sum_{i=1}^{N} (\hat{y}_i - y_i)^2
$$

- every partial derivative can be worked out: $\hat{y}_i$ is written in the weights, each $y_i$ is a known number from the data
- chain rule (link, week 1), with $\partial \hat{y}_i / \partial w_j = x_{ij}$:

$$
\begin{aligned}
\frac{\partial E}{\partial w_j}
&= \frac{1}{N} \sum_{i=1}^{N} 2(\hat{y}_i - y_i)\, \frac{\partial \hat{y}_i}{\partial w_j} \\
&= \frac{2}{N} \sum_{i=1}^{N} (\hat{y}_i - y_i)\, x_{ij}
\end{aligned}
$$

- the input is already there. put into the rule: minus sign turns $(\hat{y}_i - y_i)$ into $(y_i - \hat{y}_i)$
- so a plus sign and an $x_j$ belong next to the error, never next to the derivative
- single row: $w_j + 2\eta(y - \hat{y})x_j$. same shape as the perceptron rule, the 2 can go into $\eta$
- link by link, later (link, week 3, chain rule post)

### One step both ways. Figure `fix`
- one row $x = 2$, $y = 5$. linear neuron $\hat{y} = wx + b$, start $w = 1$, $b = 0$. $E = (\hat{y} - y)^2$. $\eta = 0.05$

$$
\begin{aligned}
\hat{y} &= 1 \times 2 + 0 = 2 \\
E &= (2 - 5)^2 = 9 \\
\frac{\partial E}{\partial w} &= 2(2 - 5) \times 2 = -12 \\
\frac{\partial E}{\partial b} &= 2(2 - 5) \times 1 = -6
\end{aligned}
$$

- right rule: $w = 1 - 0.05(-12) = 1.6$. $b = 0 - 0.05(-6) = 0.3$. new $\hat{y} = 1.6 \times 2 + 0.3 = 3.5$. $E = 2.25$
- wrong rule: $w = 1 + 0.05(-12)(2) = -0.2$. $b = 0 + 0.05(-6)(1) = -0.3$. new $\hat{y} = -0.2 \times 2 - 0.3 = -0.7$. $E = 32.49$

| | Minus sign | Plus, extra $x$ |
| --- | --- | --- |
| $w$, $b$ | 1.6, 0.3 | $-0.2$, $-0.3$ |
| new $\hat{y}$ | 3.5 | $-0.7$ |
| new $E$ | 2.25 | 32.49 |

- error 9 falls to 2.25 with the right rule, grows to 32.49 with the wrong one
- `fix`: two number lines of $\hat{y}$, target 5 marked, both start at 2. top: moves to 3.5, gap 1.5. bottom: moves to $-0.7$, gap 5.7
- same step later with a half in the loss, $\frac{1}{2}(y - \hat{y})^2$, and $\eta = 0.1$ (link, week 3, loss bowl). half the slope, twice the rate: same new weights

### Why the perceptron rule is not gradient descent. Figure `stepslope`
- looks alike, but not the derivative of the squared error. through the step it cannot be
- gradient descent passes the slope through the activation, by the chain rule. slope of the step: 0 everywhere except at $z = 0$, where it has none
- so the product is 0 for every weight whenever $z \ne 0$. no weight would ever move
- `stepslope`: step function, both flat parts marked slope 0, jump at 0 marked as having no slope
- perceptron rule puts the error $y - \hat{y}$ straight into the update. works for this one neuron. the program's own comment says the same: not gradient descent
- cannot train a hidden neuron: no target of its own in the data, so no $y - \hat{y}$
- so later networks replace the step with a smooth function: the sigmoid, S-shaped, a slope everywhere (link, next post; the sigmoid neuron, link, week 4)
- deeper: it is gradient descent on another loss, the perceptron criterion, which counts only wrong rows (link, week 3, the two rules side by side; that post then trains one neuron by gradient descent on real data)

## Down the bowl: the learning rate. Figure `rates`
- linear neuron, mean squared error: $E$ plotted against one weight = a bowl, convex, a single lowest point. condition: that weight's input is not 0 in every row
- gradient descent: read the slope (the partial derivative), step downhill by $\eta$ times the slope, repeat. at the bottom the slope is 0
- $\eta$: a **hyperparameter**, a setting chosen before training, not learned
- too small: crawls. too large: jumps past the bottom, lands higher each time
- `rates`: one curve, one start, three rates. 0.05 crawls, 0.3 reaches the minimum in a few steps, 1.05 jumps across and climbs. these three values suit only this curve
- common first tries: 0.01 and 0.001. full treatment later (link, week 3, loss bowl)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $z$ | "z": the weighted sum, bias included |
| $\hat{y}$ | "y hat": the output |
| $y$, $t$ | "y", "t": the target of a row |
| $d$ | "d": the number of inputs |
| $w_i$, $b$ | "w i", "b": the weight on input $i$, the bias |
| $x_0$, $w_0$ | "x zero", "w zero": the input that is always 1, and its weight, the bias |
| $\mathbf{w}^\top \tilde{\mathbf{x}}$ | "w transpose x tilde": the dot product of the weights, bias first, with the inputs, 1 first |
| $\eta$ | "eta": the learning rate |
| $\leftarrow$ | "becomes" |
| $c$ | "c": the change, $\eta(y - \hat{y})$ |
| $E$ | "E": the error |
| $\partial E / \partial w_j$ | "partial E by partial w j": the slope of the error as $w_j$ alone changes |
| $N$ | "capital N": the number of rows |

## To remember
- weights of a gate: one condition per row, target 1 needs $z \ge 0$, target 0 needs $z < 0$. pick numbers that meet all
- one perceptron computes AND, OR, NAND, NOR, NOT. all numbers times $-1$ flips every output not exactly on the line. times a positive number: nothing changes
- bias = weight $w_0$ on $x_0 = 1$, updated like any other weight
- learning algorithm: rows in turn, after each wrong one $w_i \leftarrow w_i + \eta(y - \hat{y})x_i$, $b \leftarrow b + \eta(y - \hat{y})$. stop after an epoch with no change
- each update moves that row's $z$ the right way, by $c(x_1^2 + \dots + x_d^2 + 1)$. input 0 leaves its weight alone
- outputs $-1$ and $+1$: same rule, changes twice as large
- linearly separable: always stops, on some correct line, which may touch a row. XOR: never stops
- gradient descent: $w_j \leftarrow w_j - \eta\,\partial E/\partial w_j$. minus sign, no extra $x_j$. the input is next to the error, after the derivative is worked out
- step has slope 0: gradient descent on the squared error cannot train through it. a smooth activation such as the sigmoid can be trained

## Test yourself
1. perceptron $w = (1, 0.5)$, $b = -1$, $\eta = 0.5$. row (1, 1), target 0. $z$ and $\hat{y}$? apply the rule. check the row again -> $z = 1 + 0.5 - 1 = 0.5$, $\hat{y} = 1$, wrong. $c = 0.5(0 - 1) = -0.5$. $w_1 = 0.5$, $w_2 = 0$, $b = -1.5$. now $z = 0.5 + 0 - 1.5 = -1$, $\hat{y} = 0$, right. change in $z$: $-0.5(1 + 1 + 1) = -1.5$, as the formula says
2. OR run: row (0, 0) could change only the bias. why? which kind of row can change every weight? -> both inputs 0, so $\eta(y - \hat{y})x_i = 0$ for both weights. only the bias, input always 1, moves. a row whose inputs are all non-zero, such as (1, 1)
3. run the algorithm on AND from $w = (0, 0)$, $b = 0$, $\eta = 1$, rows in table order. final weights and bias, number of epochs, does any row end on the line? -> $w = (2, 1)$, $b = -3$. 6 epochs: five with changes (11 updates), sixth with none. after each epoch: (1, 1), 0; (2, 1), $-1$; (2, 1), $-2$; (2, 2), $-2$; (2, 1), $-3$. final $z = -3, -2, -1, 0$. row (1, 1) sits on the line $2x_1 + x_2 = 3$, counts as 1. $w_1 \ne w_2$ though AND treats its inputs alike: rows are visited in a fixed order. $w = (1, 1)$, $b = -1.5$ just as correct
4. will the algorithm stop? (a) NAND. (b) XOR. (c) two clusters of points a straight line can split. (d) points of one class in a ring around the other -> (a) yes, one line splits it, convergence theorem. (b) no, no line. (c) yes. (d) no, no straight line splits a ring from its centre
5. draw the four corners and the line of NOR, $w = (-1, -1)$, $b = 0.5$, shade the side that says 1. then all three numbers times $-1$: what does the drawing become, which gate? -> line $x_1 + x_2 = 0.5$ cuts off (0, 0), only that side shaded. with $w = (1, 1)$, $b = -0.5$ line stays, shading moves to the other side, covers the other three corners: OR. no row is on the line, so every output flips
6. in the chain worked in the week 1 post (link), $w_2 = 3$ had the slope $\partial E/\partial w_2 = 4$, learning rate 0.05. $w_2$ after one step with a minus sign, with a plus sign? which lowers the error? -> minus: $3 - 0.05 \times 4 = 2.8$. plus: $3.2$. slope positive, error rises as $w_2$ grows, so 2.8 lowers it, 3.2 raises it
7. AND with targets $-1, -1, -1, 1$ and outputs $-1$ and $+1$, inputs 0 and 1, $\eta = 1$, start 0. the first epoch? -> (0, 0): $z = 0$, output 1, target $-1$, change $-2$: $w = (0, 0)$, $b = -2$. (0, 1) and (1, 0): $z = -2$, output $-1$, right. (1, 1): $z = -2$, output $-1$, target 1, change $+2$: $w = (2, 2)$, $b = 0$. twice the 0 and 1 run after its first epoch, (1, 1), 0
