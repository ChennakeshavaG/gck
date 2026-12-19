# Materials for week 2: the artificial neuron and the perceptron

Two files besides the whiteboard deck (`slides.md`): the prepared lecture slides as a PDF,
and the demo notebook they point to.

# edited-dt.pdf: Module 2, Artificial Neural Network (52 pages)

The prepared slides for handout session 2, "Deep Neural Network, Module # 2: Artificial
Neural Network", from the DNN Team, BITS Pilani WILP. Text was taken from the PDF and every
page was rendered and looked at; formulas the text layer garbled were read from the
rendered page.

Notes on this copy:

- Every page has the BITS Pilani WILP footer band, "Deep Neural Network" and a page number,
  and a faint crest behind the content. They are not repeated below.
- Page 2 names the author of the deck. The name is left out.
- The table of contents is repeated before each section (pages 4, 9, 14, 18, 21, 24, 32,
  40, 44, 49). It is typed once, on page 4; the repeats are noted only.
- No handwriting on any page, despite the "edited" in the file name.
- The PDF uses red for class 0 (or output 0) and blue for class 1 in its plots.

## Page 1: Deep Neural Network

Deep Neural Network. Module # 2: Artificial Neural Network. DNN Team, BITS Pilani WILP.

## Page 2: Acknowledgement

