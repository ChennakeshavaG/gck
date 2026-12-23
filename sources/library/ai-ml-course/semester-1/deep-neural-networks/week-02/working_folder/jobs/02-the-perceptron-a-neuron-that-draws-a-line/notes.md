# Facts for "The perceptron: a neuron that draws a line"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
Earlier posts:
- one neuron: weights, bias as the intercept, weighted sum $z$: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/
- mean squared error, loss, objective, the four parts of a learning problem: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- regression and classification, label: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- a row of data as a point with many coordinates: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- decision boundary: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- line, plane, hyperplane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/

Later posts, to be named as coming later:
- the next post, how a perceptron finds its weights by itself, and the other gates: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- XOR, and activation functions in full: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- one neuron for regression: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- one neuron trained for classification: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/
- the sigmoid: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/

## What problem this solves
- known (link, one neuron): neuron multiplies each input by a weight, adds the results and a bias, one number out: $z = w_1 x_1 + \dots + w_d x_d + b$. $d$ = number of inputs
- inputs come from the data. learning can change only the weights and the bias
- open: what does changing them do? can be drawn. each row = a point. neuron with two inputs = a straight line among the points. training moves the line
- one more rule, turning $z$ into 0 or 1: neuron becomes a perceptron. already enough for simple logic such as AND

## Every row is a point. Figure `points`
- data set with two features: each row gives $x_1$ and $x_2$. two numbers = coordinates of a point in a plane. 100 rows = 100 points
- example table, three rows, $x_1, x_2, y$: (2, 3) with $y = 3$; (5, 3) with $y = 4$; (7, 3) with $y = 5$. first row = the point (2, 3)
- `points`: that table beside a plot of its three points, first row and its point highlighted. one axis per feature. label $y$ is not an axis, it goes with each point
- **feature space**: the space whose axes are the features. three features: three axes. $d$ features: $d$ axes, $d$ dimensions. more than three cannot be drawn, works the same way: each row a point with $d$ coordinates (link)
- Java: a row read into a `double[]` of length $d$ is already that point

## Learning is picking a line. Figure `candidates`
- rows of two classes, drawn as triangles and squares. a straight line can often split them, not always
- neuron with two inputs: one such line for each setting of $w_1$, $w_2$, $b$ (why: later in this post). same equation, different numbers, different lines: one family of models
- question to the reader, before the figure: without reading the error above each panel, which line splits the shapes best?
- `candidates`: six small panels, same 12 points in each (6 triangles, 6 squares), one line each, numbered 1 to 6 in the order a search might try them. tinted side = the side the line calls triangle, other side = square. shape drawn as an outline = on the wrong side of its line. error above each panel

| Line | Wrong, of 12 | Error |
| --- | --- | --- |
| 1 | 6 | 0.50 |
| 2 | 4 | 0.33 |
| 3 | 2 | 0.17 |
| 4 | 0 | 0.00 |
| 5 | 1 | 0.08 |
| 6 | 3 | 0.25 |

- search starts from random weights and a random bias: first line can be anywhere. line 1 far to the left, all six squares on the wrong side
- each change of the parameters = a new line. 2 and 3 come closer. 4 splits the shapes exactly
- search that overshoots tips too far, lines 5 and 6, error rises again. comes back to the line with the smallest error, line 4
- the error is the mean squared error (link):

$$
E = \frac{1}{N} \sum_{i=1}^{N} \left( \hat{y}_i - y_i \right)^2
$$

- $N$: number of points. $y_i$: true class of point $i$, 1 for a triangle, 0 for a square. $\hat{y}_i$: class the line gives it, also 1 or 0
- every prediction and every true class is 0 or 1. so squared difference = 0 on the right side, 1 on the wrong side. so here the mean = share of points on the wrong side. line 2: $4/12 = 0.33$. holds only because both are 0 or 1
- **objective of training**: make the loss (the error $E$ here) as small as possible by changing the parameters = weights and biases. true of every network in this course
- inputs stay fixed: they are the data in which a pattern is looked for
- real learning algorithm does not try lines at random. uses the error to work out which way to move each parameter

## The perceptron. Figure `perceptron`, then figure `step`
- **perceptron**: the simplest neuron with an activation function. introduced by Frank Rosenblatt, 1958. weighted sum, then one rule:

$$
z = w_1 x_1 + w_2 x_2 + b
$$

$$
\hat{y} =
\begin{cases}
1 & \text{if } z \ge 0 \\
0 & \text{if } z < 0
\end{cases}
$$

