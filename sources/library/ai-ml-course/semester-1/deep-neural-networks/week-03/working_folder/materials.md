# Week 3 materials: module deck, worked problem, demo notebook

Three class materials for session 3 (2026-11-15), Linear Neural Networks for Regression,
typed out so posts can be written from text. One section per file:

1. `module3-linear-nn-regression.pdf`: the module deck (46 pages).
2. `lr-solution-gradient-descent.docx`: a worked problem, one iteration of gradient
   descent on a three-patient dataset.
3. `module3_auto_mpg_regression.ipynb`: a TensorFlow notebook that trains one neuron on
   the Auto MPG dataset.

The whiteboard deck used in class (`slides.pptx`) is typed out in `slides.md`.

# 1. `module3-linear-nn-regression.pdf`: Module 3, Linear Neural Networks for Regression

The module deck, typed out from its text layer and checked against a rendering of every
page. Notes on this copy:

- Every page carries the footer "BITS Pilani WILP | Deep Learning | N / 1" (the page count
  is broken: it always reads "/ 1"). It is not repeated below.
- Most content pages carry the faint institute crest behind the text. Not repeated.
- Page 2 names the author of the deck. The name is left out.
- Pages 3, 6, 10, 25, 32, 36, 38 and 42 repeat the table of contents; only page 3 is typed
  in full.
- Bold letters in the deck ($\mathbf{x}$, $\mathbf{w}$, $\mathbf{X}$, $\mathbf{y}$) are
  vectors and matrices; they are written in bold TeX here.

## Page 1: Deep Neural Network: Module # 3: Linear Neural Networks for Regression

Title page. "DNN Team", "BITS Pilani WILP".

## Page 2: Acknowledgement

With grateful acknowledgement to the authors who have generously made their course
materials freely available online. (The author of the deck is named; left out.)

## Page 3: Table of Contents

1. Regression
2. Linear Regression
3. The Linear Model: Single Neuron
4. Worked Example
5. Evaluation
6. Python Implementation
7. Implementation Tips
8. Summary

## Page 4: What is Regression?

**Definition.** Regression is a supervised learning task that predicts a
continuous-valued output based on input features.

Key characteristics:

- Input: feature vector $\mathbf{x} \in \mathbb{R}^d$
- Output: real-valued target $y \in \mathbb{R}$
- Goal: learn a function $f : \mathbb{R}^d \to \mathbb{R}$ such that $y \approx
  f(\mathbf{x})$

## Page 5: Examples of Regression Problems

1. House price prediction. Input: size, location, number of rooms. Output: price in
   dollars.
2. Temperature forecasting. Input: historical weather data, season, humidity. Output:
   temperature in degrees.
3. Stock price prediction. Input: historical prices, trading volume, market indicators.
   Output: future stock price.

## Page 6: Table of Contents

Repeat of page 3 (section 2, Linear Regression, highlighted).

## Page 7: What is Linear Regression?

**Definition.** Linear regression assumes the output is a linear combination of the
input features.

Mathematical form:

$$y = w_0 + w_1 x_1 + w_2 x_2 + \cdots + w_d x_d \tag{1}$$

where:

- $\mathbf{x} = [x_1, x_2, \ldots, x_d]^T$ are the input features
- $\mathbf{w} = [w_1, w_2, \ldots, w_d]^T$ are the weights
- $w_0$ is the bias term

## Page 8: Examples of Linear Regression

1. Salary prediction: $\text{Salary} = w_0 + w_1 \times \text{Years of Experience}$
2. Crop yield prediction: $\text{Yield} = w_0 + w_1 \times \text{Rainfall} + w_2 \times
   \text{Fertilizer}$
3. Energy consumption: $\text{Energy} = w_0 + w_1 \times \text{Temperature} + w_2 \times
   \text{Hour} + w_3 \times \text{Day}$

The relationship between inputs and output is assumed to be linear.

## Page 9: Visual Example: 2D Linear Regression

Picture: a chart titled "2D Linear Regression: Scatter Plot with Fitted Line". About 30
training points (blue dots), feature "Years of Experience" from 0 to 10 on the horizontal
axis, target "Salary" from about 2 to 17 on the vertical. A red fitted line, $y = 2.48 +
1.35x$, and a green dashed "true relationship" line, slightly steeper (from about 2 at
$x = 0$ to 17 at $x = 10$). The points scatter around both lines.

## Page 10: Table of Contents

Repeat of page 3 (section 3 highlighted).

## Page 11: The Four Components

A complete machine learning system consists of:

1. **Data:** $d$-dimensional input vectors and target outputs
2. **Model:** single neuron implementing a linear function
3. **Objective function:** measures prediction error
4. **Learning algorithm:** gradient descent to optimize weights

## Page 12: Matrix Form of Data

For efficient computation, we organize data into matrices.

Input data = augmented features. Add the bias term:
$\tilde{\mathbf{x}}^{(i)} = [1, x_1^{(i)}, \ldots, x_d^{(i)}]^T$. Each row is one
training example.

Design matrix $\mathbf{X} \in \mathbb{R}^{N \times (d+1)}$:

