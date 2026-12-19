# Pages 1 to 100: Deep Neural Networks, module 4: Linear Neural Networks for Classification

Typed out from `module4-linear-nn-classification.pdf` ("Deep Neural Network, Module # 4:
Linear Neural Networks for Classification", 100 pages), the deck for the class of
2026-11-22 (handout session 4). Weeks 4 and 5 share this deck. It is a LaTeX Beamer deck:
the text was taken from the PDF, every page was rendered to a picture, and the pages with
diagrams, charts, matrices or tables were looked at one by one to check the layout and the
numbers.

Notes on this copy:

- Every page carries the footer "BITS Pilani WILP | Deep Learning | N / 100" and a faint
  BITS crest behind the text. They are not repeated below.
- There is no handwritten ink anywhere in this PDF.
- Page 2 names the author of the deck. The name is left out; published authors cited on
  page 100 are kept.
- The table of contents is shown again before each part (pages 3, 7, 11, 15, 30, 37, 46,
  50, 64, 72, 80, 83, 90, 93). It is typed out once, on page 3; later copies only say which
  part comes next.
- Two slides use an em dash in their closing line (pages 36 and 79). It is written here as
  a colon.
- The worked numbers were all recomputed. Pages 35, 75, 76 and 77 have slips; each is
  flagged under **Check:** on its page.

## Page 1: Deep Neural Network, Module # 4: Linear Neural Networks for Classification

DEEP NEURAL NETWORK. MODULE # 4: LINEAR NEURAL NETWORKS FOR CLASSIFICATION

DNN Team, BITS Pilani WILP

Picture: title page, text only.

## Page 2: Acknowledgement

With grateful acknowledgement to the authors who have generously made their course
materials freely available online. (The line naming who prepared the deck is left out.)

Picture: none.

## Page 3: Table of Contents

1. Classification
2. Binary Classification
   - Logistic Regression
   - The Model: Single Neuron for Binary Classification
   - Binary Classification: Worked Example
   - Binary Classification: Evaluation Metrics
3. Multi-class Classification
   - Multi-class Classification Model
   - Mini-batch Stochastic Gradient Descent
   - Multiclass Classification: Worked Example
   - Making Predictions (Inference)
   - Multiclass Classification: Evaluation Metrics
4. Implementation Tips and Debugging
5. Summary

Picture: none. Next part: Classification.

## Page 4: What is Classification?

**Definition.** Classification is a supervised learning task that predicts a discrete
category or class label based on input features.

Key characteristics:

- Input: feature vector $\mathbf{x} \in \mathbb{R}^d$
- Output: class label $y \in \{1, 2, \dots, K\}$ (discrete)
- Goal: learn a function $f : \mathbb{R}^d \to \{1, 2, \dots, K\}$ that assigns inputs to classes

Difference from regression:

- Regression: predicts continuous values (e.g., price, temperature)
- Classification: predicts discrete categories (e.g., spam/not spam, cat/dog)

Picture: none.

## Page 5: Examples of Classification Problems

1. Email spam detection. Input: email text, sender information, attachments. Output: spam
   or not spam.
2. Medical diagnosis. Input: patient symptoms, test results, medical history. Output:
   disease present or absent.
3. Image recognition. Input: pixel values of an image. Output: object category (cat, dog,
   car, etc.).
4. Sentiment analysis. Input: customer review text. Output: positive, negative, or neutral.

Picture: none.

## Page 6: Types of Classification

1. **Binary classification**
   - Two classes: $y \in \{0, 1\}$ or $\{-1, +1\}$
   - Examples: spam detection, disease diagnosis, fraud detection
2. **Multi-class classification**
   - Multiple classes: $y \in \{1, 2, \dots, K\}$ where $K > 2$
   - Examples: digit recognition (0 to 9), animal classification
   - Each example belongs to exactly one class
3. **Multi-label classification**
   - Each example can belong to multiple classes simultaneously
   - Examples: movie genres (action + comedy), document tagging

Picture: none.

## Page 7: Table of Contents

Table of contents again. Next part: Binary Classification.

## Page 8: Binary Classification Problem

**Definition.** Binary classification assigns each input to one of two classes.

Standard notation:

- Classes: $y \in \{0, 1\}$
- $y = 1$: positive class (e.g., spam, disease present)
- $y = 0$: negative class (e.g., not spam, disease absent)
- Dataset: $\mathcal{D} = \{(\mathbf{x}^{(i)}, y^{(i)})\}_{i=1}^{N}$
- Goal: learn $f(\mathbf{x})$ that outputs the probability of class 1

Decision boundary:

- Predict $\hat y = 1$ if $f(\mathbf{x}) \ge 0.5$
- Predict $\hat y = 0$ if $f(\mathbf{x}) < 0.5$

Picture: none.

## Page 9: Binary Classification: Visual Example

Side box: "The decision boundary separates the two classes in feature space."

Picture: axes $x_1$ (across) and $x_2$ (up). Seven dark blue dots (class 0) sit upper left,
seven red crosses (class 1) lower right. A green dashed straight line, labelled "Decision
Boundary", runs diagonally between them; the side with the dots is labelled "Region 0", the
side with the crosses "Region 1". Legend: dot = Class 0, cross = Class 1.

## Page 10: Why Not Use Linear Regression?

Problem with linear regression for classification:

- Linear regression outputs: $\hat y \in (-\infty, \infty)$
- We need probabilities: $\hat y \in [0, 1]$
- A linear model can predict values $< 0$ or $> 1$

Solution box: use a function that maps $(-\infty, \infty) \to [0, 1]$.

Picture: axes $x$ and $y$. Three dots on $y = 0$ at small $x$ and four dots on a dashed line
$y = 1$ at large $x$. A green straight line "Linear: $y = wx + b$" is fitted through them;
it dips below 0 at the left end and rises above 1 at the right end. Two green arrows at one
$x$ value are labelled "$> 1$" and "$< 0$", marking the gaps between the line and the levels
1 and 0 (the arrows are placed oddly: the point is that the line leaves the band from 0 to 1).

## Page 11: Table of Contents

Table of contents again. Next part: Logistic Regression.

## Page 12: What is Logistic Regression?

**Definition.** Logistic regression is a linear model for binary classification that uses
the sigmoid function to output probabilities.

Key idea:

- Compute a linear combination: $z = \mathbf{w}^T\mathbf{x} + w_0$
- Apply the sigmoid function: $\hat y = \sigma(z)$
- Interpret the output as a probability: $\hat y = P(y = 1 \mid \mathbf{x}) \in [0, 1]$

Mathematical form:

$$\hat y = \sigma(\mathbf{w}^T\mathbf{x}) = \frac{1}{1 + e^{-\mathbf{w}^T\mathbf{x}}} \tag{1}$$

where $\sigma(\cdot)$ is the sigmoid (logistic) function. (Here the bias is folded into
$\mathbf{w}$, with $x_0 = 1$, as on page 17.)

Picture: none.

## Page 13: The Sigmoid Activation Function

Sigmoid (logistic) function: $\sigma(z) = \dfrac{1}{1 + e^{-z}}$

Derivative formula: $\sigma'(z) = \sigma(z)\,(1 - \sigma(z))$

At $z = 0$: $\sigma(0) = 0.5$, $\sigma'(0) = 0.25$.

Picture: two plots side by side, $z$ from $-5$ to $5$. Left, "Function": the S-shaped curve
$\sigma(z)$ rising from near 0 to near 1, with dashed guide lines at 1 and 0.5 and the point
$(0, 0.5)$ marked. Right, "Derivative": the bell-shaped curve $\sigma'(z)$, peak marked at
$(0, 0.25)$, falling to near 0 at both ends; vertical axis ticks 0.1, 0.2, 0.3.

## Page 14: Properties of Sigmoid Function

Key properties:

- Range: $\sigma(z) \in (0, 1)$, perfect for probabilities
- Monotonic: always increasing
- Smooth: differentiable everywhere
- Symmetry: $\sigma(-z) = 1 - \sigma(z)$
- Derivative: $\sigma'(z) = \sigma(z)(1 - \sigma(z))$

Behaviour:

- When $z \to +\infty$: $\sigma(z) \to 1$ (confident class 1)
- When $z \to -\infty$: $\sigma(z) \to 0$ (confident class 0)
- When $z = 0$: $\sigma(z) = 0.5$ (uncertain)

The derivative property makes sigmoid ideal for gradient-based learning.

Picture: none.

## Page 15: Table of Contents

Table of contents again. Next part: The Model: Single Neuron for Binary Classification.

## Page 16: The Four Components

A complete deep learning system for classification consists of:

1. Data: $d$-dimensional input vectors and binary labels
2. Model: single neuron with sigmoid activation
3. Objective function: binary cross-entropy loss
4. Learning algorithm: stochastic gradient descent (SGD)

Note: we use stochastic gradient descent instead of batch gradient descent for efficiency.
(This is for learning purposes only.)

Picture: none.

## Page 17: Matrix Form of Data

For efficient computation, we organise data into matrices.

Input data: $\mathbf{x}^{(i)} = [1, x^{(i)}_1, \dots, x^{(i)}_d]^T$

Design matrix $\mathbf{X} \in \mathbb{R}^{N \times (d+1)}$:

$$\mathbf{X} = \begin{bmatrix} 1 & x^{(1)}_1 & \cdots & x^{(1)}_d \\ 1 & x^{(2)}_1 & \cdots & x^{(2)}_d \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x^{(N)}_1 & \cdots & x^{(N)}_d \end{bmatrix}$$

Label vector: $\mathbf{y} \in \{0,1\}^N$, $\mathbf{y} = \begin{bmatrix} y^{(1)} & y^{(2)} & \cdots & y^{(N)} \end{bmatrix}^\top$

Weight vector: $\mathbf{w} \in \mathbb{R}^{d+1}$, $\mathbf{w} = \begin{bmatrix} w_0 & w_1 & w_2 & \cdots & w_d \end{bmatrix}^\top$

Key difference from regression: $y^{(i)} \in \{0, 1\}$ (discrete), not continuous.

Picture: none.

## Page 18: Logistic Regression as a Single Neuron

Model binary classification as a single artificial neuron with sigmoid activation.

- Input: $\mathbf{x} \in \mathbb{R}^d$
- Linear combination: $z = \mathbf{w}^T\mathbf{x}$
- Activation: sigmoid, $\hat y = \sigma(z)$
- Output: predicted probability $\hat y = P(y = 1 \mid \mathbf{x}) \in [0, 1]$

Picture: a neuron diagram. Input circles $1, x_1, x_2, \dots, x_d$ connect by edges
labelled $w_0, w_1, w_2, \dots, w_d$ to a circle $\Sigma$ ("Weighted Sum"), whose output $z$
goes to a circle $\sigma$ ("Sigmoid"), whose output goes to a green circle $\hat y$.

## Page 19: Model Prediction

Model: a single neuron computes a weighted sum and applies sigmoid activation.

Prediction for input $\mathbf{x}$:

$$z = \mathbf{w}^T\mathbf{x} = w_0 + w_1x_1 + w_2x_2 + \cdots + w_dx_d \tag{2}$$

$$\hat y = \sigma(z) = \frac{1}{1 + e^{-z}} \tag{3}$$

$$\hat y = P(y = 1 \mid \mathbf{x}) \in [0, 1] \tag{4}$$

where $z$ is the logit (pre-activation) and $\hat y$ is the predicted probability.

Picture: none.

## Page 20: Making Predictions

Decision rule. Given the predicted probability $\hat y = P(y = 1 \mid \mathbf{x})$:

$$\text{Predicted class} = \begin{cases} 1 & \text{if } \hat y \ge 0.5 \\ 0 & \text{if } \hat y < 0.5 \end{cases} \tag{5}$$

Equivalently, since $\sigma(z) = 0.5$ when $z = 0$:

$$\text{Predicted class} = \begin{cases} 1 & \text{if } \mathbf{w}^T\mathbf{x} \ge 0 \\ 0 & \text{if } \mathbf{w}^T\mathbf{x} < 0 \end{cases} \tag{6}$$

The decision boundary is $\mathbf{w}^T\mathbf{x} = 0$ (a hyperplane in feature space).

Picture: none.

## Page 21: Binary Cross-Entropy Loss

We cannot use squared error for classification. Instead, we use cross-entropy loss.

Cross-entropy loss for a single example:

$$\ell(\mathbf{w}; \mathbf{x}^{(i)}, y^{(i)}) = -\left[\, y^{(i)} \log(\hat y^{(i)}) + (1 - y^{(i)}) \log(1 - \hat y^{(i)}) \,\right] \tag{7}$$

where $\hat y^{(i)} = \sigma(\mathbf{w}^T\mathbf{x}^{(i)})$.

Interpretation:

- If $y^{(i)} = 1$: loss $= -\log(\hat y^{(i)})$. Penalises if $\hat y^{(i)}$ is far from 1.
- If $y^{(i)} = 0$: loss $= -\log(1 - \hat y^{(i)})$. Penalises if $\hat y^{(i)}$ is far from 0.

Picture: none.

## Page 22: Total Loss Function

Average binary cross-entropy loss:

$$J(\mathbf{w}) = -\frac{1}{N} \sum_{i=1}^{N} \left[\, y^{(i)} \log(\hat y^{(i)}) + (1 - y^{(i)}) \log(1 - \hat y^{(i)}) \,\right] \tag{8}$$

Goal: find $\mathbf{w}^*$ that minimises $J(\mathbf{w})$:

$$\mathbf{w}^* = \arg\min_{\mathbf{w}} J(\mathbf{w}) \tag{9}$$

Picture: none.

## Page 23: Why Cross-Entropy Loss?

Advantages:

- Probabilistic interpretation: derived from maximum likelihood estimation
- Appropriate for probabilities: heavily penalises confident wrong predictions
- Convex: has a single global minimum for logistic regression
- Well-behaved gradients: works well with sigmoid activation

Loss behaviour: loss increases exponentially as the prediction diverges from the true label.
(The curves are logarithmic, $-\log$, not exponential; the slide's wording.)

Picture: a plot of loss against $\hat y$ (prediction) from 0 to 1, loss axis ticks 2 and 4.
A dark blue curve, $y = 1$: $-\log(\hat y)$, starts high near $\hat y = 0$ and falls to 0 at
$\hat y = 1$. A red curve, $y = 0$: $-\log(1 - \hat y)$, starts at 0 and shoots up near
$\hat y = 1$. They cross at $\hat y = 0.5$.

## Page 24: From Batch to Stochastic Gradient Descent

Batch gradient descent (from Module 3):

- Uses all training examples in each update
- Computes the gradient $\nabla J(\mathbf{w}) = \dfrac{1}{N}\sum_{i=1}^{N} \nabla\ell(\mathbf{w}; \mathbf{x}^{(i)}, y^{(i)})$
- Update: $\mathbf{w} \leftarrow \mathbf{w} - \eta\nabla J(\mathbf{w})$

Problems with batch GD:

- Slow for large datasets (must process all $N$ examples per update)
- High memory requirements
- Redundant computations when examples are similar

Solution: stochastic gradient descent (SGD)

- Update weights using one random example at a time
- Much faster iterations
- Lower memory requirements

Picture: none.

## Page 25: Stochastic Gradient Descent (SGD)

Key idea: instead of computing the gradient over the entire dataset, use the gradient from
a single random example.

SGD update rule. At iteration $t$:

1. Randomly select one example $(\mathbf{x}^{(i)}, y^{(i)})$
2. Compute the gradient for this example: $\nabla\ell(\mathbf{w}; \mathbf{x}^{(i)}, y^{(i)})$ (a noisy gradient estimate)
3. Update weights: $\mathbf{w}^{(t+1)} = \mathbf{w}^{(t)} - \eta\nabla\ell(\mathbf{w}^{(t)}; \mathbf{x}^{(i)}, y^{(i)})$

The noise in SGD actually helps escape local minima and often leads to better
generalisation.

Picture: none.

## Page 26: Computing the Gradient for SGD

Gradient of the cross-entropy loss for one example $(\mathbf{x}^{(i)}, y^{(i)})$:

$$\nabla_{\mathbf{w}}\ell(\mathbf{w}; \mathbf{x}^{(i)}, y^{(i)}) = \frac{\partial \ell}{\partial w_j} = \left(\hat y^{(i)} - y^{(i)}\right) \mathbf{x}^{(i)} \tag{10}$$

where $\hat y^{(i)} = \sigma(\mathbf{w}^T\mathbf{x}^{(i)})$, for $j = 0, 1, \dots, d$ (where $x^{(i)}_0 = 1$ for the bias).

Remarkably simple form:

- Error: $(\hat y^{(i)} - y^{(i)})$
- Direction: $\mathbf{x}^{(i)}$
- Same structure as the linear regression gradient

Picture: none.

## Page 27: Stochastic Gradient Descent Algorithm

Algorithm 1: Stochastic Gradient Descent for Logistic Regression

```text
Input:  dataset D = {(x(i), y(i))} for i = 1..N, learning rate eta, epochs T
Output: learned weights w
1  Initialize w(0) = 0 (or small random values)
2  for epoch = 1 to T do
3      Shuffle dataset D
4      for each example (x(i), y(i)) in D do
5          Compute prediction: y_hat(i) = sigma(w^T x(i))
6          Compute gradient:   grad = (y_hat(i) - y(i)) x(i)
7          Update weights:     w <- w - eta * grad
8      Optional: compute total loss J(w) for monitoring
9  return w
```

Picture: none (the algorithm box only).

## Page 28: SGD vs Batch GD: Visual Comparison

Side box: Batch GD: smooth, deterministic path. SGD: noisy, stochastic path but faster
iterations.

Picture: concentric grey circles (loss contours) in the $(w_1, w_2)$ plane centred on the
minimum $\mathbf{w}^*$ (red dot). A dark blue straight line ("Batch GD") comes in from the
upper right directly to the centre. A red zigzag line ("SGD") comes in from the upper left,
wobbling as it goes, and also ends at the centre.

## Page 29: Benefits and Challenges of SGD

Benefits:

- Speed: much faster per iteration (only one example)
- Memory: can handle datasets that do not fit in memory
- Online learning: can update the model as new data arrives
- Generalisation: noise helps escape sharp minima
- Scalability: works well with massive datasets

Challenges:

- Noisy updates: the path to the minimum is not smooth
- Learning rate: more sensitive to the choice of $\eta$
- Convergence: may oscillate near the minimum
- Hyperparameter tuning: requires careful tuning

Common compromise: mini-batch SGD.

Picture: none.

## Page 30: Table of Contents

Table of contents again. Next part: Binary Classification: Worked Example.

## Page 31: Numerical Example: Setup

Tiny dataset: classify whether a student passes based on study hours.

| Hours ($x_1$) | Pass ($y$) |
|---|---|
| 1 | 0 |
| 2 | 0 |
| 3 | 1 |
| 4 | 1 |

Matrix formulation:

$$\mathbf{X} = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \end{bmatrix}, \quad \mathbf{y} = \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}, \quad \mathbf{w} = \begin{bmatrix} w_0 \\ w_1 \end{bmatrix}$$

Picture: a small neuron: inputs 1 and $x_1$ with weights $w_0, w_1$ into $\Sigma$, then $z$
into $\sigma$, then $\hat y$.

## Page 32: Numerical Example: Initialization

- Hyperparameters: $\eta = 0.5$, $N = 4$
- Initialise weights: $\mathbf{w}^{(0)} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$
- Sigmoid function: $\sigma(z) = \dfrac{1}{1 + e^{-z}}$
- Loss function: $\ell(\mathbf{w}; \mathbf{x}, y) = -[\,y\log(\hat y) + (1 - y)\log(1 - \hat y)\,]$

Initial predictions with $\mathbf{w}^{(0)} = [0 \;\; 0]^T$: for all examples $z = 0 \Rightarrow \hat y = \sigma(0) = 0.5$, so

$$\hat{\mathbf{y}}^{(0)} = \begin{bmatrix} 0.5 \\ 0.5 \\ 0.5 \\ 0.5 \end{bmatrix}$$

Picture: none.

## Page 33: Numerical Example: First SGD Iteration

Randomly select the first example: $(\mathbf{x}^{(1)}, y^{(1)}) = ([1 \;\; 1], 0)$.

Step 1, forward pass:
$$z^{(1)} = \mathbf{X}^{(1)}\mathbf{w}^{(0)} = \begin{bmatrix} 1 & 1 \end{bmatrix}\begin{bmatrix} 0 \\ 0 \end{bmatrix} = 0, \qquad \hat y^{(1)} = \sigma(0) = 0.5$$

Step 2, compute error: $\text{error} = \hat y^{(1)} - y^{(1)} = 0.5 - 0 = 0.5$

Step 3, compute gradient:
$$\nabla\ell = (\hat y^{(1)} - y^{(1)})\,\mathbf{x}^{(1)} = 0.5\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix}$$