- $x_1, x_2$: inputs. $w_1, w_2$: weights. $b$: bias, the weight on an input that is always 1. $z$: weighted sum. $\hat{y}$: output. $d$ inputs: $d$ products in the sum plus $b$, same rule
- `perceptron`: inputs 1, $x_1$, $x_2$ with weights $b$, $w_1$, $w_2$ into a node holding $z$, then a highlighted box with the step, then $\hat{y}$. arrow below: forward
- the rule = the **step function**. $z = 0$ exactly gives 1
- `step`: step function plotted. 0 for every negative $z$, jump to 1 at $z = 0$, stays 1. hollow dot: 0 not reached at $z = 0$. filled dot: $z = 0$ gives 1
- **activation function**: a function applied to the weighted sum before the value leaves the neuron. the step is the perceptron's (link, later, in full)
- step also called a **threshold**: compares with a cut-off. $z \ge 0$ is the same as $w_1 x_1 + w_2 x_2 \ge -b$. so the bias sets the cut-off, and the rule can always cut at 0: nothing lost, because $b$ is free to be any number
- two output values: a perceptron is a classifier with two classes
- classical perceptron writes the outputs 1 and $-1$. here 1 and 0, which suit logic gates. same $z$, same line, same two sides, other names for the answers

## The AND gate, by hand. Figure `androw`
- **logic gate**: inputs each 0 or 1, output 0 or 1. **truth table**: its output for every combination of inputs
- AND: 1 only when both inputs are 1

| $(x_1, x_2)$ | $y$ | Class |
| --- | --- | --- |
| (0, 0) | 0 | $C_0$ |
| (0, 1) | 0 | $C_0$ |
| (1, 0) | 0 | $C_0$ |
| (1, 1) | 1 | $C_1$ |

- rows are numbered 1 to 4 in this order
- read as data: four rows, two features, one label. output 0 = class $C_0$, three rows. output 1 = class $C_1$, one row. so: classification with two classes
- task: weights with $\hat{y} = y$ on every row
- take $w_1 = 1$, $w_2 = 1$, $b = -1.5$. picked by hand to test the perceptron. not random, not trained
- each row: put its $x_1$ and $x_2$ into the sum. input on the bias is always 1, so the bias adds $1 \times (-1.5)$ on every row
- `androw`: row 4 going through the perceptron. $1 \times 1 + 1 \times 1 + 1 \times (-1.5) = 0.5$, at least 0, so $\hat{y} = 1$ = AND of 1 and 1
- all four, $z = x_1 + x_2 - 1.5$:

| Row | $z$ | $\hat{y}$ and $y$ |
| --- | --- | --- |
| 1: (0, 0) | $-1.5$ | 0 and 0 |
| 2: (0, 1) | $-0.5$ | 0 and 0 |
| 3: (1, 0) | $-0.5$ | 0 and 0 |
| 4: (1, 1) | $0.5$ | 1 and 1 |

- is there any error? step on each $z$: three negative sums give 0, one positive sum gives 1. compare each $\hat{y}$ with the true $y$. all four agree, error 0, this perceptron computes AND

### Many weights work
- where numbers like these come from: one condition per row, then pick numbers that meet all four. rows with $y = 0$ need $z < 0$, the row with $y = 1$ needs $z \ge 0$

| Row | $z$ | AND needs |
| --- | --- | --- |
| (0, 0) | $b$ | $b < 0$ |
| (0, 1) | $w_2 + b$ | $w_2 + b < 0$ |
| (1, 0) | $w_1 + b$ | $w_1 + b < 0$ |
| (1, 1) | $w_1 + w_2 + b$ | $w_1 + w_2 + b \ge 0$ |

- example: pick $b = -1$. meets the first. then $w_1 < 1$, $w_2 < 1$, $w_1 + w_2 \ge 1$. $w_1 = w_2 = 0.75$ meets all three
- sums then $-1$, $-0.25$, $-0.25$, $0.5$. outputs 0, 0, 0, 1, same as before
- any setting that meets the four conditions computes AND
- multiply all three numbers by the same positive number: every $z$ multiplied by it, every sign unchanged, every output unchanged. $w_1 = w_2 = 10$, $b = -15$: also AND. negative number: signs flip, not covered by this
- picking by hand = testing. training = the search for weights and a bias with which the rule is right on every row. next post runs that search for NOT and OR (link)

### What was decided before any number
- fixed first: the form. weighted sum plus bias: two inputs. rule giving 0 or 1: answer is one of two classes. three classes would need another output rule
- is the cut-off chosen for the problem? cut at 0 stays the same for every problem. where the cut really falls is set by the bias
- the form = a hypothesis: a guess about what kind of function fits the data. training then looks for numbers that make it fit
- sometimes no such numbers exist, as for XOR (link, later). then the form has to change