$$\mathbf{X} = \begin{bmatrix} 1 & x_1^{(1)} & \cdots & x_d^{(1)} \\ 1 & x_1^{(2)} &
\cdots & x_d^{(2)} \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x_1^{(N)} & \cdots &
x_d^{(N)} \end{bmatrix}$$

Target vector $\mathbf{y} \in \mathbb{R}^N$: $\mathbf{y} = [y^{(1)}\ y^{(2)}\ \ldots\
y^{(N)}]^T$

Weight vector $\mathbf{w} \in \mathbb{R}^{d+1}$: $\mathbf{w} = [w_0\ w_1\ w_2\ \ldots\
w_d]^T$

## Page 13: Linear Model as a Single Neuron

Model linear regression as a single artificial neuron.

Picture: a neuron diagram. Input nodes $1, x_1, x_2, \ldots, x_d$ with edges weighted
$w_0, w_1, w_2, \ldots, w_d$ into a node $\Sigma$, then an arrow labelled $f$ to the
output $\hat y$.

- Input: $d$-dimensional feature vector $\mathbf{x} \in \mathbb{R}^d$
- Output: single predicted value $\hat y \in \mathbb{R}$

## Page 14: Linear Model Prediction

Model: a single neuron computes a weighted sum and applies the identity activation
function.

Prediction for input $\mathbf{x}$:

$$\hat y = f(\mathbf{w}^T \mathbf{x}) = f(w_0 + w_1 x_1 + w_2 x_2 + \cdots + w_d x_d)
\tag{2}$$

where:

- $\mathbf{w} = [w_0, w_1, \ldots, w_d]^T \in \mathbb{R}^{d+1}$ are the model parameters
- $\mathbf{x} = [1, x_1, \ldots, x_d]^T \in \mathbb{R}^{d+1}$ is the input
- $f(\cdot)$ is the identity activation $f(z) = z$

Vectorized form, for all predictions:

$$\hat{\mathbf{y}} = \mathbf{X}\mathbf{w} \tag{3}$$

## Page 15: Identity Activation Function

$$f(z) = z \tag{4}$$

Picture: two charts side by side. Left, "Identity Activation Function": the line
$f(z) = z$ from $-5$ to 5 through the origin, marked "Slope = 1". Right, "Derivative of
Identity Function": a flat line at $f'(z) = 1$, marked "Constant gradient = 1".

## Page 16: Identity Activation Function (properties)

Properties of the identity function:

- Output: continuous, $(-\infty, \infty)$
- Differentiable everywhere: $f'(z) = 1$
- Allows output to take any real value
- Gradient flows unchanged through the neuron
- Perfect for predicting continuous targets

Why identity for regression?

- Target values are continuous (prices, temperatures, etc.)
- Need to predict any real number, not just binary $\{0, 1\}$
- Differentiability enables gradient-based optimization
- No information loss from input to output

## Page 17: Objective Function: Squared Error Loss

We need to measure how well our model fits the data.

Loss for a single example:

$$\ell\left(\mathbf{w}; \mathbf{x}^{(i)}, y^{(i)}\right) = \frac{1}{2}\left(\hat y^{(i)}
- y^{(i)}\right)^2 = \frac{1}{2}\left(\mathbf{w}^T\mathbf{x}^{(i)} - y^{(i)}\right)^2
\tag{5}$$

Total loss (mean squared error):

$$J(\mathbf{w}) = \frac{1}{N}\sum_{i=1}^{N} \frac{1}{2}\left(\mathbf{w}^T\mathbf{x}^{(i)}
- y^{(i)}\right)^2 \tag{6}$$

Goal: find $\mathbf{w}^*$ that minimizes $J(\mathbf{w})$:

$$\mathbf{w}^* = \arg\min_{\mathbf{w}} J(\mathbf{w}) \tag{7}$$

## Page 18: Why Squared Error?

Advantages of squared error loss:

- **Differentiable:** smooth everywhere, easy to optimize
- **Convex:** single global minimum (for linear models)
- **Penalizes large errors:** quadratic growth
- **Statistical interpretation:** maximum likelihood under Gaussian noise

Vector form:

$$J(\mathbf{w}) = \frac{1}{2N}\|\mathbf{X}\mathbf{w} - \mathbf{y}\|^2 =
\frac{1}{2N}(\mathbf{X}\mathbf{w} - \mathbf{y})^T(\mathbf{X}\mathbf{w} - \mathbf{y})
\tag{8}$$

where $\mathbf{X} \in \mathbb{R}^{N \times (d+1)}$ is the design matrix and $\mathbf{y}
\in \mathbb{R}^N$ is the target vector.

## Page 19: Visualizing the Error Surface

Picture: "Understanding Error Surface: From Individual Errors to Loss Function", two
charts.

- (a) "Linear Regression with Prediction Errors. Vertical lines show error for each data
  point": about 12 points with a fitted line $y = 3.00 + 1.39x$; a short red vertical line
  joins each point to the line, one labelled "Error = 1.98". A box: "Mean Squared Error
  (MSE) = 1.019".
- (b) "1D Error Surface. How error changes with slope parameter": a parabola of
  $J(w_1)$ against the slope $w_1$ from 0 to 3, mean squared error up to 80, lowest at
  "Optimal $w_1$ = 1.381" with "Minimum MSE = 1.021". Notes: "Lower error = better fit",
  "Minimum = optimal parameter".