Step 4, update weights:
$$\mathbf{w}^{(1)} = \mathbf{w}^{(0)} - \eta\nabla\ell = \begin{bmatrix} 0 \\ 0 \end{bmatrix} - 0.5\begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix} = \begin{bmatrix} -0.25 \\ -0.25 \end{bmatrix}$$

Picture: none.

## Page 34: Numerical Example: Second SGD Iteration

Randomly select the second example: $(\mathbf{x}^{(3)}, y^{(3)}) = ([1 \;\; 3], 1)$.

Step 1, forward pass:
$$z^{(3)} = \mathbf{X}^{(3)}\mathbf{w}^{(1)} = \begin{bmatrix} 1 & 3 \end{bmatrix}\begin{bmatrix} -0.25 \\ -0.25 \end{bmatrix} = -1.0, \qquad \hat y^{(3)} = \sigma(-1.0) = \frac{1}{1 + e^{1.0}} \approx 0.269$$

Step 2, compute error: $\text{error} = 0.269 - 1 = -0.731$

Step 3, compute gradient:
$$\nabla\ell = -0.731\begin{bmatrix} 1 \\ 3 \end{bmatrix} = \begin{bmatrix} -0.731 \\ -2.193 \end{bmatrix}$$

Step 4, update weights:
$$\mathbf{w}^{(2)} = \begin{bmatrix} -0.25 \\ -0.25 \end{bmatrix} - 0.5\begin{bmatrix} -0.731 \\ -2.193 \end{bmatrix} = \begin{bmatrix} 0.116 \\ 0.847 \end{bmatrix}$$

