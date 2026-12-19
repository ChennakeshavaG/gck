# Slides 1 to 10: Deep Neural Networks, session 3: Linear Neural Networks for Regression (class whiteboard)

Typed out from `slides.pptx` (10 slides), the file of the third class (2026-11-15). This
deck holds no typed text at all: every slide is a blank page that the lecturer wrote on
with a pen during the class. Its pictures are low-resolution copies of that ink. The ink
itself is stored as pen strokes (InkML) in `ppt/ink/`; each slide was redrawn from those
strokes at 2400 by 1350 pixels and read from the redrawing. There are no speaker notes.

Notes on this copy:

- No slide has a title. The titles below are added here to say what each slide covers.
- The ink is mostly red and purple, with some light blue, green, yellow and (slide 10)
  black. Colour is mentioned only where it marks something.
- The class follows the module deck (`module3-linear-nn-regression.pdf`, typed out in
  `materials.md`) loosely, using its own notation: the weight is written $\theta$ on
  slides 1 and 4 and $w$ from slide 2 on, and the error is $e_i = y_i - \hat y_i$ (target
  minus prediction), where the module deck uses $\hat y - y$.
- Where a reading is a guess it is marked (?). Struck-out writing is noted as struck out.

## Slide 1: The linear model, its symbols, and the vector form

Ink (red):

- Boxed at the top: $\hat y = \theta x + b$.
- Symbols, on the right:
  - $x$ = feature. Beside it, the notation for samples and features:
    $x_1^{(1)}, x_1^{(2)}, \ldots, x_1^{(k)}$ and $x_2^{(1)}, x_2^{(2)}, \ldots,
    x_2^{(n)}$: the subscript is the feature, the bracketed superscript is the example.
  - $b$ = bias.
  - $\hat y$ = predicted value.
  - $y$ = ground truth / true labels (written "Grand Truth").
- Left, a network sketch: an input layer ("I/P") with nodes $x_0$ (circled, with "1"
  over it) and $x_1$, labelled $\theta_1$ between them; every input joined to each of
  three nodes in a column labelled "hidden"; those joined to one output node ("O/P") that
  gives $\hat y$ (circled). "$x_1, \ldots$" under it.
- $\hat y = \theta^T x_i + b = \sum_{j=1}^{d} \theta_j x_j + b$ (the 1 under the sum and
  the index on $x$ are circled).
- $\hat y = \theta_0 x_0 + \theta_1 x_1 + \theta_2 x_2 + \cdots + \theta_n x_n$
  (underlined).
- The vectors, as columns: $\theta = [\theta_0, \theta_1, \theta_2, \ldots,
  \theta_n]^T$, $x = [x_0, x_1, x_2, \ldots, x_n]^T$, and $y = [y_1, y_2, \ldots, y_n]$
  (with $y_1$ and $y_2$ circled).
- $\theta^T = [\theta_0\ \theta_1\ \theta_2\ \ldots\ \theta_n]$, so
  $\theta^T x = \theta_0 x_0 + \theta_1 x_1 + \cdots + \theta_n x_n$, with
  $\theta_0 x_0$ circled; and, marked with a star, $\theta_1 x_1 + \cdots + \theta_n x_n
  + b$.
- Bottom left, marked with the same star: $\sum_{i=1}^{n} \theta_i x_i + b$. The star
  pairs the two: the bias $b$ takes the place of $\theta_0 x_0$.
- Top left corner: a stray "$\approx =$".

Picture: a hand sketch of a small network (inputs, one hidden layer of three nodes, one
output) beside the model written as a sum and as $\theta^T x + b$. Worth keeping for the
sketch.

## Slide 2: From the perceptron rule to gradient descent; the first two chain-rule steps

Ink (red, top):

- "Perceptron Learning":
  - $\theta_j^{new} = \theta_j^{old} + \eta\, e_i\, x_i$
  - $b^{new} = b^{old} + \eta\, e_i$
  - $e_i = (y_i - \hat y_i)$, with an arrow to $L_i = f(e_i)$: the loss is a function of
    the error.
- Top right: $\theta_0 x_0 = b$, $\therefore x_0 = 1$.