- A caption under both: "Sum of all squared vertical errors (left) creates the parabolic
  error surface (right)".

The error surface is **convex** with a single global minimum.

## Page 20: Gradient Descent Algorithm

**Idea:** iteratively update weights in the direction of steepest descent.

Picture: a U-shaped curve of $J(w)$ against $w$. A black dot marked "Initial weight" on
the right side, with a dashed tangent line marked "Gradient", and a chain of arrows down
the curve to the bottom, marked "Global cost minimum $J_{min}(w)$".

where $\eta > 0$ is the **learning rate** (step size).

Intuition: move downhill on the error surface to find the minimum.

(The page says "where $\eta > 0$" but shows no update formula; it appears on page 23.)

## Page 21: Batch Gradient Descent Algorithm

Algorithm 1: Gradient Descent for Linear Regression

```text
Input:  dataset D = {(x(i), y(i))} for i = 1..N, learning rate eta, tolerance epsilon
Output: learned weights w

1  Initialize w(0) = 0 (or random)
2  t <- 0
3  while not converged do
4      Compute gradient: grad J(w(t)) = (1/N) X^T (X w(t) - y)
5      Update weights:   w(t+1) = w(t) - eta * grad J(w(t))
6      if ||grad J(w(t+1))|| < epsilon then
7          break                      // Converged
8      t <- t + 1
9  return w(t+1)
```

## Page 22: Computing the Gradient

Gradient of squared error loss:

$$\nabla J(\mathbf{w}) = \frac{\partial J}{\partial \mathbf{w}} = \frac{1}{N}
\sum_{i=1}^{N}\left(\mathbf{w}^T\mathbf{x}^{(i)} - y^{(i)}\right)\mathbf{x}^{(i)}
\tag{9}$$

Matrix form:

$$\nabla J(\mathbf{w}) = \frac{1}{N}\mathbf{X}^T(\mathbf{X}\mathbf{w} - \mathbf{y})
\tag{10}$$

where $\mathbf{X}^T \in \mathbb{R}^{(d+1) \times N}$, $\mathbf{X}\mathbf{w} - \mathbf{y}
\in \mathbb{R}^N$, so $\nabla J \in \mathbb{R}^{d+1}$.

## Page 23: Gradient Descent Update Rule

Update equation:

$$\mathbf{w}^{(t+1)} = \mathbf{w}^{(t)} - \frac{\eta}{N}\mathbf{X}^T\left(\mathbf{X}
\mathbf{w}^{(t)} - \mathbf{y}\right) \tag{11}$$

Key parameters:

- Learning rate $\eta$: controls step size
  - Too large: may overshoot minimum
  - Too small: slow convergence
- Stopping criterion: $\|\nabla J(\mathbf{w})\| < \epsilon$ or max iterations

## Page 24: Visualizing Gradient Descent

Picture: "Understanding Gradient Descent: Progressive Visualization from 1D to 3D", three
charts.

- (a) "1D: Single Parameter. Intuitive gradient descent": a parabola of loss against
  $w_1$; a start point (red) high on the left, an arrow of descent steps to the minimum
  near $w_1 = 1.5$.
- (b) "2D: Two Parameters. Generalization to multiple dimensions": contour lines of the
  loss over $w_0$ (bias, horizontal) and $w_1$ (slope, vertical); a dotted orange path
  from the start (red, near $w_0 = 3.5$, $w_1 = 0.2$) up and left to "Converged" (green
  star, near $w_0 = 1.5$, $w_1 = 1.1$); a purple diamond marks "Optimal" (near
  $w_0 = 0.7$, $w_1 = 1.5$), away from where the path stopped.
- (c) "3D: Complete Surface. Full optimization landscape": the loss as a surface over
  $w_0$ and $w_1$ with the descent path drawn along its floor.

Each step moves perpendicular to contour lines toward the minimum.

## Page 25: Table of Contents

Repeat of page 3 (section 4, Worked Example, highlighted).

## Page 26: Numerical Example: Setup

Tiny dataset: predict house price from size.

| Size ($x_1$) | Price ($y$) |
| --- | --- |
| 1 | 2 |
| 2 | 4 |
| 3 | 5 |

Picture: a neuron with inputs $1$ (weight $w_0$) and $x_1$ (weight $w_1$) into $\Sigma$,
then $f$, then $\hat y$.

Matrix formulation:

$$\mathbf{X} = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{bmatrix} \in \mathbb{R}^{3
\times 2}, \quad \mathbf{y} = \begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix} \in
\mathbb{R}^3, \quad \mathbf{w} = \begin{bmatrix} w_0 \\ w_1 \end{bmatrix} \in
\mathbb{R}^2$$

## Page 27: Numerical Example: Initialization

- Hyperparameters: $\eta = 0.1$, $N = 3$
- Initialize weights: $\mathbf{w}^{(0)} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$
- Vectorized prediction: $\hat{\mathbf{y}} = \mathbf{X}\mathbf{w}$
- Initial predictions: $\hat{\mathbf{y}}^{(0)} = \mathbf{X}\mathbf{w}^{(0)} = [0\ \ 0]
  \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0
  \end{bmatrix}$