(Checked: $-0.25 + 0.3655 = 0.1155$ and $-0.25 + 1.0966 = 0.8466$, rounded to 0.116 and 0.847.)

Picture: none.

## Page 35: Numerical Example: Checking Progress

After 2 SGD iterations, check predictions with $\mathbf{w}^{(2)} = [0.116 \;\; 0.847]^T$:

- Example 1: $\hat y^{(1)} = \sigma(0.116 + 0.847 \cdot 1) \approx \sigma(0.963) \approx 0.724$
- Example 2: $\hat y^{(2)} = \sigma(0.116 + 0.847 \cdot 2) \approx \sigma(1.810) \approx 0.859$
- Example 3: $\hat y^{(3)} = \sigma(0.116 + 0.847 \cdot 3) \approx \sigma(2.657) \approx 0.934$
- Example 4: $\hat y^{(4)} = \sigma(0.116 + 0.847 \cdot 4) \approx \sigma(3.504) \approx 0.971$

Progress (as the slide puts it):

- Examples 1, 2 (true label 0): predictions moving toward 0 (tick)
- Examples 3, 4 (true label 1): predictions moving toward 1 (tick)

Continue SGD for multiple epochs until convergence.

**Check:** the four values are right (0.7237, 0.8594, 0.9344, 0.9708), but the first
progress line is wrong. Examples 1 and 2 started at 0.5 and are now 0.724 and 0.859: they
moved away from their label 0, because the second update (on a class 1 example) pushed
every prediction up. All four examples are now predicted as class 1. More epochs are
needed before examples 1 and 2 come back below 0.5.

Picture: none.

## Page 36: Computational Graph for One SGD Step

Closing line: Single example used per iteration: much faster than batch GD.

Picture: a flow diagram. Three teal boxes at the top: "Weights" $\mathbf{w}^{(t)}$, "Input"
$\mathbf{x}^{(i)}$, "Label" $y^{(i)}$. $\mathbf{w}^{(t)}$ and $\mathbf{x}^{(i)}$ meet at a
$\times$ node giving $z$; $z$ goes through a $\sigma$ node to $\hat y$; $\hat y$ and $y^{(i)}$
meet at a $-$ node giving the error $e$; $e$ goes through an $\ell$ node to "Loss". A red
dashed path runs back from $e$, labelled $e \cdot \mathbf{x}$, to an orange box $\nabla\ell$,
then up to a green box "Updated" $\mathbf{w}^{(t+1)}$, which also has a dashed arrow from
$\mathbf{w}^{(t)}$ labelled $-\eta$.

## Page 37: Table of Contents

Table of contents again. Next part: Binary Classification: Evaluation Metrics.

## Page 38: Evaluating Classification Models

Unlike regression, we need different metrics for classification.

Key questions:

- How often does the model predict correctly? (Accuracy)
- What types of errors does it make? (Confusion matrix)
- How well does it identify positive cases? (Precision, recall)

Data split:

- Training set: learn weights $\mathbf{w}$ (typically 90 to 99%)
- Validation set: tune hyperparameters (typically 10 to 15%)
- Test set: final evaluation (typically 1 to 10%)

Always evaluate on unseen test data to measure generalisation.

(As printed, the ranges do not add up to 100%; they are the slide's figures.)

Picture: none.

## Page 39: Confusion Matrix

The confusion matrix shows all prediction outcomes:

| Actual \ Predicted | Positive (1) | Negative (0) |
|---|---|---|
| Positive (1) | True Positive (TP) | False Negative (FN) |
| Negative (0) | False Positive (FP) | True Negative (TN) |

Definitions:

- TP: correctly predicted positive
- TN: correctly predicted negative
- FP: incorrectly predicted positive (Type I error)
- FN: incorrectly predicted negative (Type II error)

Picture: the table above, coloured (correct cells green, errors red).

## Page 40: Classification Metrics I

1. Accuracy: overall correctness

$$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN} \tag{11}$$

2. Precision: of predicted positives, how many are correct?

$$\text{Precision} = \frac{TP}{TP + FP} \tag{12}$$

Picture: none.

## Page 41: Classification Metrics II

3. Recall (sensitivity): of actual positives, how many did we find?