Ink (light blue): heading "Gradient Descent Algorithm".

Ink (red, left): a neuron sketch. Inputs $x_0, x_1, x_2, \ldots, x_n$ with weights
$w_0, w_1, w_2, \ldots, w_n$, all into one node, which computes $\sum w_i x_i + b$ and
outputs $\hat y$.

Ink (purple, with red rings): "Gradient Descent"

- $e_i = (y_i - \hat y_i)$
- $L_i\ (\text{MSE}) = \frac{1}{2} e_i^2$ (loss function). The $\frac{1}{2}$ is circled.
- $\hat y_i = w x_i + b$ (with $w$ and $x_i$ circled).
- Right, circled: $\frac{\partial L_i}{\partial w}$, written out as
  $\frac{\partial L_i}{\partial e_i} \times \frac{\partial e_i}{\partial \hat y_i} \times
  \frac{\partial \hat y_i}{\partial w}$, with the middle terms struck through to show
  that they cancel.
- Step 1: $\frac{\partial L_i}{\partial e_i} = \frac{1}{2} \cdot 2 e_i = e_i$ (ticked).
- Step 2: $\frac{\partial e_i}{\partial \hat y_i} = \frac{\partial (y_i - \hat
  y_i)}{\partial \hat y_i} = -1$ (ticked).

Picture: none apart from the ink.

## Slide 3: Step 3, the two gradients, and the gradient descent update rule

Ink (purple):

- Step 3: $\frac{\partial \hat y_i}{\partial w} = \frac{\partial (w x_i + b)}{\partial
  w} = x_i$.
- $\frac{\partial L_i}{\partial w} = \frac{\partial L_i}{\partial e_i} \times
  \frac{\partial e_i}{\partial \hat y_i} \times \frac{\partial \hat y_i}{\partial w} =
  e_i \times (-1) \cdot x_i = [-e_i (x_i)]$ (ticked). "[chain rule]".
- $\frac{\partial L_i}{\partial b} = \frac{\partial L_i}{\partial e_i} \times
  \frac{\partial e_i}{\partial \hat y_i} \times \frac{\partial \hat y_i}{\partial b} =
  -e_i = -(y_i - \hat y_i)$. A further line under it is struck out.

Ink (red):

- Boxed: $\frac{\partial L_i}{\partial w} = -(y_i - \hat y_i)\, x_i$.
- Boxed: $\frac{\partial L_i}{\partial b} = -(y_i - \hat y_i)$.
- In a light blue box, labelled "Gradient Descent update rule" (blue):
  - $w^{new} = w^{old} - \eta \frac{\partial L_i}{\partial w}$
  - $b^{new} = b^{old} - \eta \frac{\partial L_i}{\partial b}$
  - $\eta$ is boxed and labelled "learning [rate]".
- With the gradients put in:
  - $w^{new} = w^{old} - \eta (y_i - \hat y_i)(x_i)(-1)$
  - $b^{new} = b^{old} - \eta (y_i - \hat y_i)(-1)$

Picture: none apart from the ink.

## Slide 4: From $y = mx + c$ to the neuron; the loss as the mean of squared errors

Ink (red, light blue for corrections, yellow highlight):

- $y = mx + c$: $m$ is the slope, $c$ the intercept (both circled and ticked).
- $\approx \hat y = \theta x + b$: $\theta$ is the weight, $b$ the bias. "Intercept" is
  written under $b$, struck through in blue and replaced by "bias".
- Left: a fan of straight lines of different slopes starting from one point on the
  vertical axis, that point circled as $b$. Under it a neuron: input $x_1$ with weight
  $\theta_1$, the bias $b$ joining the same node, output $\hat y$.
  $\hat y = \sum \theta_1 x_1 + b$.
- Middle: $\hat y = \sum_{i}^{N} \theta_i x_i + b$.
- Right: a scatter of dots with four straight lines through them; the one that follows
  the dots best is boxed in yellow. The vertical gap between a dot and a line,
  $(y_i - \hat y_i)$, is circled in blue and labelled "$\approx$ minimum".