- Loss function: $J(\mathbf{w}) = \frac{1}{2N}\|\mathbf{X}\mathbf{w} - \mathbf{y}\|^2$
- Initial loss: $J(\mathbf{w}^{(0)}) = \frac{1}{6}\left\| \begin{bmatrix} 0 \\ 0 \\ 0
  \end{bmatrix} - \begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix} \right\|^2 = \frac{1}{6}(4 +
  16 + 25) = 7.5$

## Page 28: Numerical Example: Computing Gradient

Error vector:

$$\mathbf{e}^{(0)} = \hat{\mathbf{y}}^{(0)} - \mathbf{y} = \begin{bmatrix} 0 \\ 0 \\ 0
\end{bmatrix} - \begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix} = \begin{bmatrix} -2 \\ -4 \\
-5 \end{bmatrix}$$

Gradient computation:

$$\nabla J(\mathbf{w}^{(0)}) = \frac{1}{N}\mathbf{X}^T\mathbf{e}^{(0)}$$

$$\nabla J(\mathbf{w}^{(0)}) = \frac{1}{3}\begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3
\end{bmatrix}\begin{bmatrix} -2 \\ -4 \\ -5 \end{bmatrix} = \frac{1}{3}\begin{bmatrix}
-2 - 4 - 5 \\ -2 - 8 - 15 \end{bmatrix} = \begin{bmatrix} -3.67 \\ -8.33
\end{bmatrix}$$

## Page 29: Numerical Example: Weight Update

- Gradient descent update: $\mathbf{w}^{(1)} = \mathbf{w}^{(0)} - \eta \nabla
  J(\mathbf{w}^{(0)})$
- Computing new weights: $\mathbf{w}^{(1)} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} - 0.1
  \begin{bmatrix} -3.67 \\ -8.33 \end{bmatrix} = \begin{bmatrix} 0.367 \\ 0.833
  \end{bmatrix}$
- New predictions: $\hat{\mathbf{y}}^{(1)} = \mathbf{X}\mathbf{w}^{(1)}$

$$\hat{\mathbf{y}}^{(1)} = [0.367\ \ 0.833]\begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3
\end{bmatrix} = \begin{bmatrix} 1.20 \\ 2.03 \\ 2.87 \end{bmatrix}$$

## Page 30: Numerical Example: New Loss

New error vector:

$$\mathbf{e}^{(1)} = \hat{\mathbf{y}}^{(1)} - \mathbf{y} = \begin{bmatrix} 1.20 \\ 2.03
\\ 2.87 \end{bmatrix} - \begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix} = \begin{bmatrix}
-0.80 \\ -1.97 \\ -2.13 \end{bmatrix}$$

Loss after one iteration:

$$J(\mathbf{w}^{(1)}) = \frac{1}{6}\|\mathbf{e}^{(1)}\|^2 = \frac{1}{6}(0.64 + 3.88 +
4.54) \approx 1.51$$

Progress:

- Initial loss: $J(\mathbf{w}^{(0)}) = 7.5$
- After 1 iteration: $J(\mathbf{w}^{(1)}) = 1.51$
- **80% reduction!** (a tick mark)

Continue until $\|\nabla J(\mathbf{w})\| < \epsilon$ or max iterations reached.

## Page 31: Computational Graph for One Gradient Descent Step

Picture: a flow diagram in three columns headed "Parameters", "Input Data" and
"Targets".

- Forward (solid blue arrows): $\mathbf{w}^{(t)}$ and $\mathbf{X}$ go into a "$\times$"
  node, giving $\hat{\mathbf{y}}$; $\hat{\mathbf{y}}$ and $\mathbf{y}$ go into a "$-$"
  node, giving $\mathbf{e}$; $\mathbf{e}$ goes through $\|\cdot\|^2$ to the loss
  $J(\mathbf{w})$.
- Backward (dashed red arrows): from $\mathbf{e}$, scaled by $\frac{1}{N}$, to $\nabla
  J$; through $\mathbf{X}^T$; then $\nabla J$ and $-\eta$ combine with $\mathbf{w}^{(t)}$
  into the updated $\mathbf{w}^{(t+1)}$ (green box).

## Page 32: Table of Contents

Repeat of page 3 (section 5, Evaluation, highlighted).

## Page 33: Model Evaluation: Training vs Test Error

Key principle: evaluate on unseen data.

Data split:

- Training set: used to learn weights $\mathbf{w}$ (typically 90 to 99%)
- Test set: used to evaluate generalization (typically 1 to 10%)

$$J_{train} = \frac{1}{N_{train}}\sum_{i \in \text{train}}\left(\hat y^{(i)} -
y^{(i)}\right)^2, \qquad J_{test} = \frac{1}{N_{test}}\sum_{i \in
\text{test}}\left(\hat y^{(i)} - y^{(i)}\right)^2$$

Goal: minimize test error (generalization performance).

## Page 34: Evaluation Metrics

1. Mean squared error:
   $$\text{MSE} = \frac{1}{N}\sum_{i=1}^{N}\left(\hat y^{(i)} - y^{(i)}\right)^2
   \tag{12}$$