$$\text{Recall} = \frac{TP}{TP + FN} \tag{13}$$

4. F1 score: harmonic mean of precision and recall

$$F1 = 2 \cdot \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}} \tag{14}$$

Picture: none.

## Page 42: When to Use Which Metric?

- Accuracy: use when classes are balanced. Misleading with imbalanced data (e.g., 95%
  negative class).
- Precision: important when false positives are costly. Example: spam detection (do not
  want to mark real emails as spam).
- Recall: important when false negatives are costly. Example: disease detection (do not
  want to miss sick patients).
- F1 score: use when you need balance between precision and recall. Good for imbalanced
  datasets.

Picture: none.

## Page 43: Example: Computing Metrics

Given predictions (eight examples, shown as two side-by-side columns of pairs):

| True | Pred | True | Pred |
|---|---|---|---|
| 1 | 1 (TP) | 0 | 0 (TN) |
| 1 | 1 (TP) | 0 | 0 (TN) |
| 1 | 0 (FN) | 0 | 1 (FP) |
| 1 | 1 (TP) | 0 | 0 (TN) |

Counts: TP = 3, TN = 3, FP = 1, FN = 1.

$$\text{Accuracy} = \frac{3 + 3}{3 + 3 + 1 + 1} = \frac{6}{8} = 0.75$$

$$\text{Precision} = \frac{3}{3 + 1} = 0.75 \qquad \text{Recall} = \frac{3}{3 + 1} = 0.75$$

$$F1 = 2 \cdot \frac{0.75 \times 0.75}{0.75 + 0.75} = 0.75$$

Picture: none beyond the table.

## Page 44: Summary: Binary Classification

Closing line: This framework is the foundation for neural networks.

Picture: four boxes in a cycle around the title "Logistic Regression". "1. Data":
$\{(\mathbf{x}^{(i)}, y^{(i)})\}$, $y^{(i)} \in \{0, 1\}$, shuffle each epoch. Arrow
"sample" to "2. Model": two input circles into $\Sigma$ then $\sigma$ then $\hat y$, "Sigmoid
output". Arrow "predict" to "3. Loss": cross-entropy
$-[y\log\hat y + (1 - y)\log(1 - \hat y)]$. Arrow "gradient" to "4. SGD": a red circle
$\mathbf{w}^t$ with an arrow to a green circle $\mathbf{w}^{t+1}$, "One example per update".
Arrow "next" back to Data.

## Page 45: Key Takeaways

- Binary classification predicts discrete categories using $y \in \{0, 1\}$.
- Sigmoid activation $\sigma(z) = \frac{1}{1 + e^{-z}}$ maps to probabilities $[0, 1]$.
- Logistic regression = linear model + sigmoid activation.
- Cross-entropy loss is the appropriate objective for classification.
- Stochastic gradient descent (SGD) updates weights one example at a time: faster and more
  scalable.
- Feature scaling is essential for convergence and numerical stability.
- Evaluation metrics: accuracy, precision, recall, F1 score, confusion matrix.
- This framework extends naturally to multi-class classification and deep networks.

Picture: none.

## Page 46: Table of Contents

Table of contents again. Next part: Multi-class Classification.

## Page 47: What is Multi-class Classification?

**Definition.** Multi-class classification assigns each input to one of $K$ classes, where
$K > 2$.

Key characteristics:

- Classes: $y \in \{1, 2, 3, \dots, K\}$ (or $\{0, 1, 2, \dots, K-1\}$)
- Each example belongs to exactly one class
- Output: a probability distribution over all $K$ classes
- Probabilities sum to 1: $\sum_{k=1}^{K} P(y = k \mid \mathbf{x}) = 1$

Example:

- Input: image of a handwritten digit
- Output: probabilities for each of 10 classes (0, 1, 2, ..., 9)
- Prediction: the class with the highest probability

Picture: none.

## Page 48: Examples of Multi-class Classification

1. Handwritten digit recognition (MNIST). Input: $28 \times 28$ pixel image. Output: one of
   10 digits (0 to 9).
2. Image classification (ImageNet). Input: colour image. Output: one of 1000 object
   categories (cat, dog, car, plane, ...).
3. Text classification. Input: news article text. Output: topic category (politics, sports,
   technology, entertainment, business).
4. Speech recognition. Input: audio features. Output: phoneme class (multiple phonemes in a
   language).

Picture: none.

## Page 49: Multi-class Classification: Visual Example

Side box: Key insight: we need **multiple output neurons** (one per class) and a way to
convert their outputs into a valid probability distribution.

Caption: Decision boundaries separate $K = 3$ classes in feature space.

Picture: axes $x_1$, $x_2$. Three clusters of five labelled dots: pink "Class 1" upper left,
green "Class 2" upper right, lilac "Class 3" at the bottom. Red dashed lines split the
plane: a horizontal line separates the top two clusters from class 3, and a vertical line
above it separates class 1 from class 2.

## Page 50: Table of Contents

Table of contents again. Next part: Multi-class Classification Model.

## Page 51: The Four Components for Multi-class Classification

A complete multi-class classification system consists of (the slide lists five items under
the title "four components"):

1. Data: input features and class labels $y \in \{1, 2, \dots, K\}$
2. Model: linear model with $K$ output neurons (no hidden layers)
3. Activation: softmax function to produce a probability distribution
4. Objective function: categorical cross-entropy loss
5. Learning algorithm: mini-batch stochastic gradient descent

Note: we now use mini-batch SGD instead of single-example SGD for better efficiency and
stability.

Picture: none.

## Page 52: Data Representation

Input features: $\mathbf{X} \in \mathbb{R}^{N \times (d+1)}$, the same design matrix as page 17:

$$\mathbf{X} = \begin{bmatrix} 1 & x^{(1)}_1 & \cdots & x^{(1)}_d \\ 1 & x^{(2)}_1 & \cdots & x^{(2)}_d \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x^{(N)}_1 & \cdots & x^{(N)}_d \end{bmatrix}$$

Class labels, two representations:

1. Integer encoding: $\mathbf{y} \in \{1, 2, \dots, K\}^N$, e.g. $\mathbf{y} = [3 \;\; 1 \;\; 2 \;\; 1 \;\; 3]^T$
2. One-hot encoding: $\mathbf{Y} \in \{0, 1\}^{N \times K}$ (preferred for computation)

Picture: none.

## Page 53: One-Hot Encoding

Definition: convert a class label to a binary vector of length $K$. For class $k$: all
zeros except a 1 at position $k$.

Example with $K = 4$ classes:

- Class 1: $\mathbf{y} = [1, 0, 0, 0]^T$
- Class 2: $\mathbf{y} = [0, 1, 0, 0]^T$
- Class 3: $\mathbf{y} = [0, 0, 1, 0]^T$
- Class 4: $\mathbf{y} = [0, 0, 0, 1]^T$

Why one-hot?

- Treats all classes equally (no implicit ordering)
- Matches the format of softmax output probabilities
- Simplifies loss computation
- Standard in deep learning frameworks

Picture: none.

## Page 54: Weight Matrix for Multi-class Classification

For $K$ classes and $d$ input features, weight matrix $\mathbf{W} \in \mathbb{R}^{(d+1) \times K}$:

$$\mathbf{W} = \begin{bmatrix} w_{0,1} & w_{0,2} & \cdots & w_{0,K} \\ w_{1,1} & w_{1,2} & \cdots & w_{1,K} \\ w_{2,1} & w_{2,2} & \cdots & w_{2,K} \\ \vdots & \vdots & \ddots & \vdots \\ w_{d,1} & w_{d,2} & \cdots & w_{d,K} \end{bmatrix}$$

- Each column $\mathbf{w}_k$ represents the weights for class $k$
- Each class has its own linear model
- Row 0: bias terms for all classes
- Total parameters: $(d + 1) \times K$

Compare to binary: 1 weight vector vs $K$ weight vectors.

Picture: none.

## Page 55: Multi-class Model Architecture

Architecture: multiple output neurons with softmax activation.

$$\mathbf{z} = \mathbf{W}^T\mathbf{x} \text{ (linear)} \;\to\; \hat{\mathbf{y}} = \operatorname{softmax}(\mathbf{z}) \text{ (activation)}$$

Picture: three columns. "Input": circles $1, x_1, x_2, \dots, x_d$. "Logits": green circles
$z_1, z_2, \dots, z_K$, with every input joined to every logit (fully connected). All logits
feed one tall box "Softmax", which sends out "Probabilities" $\hat y_1, \hat y_2, \dots,
\hat y_K$ (each a different colour).

## Page 56: Linear Model: Computing Logits

Step 1: compute logits (pre-activation values). For a single input $\mathbf{x}$:

$$\mathbf{z} = \mathbf{W}^T\mathbf{x} = \begin{bmatrix} \mathbf{w}_1^T\mathbf{x} \\ \mathbf{w}_2^T\mathbf{x} \\ \vdots \\ \mathbf{w}_K^T\mathbf{x} \end{bmatrix} = \begin{bmatrix} z_1 \\ z_2 \\ \vdots \\ z_K \end{bmatrix} \tag{15}$$