With grateful acknowledgement to the authors who have generously made their course
materials freely available online. (The deck author's name is left out.)

## Page 3: Questions that will be answered

1. What is an artificial neuron?
2. How is it related to biological neuron?
3. How are artificial neurons interconnected?
4. How do artificial neuron learn?

## Page 4: Table of Contents

1. Biological Neuron
2. Artificial Neuron
3. Artificial Neural Network (ANN)
4. Connectionism Model
5. Perceptron
6. Perceptron & Logic Gates
7. How does Perceptron Learn?
8. XOR Problem
9. Linearly Separable Data
10. Summary

## Page 5: How do Humans Learn?

- It begins with brain.
- Humans learn, solve problems, recognize patterns, create, think deeply about something,
  meditate and many many more.
- Humans learn through association. [Refer to Associationism for more details.]

## Page 6: Observation: The Brain

- The brain is a mass of interconnected neurons.
- Number of neurons is approximately $10^{10}$.
- Connections per neuron is approximately $10^{4 \text{ to } 5}$.
- Neuron switching time is approximately 0.001 second.
- Scene recognition time is 1 second.
- 100 inference steps doesn't seem like enough.
- Lot of parallel computation.

Picture: a glowing network of points and lines in the shape of a brain, on black.
Decoration.

## Page 7: Brain: Interconnected Neurons

- Many neurons connect **in** to each neuron.
- Each neuron connects **out** to many neurons.

Picture: a 3D illustration of blue neurons with branching dendrites and glowing synapses.
Decoration.

## Page 8: Biological Neuron Structure

Key Components:

- Dendrites: Receive signals from other neurons
- Cell Body (Soma): Processes incoming signals
- Axon: Transmits output signal
- Synapses: Connection points between neurons

Picture: a labelled diagram, "Biological Neuron Structure": dendrites (receive signals)
on the left, cell body (soma, with nucleus), axon with myelin sheath, synapses (connect to
other neurons) on the right; "Signal Flow Direction": electrical impulses travel from
dendrites through cell body to axon terminals.

## Page 9: Table of Contents

Repeat of page 4.

## Page 10: What is an Artificial Neuron?

**Definition.** Artificial Neuron is a processing element inspired by how the brain works.

- Similar to biological neuron, each artificial neuron will do some computation. Each
  neuron is interconnected to other neurons.
- Similar to brain, the interconnections between neurons store the knowledge it learns.
  The knowledge is stored as parameters.

Picture: inputs $x_1, x_2, \dots, x_n$ (blue circles) with arrows into a neuron $N$
(purple), which outputs $\hat{y}$ (green).

## Page 11: Artificial Neuron N

- Processing neuron $N$ performs weighted sum.
- For each feature $x_i$, weight $w_i$ shows the importance to the feature.
- $N$ generates one numerical output $\hat{y}$.

Picture: as page 10, with an extra input $1$ whose edge is labelled $b$, and edges from
$x_1, x_2, \dots, x_n$ labelled $w_1, w_2, \dots, w_n$.

## Page 12: Artificial Neuron: Mathematical Computation

- Sum of weights $w_i$ times corresponding features $x_i$.
- Apply activation function $f()$ on the sum.

$$z = \sum_{i=1}^{n} w_i x_i + b \tag{1}$$

$$\hat{y} = f\left(\sum_{i=1}^{n} w_i x_i + b\right) \tag{2}$$

Picture: inputs $1$ (weight $b$), $x_1 \dots x_n$ (weights $w_1 \dots w_n$) into a circle
(the sum), then a box $f(\cdot)$, then $\hat{y}$.

## Page 13: Comparison: Biological vs Artificial Neurons

| Biological Neuron | Artificial Neuron |
| --- | --- |
| Complex biochemical processes | Simple mathematical model |
| Analog signal processing | Digital computation |
| Adaptive synaptic strengths | Adjustable weights |
| Parallel processing | Parallel computation possible |
| Learning through experience | Learning through algorithms |
| Fault tolerant | Deterministic behavior |

**Key Insight.** Artificial neurons are simplified mathematical abstractions that capture
the essential computational properties of biological neurons.

## Page 14: Table of Contents

Repeat of page 4.

## Page 15: What are Artificial Neural Networks?

- Neural Network is a computational model inspired by human brain.
- Interconnected neurons process information.
- Interconnection can be forward, recursive or self loop.
- Learn patterns from data through training.
- Capable of approximating complex functions.

Picture: a fully connected network: 6 input nodes (blue), three hidden layers of 5, 4 and
3 nodes (red), 2 output nodes (green), labelled Input Layer, Hidden Layers, Output Layer.

## Page 16: Properties of Artificial Neural Networks

- Many neurons.
- Many weighted interconnections among neurons.
- Highly parallel, distributed process.
- Tuning parameters or weights automatically.

## Page 17: When to consider Artificial Neural Networks?

- Input is high-dimensional discrete or real-valued (e.g. raw sensor input).
- Possibly noisy data. Data has lots of errors.
- Output is discrete or real valued or a vector of values.
- Form of target function is unknown.
- Human readability, in other words, explainability, of result is unimportant.

Examples: speech recognition; image classification; financial prediction.

## Page 18: Table of Contents

Repeat of page 4.

## Page 19: Connectionist Machines

- Network of processing elements, called artificial neurons.
- The neurons are interconnected to form a network.
- Interconnection can be forward, recursive or self loop.
- All world knowledge is stored in the connections between these elements.
- Neural networks are Connectionist machines.

Picture: a tangle of dark blue nodes joined by curved grey lines, some looping back.
Source: alanturing.net.

## Page 20: Connectionism Principles

Core Ideas:

- Intelligence emerges from simple processing neurons
- Knowledge is stored in connection weights
- Learning modifies connection strengths
- Parallel distributed processing

Picture: the same network picture as page 19 (alanturing.net).

## Page 21: Table of Contents

Repeat of page 4.

## Page 22: The Perceptron

- Perceptron = Simplest form of artificial neuron.
- Perceptron was introduced by Rosenblatt in 1958.

Picture: inputs $1$ (weight $b$), $x_1, x_2, x_3$ (weights $w_1, w_2, w_3$) into a large
circle labelled "Perceptron", output $\hat{y}$.

## Page 23: The Perceptron

Perceptron = Simplest form of artificial neuron.

$$\hat{y} = \begin{cases} 1 & \text{if } \sum_{i=1}^{n} w_i x_i + b \ge 0 \\ -1 & \text{otherwise} \end{cases}$$

Picture: the same perceptron as page 22.

## Page 24: Table of Contents

Repeat of page 4.

## Page 25: Representing Logic Gates using Perceptron

- Power of Perceptron. Any linear decision can be represented by a Boolean equation. The
  quest is to find out how to represent the above using Perceptron. For this we test
  whether each of the logic gates can be represented by a Perceptron.
- For the perceptron algorithm:
  - The classical perceptron (Rosenblatt's original) typically uses $\{-1, +1\}$ as
    outputs.
  - However, modern implementations and logic gates often use $\{0, 1\}$.
  - Both are valid! The choice affects the bias/threshold calculation.

*Note: The numerical examples that follow use binary values $\{0, 1\}$. Classical
perceptron uses $\{-1, +1\}$, but both formulations are equivalent.*

## Page 26: AND Logic Gate

Question: How to represent AND gate using a Perceptron? What are the parameters for the
AND Perceptron? Data is given below.

| A | B | AB |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

## Page 27: Perceptron for AND gate

Goal: Find parameters $w_0, w_1, w_2$.

| $x_1$ | $x_2$ | $t$ | $h$ |
| --- | --- | --- | --- |
| 0 | 0 | 0 | $w_0 + 0 + 0 < 0$ |
| 0 | 1 | 0 | $w_0 + 0 + w_2 < 0$ |
| 1 | 0 | 0 | $w_0 + w_1 + 0 < 0$ |
| 1 | 1 | 1 | $w_0 + w_1 + w_2 \ge 0$ |

One solution is $w_0 = -1$, $w_1 = 0.75$, $w_2 = 0.75$.

Perceptron equation is $\hat{y} = w_0 x_0 + w_1 x_1 + w_2 x_2$.

Picture: perceptron with inputs $1$ (weight $b$), $x_1$ ($w_1$), $x_2$ ($w_2$) into $N$,
output $\hat{y}$.

(Check: with these weights the four sums are $-1$, $-0.25$, $-0.25$, $0.5$; only the last
is $\ge 0$.)

## Page 28: Perceptron for AND gate

The same perceptron, equation and solution ($w_0 = -1$, $w_1 = 0.75$, $w_2 = 0.75$), with
a plot: axes $x_1$ across and $x_2$ up; points $(0,0):0$, $(0,1):0$, $(1,0):0$ in red and
$(1,1):1$ in blue; a dashed diagonal labelled "Linear separation" runs between $(0,1)$ and
$(1,0)$ with $(1,1)$ on the far side.

## Page 29: OR Logic Gate

Question: How to represent OR gate using a Perceptron? What are the parameters for the OR
Perceptron? Data is given below.

| A | B | A+B |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

## Page 30: Perceptron for OR gate

Goal: Find parameters $w_0, w_1, w_2$.

| $x_1$ | $x_2$ | $t$ | $h$ |
| --- | --- | --- | --- |
| 0 | 0 | 0 | $w_0 + 0 + 0 < 0$ |
| 0 | 1 | 1 | $w_0 + 0 + w_2 \ge 0$ |
| 1 | 0 | 1 | $w_0 + w_1 + 0 \ge 0$ |
| 1 | 1 | 1 | $w_0 + w_1 + w_2 \ge 0$ |

One solution is $w_0 = -1$, $w_1 = 2$, $w_2 = 2$.

Perceptron equation is $\hat{y} = w_0 x_0 + w_1 x_1 + w_2 x_2$.

Picture: the same perceptron as page 27.

(Check: the four sums are $-1$, $1$, $1$, $3$.)

## Page 31: Perceptron for OR gate

The same perceptron, equation and solution ($w_0 = -1$, $w_1 = 2$, $w_2 = 2$), with a
plot: $(0,0):0$ in red; $(0,1):1$, $(1,0):1$, $(1,1):1$ in blue; a dashed "Linear
separation" line passes close to the origin, cutting $(0,0)$ off from the other three.

## Page 32: Table of Contents

Repeat of page 4.

## Page 33: Perceptron Learning Algorithm

Goal: Find weights that correctly classify training data (input, output) pair $(x, t)$.

Algorithm:

1. Initialize learning rate $\eta = 0.1$.
2. Initialize weights randomly: $w_i = $ random.
3. For each training example $(x, t)$:
   - Calculate output: $\hat{y} = \operatorname{sign}\left(\sum_i w_i x_i + b\right)$
   - If $\hat{y} \ne t$, update weights:

$$w_i^{\text{new}} = w_i^{\text{old}} + \eta (t - \hat{y}) x_i$$

$$b^{\text{new}} = b^{\text{old}} + \eta (t - \hat{y})$$

4. Repeat until convergence or max iterations.

**Convergence Theorem:** If linearly separable data, Perceptron learning algorithm will
converge in finite steps.

(The page prints "If $\hat{y} = t$"; the not-equal sign was lost in the PDF. The update
only changes anything when $\hat{y} \ne t$, since $t - \hat{y} = 0$ otherwise.)

## Page 34: Perceptron Learning for NOT gate

| Example | $x_1$ | $t$ |
| --- | --- | --- |
| Eg:1 | 0 | 1 |
| Eg:2 | 1 | 0 |

Perceptron equation:

$$h = w_0 x_0 + w_1 x_1, \qquad \hat{y} = \begin{cases} 1 & \text{if } h \ge 0 \\ 0 & \text{if } h < 0 \end{cases}$$

Pictures: a perceptron with inputs $1$ (weight $b$) and $x_1$ ($w_1$) into $N$, output
$\hat{y}$; and an "Output" plot along $x_1$ with $(0):1$ in blue, $(1):0$ in red, and a
vertical "Threshold" line between them.

## Page 35: Perceptron Learning for NOT Gate I

1. Initialization
   - Assume $w_0 = w_1 = 0$.
   - Let the learning rate $\eta = 1$.
2. Epoch 1
   - Example 1: $(x_1 = 0, t = 1)$

$$h = w_1 x_1 + w_0 = 0 \cdot 0 + 0 = 0, \qquad \hat{y} = 1 \ (\text{since } h \ge 0)$$

   Is $\hat{y}$ equal to $t$? YES. No weight update needed.

## Page 36: Perceptron Learning for NOT Gate II

- Example 2: $(x_1 = 1, t = 0)$

$$h = w_1 x_1 + w_0 = 0 \cdot 1 + 0 = 0, \qquad \hat{y} = 1$$

Is $\hat{y}$ equal to $t$? ($\hat{y} = 1$, $t = 0$) NO. Update weights:

$$w_i^{(\text{new})} = w_i^{(\text{old})} + \eta (t - \hat{y}) x_i$$

$$w_1^{(\text{new})} = 0 + 1(0 - 1) \cdot 1 = -1$$

$$w_0^{(\text{new})} = 0 + 1(0 - 1) = -1$$

## Page 37: Perceptron Learning for NOT Gate III

3. Epoch 2. We will use the updated weights $w_1 = -1$, $w_0 = -1$.
   - Example 1: $(x_1 = 0, t = 1)$

$$h = w_1 x_1 + w_0 = (-1) \cdot 0 + (-1) = -1, \qquad \hat{y} = 0 \ (\text{since } h < 0)$$

   Is $\hat{y}$ equal to $t$ ($\hat{y} = 0$, $t = 1$)? NO. Update weights:

$$w_1^{(\text{new})} = (-1) + 1(1 - 0) \cdot 0 = -1$$

$$w_0^{(\text{new})} = (-1) + 1(1 - 0) = 0$$

## Page 38: Perceptron Learning for NOT Gate IV

- Example 2: $(x_1 = 1, t = 0)$

$$h = (-1) \cdot 1 + 0 = -1, \qquad \hat{y} = 0$$

Is $\hat{y}$ equal to $t$? YES. No update needed. Current weights are $w_1 = -1$, $w_0 = 0$.

4. Epoch 3
   - Example 1: $(x_1 = 0, t = 1)$

$$h = (-1) \cdot 0 + 0 = 0, \qquad \hat{y} = 1 \ (\text{since } h \ge 0)$$

   Is $\hat{y}$ equal to $t$? YES. No update needed.

## Page 39: Perceptron Learning for NOT Gate V

- Example 2: $(x_1 = 1, t = 0)$: $h = (-1) \cdot 1 + 0 = -1$, $\hat{y} = 0$.

Is $\hat{y}$ equal to $t$? YES. No update needed.

5. Algorithm Converges! Final weights: $w_1 = -1$, $w_0 = 0$.

Summary of the run (pages 35 to 39):

| Epoch | Example | $x_1$ | $t$ | $w_0, w_1$ before | $h$ | $\hat{y}$ | Update | $w_0, w_1$ after |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 0, 0 | 0 | 1 | none | 0, 0 |
| 1 | 2 | 1 | 0 | 0, 0 | 0 | 1 | yes | $-1$, $-1$ |
| 2 | 1 | 0 | 1 | $-1$, $-1$ | $-1$ | 0 | yes | 0, $-1$ |
| 2 | 2 | 1 | 0 | 0, $-1$ | $-1$ | 0 | none | 0, $-1$ |
| 3 | 1 | 0 | 1 | 0, $-1$ | 0 | 1 | none | 0, $-1$ |
| 3 | 2 | 1 | 0 | 0, $-1$ | $-1$ | 0 | none | 0, $-1$ |

## Page 40: Table of Contents

Repeat of page 4.

## Page 41: The XOR Problem

Truth Table for XOR:

| $x_1$ | $x_2$ | $x_1$ XOR $x_2$ |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

**Problem.** XOR is not linearly separable! Single perceptron cannot solve XOR.

Picture: the four corners on $x_1$, $x_2$ axes: $(0,0):0$ and $(1,1):0$ in red, $(0,1):1$
and $(1,0):1$ in blue, at opposite corners of the square.

## Page 42: Why Single Perceptron Fails on XOR

Linear Decision Boundary Limitation: Any line $w_1 x_1 + w_2 x_2 + b = 0$ cannot separate
XOR classes.

Picture: the same four corners with several dashed lines of different colours tried
across the square; each leaves a red and a blue point on the same side. "No single line
works!"

Solution: Need multiple layers (Multilayer Perceptron).

## Page 43: Perceptron Demo Python Code

A link to a Google Colab notebook (the same notebook as `module2_perceptron_xor.ipynb`,
typed out below).

Student note: the notebook is shared for anyone with the link, but access is restricted
to BITS email ids. Do not request access from a non-BITS email id; it will not be granted.

## Page 44: Table of Contents

Repeat of page 4.

## Page 45: Linearly Separable Data

- Two sets of data points are linearly separable in an $n$-dimensional space if they can
  be separated by an $(n - 1)$ dimensional hyperplane.
- In 2D space, a straight line can separate all the data examples belonging to class $+1$
  from all the examples belonging to class $-1$. Then it is 2D linearly separable data.
- An infinite number of straight lines can be drawn to separate the class $+1$ from the
  class $-1$.

## Page 46: Linearly vs Non-Linearly Separable Data

Pictures: two scatter plots with shaded decision regions, axes Feature 1 and Feature 2.

- "Linearly Separable Data": class 0 (blue) clustered top left near $(-2, 9)$, class 1
  (orange) bottom right near $(4.5, 2)$; a straight diagonal boundary separates the purple
  and yellow regions.
- "Non-Separable Data": two interleaved crescent shapes (the "two moons" pattern); the
  boundary between the regions is a curve, and a straight line could not separate them.

## Page 47: Perceptron for Linearly Separable Data

- Data: truth tables or set of examples.
- Model: Perceptron. Inputs $x$ are the features or columns. Target output $t$ is the
  required label.
- Objective Function: deviation of desired output or target $t$ and the computed output
  $\hat{y}$.
- Learning Algorithm: Perceptron Learning algorithm.
- Challenge: How to learn these $n + 1$ parameters $w_0, w_1, w_2, \dots, w_n$?
- Solution: Use Perceptron learning algorithm.

## Page 48: Perceptron for Linearly Separable Data

Picture: a perceptron with inputs $1, x_1, x_2, \dots, x_n$ and weights
$w_0, w_1, w_2, \dots, w_n$ into $N$, output $\hat{y}$.

The bias is folded in as $w_0$ on a constant input 1:

$$\tilde{x} = \begin{bmatrix} 1 \\ x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}, \qquad
\mathbf{w} = \begin{bmatrix} w_0 \\ w_1 \\ w_2 \\ \vdots \\ w_n \end{bmatrix}$$

$$h = w_0 + w_1 x_1 + w_2 x_2 + \dots + w_n x_n = \mathbf{w}^\top \tilde{x}$$

$$\hat{y} = \begin{cases} 1 & \text{if } h \ge 0 \\ 0 & \text{if } h < 0 \end{cases}$$

(The PDF's vector brackets are broken in the rendering and the transpose mark is lost;
the content is read from the layout.)

## Page 49: Table of Contents

Repeat of page 4.

## Page 50: Key Concepts

- Neural Network: computational model inspired by biological neurons that processes
  information through interconnected units.
- Perceptron:
  - Single-layer linear classifier: $\hat{y} = \operatorname{sign}(\mathbf{w}^\top \mathbf{x})$
  - Learning rule: $w_i^{(\text{new})} = w_i^{(\text{old})} + \eta (t - \hat{y}) x_i$
  - Converges for linearly separable data
- Perceptron Limitations:
  - Cannot solve XOR and other non-linearly separable problems
  - Solution: multi-layer networks with non-linear activation functions
- Foundation: these concepts form the basis for deep learning architectures.

## Page 51: Practice Problems

1. Represent OR gate using Perceptron. Compute the parameters of the perceptron using
   perceptron learning algorithm.
2. Represent AND gate using Perceptron. Compute the parameters of the perceptron using
   perceptron learning algorithm.
3. Represent NOR gate using Perceptron. Compute the parameters of the perceptron using
   perceptron learning algorithm.
4. Represent NAND gate using Perceptron. Compute the parameters of the perceptron using
   perceptron learning algorithm.

## Page 52: References

- Zhang et al. "Dive into Deep Learning", Chapter 1. https://d2l.ai/
- http://mlsp.cs.cmu.edu/people/rsingh/docs/Chapter1_Introduction.pdf
- Goodfellow, Bengio, Courville, "Deep Learning", Chapters 1 to 6
- Rosenblatt, F. (1958), "The Perceptron: A Probabilistic Model"
- Minsky & Papert (1969), "Perceptrons" (historical perspective)

**Pictures worth keeping:** 8 (labelled biological neuron), 12 (neuron with weighted sum
then $f(\cdot)$), 28 and 31 (AND and OR corners with the separating line), 34 (NOT gate
threshold on one axis), 42 (XOR with several failed lines), 46 (linearly separable
against two moons). Not copied: the brief asks for copies from the deck only.

# module2_perceptron_xor.ipynb: Perceptron for AND, OR and XOR

What it does: builds a single perceptron from scratch in NumPy (step activation and the
perceptron update rule), trains it on the four inputs of the AND, OR and XOR gates, prints
targets against predictions, and plots each gate's decision boundary. AND and OR are
learned perfectly; XOR is not (accuracy 0.25). This is the notebook linked from page 43 of
the PDF. It was read, not run; the outputs below are the ones saved in the file.

## Cell 1 (markdown)

**Module 2 Demo: Perceptron for AND, OR, and XOR**

This notebook implements a **single perceptron from scratch** and tests it on the AND, OR,
and XOR gates.

**Key point:** A single perceptron can learn AND and OR because their classes are linearly
separable. It cannot learn XOR, because XOR is not linearly separable. Solving XOR
requires a multi-layer perceptron with a hidden layer and a nonlinear activation function.

## Cell 2 (code)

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

No output.

## Cell 3 (code)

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

Saved output:

| Gate | Converged | Targets | Predicted | Accuracy |
| --- | --- | --- | --- | --- |
| AND | after 7 epochs | 0 0 0 1 | 0 0 0 1 | 1.0 |
| OR | after 5 epochs | 0 1 1 1 | 0 1 1 1 | 1.0 |
| XOR | no (ran all 100 epochs) | 0 1 1 0 | 1 0 0 0 | 0.25 |

Each block also prints the input matrix $[[0,0],[0,1],[1,0],[1,1]]$.

## Cell 4 (code)

```python
import matplotlib.pyplot as plt

def plot_decision_boundary(X, y, w, b, title):
    """Plots the data points and the decision boundary for a 2D dataset."""
    fig, ax = plt.subplots(figsize=(5, 5))

    # Plot points
    for class_val, color, marker in zip([0, 1], ['red', 'blue'], ['o', 's']):
        subset = X[y == class_val]
        ax.scatter(subset[:, 0], subset[:, 1], c=color, marker=marker, s=100, label=f"Class {class_val}", zorder=3)

    # Plot boundary: w0*x0 + w1*x1 + b = 0  =>  x1 = -(w0*x0 + b) / w1
    x0_vals = np.linspace(-0.5, 1.5, 100)
    if w[1] != 0:
        x1_vals = -(w[0] * x0_vals + b) / w[1]
        ax.plot(x0_vals, x1_vals, '--g', linewidth=2, label='Decision Boundary')
    else:
        # Vertical boundary
        ax.axvline(x=-b/w[0], color='g', linestyle='--', linewidth=2, label='Decision Boundary')

    # Fill decision regions
    xx, yy = np.meshgrid(np.linspace(-0.5, 1.5, 200), np.linspace(-0.5, 1.5, 200))
    grid_pts = np.c_[xx.ravel(), yy.ravel()]
    zz = step(np.dot(grid_pts, w) + b).reshape(xx.shape)
    ax.contourf(xx, yy, zz, alpha=0.15, colors=['red', 'blue'])

    ax.set_title(f"{title} Decision Boundary")
    ax.set_xlabel("Input 1")
    ax.set_ylabel("Input 2")
    ax.set_xlim(-0.5, 1.5)
    ax.set_ylim(-0.5, 1.5)
    ax.axhline(0, color='black', linewidth=0.5)
    ax.axvline(0, color='black', linewidth=0.5)
    ax.grid(True, linestyle=':', alpha=0.6)
    ax.legend(loc='upper right')
    plt.show()

# Train and plot for each gate
for name, y_target in gates.items():
    w, b = train_perceptron(X, y_target, epochs=100, eta=0.1)
    plot_decision_boundary(X, y_target, w, b, name)
```

Saved output: "Converged after 7 epochs." and "Converged after 5 epochs." again, and
three plots, each on axes from $-0.5$ to $1.5$ ("Input 1" across, "Input 2" up), class 0
as red circles, class 1 as blue squares, the boundary as a dashed green line:

- AND: the line runs from about $(0.1, 1.5)$ down to $(1.5, 0)$, leaving $(1,1)$ alone on
  one side.
- OR: the line runs from about $(-0.5, 0.8)$ to $(1.5, -0.28)$; it separates $(0,0)$ from
  the rest, though $(1,0)$ sits almost on the line.
- XOR: a near-vertical line through about $(0, 0)$; points of both classes lie on each
  side.

In all three saved plots the whole background is shaded the same light red, so the fill
does not show the two regions (a plotting quirk; the lines are right).

## Cell 5 (markdown)

**Expected result**

- **AND:** converges; a single line can separate the output-1 point from the three
  output-0 points.
- **OR:** converges; a single line can separate the three output-1 points from the
  output-0 point.
- **XOR:** does **not** converge reliably; no single straight line can separate the two
  classes.

Therefore, a single perceptron cannot solve XOR. A later module introduces an MLP with a
hidden layer and nonlinear activation, which can solve XOR.