2. Root mean squared error:
   $$\text{RMSE} = \sqrt{\text{MSE}} = \sqrt{\frac{1}{N}\sum_{i=1}^{N}\left(\hat y^{(i)}
   - y^{(i)}\right)^2} \tag{13}$$
3. Mean absolute error (less sensitive to outliers than MSE):
   $$\text{MAE} = \frac{1}{N}\sum_{i=1}^{N}\left|y^{(i)} - \hat y^{(i)}\right| \tag{14}$$

## Page 35: $R^2$ Score (Coefficient of Determination)

Definition: the proportion of variance explained by the model.

$$R^2 = 1 - \frac{SS_{residual}}{SS_{total}} = 1 - \frac{\sum_{i=1}^{N}\left(y^{(i)} -
\hat y^{(i)}\right)^2}{\sum_{i=1}^{N}\left(y^{(i)} - \bar y\right)^2} \tag{15}$$

where $\bar y = \frac{1}{N}\sum_{i=1}^{N} y^{(i)}$ is the mean.

Interpretation:

- $R^2 = 1$: perfect fit (all variance explained)
- $R^2 = 0$: model no better than predicting the mean
- $R^2 < 0$: model worse than baseline (possible on test set)
- Typical: $0.7 < R^2 < 0.9$ indicates good fit

## Page 36: Table of Contents

Repeat of page 3 (section 6, Python Implementation, highlighted).

## Page 37: Demo Python Code

- https://taxila-aws.bits-pilani.ac.in/course/view.php?id=13094
- Practice in Virtual Lab
- Lab files stored in Labware (Taxila)

## Page 38: Table of Contents

Repeat of page 3 (section 7, Implementation Tips, highlighted).

## Page 39: Tips for Implementation

1. Choosing the learning rate $\eta$:
   - Start with $\eta \in \{0.001, 0.01, 0.1, 1.0\}$
   - Plot loss against iterations for each
   - If loss increases or becomes NaN, decrease $\eta$
   - If convergence is too slow, increase $\eta$
   - Use learning rate schedules for fine-tuning
2. When to stop training:
   - Gradient magnitude: $\|\nabla J\| < \epsilon$ (e.g., $\epsilon = 10^{-4}$)
   - Loss change: $|J^{(t)} - J^{(t-1)}| < \epsilon$
   - Maximum iterations reached (e.g., $T = 1000$ or $10{,}000$)
   - Validation loss starts increasing (early stopping for overfitting)

## Page 40: More Practical Tips

3. Weight initialization:
   - Zero initialization: $\mathbf{w}^{(0)} = \mathbf{0}$ (works well for linear
     regression)
   - Avoid large initial values (can cause divergence or overflow)
4. Feature engineering:
   - Domain knowledge: create meaningful derived features (e.g., price per sq ft)
   - Feature selection: remove irrelevant or redundant features
5. Feature scaling and normalization:
   - Features with different scales can slow convergence
   - Min-max scaling, to $[0, 1]$: $x'_j = \dfrac{x_j - \min(x_j)}{\max(x_j) -
     \min(x_j)}$
   - Standardization (z-score), zero mean and unit variance: $x'_j = \dfrac{x_j -
     \mu_j}{\sigma_j}$

## Page 41: Debugging Checklist

Common issues and solutions:

| Issue | Causes | Solution |
| --- | --- | --- |
| Loss is NaN or Inf | Learning rate too large; numerical overflow (check feature scales) | Decrease $\eta$, scale features |
| Loss oscillating | Learning rate too large | Decrease $\eta$ or use learning rate decay |
| Training works but test error high | Overfitting (too many features relative to data) | Regularization, more data, or a simpler model |
| Loss not decreasing | Learning rate too small; bug in gradient computation (check signs!); wrong sign in update rule (should be minus) | Increase $\eta$, verify code |

(On the page these are four boxes in two columns; set as a table here.)

## Page 42: Table of Contents

Repeat of page 3 (section 8, Summary, highlighted).

## Page 43: Summary: Putting It All Together

Picture: four boxes in a loop around the words "Linear Regression Model".

1. **Data & Initialization:** $\mathcal{D} = \{(\mathbf{x}^{(i)}, y^{(i)})\}$,
   $\mathbf{w}^{(0)} = \mathbf{0}$. Arrow "forward" to 2.
2. **Model:** inputs $x_1, x_2, x_d$ into $\Sigma$, giving $\hat y$. "Linear Activation
   Function". Arrow "compute" to 3.
3. **Objective:** a U-shaped curve $J(\mathbf{w})$ with its minimum marked. "MSE Loss
   Function". Arrow "gradient" to 4.
4. **Learning:** $\mathbf{w}^{(t)} \xrightarrow{-\eta\nabla J} \mathbf{w}^{(t+1)}$.
   Arrow "iterate" back to 1.

This framework extends to more complex models: neural networks, deep learning!

## Page 44: Key Takeaways

- Regression predicts continuous outputs from input features.
- Linear regression assumes a linear relationship: $y = \mathbf{w}^T\mathbf{x} + w_0$.
- A single neuron with identity activation implements linear regression.
- Squared error loss provides a convex objective function.
- Gradient descent iteratively optimizes weights: $\mathbf{w} \leftarrow \mathbf{w} -
  \eta\nabla J$.