where $z_k = \mathbf{w}_k^T\mathbf{x} = w_{0,k} + w_{1,k}x_1 + \cdots + w_{d,k}x_d$.

For the entire dataset (batch):

$$\mathbf{Z} = \mathbf{X}\mathbf{W} \in \mathbb{R}^{N \times K} \tag{16}$$

Each row of $\mathbf{Z}$ contains the logits for one example. Logits are unbounded values in
$(-\infty, \infty)$: not probabilities yet.

Picture: none.

## Page 57: The Softmax Function

Purpose: convert $K$ logits into a valid probability distribution.

Definition. For a logit vector $\mathbf{z} = [z_1, z_2, \dots, z_K]^T$:

$$\operatorname{softmax}(\mathbf{z})_k = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}} \quad \text{for } k = 1, 2, \dots, K \tag{17}$$

Output: probability vector $\hat{\mathbf{y}} = [\hat y_1, \hat y_2, \dots, \hat y_K]^T$,

$$\hat y_k = P(y = k \mid \mathbf{x}) = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}} \tag{18}$$

Interpretation: $\hat y_k$ is the predicted probability for class $k$.

Picture: none.

## Page 58: Properties of Softmax

1. Output range: $\hat y_k \in (0, 1)$ for all $k$
2. Probability distribution: $\sum_{k=1}^{K} \hat y_k = 1$
3. Preserves order: if $z_i > z_j$, then $\hat y_i > \hat y_j$
4. Translation invariant: $\operatorname{softmax}(\mathbf{z}) = \operatorname{softmax}(\mathbf{z} + c)$ for any constant $c$
5. Differentiable: enables gradient-based learning
6. Reduces to sigmoid: when $K = 2$, softmax is equivalent to sigmoid

The exponential amplifies differences: larger logits get much larger probabilities.

Picture: none.

## Page 59: Softmax Example: Numerical Computation

Given logits $\mathbf{z} = [2.0, 1.0, 0.1]^T$ for $K = 3$ classes.

Step 1: compute exponentials

$$e^{z_1} = e^{2.0} \approx 7.39, \quad e^{z_2} = e^{1.0} \approx 2.72, \quad e^{z_3} = e^{0.1} \approx 1.11$$

Step 2: compute the sum

$$\sum_{j=1}^{3} e^{z_j} = 7.39 + 2.72 + 1.11 = 11.22$$

Step 3: normalise

$$\hat y_1 = \frac{7.39}{11.22} \approx 0.659, \quad \hat y_2 = \frac{2.72}{11.22} \approx 0.242, \quad \hat y_3 = \frac{1.11}{11.22} \approx 0.099$$

Step 4: predicted class: $\arg\max_k \hat y_k = 1$ (highest probability).

(Checked: 0.6590, 0.2424, 0.0986.)

Picture: none.

## Page 60: Complete Forward Pass

For a batch of $N$ examples $\mathbf{X}$:

Step 1, compute logits: $\mathbf{Z} = \mathbf{X}\mathbf{W} \in \mathbb{R}^{N \times K}$ (19)

Step 2, apply softmax: $\hat{\mathbf{Y}} = \operatorname{softmax}(\mathbf{Z}) \in [0, 1]^{N \times K}$ (20), applied row-wise to each example

Step 3, predict class: $\hat k = \arg\max_k \hat y_k$ (21)

Each row of $\hat{\mathbf{Y}}$ is a probability distribution over $K$ classes.

Picture: none.

## Page 61: Categorical Cross-Entropy Loss

Total loss over the dataset:

$$J(\mathbf{W}) = -\frac{1}{N} \sum_{i=1}^{N} \sum_{k=1}^{K} y^{(i)}_k \log(\hat y^{(i)}_k) \tag{22}$$

Goal: minimise $J(\mathbf{W})$ to find the optimal weights $\mathbf{W}^*$.

Picture: none.

## Page 62: Understanding Categorical Cross-Entropy

Intuition:

- Loss depends only on the predicted probability for the **true class**
- Heavily penalises **confident wrong predictions**
- Encourages high probability for the correct class

Example: true class is 2 ($\mathbf{y} = [0, 1, 0]$).

| Prediction | $\hat y_1$ | $\hat y_2$ | Loss $= -\log(\hat y_2)$ |
|---|---|---|---|
| Good | 0.1 | **0.8** | 0.22 |
| Medium | 0.3 | **0.5** | 0.69 |
| Bad | 0.7 | **0.2** | 1.61 |
| Very bad | 0.9 | **0.05** | 3.00 |

Loss increases exponentially as the predicted probability for the true class decreases.
(Checked: 0.223, 0.693, 1.609, 2.996, natural log.)

Picture: none beyond the table.

## Page 63: Why Categorical Cross-Entropy?

Advantages:

- Probabilistic interpretation: derived from maximum likelihood
- Appropriate for multi-class: naturally handles $K$ classes
- Works well with softmax: numerically stable gradient
- Penalises wrong confidence: heavily penalises confident mistakes
- Convex: for linear models (like ours)

Connection to binary cross-entropy. When $K = 2$:

- Categorical: $-[\,y_1\log(\hat y_1) + y_2\log(\hat y_2)\,]$
- Binary: $-[\,y\log(\hat y) + (1 - y)\log(1 - \hat y)\,]$

They are equivalent (with $y_2 = y$ and $y_1 = 1 - y$).

Picture: none.

## Page 64: Table of Contents

Table of contents again. Next part: Mini-batch Stochastic Gradient Descent.

## Page 65: From SGD to Mini-batch SGD

Recap: gradient descent variants.

1. Batch gradient descent: uses all $N$ examples per update. Slow but stable, accurate
   gradient.
2. Stochastic gradient descent (SGD): uses 1 random example per update. Fast but noisy,
   unstable.
3. Mini-batch SGD (best of both worlds): uses a small batch of $B$ examples per update
   ($1 < B \ll N$). Typical batch sizes $B \in \{32, 64, 128, 256, 512\}$. Good balance of
   speed and stability. Standard in modern deep learning.

Picture: none.

## Page 66: Why Mini-batch SGD?

Advantages of mini-batches:

1. Computational efficiency: vectorised operations (matrix multiplication); better GPU
   utilisation; faster than processing examples one by one.
2. Gradient estimation: less noisy than single-example SGD; more stable convergence; better
   approximation of the true gradient.
3. Generalisation: noise helps escape sharp minima; often leads to better test performance.
4. Memory efficiency: can handle datasets larger than memory; load and process data in
   batches.

Picture: none.

## Page 67: Mini-batch SGD: Key Concepts

- Batch size ($B$): number of examples per update
  - Small: 32 to 64 (more noise, faster iterations)
  - Medium: 128 to 256 (balanced)
  - Large: 512 to 1024 (less noise, but slower convergence)
- Iteration: one weight update (processing one mini-batch)
- Epoch: one complete pass through the entire dataset

$$\text{Iterations per epoch} = \left\lceil \frac{N}{B} \right\rceil \tag{23}$$

Example: $N = 60{,}000$ samples, $B = 128$.

- Iterations per epoch: $\lceil 60000 / 128 \rceil = 469$ ($60000/128 = 468.75$)
- After 10 epochs: $469 \times 10 = 4690$ weight updates

Picture: none.

## Page 68: Computing Gradients for Mini-batch

Gradient for a mini-batch of size $B$. Let $\mathcal{B}$ be a mini-batch of $B$ examples:
$\mathcal{B} = \{(\mathbf{x}^{(i)}, y^{(i)})\}_{i \in \mathcal{I}}$.

Average gradient over the mini-batch:

$$\nabla J_{\mathcal{B}}(\mathbf{W}) = \frac{1}{B} \sum_{i \in \mathcal{B}} \nabla\ell(\mathbf{W}; \mathbf{x}^{(i)}, y^{(i)}) \tag{24}$$

For categorical cross-entropy with softmax:

$$\nabla_{\mathbf{W}} J_{\mathcal{B}} = \frac{1}{B}\, \mathbf{X}_{\mathcal{B}}^T (\hat{\mathbf{Y}}_{\mathcal{B}} - \mathbf{Y}_{\mathcal{B}}) \tag{25}$$

where:

- $\mathbf{X}_{\mathcal{B}} \in \mathbb{R}^{B \times (d+1)}$: mini-batch inputs
- $\hat{\mathbf{Y}}_{\mathcal{B}} \in \mathbb{R}^{B \times K}$: predicted probabilities
- $\mathbf{Y}_{\mathcal{B}} \in \mathbb{R}^{B \times K}$: one-hot true labels

Picture: none.

## Page 69: Mini-batch SGD Update Rule

Update at iteration $t$:

$$\mathbf{W}^{(t+1)} = \mathbf{W}^{(t)} - \eta\nabla J_{\mathcal{B}}(\mathbf{W}^{(t)}) \tag{26}$$

