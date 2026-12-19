# Slides 1 to 7: Deep Neural Networks, session 2: whiteboard for the artificial neuron and the perceptron

Typed out from `slides.pptx` (7 slides), the deck used in the second class (2026-11-01).
The prepared lecture slides for this session are in `edited-dt.pdf` (typed out in
`materials.md`); this deck is the lecturer's whiteboard for the same class.

Notes on this copy:

- Every slide is blank apart from handwriting. The slides use the title and content
  layouts, but the title and text boxes are empty, and there are no speaker notes (the one
  notes page holds only the slide number). All the content is digital ink, drawn while
  teaching.
- In the file each ink drawing is stored as strokes with a transparent picture beside it.
  The pictures were read one by one, and each slide was also rebuilt as one picture by
  placing its ink pictures where the slide puts them, so the layout below is from the
  whole slide.
- The ink is mostly red; slide 2 is purple and part of slide 5 is yellow. The handwriting
  is quick and some words are guesses; a guess is marked with a question mark in brackets.
- The deck carries the date 01-11-2026 in its layout and no names.

## Slide 1: from a straight line to a neuron (no title)

Ink (red):

- A neuron drawn as circles: inputs $1$ (with weight $b$), $x_1$ ($w_1$), $x_2$ ($w_2$),
  $x_3$ ($w_3$), with arrows into one summing node.
- Two straight-line equations, boxed and linked to the neuron:
  $y = m_1 x_0$ and $y = m_2 x_1 + c$, with $c$ circled. Beside them: "for $x = 0$ $\to$ ?",
  and a point written as $(x_0, a_2)$ (reading unsure).
- Below, again: $y = mx$ and $y = mx + c$, with $c$ circled and an arrow to the word
  "Intercept".
- Two sketches on the right: a fan of lines all starting at the origin (axes $y$ and $x$),
  and a fan of lines that do not all start at the origin.
- The neuron's output written as a long sum, twice:

$$\hat{y} = w_1 x_1 + w_2 x_2 + \dots + w_n x_n + b$$

  with each $w_i$ circled and $b$ circled heavily; an arrow from $b$ to "$b = 0$".
- Underneath, underlined: "$w_1 \dots w_n$ and $b$" (the numbers to be found).
- "$x = 0$" written on its own at the left.

What it shows: a neuron's weighted sum is the equation of a line ($y = mx + c$) grown to
many inputs; the weights play the part of the slope and the bias $b$ is the intercept.
With $b = 0$ every line is forced through the origin.

Picture: the rebuilt slide (neuron, the two line equations, the two fans of lines).

## Slide 2: weights, bias and the error (no title)

Ink (purple):

- A small data table:

| $x_1$ | $x_2$ | $y$ |
| --- | --- | --- |
| 2 | 3 | 3 |
| 5 | 3 | 4 |
| 7 | 3 | 5 |

  The first row is boxed and ticked. At the top right: $(2, 3)$ and $(5, 3)$.
- The model, boxed:

$$\hat{y} = \sum_{i=1}^{n} w_i x_i + b$$

  with "$n$ = no. of features", "$b$ = bias", and a data row written $(x_1, x_2, y_i)$.
- A sketch: axes with six straight lines through the data, numbered 1 to 6. Line 4 is
  circled and ticked as the best one; small marks show the gaps between the points and the
  lines.
- "How to modify these $w_i$'s and $b$?" with both underlined. Two answers below it,
  read as reasons why only these can change: "Coz my $x_i$'s are often fixed." and "Coz my
  $x_i$'s are my I/P features." (I/P: input).
- "$w_i$'s $\to$ weights", "$b \to$ bias", grouped and labelled "Parameters" in a box.
- The error, in a bracket, with "minimized for line 4":

$$\frac{\sum_{i=1}^{n} (\hat{y}_i - y_i)^2}{n}$$

Ink (red, a second layer): two short curved underlines, no words.

What it shows: the inputs are fixed by the data, so learning means changing the weights
and the bias; the best line among many is the one with the smallest mean squared error.

Picture: the rebuilt slide (the six candidate lines with line 4 picked, and the error
formula).

## Slide 3: AND gate and OR gate with a perceptron (no title)

Ink (red):