- $L = \frac{1}{2} e_i^2 = \frac{1}{2} (y_i - \hat y_i)^2$, and, boxed:
  $= \frac{1}{2N} \sum_{i=1}^{N} \left(y^{(i)} - \hat y^{(i)}\right)^2$.

Picture: hand sketches of a family of lines through the bias point, and of candidate
lines through a scatter with the best one highlighted and the vertical error marked.
Worth keeping.

## Slide 5: A small dataset, the bias column $x_0 = 1$, and the design matrix

Ink (red, with green for the bias column and the matrix shapes):

- $f(x) = \hat y = w_0 x_0 + w_1 x_1 + \cdots + w_n x_n = w_0 + w_1 x_1 + \cdots + w_n
  x_n$ (an arrow from $x_0$ down: it is always 1).
- A table (the $x_0$ column of 1s added in green):

| $x_0$ | $x_1$ | $x_2$ | $y$ |
| --- | --- | --- | --- |
| 1 | 2 | 3 | $-1$ |
| 1 | 3 | 4 | 2 |
| 1 | 4 | 9 | 3 |
| 1 | 5 | 20 | 4 |
| 1 | 6 | 9 | 5 |

- Reading single entries with the notation of slide 1: $x_1^{(1)} = 2$,
  $x_1^{(3)} = 4$, $x_1^{(5)} = 6$, $x_2^{(4)} = 20$, $y^{(4)} = 4$, $y^{(1)} = -1$.
- Green: $X =$ a matrix sketch with the first column boxed, and the weight row
  $[w_0\ w_1\ \ldots\ w_n]$; "3 x 5" (?) circled under it.
- Red: the design matrix
  $X = \begin{bmatrix} 1 & x_1^{(1)} & x_2^{(1)} & \cdots & x_n^{(1)} \\ 1 & x_1^{(2)}
  & x_2^{(2)} & \cdots & x_n^{(2)} \\ \vdots & & & & \vdots \\ 1 & & & \cdots &
  x_n^{(N)} \end{bmatrix}$, of size $N \times (d+1)$.

Picture: none apart from the ink.

## Slide 6: The bias as $w_0$; why the loss must be differentiable

Ink (red):

- Top left, a small table of targets, predictions and errors:

| $y$ | $\hat y$ | $y - \hat y$ |
| --- | --- | --- |
| 1 | 1.2 | $-0.2$ |
| 2 | 1.9 | 0.1 |
| 3 | 2.8 | 0.2 |

- $x_0 w_0 + x_1 w_1 + x_2 w_2 + \cdots + x_n w_n = w_0 + x_1 w_1 + \cdots + x_n w_n$
  (with $x_0$ circled, then $w_0$ circled), and $w_0 \Rightarrow b$.
- $[w_0\ \ldots\ w_n] = [b\ \ldots\ w_n]$.
- Left: a sketch drawn at a slant around $e_i = (y_i - \hat y_i)$, with nested boxes and
  a circle around $e_i$. Mostly unreadable; it seems to point at the error inside the
  loss.
- "⟨Loss function must be differentiable⟩" (underlined).
- "MSE $\approx$ differentiable", with a U-shaped curve drawn beside it.

Picture: none worth keeping.

## Slide 7: The learning rate: step sizes on the loss curve, and grid search

Ink (red curve; light blue, yellow and purple paths):

- A U-shaped loss curve. From starting points on the left and right, paths step down
  towards the bottom, which is circled: one with many small steps (purple ticks down the
  right side), one with medium steps (light blue arrows), and one with larger steps that
  zigzag (yellow).
- Light blue: $w^{new} = w^{old} - \eta \frac{\partial L_i}{\partial w}$, with $\eta$
  circled several times.
- Purple: $\eta = [0.1,\ 0.01,\ 0.5,\ \ldots]$, each value circled and ticked, with
  "⟨hyperparameter⟩" and "grid search" (underlined).
- Left: "$\eta$ vs Loss", circled and underlined, with an arc drawn over it.

Picture: the loss curve with three descent paths of different step sizes. Worth keeping:
it shows the effect of the learning rate, which the text does not.

## Slide 8: Worked example: one gradient descent step on one point