Expanded form:

$$\mathbf{W}^{(t+1)} = \mathbf{W}^{(t)} - \frac{\eta}{B}\, \mathbf{X}_{\mathcal{B}}^T (\hat{\mathbf{Y}}_{\mathcal{B}} - \mathbf{Y}_{\mathcal{B}}) \tag{27}$$

Picture: none.

## Page 70: Mini-batch SGD Algorithm

Algorithm 2: Mini-batch SGD for Multi-class Classification

```text
Input:  dataset D = {(x(i), y(i))} for i = 1..N, batch size B, learning rate eta, epochs T
Output: learned weight matrix W
1   Initialize W ~ N(0, 0.01)                  // small random values
2   for epoch = 1 to T do
3       Shuffle dataset D
4       for each mini-batch Bt of size B do
            // Forward pass
5           Z_B = X_B W                         // compute logits
6           Y_hat_B = softmax(Z_B)              // apply softmax
7           grad_J = (1/B) X_B^T (Y_hat_B - Y_B) // compute gradient
8           W <- W - eta * grad_J               // update weights
9       Optional: compute total loss for monitoring
10  return W
```

Picture: none (the algorithm box only).

## Page 71: Choosing Batch Size

| Batch size | Advantages | Disadvantages |
|---|---|---|
| Small (32 to 64) | Fast iterations; more updates per epoch; better generalisation; escapes sharp minima | Noisy gradients; unstable training; poor GPU utilisation |
| Medium (128 to 256) | Good balance; stable training; good GPU usage; standard choice | May need tuning |
| Large (512 to 1024) | Stable gradients; better GPU utilisation; faster per-epoch time | Slow convergence; may generalise worse; more memory |

A line of text below the table runs off the bottom of the page and is cut off. Only the
tops of the letters show; it reads as something like "Rule of thumb: start with B = 128 or
B = 256" (not certain).

Picture: none beyond the table.

## Page 72: Table of Contents

Table of contents again. Next part: Multiclass Classification: Worked Example.

## Page 73: Numerical Example: Setup

Tiny dataset: classify 4 data points into 3 classes.

| $x_1$ | $x_2$ | Class |
|---|---|---|
| 1 | 2 | 1 |
| 2 | 1 | 2 |
| 2 | 3 | 1 |
| 3 | 2 | 3 |

Parameters:

- $K = 3$ classes, $d = 2$ features, $N = 4$ examples
- Batch size: $B = 2$ (mini-batch)
- Learning rate: $\eta = 0.1$

Picture: inputs $1, x_1, x_2$ fully connected to logits $z_1, z_2, z_3$, which feed an "SM"
(softmax) box giving $\hat y_1, \hat y_2, \hat y_3$.

## Page 74: Numerical Example: Data Representation

Design matrix (with bias column):

$$\mathbf{X} = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \\ 1 & 2 & 3 \\ 1 & 3 & 2 \end{bmatrix} \in \mathbb{R}^{4 \times 3}$$

One-hot labels:

$$\mathbf{Y} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix} \in \mathbb{R}^{4 \times 3} \quad \text{(rows: class 1, class 2, class 1, class 3)}$$

Weight matrix, initialised randomly:

$$\mathbf{W}^{(0)} = \begin{bmatrix} 0.1 & -0.1 & 0.2 \\ 0.2 & 0.1 & -0.1 \\ -0.1 & 0.2 & 0.1 \end{bmatrix} \in \mathbb{R}^{3 \times 3}$$

(Rows are bias, $x_1$, $x_2$; columns are classes 1, 2, 3.)

Picture: none.

## Page 75: Numerical Example: First Mini-batch (Examples 1-2)

Mini-batch: the first 2 examples after shuffling.

$$\mathbf{X}_{\mathcal{B}} = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \end{bmatrix}, \quad \mathbf{Y}_{\mathcal{B}} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

Step 1: compute logits

$$\mathbf{Z}_{\mathcal{B}} = \mathbf{X}_{\mathcal{B}}\mathbf{W}^{(0)} = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \end{bmatrix} \begin{bmatrix} 0.1 & -0.1 & 0.2 \\ 0.2 & 0.1 & -0.1 \\ -0.1 & 0.2 & 0.1 \end{bmatrix} = \begin{bmatrix} 0.1 & 0.4 & 0.3 \\ 0.4 & 0.2 & 0.1 \end{bmatrix}$$

**Check:** the second row is wrong. $[1, 2, 1]\,\mathbf{W}^{(0)}$ gives
$0.1 + 0.4 - 0.1 = 0.4$, $-0.1 + 0.2 + 0.2 = 0.3$, $0.2 - 0.2 + 0.1 = 0.1$, so the correct
row is $[0.4, 0.3, 0.1]$, not $[0.4, 0.2, 0.1]$. The first row is right.

Picture: none. (The title is cut off at the right edge of the page.)

## Page 76: Numerical Example: Softmax Computation

Step 2: apply softmax to each row.

Softmax for example 1: $\hat{\mathbf{y}}^{(1)} \approx [0.280, 0.378, 0.342]^T$ (shown as a column)

Similarly for example 2: $\hat{\mathbf{y}}^{(2)} \approx [0.387, 0.315, 0.298]^T$

For the entire batch:

$$\hat{\mathbf{Y}}_{\mathcal{B}} = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.387 & 0.315 & 0.298 \end{bmatrix}$$

**Check:** example 1 is right. Example 2 matches neither set of logits: softmax of the
slide's $[0.4, 0.2, 0.1]$ is $[0.391, 0.320, 0.289]$, and softmax of the correct
$[0.4, 0.3, 0.1]$ is $[0.378, 0.342, 0.280]$ (the same three numbers as example 1, in a
different order).

Picture: none.

## Page 77: Numerical Example: Gradient and Update

Step 3: compute gradient

$$\nabla J = \frac{1}{B}\mathbf{X}_{\mathcal{B}}^T(\hat{\mathbf{Y}}_{\mathcal{B}} - \mathbf{Y}_{\mathcal{B}})$$

$$\hat{\mathbf{Y}}_{\mathcal{B}} - \mathbf{Y}_{\mathcal{B}} = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.387 & 0.315 & 0.298 \end{bmatrix} - \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} -0.720 & 0.378 & 0.342 \\ 0.387 & -0.685 & 0.298 \end{bmatrix}$$

$$\nabla J = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} -0.720 & 0.378 & 0.342 \\ 0.387 & -0.685 & 0.298 \end{bmatrix} \approx \begin{bmatrix} -0.167 & -0.154 & 0.320 \\ -0.024 & -0.496 & 0.469 \\ -0.527 & 0.036 & 0.491 \end{bmatrix}$$

**Check:** with the slide's own numbers, eight of the nine entries are right (to rounding:
$-0.1665, -0.1535, 0.320, -0.496, 0.469, -0.5265, 0.0355, 0.491$). The middle-left entry
is wrong: $\frac{1}{2}(1 \cdot (-0.720) + 2 \cdot 0.387) = \frac{1}{2}(0.054) = +0.027$,
not $-0.024$. Starting from the correct logits and softmax, the gradient would be
$\begin{bmatrix} -0.171 & -0.140 & 0.311 \\ 0.018 & -0.469 & 0.451 \\ -0.531 & 0.049 & 0.482 \end{bmatrix}$.

Picture: none.

## Page 78: Numerical Example: Weight Update

Step 4: update weights

$$\mathbf{W}^{(1)} = \mathbf{W}^{(0)} - \eta\nabla J = \begin{bmatrix} 0.1 & -0.1 & 0.2 \\ 0.2 & 0.1 & -0.1 \\ -0.1 & 0.2 & 0.1 \end{bmatrix} - 0.1\begin{bmatrix} -0.167 & -0.154 & 0.320 \\ -0.024 & -0.496 & 0.469 \\ -0.527 & 0.036 & 0.491 \end{bmatrix} = \begin{bmatrix} 0.117 & -0.085 & 0.168 \\ 0.202 & 0.150 & -0.147 \\ -0.047 & 0.196 & 0.051 \end{bmatrix}$$

Progress:

- Weights adjusted based on the mini-batch gradient
- Process the next mini-batch (examples 3 and 4) with the updated weights
- Continue for multiple epochs until convergence

This completes one iteration of mini-batch SGD.

**Check:** this step follows correctly from the slide's gradient (0.2024 rounds to 0.202).
With the corrected gradient entry $+0.027$ the middle-left weight would be $0.197$; starting
from the correct logits throughout, $\mathbf{W}^{(1)} \approx
\begin{bmatrix} 0.117 & -0.086 & 0.169 \\ 0.198 & 0.147 & -0.145 \\ -0.047 & 0.195 & 0.052 \end{bmatrix}$.

Picture: none.

## Page 79: Computational Graph for Mini-batch Forward Pass

Closing line: Mini-batch processes $B$ examples simultaneously: efficient and stable.