- Feature scaling is critical for fast convergence.
- Evaluation on a test set ensures generalization.

## Page 45: Linear Regression (summary card)

Key insight: a linear relationship between inputs and output, optimized by minimizing
squared errors.

- Problem: predict continuous values, $y \in \mathbb{R}$
- Model: single neuron with identity activation
- Output: predicted value $\hat y = \mathbf{w}^T\mathbf{x} \in (-\infty, \infty)$
- Loss: mean squared error (MSE)
- Training: batch gradient descent (GD)

Picture: inputs $x_1, x_2$ into $\Sigma$, then $f(z) = z$, giving $\hat y$, labelled
"Continuous value".

## Page 46: References

- Zhang, A., Lipton, Z. C., Li, M., & Smola, A. J. (2023). *Dive into Deep Learning.*
  Cambridge University Press. Chapter 3 (Linear Neural Networks for Regression).
  https://d2l.ai/
- Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep Learning.* MIT Press.
  Chapter 5 (Machine Learning Basics). https://www.deeplearningbook.org/
- Bishop, C. M. (2006). *Pattern Recognition and Machine Learning.* Springer. Chapter 3
  (Linear Models for Regression).
- Murphy, K. P. (2022). *Probabilistic Machine Learning: An Introduction.* MIT Press.
  Chapter 11 (Linear Regression). https://probml.github.io/pml-book/

**Pictures worth keeping (for reference; redraw rather than copy):** 9 (scatter with
fitted and true lines), 19 (vertical errors on the left building the parabolic error
surface on the right), 20 (descent down a U-shaped cost curve with the gradient tangent),
24 (gradient descent in 1D, as contours in 2D, and as a 3D surface), 31 (computational
graph of one step), 43 (the four components as a loop). Not copied out: the brief asks
only for slide pictures.

# 2. `lr-solution-gradient-descent.docx`: one iteration of gradient descent, three patients

The document holds no typed text: it is six pasted screenshots. The first is the question
(a table from a textbook problem); the other five are a worked solution in the style of a
chatbot answer (a "scroll down" arrow button shows at the bottom of some). Typed out in
order below. Every number was rechecked by hand and agrees with the solution.

## Question

Fit a linear regression. Show only the first iteration of the gradient descent algorithm
using a learning rate of **0.02** for the following data, if the Relative Risk of
Coronary Heart Disease is believed to be only linearly dependent on BMI as well as
Diastolic Pressure. Assume the intercept of the regression model as **5** and the slope
of the independent variables as **$-0.03$ (negative)**.

| Patient | Systolic Pressure (mm Hg) | Diastolic Pressure (mm Hg) | BMI | Waist Circumference Threshold (cm) | RR-CHD (Relative Risk of Coronary Heart Disease) |
| --- | --- | --- | --- | --- | --- |
| 1 | 140 | 80 | 35 | 100 | 1.81 |
| 2 | 120 | 80 | 25 | 80 | 1.22 |
| 3 | 130 | 100 | 30 | 60 | 1.71 |

(Systolic pressure and waist circumference are in the table but not used: the question
says the risk depends only on BMI and diastolic pressure.)

## Solution: data recap

1. Variables in the model:
   - Independent variables: BMI, Diastolic Pressure
   - Dependent variable: RR-CHD (Relative Risk of Coronary Heart Disease)
2. Initial conditions:
   - Intercept ($w_0$): 5
   - Slopes ($w_1, w_2$): $-0.03$ each, for BMI and Diastolic Pressure
   - Learning rate ($\alpha$): 0.02
3. Equation. The regression model is
   $$\hat y = w_0 + w_1 \cdot \text{BMI} + w_2 \cdot \text{Diastolic Pressure}$$
   where $\hat y$ is the predicted RR-CHD.
4. Gradient descent update rules. For each weight $w_j$:
   $$w_j \leftarrow w_j - \alpha \cdot \frac{\partial J}{\partial w_j}$$
   where $J$ is the cost function:
   $$J = \frac{1}{2m}\sum_{i=1}^{m}(\hat y_i - y_i)^2$$

The gradients for each parameter are:

$$\frac{\partial J}{\partial w_0} = \frac{1}{m}\sum_{i=1}^{m}(\hat y_i - y_i)$$

$$\frac{\partial J}{\partial w_1} = \frac{1}{m}\sum_{i=1}^{m}(\hat y_i - y_i) \cdot
\text{BMI}_i$$

$$\frac{\partial J}{\partial w_2} = \frac{1}{m}\sum_{i=1}^{m}(\hat y_i - y_i) \cdot
\text{Diastolic Pressure}_i$$

## Solution: step by step

1. Initialize parameters: $w_0 = 5$, $w_1 = -0.03$, $w_2 = -0.03$; learning rate
   $\alpha = 0.02$.
2. Data:
   - Patients: 3
   - Input variables: $(\text{BMI}, \text{Diastolic Pressure}) = \{(35, 80), (25, 80),
     (30, 100)\}$
   - True outputs ($y$): $\{1.81, 1.22, 1.71\}$