## The line a perceptron draws. Figure `andline`, then demo `line`
- output changes where $z$ changes sign. border between the two answers = points where $z = 0$
- AND weights: $x_1 + x_2 - 1.5 = 0$, so $x_1 + x_2 = 1.5$. straight line through (1.5, 0) and (0, 1.5)
- side away from the origin: $z > 0$, says 1. side of the origin: $z < 0$, says 0. points on the line: $z = 0$, says 1. which side is which holds for these weights, not for every perceptron
- `andline`: four corners in the plane. triangle at (1, 1), output 1. squares at the other three, output 0. highlighted line $x_1 + x_2 = 1.5$, side with $z \ge 0$ tinted, only (1, 1) on it. dashed line = second set of weights, 0.75, 0.75, $-1$, splits the corners too: $0.75 x_1 + 0.75 x_2 = 1$, so $x_1 + x_2 = 4/3$
- **decision boundary**: border between the region called one class and the region called the other (link). for a perceptron: the line $z = 0$
- every perceptron with two inputs draws one straight line, as long as $w_1$ and $w_2$ are not both 0: $w_1 x_1 + w_2 x_2 + b = 0$ is the equation of a line. both 0: $z = b$ everywhere, same answer for every point, no line
- solve for $x_2$, to see slope and intercept. needs $w_2 \ne 0$:

$$
x_2 = -\frac{w_1}{w_2}\, x_1 - \frac{b}{w_2}
$$

- ratio of the weights: tilt of the line. bias divided by $w_2$: where it crosses the $x_2$ axis. bias as intercept again (link, one neuron)
- $w_2 = 0$ and $w_1 \ne 0$: no $x_2$ in the equation, vertical line at $x_1 = -b/w_1$. example: $w_1 = 1$, $w_2 = 0$, $b = -0.5$: line $x_1 = 0.5$, output depends on $x_1$ only
- three inputs: flat plane. $d$ inputs: hyperplane (link). same condition, weights not all 0
- whatever its weights: one perceptron draws one straight boundary, never a bent one

### Demo `line`: move the line over the four corners
- shows: plot with the four corners of a truth table, line $z = 0$, tint where the perceptron says 1. triangle = row whose true output is 1, square = row whose true output is 0. corner it gets wrong = red outline, not filled. table beside the plot: $z$, $\hat{y}$, $y$ for each row. buttons AND, OR, NAND, NOR, XOR and reset. three sliders $w_1$, $w_2$, $b$
- starts on AND with $w_1 = w_2 = 1$, $b = -0.5$: rows 2 and 3 wrong, 2 of 4 right
- to try first: both weights stay at 1. work out which values of $b$ fix AND, then check with the slider
- to try next: OR (1 when at least one input is 1), NAND (1 unless both are 1), NOR (1 only when both are 0). find a setting for each. one setting for each is in the next post (link)
- moving $b$: slides the line, does not turn it. moving one weight: turns it (when the other weight is not 0)
- last: XOR, 1 when the two inputs differ. try to get all four rows right
- after the demo, AND with both weights 1: rows 2 and 3 need $1 + b < 0$, row 4 needs $2 + b \ge 0$, row 1 needs $b < 0$. together: $-2 \le b < -1$. $-2$ counts, $-1$ does not
- after the demo, XOR: no setting gets all four right. reason in a later post (link)

## A threshold turns a number into a class. Figure `cut`
- question worth asking: gates are all classification. does a neural network only classify? no
- $z$ = an ordinary number, any value. the step turns it into a class. link between the two kinds of supervised learning (link)
- **regression**: predicts a continuous value, anything on a scale. example: price of 520, 3,500 or 5,000 rupees per square foot
- **classification**: one of a fixed set of values. {0, 1}: two classes. {$-1$, 0, 1}: three. {0, 1, 2, 3}: four
- threshold on a regression output gives a class. rule: price below 3,000 rupees per square foot gives 0, 3,000 or more gives 1. 1 = a premium home. every price falls on one of the two sides, exactly 3,000 included. model that predicts prices now answers a question with two classes: 520 gives 0, 3,500 and 5,000 give 1
- `cut`: two number lines, same shape. top: price per sq ft, dots at 520, 3,500, 5,000, cut at 3,000. bottom: the AND perceptron's sums $-1.5$, $-0.5$, $-0.5$, $0.5$, cut at 0. tinted side gives 1
- perceptron does the same to $z$, cut at 0. giving out $z$ itself: regression. step on $z$: classification
- applications: tomorrow's price of a stock = regression. photo of a dog, a cat or a tiger = classification
- networks do both. week 3: one neuron for regression (link). week 4: one neuron trained for classification (link)
- cutting the raw sum = the perceptron's way. week 4's neuron first passes $z$ through a **sigmoid** (link, later): S-shaped function, any number in, a number between 0 and 1 out, read as the probability of class 1. then cut at 0.5
- sigmoid is 0.5 exactly at $z = 0$, above 0.5 for $z > 0$, below for $z < 0$. so the cut lands in the same place. gain: output also says how sure the neuron is