- Headings "AND gate." and, at the far left, "OR gate".
- The AND truth table, with the three 0 outputs grouped as $C_0$ and the 1 output as
  $C_1$:

| $x_1$ | $x_2$ | $y$ (AND) | OR |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

  The OR column is written separately to the right, and next to the rows on the left:
  $y_1(z_1)$, $y_2(z_2)$, $y_3(z_3)$, $y_4(z_4)$ (the first one crossed through).
- A perceptron: inputs $1$ (weight $b$), $x_1$ ($w_1$), $x_2$ ($w_2$) into a node labelled
  "Percep..." with output $\hat{y}$.
- The weights chosen for AND, circled: $w_1 = 1$, $w_2 = 1$, $b = -1.5$.
- The sum and the rule:

$$z = w_1 x_1 + w_2 x_2 + b, \qquad \hat{y} = \begin{cases} 1 & z \ge 0 \\ 0 & z < 0 \end{cases}$$

- The four rows worked out:

$$\begin{aligned}
z_1 &= 0 + 0 - 1.5 = -1.5 \\
z_2 &= 0 + 1 - 1.5 = -0.5 \\
z_3 &= 1 + 0 - 1.5 = -0.5 \\
z_4 &= 1 + 1 - 1.5 = 0.5 \;\to\; \hat{y} = 1
\end{aligned}$$

  The first three negative values are bracketed together with "$\hat{y} = 0$".
- A plot of the four points: $(0,0)$, $(0,1)$ and $(1,0)$ marked $C_0$, the point $(1,1)$
  shaded and marked $C_1$, with a straight line cutting $(1,1)$ off from the rest.
  "$\hat{y} = y$" circled above it (the outputs match the targets).

What it shows: with $w_1 = w_2 = 1$ and $b = -1.5$ only the input $(1,1)$ gives $z \ge 0$,
so the perceptron computes AND; one straight line separates the two classes. OR is started
on the same slide but not worked through.

Picture: the rebuilt slide (worked AND table, the perceptron, the separating line).

## Slide 4: XOR and why one perceptron is not enough (no title)

Ink (red):

- "Linear." over the boxed sum $w_1 x_1 + w_2 x_2 + b$.
- Heading "XOR gate." and the truth table:

| $x_1$ | $x_2$ | $y$ |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

- "$C_0 \to$ blue points", "$C_1 \to$ yellow points" (reading unsure; the colours seem to
  refer to the plot in the prepared slides).
- A plot of the four corners. The labels as written are $(1,0)$ top left, $(1,1)$ top
  right, $(0,0)$ bottom left, $(0,1)$ bottom right (axes drawn with $x_2$ across); all
  four corners are shaded dots, with no line drawn.
- A small chain: input $x$ ("I/P") $\to$ $h$ ("hidden layer") $\to$ $y$ ("output").
- $h = f(x)$, then $y = f(h)$, so $y = f[f(x)]$.
- "<Simple Perceptron is unable to handle Non Linearity>", with "Non Linearity" also
  boxed on the right.
- Under it, the hidden layer written out:

$$w_2 (w_1 x_1 + b_1) + b_2 \qquad \hat{y} = w_2 h_1 + b_2$$

  with an arrow and the word "Linear." (two linear steps in a row still give a linear
  result).

What it shows: no single line separates the XOR classes. Adding a hidden layer that is
only another weighted sum does not help, because a linear function of a linear function is
still linear; something non-linear is needed.

Picture: the rebuilt slide (XOR table and corners, the input to hidden to output chain).

## Slide 5: activation function (no title)

Ink (yellow): "To introduce non-linearity $\to$ Activation function."

Ink (red):

- "$N$" over a data point $(2, 3)$, with an arrow showing the two numbers swap places
  (reading unsure).
- Its features circled: $x_1$ is 2, $x_2$ is 3, and the output $y \to 0/1$.
- $w_1 x_1 + w_2 x_2 + b$ underlined.
- Two sketched graphs: a wavy, curving line, and a step-shaped line (a staircase of
  square pulses).
- A feature vector $x_1, x_2, \dots, x_n$ written as $(4, 9, 0, 0, 0, \dots)$, and a second
  one $[4, 3, 0, -1, \dots, 10]$, with an arrow from the first to a wave shape crossed
  out.