Picture: the same layout as page 36, in matrix form. Top boxes "Weights" $\mathbf{W}$,
"Batch" $\mathbf{X}_{\mathcal{B}}$, "Labels" $\mathbf{Y}_{\mathcal{B}}$. $\mathbf{W}$ and
$\mathbf{X}_{\mathcal{B}}$ meet at $\times$ giving $\mathbf{Z}_{\mathcal{B}}$, then "SM"
gives $\hat{\mathbf{Y}}_{\mathcal{B}}$; with $\mathbf{Y}_{\mathcal{B}}$ at a $-$ node it
gives the error matrix $\mathbf{E}$, which goes through $\ell$ to $J$. A red dashed path from
$\mathbf{E}$, labelled $\frac{1}{B}\mathbf{X}_{\mathcal{B}}^T\mathbf{E}$, goes to $\nabla J$
and on to "Updated" $\mathbf{W}^{new}$, which also has a dashed arrow $-\eta$ from
$\mathbf{W}$. (The title is cut off at the right edge of the page.)

## Page 80: Table of Contents

Table of contents again. Next part: Making Predictions (Inference).

## Page 81: Inference: Making Predictions

After training, use the model to classify new examples. Inference process for input
$\mathbf{x}_{new}$:

$$\text{Compute logits: } \mathbf{z} = \mathbf{W}^T\mathbf{x}_{new} \tag{28}$$

$$\text{Apply softmax: } \hat{\mathbf{y}} = \operatorname{softmax}(\mathbf{z}) \tag{29}$$

$$\text{Predict class: } \hat k = \arg\max_{k = 1, \dots, K} \hat y_k \tag{30}$$

Optional: report confidence scores (the probabilities $\hat{\mathbf{y}}$).

Picture: none.

## Page 82: Inference Example

Trained model with $K = 3$ classes, new input $\mathbf{x} = [1, 2.5, 1.8]^T$. (The trained
$\mathbf{W}$ is not given; the logits are stated.)

Step 1: compute logits: $\mathbf{z} = \mathbf{W}^T\mathbf{x} = [1.2, 2.5, 0.8]^T$

Step 2: apply softmax: $e^{1.2} \approx 3.32$, $e^{2.5} \approx 12.18$, $e^{0.8} \approx 2.23$;
sum $= 3.32 + 12.18 + 2.23 = 17.73$

$$\hat{\mathbf{y}} = \begin{bmatrix} 3.32/17.73 \\ 12.18/17.73 \\ 2.23/17.73 \end{bmatrix} = \begin{bmatrix} 0.187 \\ 0.687 \\ 0.126 \end{bmatrix}$$

Step 3: predict class: $\hat k = \arg\max_k \hat y_k = 2$ (class 2 with 68.7% confidence).

(Checked: 0.1873, 0.6872, 0.1255.)

Picture: none.

## Page 83: Table of Contents

Table of contents again. Next part: Multiclass Classification: Evaluation Metrics.

## Page 84: Evaluation Metrics for Multi-class Classification

1. Accuracy: overall correctness

$$\text{Accuracy} = \frac{\text{Number of correct predictions}}{N} = \frac{1}{N}\sum_{i=1}^{N} \mathbb{1}[\hat y^{(i)} = y^{(i)}] \tag{31}$$

2. Confusion matrix: a $K \times K$ matrix
   - Row $i$, column $j$: number of class $i$ examples predicted as class $j$
   - Diagonal: correct predictions
   - Off-diagonal: misclassifications
3. Per-class precision and recall
   - Compute for each class separately (one-vs-all)
   - Average across classes (macro-average or weighted average)

Picture: none.

## Page 85: Confusion Matrix for Multi-class

Example: 3-class confusion matrix.

| Actual \ Predicted | Class 1 | Class 2 | Class 3 |
|---|---|---|---|
| Class 1 | 45 | 3 | 2 |
| Class 2 | 5 | 38 | 7 |
| Class 3 | 2 | 4 | 44 |

Interpretation:

- Diagonal (green): correct predictions (45, 38, 44)
- Off-diagonal (red): misclassifications
- Row sums: total actual examples per class (50, 50, 50)
- Column sums: total predicted examples per class (52, 45, 53, not printed on the slide)
- Accuracy: $(45 + 38 + 44)/150 = 127/150 = 0.847$, or 84.7%

Picture: the table above, diagonal cells green, others red.

## Page 86: Per-class Metrics

For each class $k$, compute:

Precision for class $k$: of all predictions for class $k$, what fraction were correct?

$$\text{Precision}_k = \frac{TP_k}{TP_k + FP_k} \tag{32}$$

Recall for class $k$: of all actual class $k$ examples, what fraction did we identify?

$$\text{Recall}_k = \frac{TP_k}{TP_k + FN_k} \tag{33}$$

F1 score for class $k$:

$$F1_k = 2 \cdot \frac{\text{Precision}_k \times \text{Recall}_k}{\text{Precision}_k + \text{Recall}_k} \tag{34}$$

Picture: none.

## Page 87: Averaging Strategies

How to combine per-class metrics into an overall score?

1. Macro-average: simple average across classes

$$\text{Precision}_{macro} = \frac{1}{K}\sum_{k=1}^{K} \text{Precision}_k \tag{35}$$

Treats all classes equally. Good when classes are equally important.

2. Weighted average: weight by class frequency

$$\text{Precision}_{weighted} = \sum_{k=1}^{K} w_k \cdot \text{Precision}_k, \qquad w_k = N_k / N \tag{36}$$

Accounts for class imbalance. Good when some classes are more common.

Picture: none.

## Page 88: Top-K Accuracy

For problems with many classes (e.g., ImageNet with 1000 classes).

Top-K accuracy: correct if the true class is in the top $K$ predictions.

$$\text{Top-}K\text{ Accuracy} = \frac{1}{N}\sum_{i=1}^{N} \mathbb{1}[\,y^{(i)} \in \text{Top-}K(\hat{\mathbf{y}}^{(i)})\,] \tag{37}$$

Example: image classification with 1000 classes.

- Top-1 accuracy: is the highest-probability class correct?
- Top-5 accuracy: is the true class in the top 5 predictions?

Why useful?

- More forgiving metric for large $K$
- Captures whether the model has the correct class among the top candidates
- Standard in the ImageNet challenge

Picture: none.

## Page 89: Summary: Multiclass Classification

Picture: four boxes in a cycle around the title "Multi-class Classification", the same
layout as page 44. "1. Data": $\mathbf{X} \in \mathbb{R}^{N \times (d+1)}$,
$\mathbf{Y} \in \{0,1\}^{N \times K}$ (one-hot), $\mathbf{W} \in \mathbb{R}^{(d+1) \times K}$.
Arrow "batch" to "2. Model": two inputs fully connected to $z_1, \dots, z_K$ feeding an
"SM" box, "$K$ neurons + softmax". Arrow "predict" to "3. Loss": cross-entropy
$-\sum_k y_k \log\hat y_k$. Arrow "gradient" to "4. Mini-batch SGD": "Batch size $B$",
$\nabla J_{\mathcal{B}}$, red circle $\mathbf{w}^t$ to green circle $\mathbf{w}^{t+1}$.
Arrow "iterate" back to Data.

## Page 90: Table of Contents

Table of contents again. Next part: Implementation Tips and Debugging.

## Page 91: Implementation Tips

1. Learning rate and epochs
   - Start: $\eta \in \{0.01, 0.1, 1.0\}$
   - Typical: 10 to 100 epochs
   - Use early stopping
2. Weight initialisation
   - $w_j \sim \mathcal{N}(0, 0.01)$
   - Avoid zeros or large values
3. Batch size
   - Start: $B \in \{64, 128, 256\}$
   - Powers of 2 preferred
   - Larger: stable, slower
   - Smaller: noisy, faster
4. Data handling
   - **Always shuffle** each epoch
   - Check class balance
5. Feature scaling: **essential**
   - Standardisation: $x'_j = \dfrac{x_j - \mu_j}{\sigma_j}$
   - Prevents sigmoid saturation
6. Numerical stability
   - Use: $\log(\sigma(z))$
   - Stable softmax: $c = \max_k z_k$, $\operatorname{SM}(\mathbf{z})_k = \dfrac{e^{z_k - c}}{\sum_j e^{z_j - c}}$
   - Log-sum-exp trick
   - Prevents overflow/underflow

Picture: none (two columns of bullets).

## Page 92: Debugging Checklist

| Symptom | What to check |
|---|---|
| Loss is NaN/Inf | $\eta$ too large, so decrease it; check $\log(0)$ in loss; scale features; use stable softmax |
| Predicts same class | Check class balance; verify softmax/loss; $\eta$ might be too small; verify one-hot encoding |
| Loss oscillates | $\eta$ too large; use mini-batches; apply learning rate decay |
| Softmax outputs $\ne 1$ | Implementation bug; numerical precision; use stable softmax |
| Loss not decreasing | Check gradient signs; $\eta$ too small/large; verify feature scaling; verify data shuffling; check one-hot encoding |
| High train, low test accuracy | Overfitting; add regularisation; get more training data; simpler model |
| Sanity checks | Tiny dataset should reach 100% accuracy; verify $\hat y \in [0, 1]$; verify $\sum_k \hat y_k = 1$; shuffling improves results; print confusion matrix |