3. Predicted values ($\hat y_i$), using $\hat y = w_0 + w_1 \cdot \text{BMI} + w_2 \cdot
   \text{Diastolic Pressure}$:
   - Patient 1: $\hat y_1 = 5 + (-0.03 \cdot 35) + (-0.03 \cdot 80)$
   - Patient 2: $\hat y_2 = 5 + (-0.03 \cdot 25) + (-0.03 \cdot 80)$
   - Patient 3: $\hat y_3 = 5 + (-0.03 \cdot 30) + (-0.03 \cdot 100)$
4. Errors ($\hat y_i - y_i$).
5. Gradients: compute $\frac{\partial J}{\partial w_0}$, $\frac{\partial J}{\partial
   w_1}$ and $\frac{\partial J}{\partial w_2}$.
6. Update parameters: apply the update rules to $w_0$, $w_1$ and $w_2$.

## Solution: calculations for the first iteration

1. Predicted values:
   - Patient 1: $5 - 1.05 - 2.40 = 1.55$
   - Patient 2: $5 - 0.75 - 2.40 = 1.85$
   - Patient 3: $5 - 0.90 - 3.00 = 1.10$
2. Errors ($\hat y_i - y_i$):
   - Patient 1: $1.55 - 1.81 = -0.26$
   - Patient 2: $1.85 - 1.22 = 0.63$
   - Patient 3: $1.10 - 1.71 = -0.61$
3. Gradients:
   - $w_0$: $\frac{1}{3}(-0.26 + 0.63 - 0.61) = \frac{-0.24}{3} = -0.08$
   - $w_1$: $\frac{1}{3}(-0.26 \cdot 35 + 0.63 \cdot 25 - 0.61 \cdot 30) =
     \frac{1}{3}(-9.10 + 15.75 - 18.30) = \frac{-11.65}{3} = -3.88$
   - $w_2$: $\frac{1}{3}(-0.26 \cdot 80 + 0.63 \cdot 80 - 0.61 \cdot 100) =
     \frac{1}{3}(-20.8 + 50.4 - 61.0) = \frac{-31.4}{3} = -10.47$
4. Weight updates, using $w_j \leftarrow w_j - \alpha \cdot \frac{\partial J}{\partial
   w_j}$:
   - $w_0$: $5.00 - 0.02(-0.08) = 5.00 \to 5.0016$
   - $w_1$: $-0.03 - 0.02(-3.88) = -0.03 \to 0.0477$
   - $w_2$: $-0.03 - 0.02(-10.47) = -0.03 \to 0.1793$

(The solution shows only the predicted values, the errors, the gradient values and the
updated weights. The intermediate arithmetic in steps 1 to 4 above, such as $5 - 1.05 -
2.40$ and the sums inside the gradients, is filled in here; it reproduces each result.
$w_1$ uses the unrounded gradient $-3.883$: $-0.03 + 0.07767 = 0.0477$; $w_2$ uses
$-10.467$: $-0.03 + 0.20933 = 0.1793$.)

Note for writers: this solution writes the error as $\hat y_i - y_i$ and puts a minus in
the update, the same as the module deck. The class whiteboard (slides 2, 3 and 9 in
`slides.md`) writes $e_i = y_i - \hat y_i$, so the same update appears there with a plus.

# 3. `module3_auto_mpg_regression.ipynb`: one neuron, batch gradient descent, Auto MPG

What the notebook does: it loads the Auto MPG dataset (392 cars after dropping rows with
missing values), takes horsepower as the only input and miles per gallon as the target,
standardizes both, and trains one neuron $\hat y = wx + b$ with batch gradient descent in
TensorFlow ($\eta = 0.05$, 200 epochs, the gradient from `tf.GradientTape`). It reports
the training loss, the test MSE on the original MPG scale (22.15), and plots the loss
curve and the fitted line. It ran on Google Colab (the saved outputs carry Colab
metadata). Not run here.

## Cell 1 (markdown)

**Module 3 Demo: Single-Neuron Linear Regression with Batch Gradient Descent**

This notebook trains a single-neuron linear regression model on the **Auto MPG** dataset
using **batch gradient descent** in TensorFlow.

The model is:

$$\hat y = wx + b$$

The loss is mean squared error:

$$L = \frac{1}{n}\sum_{i=1}^{n}(y_i - \hat y_i)^2$$

The gradient descent updates are:

$$w \leftarrow w - \eta\frac{\partial L}{\partial w}$$

$$b \leftarrow b - \eta\frac{\partial L}{\partial b}$$

(Note: this loss has no $\frac{1}{2}$, unlike the module deck; the gradients are
therefore twice as large for the same data.)

## Cell 2 (code)

```python
import numpy as np
import pandas as pd
import tensorflow as tf
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
```

## Cell 3 (code)

```python
# Auto MPG dataset is downloaded automatically from the UCI repository.
URL = "https://archive.ics.uci.edu/ml/machine-learning-databases/auto-mpg/auto-mpg.data"

column_names = [
    "mpg", "cylinders", "displacement", "horsepower", "weight",
    "acceleration", "model_year", "origin"
]

df = pd.read_csv(
    URL,
    names=column_names,
    na_values="?",
    comment="\t",
    sep=" ",
    skipinitialspace=True,
)

df = df.dropna().reset_index(drop=True)
df.head()
```