Ink (purple), the main working:

- Given: $x = 2$, $y = 5$, $w = 1$, $b = 0$, $\eta = 0.1$.
- $\hat y = w x + b = 1 \times 2 + 0 = 2$.
- $e = y - \hat y = 5 - 2 = 3$ (boxed).
- $L = \frac{1}{2} e_i^2$; $L_{old} = \frac{1}{2} \times 3^2 = \frac{9}{2} = 4.5$
  (boxed). Red box beside it: "epoch: 1".
- $\frac{\partial L}{\partial w} = -3 \times 2 = -6$ (ticked).
- $\frac{\partial L}{\partial b} = -3$ (ticked).
- $w_{new} = 1 - 0.1(-6) = 1 + 0.6 = 1.6$.
- $b_{new} = 0 - (0.1)(-3) = 0 + 0.3 = 0.3$.
- $\hat y_{new} = 1.6 \times 2 + 0.3 = 3.5$.

Ink (red), a side working on the left: three rows with $x_0 = 1$:

| $x_0$ | $x$ | $y$ | error |
| --- | --- | --- | --- |
| 1 | 2 | 5 | 3 |
| 1 | 3 | 6 | 3 |
| 1 | 2 | 4 | 2 |

The errors are circled, and their squares (9, 9, 4) written beside them (partly
unreadable; the reading of this table is a reconstruction that makes the sums below come
out). Then:

- Two rows: $\frac{1}{2} \times \frac{1}{2} \times 18 = \frac{18}{4} = 4.5$.
- Three rows: $\frac{1}{2} \times \frac{1}{3} \times 22 = \frac{22}{6} = 3.66$
  (circled): the loss averaged over all the examples, $\frac{1}{2N}\sum e_i^2$.

Picture: none apart from the ink.

## Slide 9: The loss after the step; perceptron rule against gradient descent

Ink (purple):

- $L_{new} = \frac{1}{2}(5 - 3.5)^2 = \frac{(1.5)^2}{2} = 1.125$ (underlined in red,
  with a red arrow back to $L_{new}$: the loss fell from 4.5 to 1.125).
- Boxed in red: $(y - \hat y) \approx 0$, the aim.

Ink (red), two boxes side by side:

- "Perceptron":
  - $w_{new} = w_{old} + \eta (y_i - \hat y_i)\, x_i$
  - $b_{new} = b_{old} + \eta (y_i - \hat y_i)$
- "GD":
  - $w_{new} = w_{old} + \eta \sum_{i=1}^{N} (y_i - \hat y_i)\, x_i$
  - $b_{new} = b_{old} + \eta \sum_{i=1}^{N} (y_i - \hat y_i)$ (a $w$ written first is
    struck out and corrected to $b$).

The difference shown: the perceptron updates from one example at a time; batch gradient
descent sums the errors over all $N$ examples before each update. (No $\frac{1}{N}$ is
written on the slide.)

Picture: none apart from the ink.

## Slide 10: Min-max scaling

Ink (red and black):

- A column of feature values, each ticked: $x = 2, 200, 500, 10, 50$ (circled).
- $\frac{200 - 2}{500 - 2} = \frac{198}{498}$, then "= ⟨ ⟩" (left to be filled in).
- $\min(x_j) = 2$, $\max(x_j) = 500$.
- "0 . . . 1" (underlined): scaled values lie between 0 and 1.
- Left: five empty pairs of brackets "⟨ ⟩", one for each scaled value.

This applies $x'_j = \frac{x_j - \min(x_j)}{\max(x_j) - \min(x_j)}$ from page 40 of the
module deck.

Picture: none apart from the ink.

**Pictures worth keeping:** 1 (network sketch: inputs, one hidden layer, output, beside
the model as a sum), 4 (a family of lines through the bias point; candidate lines through
a scatter with the best one highlighted and the vertical error marked), 7 (loss curve with
descent paths of three step sizes, for the learning rate). Copied, as redrawn from the
ink, to `slides/slide-01-network-sketch.png`, `slides/slide-04-lines-and-errors.png` and
`slides/slide-07-learning-rate-steps.png`.