Picture: none (two columns of bullets, typed here as a table).

## Page 93: Table of Contents

Table of contents again. Next part: Summary.

## Page 94: Activation Functions

| Property | Identity | Sigmoid | Softmax |
|---|---|---|---|
| Formula | $f(z) = z$ | $\sigma(z) = \frac{1}{1 + e^{-z}}$ | $\operatorname{SM}(\mathbf{z})_k = \frac{e^{z_k}}{\sum_j e^{z_j}}$ |
| Output range | $(-\infty, \infty)$ | $[0, 1]$ | $[0, 1]^K$, $\sum_k = 1$ |
| Use case | Regression | Binary classification | Multi-class |
| # Outputs | 1 | 1 | $K$ (coupled) |

Picture: none.

## Page 95: Loss Functions

| Aspect | MSE | Binary CE | Categorical CE |
|---|---|---|---|
| Formula | $\frac{1}{N}\sum_{i=1}^{N}(\hat y^{(i)} - y^{(i)})^2$ | $-\frac{1}{N}\sum_{i=1}^{N}[y^{(i)}\log\hat y^{(i)} + (1 - y^{(i)})\log(1 - \hat y^{(i)})]$ | $-\frac{1}{N}\sum_{i=1}^{N}\sum_{k=1}^{K} y^{(i)}_k \log\hat y^{(i)}_k$ |
| Task | Regression | Binary classification | Multi-class classification |
| Output type | Continuous value | Probability (2 classes) | Probability distribution ($K$ classes) |
| Target $y$ | Real number | $\{0, 1\}$ | One-hot vector |
| Prediction $\hat y$ | Any real number | Probability $[0, 1]$ | Probability vector, $\sum_k \hat y_k = 1$ |
| Activation | Identity | Sigmoid | Softmax |
| Penalises | Distance from target | Confident wrong predictions | Wrong class probability |
| Properties | Convex, quadratic penalty | Convex, probabilistic, logarithmic penalty | Convex, extends binary CE, multi-class penalty |

Picture: none.

## Page 96: Gradient Descent Variants

| Aspect | Batch GD | Stochastic GD | Mini-batch GD |
|---|---|---|---|
| Examples/update | All $N$ | 1 | $B$ (batch size) |
| Gradient | $\nabla J = \frac{1}{N}\sum_{i=1}^{N}\nabla\ell_i$ | $\nabla\ell_i$ for random $i$ | $\nabla J_{\mathcal{B}} = \frac{1}{B}\sum_{i \in \mathcal{B}}\nabla\ell_i$ |
| Update rule | $\mathbf{w} \leftarrow \mathbf{w} - \eta\nabla J$ | $\mathbf{w} \leftarrow \mathbf{w} - \eta\nabla\ell_i$ | $\mathbf{w} \leftarrow \mathbf{w} - \eta\nabla J_{\mathcal{B}}$ |
| Iterations/epoch | 1 | $N$ | $\lceil N/B \rceil$ |
| Speed per iteration | Slow | Fast | Medium |
| Convergence | Smooth, deterministic | Noisy, oscillating | Balanced |
| Memory | High (all data) | Low (1 example) | Medium ($B$ examples) |
| Gradient quality | Exact | Noisy estimate | Good estimate |
| Advantages | Stable, precise gradient, reproducible | Fast iterations, online learning, escapes local minima | Best balance, GPU efficient, stable and fast |
| Disadvantages | Slow for large $N$, high memory, no online learning | Very noisy, unstable, hard to parallelise | Extra hyperparameter ($B$), needs tuning |
| Best for | Small datasets | Online learning | Deep learning (standard) |
| Typical $B$ | $N$ (all data) | 1 | 32, 64, 128, 256 |

Picture: none.

## Page 97: Comparison of Linear Models

| Aspect | Regression | Binary | Multi-class |
|---|---|---|---|
| Output | Continuous $y \in \mathbb{R}$ | Discrete $y \in \{0, 1\}$ | Discrete $y \in \{1, \dots, K\}$ |
| Activation | Identity: $f(z) = z$ | Sigmoid: $\sigma(z)$ | Softmax: $\operatorname{SM}(\mathbf{z})$ |
| Loss function | Mean squared error | Binary cross-entropy | Categorical cross-entropy |
| Output range | $(-\infty, \infty)$ | $[0, 1]$ | $[0, 1]^K$, $\sum_k = 1$ |
| Interpretation | Predicted value | $P(y = 1 \mid \mathbf{x})$ | $P(y = k \mid \mathbf{x})$ for all $k$ |
| Output neurons | 1 | 1 | $K$ |
| Weights | Vector $\mathbf{w} \in \mathbb{R}^{d+1}$ | Vector $\mathbf{w} \in \mathbb{R}^{d+1}$ | Matrix $\mathbf{W} \in \mathbb{R}^{(d+1) \times K}$ |
| Evaluation | MSE, RMSE, $R^2$ | Accuracy, precision, recall, F1 | Confusion matrix, top-$K$ |
| Learning | Batch GD or SGD | SGD or mini-batch | Mini-batch SGD |
| Examples | House prices, temperature | Spam detection, diagnosis | Digit recognition, ImageNet |

Picture: none.

## Page 98: Recap: Binary Classification

Banner: LOGISTIC REGRESSION (spelt "REGRESION" on the slide).

Key insight: sigmoid maps a linear combination to a probability; optimised by minimising
cross-entropy loss.

- Problem: classify into two classes, $y \in \{0, 1\}$
- Model: single neuron with sigmoid activation
- Output: probability $\hat y = P(y = 1 \mid \mathbf{x}) \in [0, 1]$
- Loss: binary cross-entropy
- Training: stochastic gradient descent (SGD)

Picture: small neuron, inputs $x_1, x_2$ into $\Sigma$, then $z$ into $\sigma$, then $\hat y$,
labelled "Class 0 or 1".

## Page 99: Recap: Multi-class Classification

Key insight: multiple outputs coupled through softmax create a valid probability
distribution over all classes.

- Problem: classify into $K$ classes, $y \in \{1, 2, \dots, K\}$
- Model: $K$ output neurons with softmax activation
- Output: probability distribution $\hat{\mathbf{y}} = [\hat y_1, \dots, \hat y_K]^T$, where $\sum_{k=1}^{K}\hat y_k = 1$
- Loss: categorical cross-entropy
- Training: mini-batch stochastic gradient descent

Picture: inputs $x_1, x_2$ fully connected to $z_1, z_2, \dots, z_K$, into a "Softmax" box,
out to $\hat y_1, \hat y_2, \dots, \hat y_K$, labelled "Classes 1, 2, ..., K".

## Page 100: References

- Zhang, A., Lipton, Z. C., Li, M., & Smola, A. J. (2023). *Dive into Deep Learning*.
  Cambridge University Press. Chapter 4 (Linear Neural Networks for Classification).
  https://d2l.ai/
- Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep Learning*. MIT Press. Chapter 6
  (Deep Feedforward Networks). https://www.deeplearningbook.org/
- Bishop, C. M. (2006). *Pattern Recognition and Machine Learning*. Springer. Chapter 4
  (Linear Models for Classification).
- Murphy, K. P. (2022). *Probabilistic Machine Learning: An Introduction*. MIT Press.
  Chapter 10 (Logistic Regression). https://probml.github.io/pml-book/

Picture: none.

**Pictures worth keeping:** 9, 10, 13, 18, 23, 28, 36, 44, 49, 55, 79, 89. Copied to
`working_folder/slides/` as:

- `slide-09-decision-boundary.png`: two classes split by a straight line in feature space
- `slide-10-why-not-linear-regression.png`: a fitted line leaving the band from 0 to 1
- `slide-13-sigmoid-and-derivative.png`: sigmoid curve and its bell-shaped derivative
- `slide-18-single-neuron.png`: logistic regression drawn as one neuron
- `slide-23-cross-entropy-curves.png`: the two loss curves $-\log\hat y$ and $-\log(1 - \hat y)$
- `slide-28-sgd-vs-batch-paths.png`: straight batch GD path against zigzag SGD path on contours
- `slide-36-sgd-step-graph.png`: computational graph of one SGD step, forward and update
- `slide-44-binary-summary-cycle.png`: data, model, loss, SGD as a cycle
- `slide-49-multiclass-regions.png`: three classes in three regions
- `slide-55-softmax-architecture.png`: inputs, logits, softmax box, probabilities
- `slide-79-minibatch-step-graph.png`: the matrix form of the step graph
- `slide-89-multiclass-summary-cycle.png`: the multi-class version of the cycle