Saved output: the first five rows, all 8-cylinder 1970 cars from origin 1:

| | mpg | cylinders | displacement | horsepower | weight | acceleration | model_year | origin |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 18.0 | 8 | 307.0 | 130.0 | 3504.0 | 12.0 | 70 | 1 |
| 1 | 15.0 | 8 | 350.0 | 165.0 | 3693.0 | 11.5 | 70 | 1 |
| 2 | 18.0 | 8 | 318.0 | 150.0 | 3436.0 | 11.0 | 70 | 1 |
| 3 | 16.0 | 8 | 304.0 | 150.0 | 3433.0 | 12.0 | 70 | 1 |
| 4 | 17.0 | 8 | 302.0 | 140.0 | 3449.0 | 10.5 | 70 | 1 |

## Cell 4 (code)

```python
# Use horsepower as the single input feature and MPG as the target.
X = df[["horsepower"]].values.astype("float32")
y = df[["mpg"]].values.astype("float32")

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

x_scaler = StandardScaler()
y_scaler = StandardScaler()

X_train_s = x_scaler.fit_transform(X_train)
X_test_s = x_scaler.transform(X_test)

y_train_s = y_scaler.fit_transform(y_train)
y_test_s = y_scaler.transform(y_test)

X_train_tf = tf.constant(X_train_s, dtype=tf.float32)
y_train_tf = tf.constant(y_train_s, dtype=tf.float32)

print("Training samples:", X_train_tf.shape[0])
print("Test samples:", X_test.shape[0])
```

Saved output: 313 training samples, 79 test samples (an 80/20 split of 392).

## Cell 5 (code)

```python
# Single neuron: y_hat = w * x + b
w = tf.Variable(tf.random.normal([1, 1], stddev=0.01), dtype=tf.float32, name="weight")
b = tf.Variable(tf.zeros([1], dtype=tf.float32), name="bias")

def forward(X):
    return X @ w + b

def mse_loss(y_true, y_pred):
    return tf.reduce_mean(tf.square(y_true - y_pred))
```

No output.

## Cell 6 (code)

```python
eta = 0.05
epochs = 200
loss_history = []

for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        y_pred = forward(X_train_tf)
        loss = mse_loss(y_train_tf, y_pred)

    # Gradient descent update:
    # parameter_new = parameter_old - eta * gradient
    dw, db = tape.gradient(loss, [w, b])

    w.assign_sub(eta * dw)
    b.assign_sub(eta * db)

    loss_history.append(float(loss))

    if epoch == 1 or epoch % 20 == 0:
        print(f"Epoch {epoch:3d} | MSE: {float(loss):.6f}")
```

Saved output: training MSE on the standardized scale.

| Epoch | MSE |
| --- | --- |
| 1 | 1.020252 |
| 20 | 0.399420 |
| 40 | 0.388051 |
| 60 | 0.387883 |
| 80 to 200 | 0.387881 |

The loss falls fast in the first 20 epochs and is flat from about epoch 80.

## Cell 7 (code)

```python
X_test_tf = tf.constant(X_test_s, dtype=tf.float32)
y_pred_test_s = forward(X_test_tf).numpy()

# Convert predictions back to the original MPG scale.
y_pred_test = y_scaler.inverse_transform(y_pred_test_s)

test_mse = np.mean((y_test - y_pred_test) ** 2)
print(f"Test MSE on original MPG scale: {test_mse:.4f}")
```

Saved output: "Test MSE on original MPG scale: 22.1532" (an RMSE of about 4.7 mpg).

## Cell 8 (code)

```python
plt.figure(figsize=(10, 4))

plt.subplot(1, 2, 1)
plt.plot(loss_history)
plt.xlabel("Epoch")
plt.ylabel("Training MSE, standardized scale")
plt.title("Batch Gradient Descent Loss")

plt.subplot(1, 2, 2)
plt.scatter(X_test, y_test, s=18, alpha=0.6, label="Actual")

order = np.argsort(X_test[:, 0])
plt.plot(
    X_test[order, 0],
    y_pred_test[order, 0],
    color="red",
    linewidth=2,
    label="Predicted"
)

plt.xlabel("Horsepower")
plt.ylabel("MPG")
plt.title("Single-Neuron Linear Regression")
plt.legend()

plt.tight_layout()
plt.savefig("module3_auto_mpg_regression.png", dpi=150)
plt.show()
```

Saved output: two charts. Left, "Batch Gradient Descent Loss": training MSE drops from
about 1.02 to about 0.39 within roughly 25 epochs, then stays flat to epoch 200. Right,
"Single-Neuron Linear Regression": the 79 test cars as dots, horsepower (about 45 to 225)
against MPG (about 10 to 44), with a red falling line from about 33 mpg at 46 hp to about
4 mpg at 225 hp. The dots curve (they level off around 12 to 15 mpg at high horsepower),
so the straight line under-predicts there.

## Cell 9 (markdown)

**Interpretation**

- The loss curve should decrease as batch gradient descent updates $w$ and $b$.
- The red line shows the learned linear relationship between horsepower and MPG.
- This is a **single-neuron regression model**: there are no hidden layers and no
  nonlinear activation.
- The update uses the gradient descent rule, not the perceptron update rule.