## The four parts, for a perceptron
- every learning problem has four parts: data, model, objective, learning algorithm (link). for a perceptron on logic gates:

| Part | For the perceptron |
| --- | --- |
| Data | rows of a truth table: inputs and right output |
| Model | weighted sum, then the step |
| Objective | how far the outputs are from the right ones, such as the share of rows wrong |
| Learning algorithm | the perceptron learning algorithm, next post (link) |

- right output of a row often written $t$, for **target**, in place of $y$. same thing: the ground truth the model is checked against
- $d$ inputs: $d + 1$ numbers to learn, $d$ weights and the bias. AND: 3. here found by hand

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_1$, $x_2$ | "x one", "x two": the inputs, one per feature |
| $d$ | "d": the number of inputs |
| $w_1$, $w_2$ | "w one", "w two": the weights on them |
| $b$ | "b": the bias |
| $z$ | "z": the weighted sum, bias included |
| $\hat{y}$ | "y hat": the output, 0 or 1 |
| $y$, $t$ | "y", "t": the right answer, also called the target |
| $E$ | "E": the error, here the mean squared error |
| $N$ | "capital N": the number of points |
| $C_0$, $C_1$ | "C zero", "C one": the class of rows with output 0, with output 1 |

## To remember
- row of data = point in the feature space, one axis per feature
- two inputs: each setting of weights and bias = one line. training looks for the setting with the smallest loss. changes the parameters, never the inputs
- perceptron: $z = w_1 x_1 + w_2 x_2 + b$, output 1 if $z \ge 0$, else 0. that rule = the step function, its activation function
- $w_1 = w_2 = 1$, $b = -1.5$ computes AND: $z = -1.5, -0.5, -0.5, 0.5$. many other weights too: any that meet one condition per row
- decision boundary = the line $z = 0$. for AND $x_1 + x_2 = 1.5$. weights tilt it, bias moves it. one perceptron: only a straight boundary
- $z$ itself = regression. threshold on $z$ = classification. same as a cut at 3,000 turning a price into a class

## Test yourself
1. perceptron with $w_1 = 1$, $w_2 = 1$, $b = -0.5$. $z$ and $\hat{y}$ for the four rows of the AND table. does it compute AND? which gate? -> $z = -0.5, 0.5, 0.5, 1.5$. $\hat{y} = 0, 1, 1, 1$. rows 2 and 3 disagree with AND, so no. computes OR, 1 when at least one input is 1. its line $x_1 + x_2 = 0.5$ cuts off only the corner (0, 0)
2. decision boundary of $w_1 = 2$, $w_2 = 1$, $b = -3$: equation, where it crosses each axis, which corners of the unit square get $\hat{y} = 1$ -> $2x_1 + x_2 = 3$. crosses the $x_1$ axis at 1.5, the $x_2$ axis at 3. sums for (0, 0), (0, 1), (1, 0), (1, 1): $-3, -2, -1, 0$. only (1, 1) gets 1. lies exactly on the line, $z = 0$ counts as 1. also computes AND
3. $w_1 = 1$, $w_2 = 1$, $b = -1.5$ all multiplied by 10. what happens to each $z$, each $\hat{y}$, the line? -> $z$ ten times as large: $-15, -5, -5, 5$. signs the same, so every $\hat{y}$ the same. $10x_1 + 10x_2 - 15 = 0$ is $x_1 + x_2 = 1.5$ again, same line
4. show that no perceptron without a bias ($b = 0$) can compute AND with the rule "1 when $z \ge 0$" (hint: the bias, link one neuron) -> row (0, 0): $z = w_1 \times 0 + w_2 \times 0 = 0$ whatever the weights. rule turns 0 into 1. AND needs 0 there. a line with no bias always passes through the origin, so (0, 0) is on the line and gets 1, never 0
5. regression or classification? (a) model that predicts a stock's closing price tomorrow. (b) same model, then the rule "up if above today's price, down otherwise". (c) model that says which of 0 to 9 a handwritten digit is -> (a) regression, a number on a scale. (b) classification, the threshold turns the number into up or down. (c) classification, ten classes
6. draw from memory the four corners of the AND table and the boundary $x_1 + x_2 = 1.5$, mark the side where the perceptron says 1 -> corners (0, 0), (0, 1), (1, 0), (1, 1), with (1, 1) in its own class. line from (1.5, 0) to (0, 1.5). side away from the origin says 1, holds only (1, 1)