- A rough network sketch: a column of inputs, lines to a box, then to an output box.
- Three short arrows pointing towards the network.

What it shows: the reason for an activation function is to add non-linearity, so the
network can follow curved patterns as well as straight ones.

Picture: the rebuilt slide. Mostly loose sketches; the step and wave graphs are the only
drawings, and the text carries the point.

## Slide 6: from regression to classification (no title)

Ink (red):

- A row of feature slots "$x_1$ - - - ... $x_{300}$", with lines down to a square, and the
  size "$3 \times 224 \times 224$" boxed below it; "RGB." beside it (an image as an input:
  3 colour channels of $224 \times 224$ pixels).
- A column of numbers: 520, 3500, 5000, 7, labelled "(continuous values)" with an arrow to
  "$\infty$" (reading unsure).
- A price rule:
  - "when price $< 340 \to 0$", example value 320.50
  - "when price $> 340 \to 1$", example value 720.8
- Many arrows into "Regression", then an arrow to "1".
- On the right, a bracket of discrete label sets, labelled "discrete" and
  "classification":
  - $[0, 1] \to$ 2C (two classes)
  - $[0, -1, 1] \to$ 3C
  - $[0, 1, 2, 3] \to$ 4C
- "Classify" circled, with an arrow up to the label sets.
- "$z \ge 0 \to 1$", "$z < 0 \to 0$", and a column of values $1.5$, $0$, $0.5$, $1.5$
  (circled, reading unsure) with lines to "$(0, 1)$".
- A small sketch of three arrows hanging from a line.

What it shows: regression predicts a continuous number such as a price; putting a
threshold on that number (below 340 is 0, above is 1) turns it into classification, which
predicts one of a fixed set of labels. The perceptron's step does the same to $z$.

Picture: the rebuilt slide. Busy; the text above carries it.

## Slide 7: error, learning rate and gradient descent (no title)

Ink (red):

- The error:

$$E = \frac{\sum_{i=1}^{n} (y_i - \hat{y}_i)^2}{n}$$

  with $\hat{y}_i$ written out as $w_0 x_0 + w_1 x_1 + w_2 x_2$.
- "Learning rate." with $\eta = 0.01$ (the second digit could be read as 5).
- "$b\,(w_0)$", $w_1$, $w_2$ listed, with $x_0 = 1$ (the bias is the weight $w_0$ on an input
  that is always 1). "(b) Bias" with an arrow to $w_0$.
- The update for the bias, boxed:

$$w_0^{\text{new}} = w_0^{\text{old}} + \eta \, \frac{\partial E}{\partial w_0} \, x_0$$

  with $\eta$ circled and labelled "learning rate".
- The same for each weight:

$$\begin{aligned}
w_1^{\text{new}} &= w_1^{\text{old}} + \eta \, \frac{\partial E}{\partial w_1} \, x_1 \\
w_2^{\text{new}} &= w_2^{\text{old}} + \eta \, \frac{\partial E}{\partial w_2} \, x_2 \\
w_n^{\text{new}} &= w_n^{\text{old}} + \eta \, \frac{\partial E}{\partial w_n} \, x_n
\end{aligned}$$

  As written, the sign is "+" and each line ends with the input $x_i$. In gradient descent
  the step goes against the slope (a minus sign); the transcript may show what was meant.
- A sketch on the right: a bowl-shaped error curve $E$ with a ball stepping down one side
  to the bottom, marked "Minima", and "Gradient Descent" underlined below.

What it shows: learning is repeated small changes to each weight, sized by the learning
rate and the slope of the error, until the error reaches its lowest point.

Picture: the rebuilt slide (the update rules and the bowl with the ball rolling to the
minimum).

**Pictures worth keeping:** 1 (lines through the origin against lines with an intercept,
beside the neuron), 2 (six candidate lines through the data, line 4 picked, with the mean
squared error), 3 (the AND perceptron worked out, with the line separating $(1,1)$), 4
(XOR corners and the input, hidden, output chain), 7 (gradient descent: the bowl with the
ball rolling to the minimum, and the update rules). Copied as rebuilt whole-slide pictures
into `slides/`.
