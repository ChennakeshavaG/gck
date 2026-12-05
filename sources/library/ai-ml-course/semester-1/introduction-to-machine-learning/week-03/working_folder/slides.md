# Slides 1 to 32: Machine Learning, M3: Linear Models for Regression

Typed out from `slides.pdf` ("CS3 & CS4 Regression", 95 pages, one slide per page), pages 1
to 32. Each page was looked at as a picture 1600 px wide (`slides/slide-NN.png`, kept only for the slides listed under "Pictures worth keeping").

Notes on this copy:

- Every slide carries the footer "BITS Pilani, Pilani Campus" and a header graphic with
  the words "innovate, achieve, lead". They are not repeated below. Slide 21 has the
  footer "BITS Pilani, Deemed to be University under Section 3 of UGC Act, 1956" instead.
- Most slides carry handwritten ink, added by the lecturer while teaching: dark blue on
  some slides, red on others, often both on one slide (5, 21, 22, 24). Where it can be read it is noted under
  `Ink:`; where it cannot, that is said. The ink is in the page pictures too.
- Most of the content of this deck sits in pictures (formulas, tables, charts pasted in as
  images), so the embedded text of most pages is only the title. Everything below was
  read from the page pictures.
- Slide 2 names three lecturers from whose slides the deck was drawn. Their names are left
  out here; published authors and courses cited are kept.
- Slide 6 prints a page number (6) in the footer. It is left out.
- The deck writes theta both as θ and as ɵ (a barred o). Both are written as `\theta` here.
- Subscripts are written in TeX inside formulas, and as x1, x2 in running text.

## Slide 1: Machine Learning, M3 : Linear Models for Regression

BITS Pilani
Pilani Campus

Machine Learning
AIML CZG565
M3 : Linear Models for Regression

Course Faculty of MTech Cluster
BITS - CSIS - WILP

Picture: title slide. A photograph of a clock tower against a blue sky, with the BITS Pilani crest. Not worth keeping.

## Slide 2: Machine Learning (Disclaimer and Acknowledgement)

Disclaimer and Acknowledgement

- The content for these slides has been obtained from books and various other source on the Internet
- We here by acknowledge all the contributors for their material and inputs.
- We have provided source information wherever necessary
- Students are requested to refer to the textbook w.r.t detailed content of the presentation deck shared over canvas (in red)
- We have reduced the slides from canvas and modified the content flow to suit the requirements of the course and for ease of class presentation (in red)

Source: "Probabilistic Machine Learning, An Introduction", Kevin P. Murphy, slides of three BITS Pilani faculty (names left out), CS109 and CS229 Stanford lecture notes and many others who made their course materials freely available online.

Picture: a small red warning triangle with the word "Disclaimer". Not worth keeping.

## Slide 3: Course Plan

| Module | Topic |
| --- | --- |
| M1 | Introduction |
| M2 | Machine learning Workflow |
| M3 | Linear Models for Regression |
| M4 | Linear Models for Classification |
| M5 | Decision Tree |
| M6 | Instance Based Learning |
| M7 | Support Vector Machine |
| M8 | Bayesian Learning |
| M9 | Ensemble Learning |
| M10 | Unsupervised Learning |
| M11 | Machine Learning Model Evaluation/Comparison |

The M3 row is outlined with a red box (the module of this deck).

Ink: a red tick to the left of M3.

Picture: none

## Slide 4: Agenda

- Linear Model for Regression
- Direct solution vs Iterative Method
- Gradient Descent
- Linear Basis Function
- Notion of Bias vs Variance

Ink: short red strokes under "Method", "Descent" and "Function". No words.

Picture: none

## Slide 5: Linear Regression

Section divider. Only the title "Linear Regression" (dark red).

Ink: the slide is covered in handwriting, in dark blue on the left and red on the right.

- Blue, top left: $h_\theta(x) = \theta_0 + \theta_1 x$, with $\theta_0$ and $\theta_1$ underlined.
- Blue, below it: an arrow and a curly bracket joining four words, one under another: "Cost function", "objective", "error", "loss" (names for the same thing), each followed by a small mark.
- Blue, bottom left: "θ0, θ1 => Regression coefficient, parameters, θ's, Beta's, model parameters" (the five names written one under another).
- Red, top right: "* y = mx + c", with "Dependent" written over y and "Independent" over x (an arrow from the word to x); y = mx is underlined, and c is underlined.
- Red, right: "c = Intercept, value of y when x = 0" and "m = dy/dx => slope".
- Red, a sketch: axes, the vertical one labelled "y" and "Price" (in blue), the horizontal one "x" and "(mileage)". Several straight lines cross at one point; two are labelled "h_θ(x)" (blue) and "y = mx + c" (red). A small step drawn on one line is marked "change y" and "change x", and "dy/dx" is written below the x axis label.
- Red, bottom right: a small empty table with columns headed "mileage" (x) and "Price" (y). Beside it "c" and "m" with a curly bracket (the two numbers to find). Under it "? y = mx + c", with an arrow from "h_θ(x)" up to y, and then "h_θ(x) = θ0 + θ1 x", with "Intercept" written under θ0 and "Slope" under θ1.

Picture: the handwriting ties y = mx + c to $h_\theta(x) = \theta_0 + \theta_1 x$ (intercept and slope, the sketch of lines through a point, the mileage and price table) and lists the other names for the cost function and for the parameters. Worth keeping.

## Slide 6: Inductive Learning Hypothesis : Interpretation

- Target Concept
- Discrete : $f(x) \in \{\text{Yes}, \text{No}, \text{Maybe}\}$ (Classification)
- Continuous : $f(x) \in [20 - 100]$ (Regression)
- Probability Estimation : $f(x) \in [0 - 1]$

The Continuous row, with "Regression" beside it, is outlined with a red box.

| Sky | AirTemp | Altitude | Wind | Water | Forecast | Humidity |
| --- | --- | --- | --- | --- | --- | --- |
| Sunny | Warm | Normal | Strong | Warm | Same | 60 |
| Sunny | Warm | High | Strong | Warm | Same | 75 |
| Rainy | Cold | High | Strong | Warm | Change | 70 |
| Sunny | Warm | High | Strong | Cool | Change | 45 |

Ink (blue): ticks after the Discrete and Continuous sets and after "Regression"; "Classification" and "Probability Estimation" underlined. Under the Probability Estimation row is written "C1 => 0.3", "C2 => 0.5" (boxed) and "=> 0.2" (the class name is hidden by the table edge; C3 from the pattern). A tick over each column heading, and "y" written over Humidity (the target). Short marks under 60, 75 and 70.

Picture: the table, with a number (humidity) as the target; the ink shows probability estimation as a probability per class, with the highest (C2, 0.5) picked. Worth keeping.

## Slide 7: Formal Representation: Interpretation

Supervised Learning: Regression

GOAL : Previously unseen records should be assigned a value as accurately as possible.

- Given $(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)$
- Learn a function $f(x)$ to predict $y$ given $x$
  - $y$ is real-valued

Picture: a scatter chart. Vertical axis "September Arctic Sea Ice Extent (1,000,000 sq km)", 0 to 9; horizontal axis "Year Number", 1970 to 2020. Blue diamond points run from about 1979 to 2012, near 7 to 8 at first and falling to between 3.6 and 5 after 2005. Two fitted lines: a red straight line falling from about 8 (1975) to about 4.9 (2017), and a green curve that stays near 7.5 until about 1995 and then bends down to about 3.8 (2017). The curve follows the late drop that the straight line misses. Worth keeping.

Ink (blue): an arrow up the vertical axis and an arrow along the horizontal axis. A dot at the end of the red line (about 5) and a dot at the end of the green curve (about 3.5), with an arrow from the green end to the word "correct". Top right: "θ's x".

## Slide 8: Machine Learning Process : Interpretation

A flow diagram: "Training Set" -> "Learning Algorithm" -> "h". Beside h: "Size of house" -> h -> "Estimated price".

$y = h(x \mid \theta)$ (circled in red on the slide)

Hypothesis: $h_\theta(x) = \theta_0 + \theta_1 x$

- $\theta_i$'s : Parameters
- $h(\cdot)$ : Model

How to choose $\theta_i$'s ? (in blue)

| Size in feet² (x) | Price ($) in 1000's (y) |
| --- | --- |
| 2104 | 460 |
| 1416 | 232 |
| 1534 | 315 |
| 852 | 178 |
| ... | ... |

Picture: a scatter chart. Vertical axis "Price (in 1000s of dollars)", 0 to 500; horizontal axis "Size (feet²)", 0 to 3000. About 45 red crosses between sizes 800 and 2700 and prices 170 and 480. Two straight lines through them: a steeper black line and a flatter blue line, two choices of the θ's. Worth keeping.

Ink (blue):

- Top right: "-> Cost function". Arrows from the two lines in the chart, each labelled "θ's" (each line comes from its own θ's). A dashed line drawn from the lines back down to the origin.
- "x" over the Size column and "y" over the Price column, with underlines; underlines under $h_\theta(x)$, $\theta_0$, $\theta_1$ and "Parameters".
- From the hypothesis, an arrow to "Best fit line", and under it "whole", underlined.
- A curly bracket down the left of the table rows, "900" written under the Size column, and a small box under the Price column (a new house of size 900, price unknown).

## Slide 9: Types of Regression Models

Simple Linear regression model

(Education) $x$ -> $y$ (Income)

Multiple Linear regression model

$$h(x) = \sum_{i=0}^{n} \theta_i x_i = \theta^T x,$$

(Education) $x_1$, (Soft Skills) $x_2$, (Experience) $x_3$, (Age) $x_4$, each with an arrow to $y$ (Income).

- Hypothesis:

$$y = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \ldots + \theta_d x_d = \sum_{j=0}^{d} \theta_j x_j$$

Assume $x_0 = 1$ (an arrow points from this note to $\theta_0$).

A tree diagram (pink boxes): "Regression Models" splits into "Simple" (1 feature) and "Multiple" (2+ features); each splits into "Linear" and "Non-Linear".

Ink (blue): a tick before "Simple Linear regression model" and "y = mx + c" written beside it, underlined twice. Underlines under every feature name, x, and both y's. Ticks over $\theta_1 x_1$ and $\theta_2 x_2$; "x0 = 1" written again under $\theta_0$ (a small x0 also added beside $\theta_0$). An arrow to $\theta_j$ in the sum labelled "Estimates"; under the sum "weighted sum of independent features". "Simple" ticked; "Linear" and "Non-Linear" under Simple underlined. (The word "Estimates" covers the "1 feature" label of the tree.)

Picture: the diagram of four features pointing to income, and the tree of regression model types. Worth keeping.

## Slide 10: Learning the Model Parameters

Section divider, with two lines under the title:

- Closed Form Solution Approach
- Gradient Descent Approach

How to choose $\theta_i$'s ? (in blue, bottom left)

Ink (blue): an arrow before each approach; a wavy underline under "$\theta_i$'s".

Picture: none

## Slide 11: Notion of Cost Function

| Meal # | Tip amount ($) |
| --- | --- |
| 1 | 5.00 |
| 2 | 17.00 |
| 3 | 11.00 |
| 4 | 8.00 |
| 5 | 14.00 |
| 6 | 5.00 |

mean = $10

$y = \theta_0$

Picture: a chart titled "Tip amount ($)". Vertical axis "Tip($)", 0 to 18; horizontal axis "Meal#", 0 to 7. The six tips as points, and a red dashed horizontal line at 10, labelled "Best Fit" line. A red question mark in the corner. With only the tips and no input, the best guess is a flat line: the mean. Worth keeping.

Ink (red): "Cost Function" in the title underlined. "10" written above the tip column, and "-5" beside 5.00, "+7" beside 17.00 (each tip minus the mean). An arrow up the vertical axis and one along the horizontal axis. A vertical line from the point at meal 1 up to the dashed line, labelled "Variance". "-> mean" pointing at the dashed line. Under the mean box: "-> mean's best fit line". $y = \theta_0$ underlined. Bottom right: "SSR" over a line with "Variance" under it (a fraction, SSR over variance).

## Slide 12: Notion of Cost Function

The tip table and "mean = $10" again, as on slide 11.

| Meal# | Residual | Residual² |
| --- | --- | --- |
| 1 | -5 | 25 |
| 2 | +7 | 49 |
| 3 | +1 | 1 |
| 4 | -2 | 4 |
| 5 | +4 | 16 |
| 6 | -5 | 25 |

Sum of Squared Errors (SSE) = 120

RESIDULAS (error): Distance from best fit line and the actual values ("RESIDULAS" as printed)

Picture: the tip chart with the dashed line at 10 drawn as an arrow, and a dashed vertical line from each point to it, labelled with the residual: -5, +7, +1, -2, +4, -5. The space above the line is marked "+12" and below it "-12": the residuals sum to zero. Worth keeping.

Ink (red): beside the tips: -5, 7, 1, -2, 4, -5 (the residuals). The point at meal 3 circled, and "Difference" written under the -5 residual line. "RESIDULAS (error)" underlined; "SSE" and "120" underlined. Under the boxes:

- "Residual => actual - Predicted"
- "-> Sum of Residual"
- "Squared Sum Errors (SSE)"

## Slide 13: Notion of Cost Function

The tip table and "mean = $10" again, on the left.

$y = \theta_0 + \theta_1 x$

A second table adds the total bill as the input $x$, and the tip predicted from it by the line $\hat{y}_i = 0.1462x - 0.8188$:

| Meal | Total bill ($), x | Tip amount ($), y | $\hat{y}_i = 0.1462x - 0.8188$ | $\hat{y}_i$ (predicted tip amount) |
| --- | --- | --- | --- | --- |
| 1 | 34 | 5 | $0.1462(34) - 0.8188$ | 4.1505 |
| 2 | 108 | 17 | $0.1462(108) - 0.8188$ | 14.9693 |
| 3 | 64 | 11 | $0.1462(64) - 0.8188$ | 8.5365 |
| 4 | 88 | 8 | $0.1462(88) - 0.8188$ | 12.0453 |
| 5 | 99 | 14 | $0.1462(99) - 0.8188$ | 13.6535 |
| 6 | 51 | 5 | $0.1462(51) - 0.8188$ | 6.6359 |
| | $\bar{x} = 74$ | $\bar{y} = 10$ | | |

Curved arrows in the table run from x into the formula and on to the prediction, and a long arrow along the bottom is labelled "Observed vs. Predicted" (from the y column to the predicted column).

$$J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} \left( \hat{y}^{(i)} - y^{(i)} \right)^2$$

$$J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2$$

(The printed numbers are as on the slide: $0.1462 \times 34 - 0.8188$ works out to 4.152, not 4.1505; the other rows are off by similar small amounts, from rounding of the two coefficients.)

Ink (red): top right, "y = θ0 + θ1 x", "θ0 = -0.8188", "θ1 = 0.1462". "Predicted" written under the formula heading. "Total bill" and "Tip amount" underlined; marks by 17 and 11 and under 4.1505 and 14.9693. In the first J formula, an arrow labelled "predicted" to $\hat{y}$ and one labelled "actual" to $y$, then "=> cost function"; the 2 in 2n circled, and the sum underlined.

Picture: the worked table, observed tip against the tip a line predicts from the bill. Worth keeping.

## Slide 14: Linear Regression : Least Squares

- Cost Function

$$J(\boldsymbol{\theta}) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_{\boldsymbol{\theta}}\left( \boldsymbol{x}^{(i)} \right) - y^{(i)} \right)^2$$

- Fit by solving $\min_{\boldsymbol{\theta}} J(\boldsymbol{\theta})$

A boxed summary on the right:

| | |
| --- | --- |
| Hypothesis | $h_\theta(x) = \theta_0 + \theta_1 x$ |
| Parameters | $\theta_0$ and $\theta_1$ |
| Cost Function | $J(\theta_0, \theta_1) = \frac{1}{2m} \sum_{i=1}^{m} \left( h_\theta(x^{i}) - y^{(i)} \right)^2$ |
| Goal | $\underset{\theta_0, \theta_1}{\text{minimize}} \; J(\theta_0, \theta_1)$ |

(The box counts examples with m where the rest of the slide uses n; it comes from another source.)

Pictures: on the left, a straight line through four points, with a thick red vertical bar from each point to the line (the residuals). On the right, a 3D plot with axes $X_1$, $X_2$ and $Y$: a flat plane fitted through red points, each joined to the plane by a vertical line. The same idea in two inputs: the plane is the fit, and the vertical lines are the errors. Worth keeping.

Ink (red): a tick by "Hypothesis", an arrow at "Cost Function", and a curved arrow from "Parameters" down to "Goal". $J(\boldsymbol{\theta})$, $\min_\theta$ and "minimize" underlined.

## Slide 15: Intuition Behind Cost Function

$$J(\boldsymbol{\theta}) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_{\boldsymbol{\theta}}\left( \boldsymbol{x}^{(i)} \right) - y^{(i)} \right)^2$$

For insight on J(), let's assume $x \in \mathbb{R}$ so $\boldsymbol{\theta} = [\theta_0, \theta_1]$

Source Credit : Based on example by Andrew Ng

The rest of the slide is empty (slides 16 to 18 fill it in). No ink.

Picture: none

## Slide 16: Intuition Behind Cost Function

The formula and the line "For insight on J(), let's assume $x \in \mathbb{R}$ so $\boldsymbol{\theta} = [\theta_0, \theta_1]$" as on slide 15.

Two plots side by side:

- Left: $h_\theta(x)$ (for fixed $\theta_1$, this is a function of x). Axes x and y, 0 to 3. A black line through the origin with slope 1, labelled $\theta_1 = 1$, passes exactly through three data points at (1, 1), (2, 2) and (3, 3).
- Right: $J(\theta_1)$ (function of the parameter $\theta_1$). Horizontal axis $\theta_1$ from -0.5 to 2.5, vertical axis $J(\theta_1)$ from 0 to 3. One blue point at $\theta_1 = 1$, $J = 0$.

Source Credit : Based on example by Andrew Ng

Ink (red, with some blue):

- Top: "y = θ0 + θ1 x", with "actual" and "0" under θ0 and "1" under θ1 (θ0 = 0, θ1 = 1). "ŷ" written over $h_\theta$ and "-y" over $y^{(i)}$.
- A small table: x = 1, 2, 3; y = 1, 2, 3; ŷ = 1, 2, 3, headed "θ1 = 1".
- The working: $J(\theta) = \frac{1}{6}\left[ (1-1)^2 + (2-2)^2 + (3-3)^2 \right] = 0$, the 0 underlined in blue.
- Blue, bottom right: "θ1 = 1" and "θ1 = 0.5" (the next value to try).
- Underlines under $J(\theta)$, $[\theta_0, \theta_1]$, "fixed θ1", $h_\theta(x)$, $\theta_1 = 1$ and $J(\theta_1)$; arrows up the J axis and along the θ1 axis.

Picture: the pair of plots (a line on the data, and the cost of that line as one point on the J curve), with the worked J = 0. Worth keeping.

## Slide 17: Intuition Behind Cost Function

The formula and the "For insight" line as on slide 15.

- Left: $h_\theta(x)$, for fixed $\theta_1$. The same three data points (red crosses at (1, 1), (2, 2), (3, 3)), and a black line through the origin with slope 0.5, labelled $\theta_1 = 0.5$, below them.
- Right: $J(\theta_1)$. Points at $\theta_1 = 1$ ($J = 0$) and at $\theta_1 = 0.5$ (J a little above 0.5).

$$J([0, 0.5]) = \frac{1}{2 \times 3} \left[ (0.5 - 1)^2 + (1 - 2)^2 + (1.5 - 3)^2 \right] \approx 0.58$$

Based on example by Andrew Ng. (A small page number 7 is printed bottom right.)

Ink (red): "θ0 = 0, θ1 = 0.5". A table x = 1, 2, 3; y = 1, 2, 3; ŷ beside it worked out as "0.5 × 1 = 0.5", "0.5 × 2 = 1", "0.5 × 3 = 1.5". Then $J(\theta) = \frac{1}{6}\left[ (0.5-1)^2 + (1-2)^2 + (1.5-3)^2 \right]$. A red dot on the J point at 0.5. Underlines under $h_\theta(x)$, $\theta_1 = 0.5$, the first bracket and the answer 0.58. A small oval drawn near the page number (no words).

Picture: the line below the points and its cost as a second point on the J curve. Worth keeping.

## Slide 18: Intuition Behind Cost Function

The formula and the "For insight" line as on slide 15.

- Left: $h_\theta(x)$, for fixed $\theta_1$. The three data points, and a flat black line along the x axis, labelled $\theta_1 = 0$.
- Right: $J(\theta_1)$. A blue U-shaped curve through the points at $\theta_1 = 0$ (labelled $J([0, 0]) \approx 2.333$), 0.5 and 1 (the bottom, J = 0), rising again past 1. Labelled "J() is convex".

(Check: $\frac{1}{6}(1 + 4 + 9) = 2.333$.)

Source Credit : Based on example by Andrew Ng

Ink (red): a dashed line drawn through the three crosses from the origin (the best line, slope 1). Marks and arrows on both arms of the J curve, two red dots added on the right arm, and an arrow from the curve to "convex", underlined. The bottom point at $\theta_1 = 1$ circled, and "θ1 = 1" written below, underlined.

Picture: the full U-shaped cost curve over $\theta_1$, with its lowest point at the best slope. Worth keeping.

## Slide 19: Notion of Maxima and Minima of a function

In General

- For maxima and minima $m = dy/dx = \tan 0^\circ = 0$
- $dy/dx = 0$ means tangent is parrallel to X-axis. ("parrallel" as printed)

Picture: a red wave-shaped curve with two peaks and one trough. Each peak has a flat tangent line and the label "Point of maxima"; the trough has a flat (yellow) tangent line, a large dot and the label "Point of minima". At every maximum or minimum the slope is zero. Worth keeping.

Ink (red, with blue underlines):

- "dy/dx" underlined, near the first peak. "Negative" written on the falling stretch after the first peak, with an arrow; "Positive" on the rising stretch before the second peak, with arrows. A few dots along the falling stretch.
- Top right: "global minima", underlined.
- A sketch of the slope values: axes, and a curve through the origin rising steeply on the right, labelled up the vertical axis 0.57 (tan 30°), 1 (tan 45°), 1.73 (tan 60°), and a mark that looks like infinity at the top; down the other side -0.57, -1, -1.73, and minus infinity at the bottom. (The slope tan of the angle grows without end as the tangent turns towards vertical.)
- Bottom, a small table headed "reaching minima" with a curly bracket:

| Slope | Curve | θ |
| --- | --- | --- |
| Positive | upwards | decrease |
| Negative | downwards | increase |

  (Where the slope is positive, decrease θ; where it is negative, increase θ: either way you move towards the minimum.)

## Slide 20: Notion of Maxima and Minima of a function

In Machine Learning

Three candidate lines:

- CarPrice = 1 + 0.05Mileage
- CarPrice = 1 + 0.25Mileage
- CarPrice = 1 + 0.75Mileage

| Mileage (in kmpl) | Car Price (in cr) |
| --- | --- |
| 9.8 | 10.48 |
| 9.12 | 1.75 |
| 9.5 | 6.95 |
| 10 | 2.51 |

An orange box: "There may be many maximas and minimas in an interval. But there will only one maximum and one minimum." (as printed; the last words in blue)

Picture: a wavy curve of the error against the weight. Horizontal axis "Weight of Mileage"; vertical axis "Sum of absolute Error / Training Error". Several peaks labelled "Point of maxima" and troughs labelled "Point of minima"; the highest peak is labelled "Point of maximum" and the lowest trough, at the far right, "Point of minimum" (in blue). Arrows from the three equations land on the curve as stars: weight 0.05 at error 15.3, weight 0.25 at 12.4 (in a trough), weight 0.75 at 15.7. Each choice of weight gives one training error; the best weight sits at the lowest point. Worth keeping.

Ink (blue): "θ1" written over 0.05, 0.25 and 0.75 (an arrow to the last). "x" over Mileage and "y" over Car Price. "θ1" written by the "Weight of Mileage" axis; the "Point of minimum" circled and underlined. A blue cross over the 15.7 star.

## Slide 21: Convex Function : Multivariate View

Real-valued function defined on an n-dimensional interval is called **convex** if the line segment between any two points on the graph of the function lies above or on the graph

(The underlined words are links on the slide: "Real-valued function", "n-dimensional interval", "line segment", "graph of the function".)

In symbols (not on the slide, but what the left picture marks): for any $x_1, x_2$ and $0 \le t \le 1$,

$$f(t x_1 + (1 - t) x_2) \le t f(x_1) + (1 - t) f(x_2)$$

Pictures:

- Left: a U-shaped curve $f(x)$ and a straight chord (purple) between two points on it, above $x_1$ and $x_2$. A third point $t x_1 + (1 - t) x_2$ is marked on the x axis between them, with dotted lines up to the curve and to the chord; the chord is higher. (The labels on the vertical axis are cut off.)
- Right: a contour plot of the cost over two parameters: horizontal axis $\theta_0$ from -1000 to 2000, vertical axis $\theta_1$ from -0.5 to 0.5. Tilted elliptical rings close in on a centre near $\theta_0 \approx 250$, $\theta_1 \approx 0.12$. Red dashed lines mark one point, near $\theta_0 \approx 800$, $\theta_1 \approx -0.15$.
- Top right, small: a 3D bowl-shaped surface over x and y from -1 to 1.

The three pictures show the same thing: a convex cost has one lowest point, seen as a U, as rings, and as a bowl. Worth keeping.

Ink: blue "θ1" by the left curve, which is traced over in blue, with a tick. Blue "θ0, θ1" above the contour plot, and a tick. A blue star on the dashed point and a chain of red crosses from it towards the centre of the rings (steps downhill). A red star near $\theta_0 = 1500$, $\theta_1 = -0.5$. Red dashes by the $\theta_1$ and $\theta_0$ axis labels. Two blue lines across the bottom of the small bowl.

## Slide 22: Learning Model Parameters, Closed Form Solution

Section divider. Only the title "Learning Model Parameters / Closed Form Solution" (dark red).

Ink (red and light blue): the slide is covered in handwriting.

- Top: a red sketch of scattered crosses with a blue line through them, an arrow to "estimate the parameters", and "J(θ) is (min)".
- Red: "h_θ(x) = Σ θx" (with blue underlines). "Closed Form" in the title underlined in blue.
- Left: "y = θ0 + θ1 x". Under it, in red, θ written as a column [θ0, θ1], and a matrix with columns headed x0 and x: rows (1, 5), (1, 8), (1, ...), (1, 5). Under them "2×1" and "n×2". Then, in blue: "θ [2×1]", "x [n×2]", "y", and "xθ => [n×1]" (the sizes of the matrices).
- Middle: x is "No. of hours studied", a column for rows 1, 2, 3, ..., n: 5, 8, 20, ..., 5.
- Right: y is "CGPA", a column: 5, 7.5, 8, ..., 2.5, marked "n×1".

Picture: the handwriting sets up the closed form example (hours studied against CGPA) and works out the sizes of θ, X and Xθ. Worth keeping.

## Slide 23: Vectorization

- Benefits of vectorization
  - More compact equations
  - Faster code (using optimized matrix libraries)
- Consider our model:

$$h(\boldsymbol{x}) = \sum_{j=0}^{d} \theta_j x_j$$

- Let

$$\boldsymbol{\theta} = \begin{bmatrix} \theta_0 \\ \theta_1 \\ \vdots \\ \theta_d \end{bmatrix} \qquad \boldsymbol{x}^\intercal = \begin{bmatrix} 1 & x_1 & \ldots & x_d \end{bmatrix}$$

- Can write the model in vectorized form as $h(\boldsymbol{x}) = \boldsymbol{\theta}^\intercal \boldsymbol{x}$

$$\theta = \begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} \qquad x^T = \begin{bmatrix} 1 & No.of.Years\ Experience \end{bmatrix}$$

| X: No.of.Years of Experience (in Years) | Y: Salary Of the Employee (in Lakhs) |
| --- | --- |
| 1 | 2 |
| 2 | 3 |
| 3 | 4 |
| 4 | 5 |
| 5 | 6 |

Ink (blue): underlines under X in the table, under the sum, and under $\boldsymbol{\theta}^\intercal \boldsymbol{x}$.

Picture: none

## Slide 24: Vectorization

- Consider our model for n instances:

$$h\left( \boldsymbol{x}^{(i)} \right) = \sum_{j=0}^{d} \theta_j x_j^{(i)}$$

- Let

$$\boldsymbol{\theta} = \begin{bmatrix} \theta_0 \\ \theta_1 \\ \vdots \\ \theta_d \end{bmatrix} \in \mathbb{R}^{(d+1) \times 1} \qquad \boldsymbol{X} = \begin{bmatrix} 1 & x_1^{(1)} & \ldots & x_d^{(1)} \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x_1^{(i)} & \ldots & x_d^{(i)} \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x_1^{(n)} & \ldots & x_d^{(n)} \end{bmatrix} \in \mathbb{R}^{n \times (d+1)}$$

Let (in a blue box):

$$\boldsymbol{y} = \begin{bmatrix} y^{(1)} \\ y^{(2)} \\ \vdots \\ y^{(n)} \end{bmatrix}$$

- Can write the model in vectorized form as $h_{\boldsymbol{\theta}}(\boldsymbol{x}) = \boldsymbol{X}\boldsymbol{\theta}$

For the salary table (the same table as slide 23):

$$\theta = \begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} \qquad X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \\ 1 & 5 \end{bmatrix} \qquad y = \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \\ 6 \end{bmatrix}$$

Ink (blue and red):

- Blue: "θ0 => intercept". Red: an arrow from $x_j^{(i)}$ to "each observation"; the sum underlined.
- Blue: "x0, x1, ---, xd" written over the columns of X; "θd" and both $\mathbb{R}$ sizes underlined; $h_\theta(x)$ and $X\theta$ underlined.
- Blue, right: a small example with columns x0, x1 = (1, 5), (1, 3), (1, 2) and y = (6, 8, 9).
- Red, below it: the same matrix (1, 5), (1, 3), (1, 2) next to the column (θ0, θ1), and the rows multiplied out: "=> θ0 + 5θ1 = 6", "θ0 + 3θ1 = 8".
- Blue, bottom left: "Xθ: [n×d][d×1] => [n×1]", with "Y" over the result.

Picture: the handwritten example shows how one row of X times θ gives one equation, and the size rule for Xθ. Worth keeping.

## Slide 25: Vectorization

- For the linear regression cost function:

$$\begin{aligned} J(\boldsymbol{\theta}) &= \frac{1}{2n} \sum_{i=1}^{n} \left( h_{\boldsymbol{\theta}}\left( \boldsymbol{x}^{(i)} \right) - y^{(i)} \right)^2 \\ &= \frac{1}{2n} \sum_{i=1}^{n} \left( \boldsymbol{\theta}^\intercal \boldsymbol{x}^{(i)} - y^{(i)} \right)^2 \\ &= \frac{1}{2n} (\boldsymbol{X}\boldsymbol{\theta} - \boldsymbol{y})^\intercal (\boldsymbol{X}\boldsymbol{\theta} - \boldsymbol{y}) \end{aligned}$$

Blue labels with arrows on the last line: $(\boldsymbol{X}\boldsymbol{\theta} - \boldsymbol{y})^\intercal \in \mathbb{R}^{1 \times n}$; $(\boldsymbol{X}\boldsymbol{\theta} - \boldsymbol{y}) \in \mathbb{R}^{n \times 1}$; $\boldsymbol{X} \in \mathbb{R}^{n \times (d+1)}$; $\boldsymbol{\theta} \in \mathbb{R}^{(d+1) \times 1}$.

Let (in a blue box): $\boldsymbol{y} = \begin{bmatrix} y^{(1)} & y^{(2)} & \cdots & y^{(n)} \end{bmatrix}^\intercal$

$$\theta^T = \begin{bmatrix} \theta_0 & \theta_1 \end{bmatrix} \qquad X = \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix} \qquad y = \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \\ 6 \end{bmatrix}$$

(X is printed here as two rows of five, the transpose of the X on slide 24.)

The salary table again, top right.

Ink (red): "ŷ" over $h_\theta(x^{(i)})$ with an arrow to "xθ"; the bracket labelled "residual"; "1, 2, ..., n" written down beside the table rows. An arrow to the matrix line, which is underlined. "=> $\frac{dJ(\theta)}{d\theta} = 0$". Ticks over X and y, and $\theta^T$ underlined.

Picture: none (the formulas and size labels are typed above).

## Slide 26: Vectorization

- Instead of using GD, solve for optimal $\boldsymbol{\theta}$ analytically
  - Notice that the solution is when $\frac{\partial}{\partial \boldsymbol{\theta}} J(\boldsymbol{\theta}) = 0$
- Derivation:

$$\begin{aligned} \mathcal{J}(\boldsymbol{\theta}) &= \frac{1}{2n} (\boldsymbol{X}\boldsymbol{\theta} - \boldsymbol{y})^\intercal (\boldsymbol{X}\boldsymbol{\theta} - \boldsymbol{y}) \\ &\propto \boldsymbol{\theta}^\intercal \boldsymbol{X}^\intercal \boldsymbol{X} \boldsymbol{\theta} - \boldsymbol{y}^\intercal \boldsymbol{X} \boldsymbol{\theta} - \boldsymbol{\theta}^\intercal \boldsymbol{X}^\intercal \boldsymbol{y} + \boldsymbol{y}^\intercal \boldsymbol{y} \\ &\propto \boldsymbol{\theta}^\intercal \boldsymbol{X}^\intercal \boldsymbol{X} \boldsymbol{\theta} - 2 \boldsymbol{\theta}^\intercal \boldsymbol{X}^\intercal \boldsymbol{y} + \boldsymbol{y}^\intercal \boldsymbol{y} \end{aligned}$$

The two middle terms $\boldsymbol{y}^\intercal \boldsymbol{X} \boldsymbol{\theta}$ and $\boldsymbol{\theta}^\intercal \boldsymbol{X}^\intercal \boldsymbol{y}$ are boxed in blue, with arrows to the note "1 x 1" (each is a single number, so they are equal and combine into $2\boldsymbol{\theta}^\intercal \boldsymbol{X}^\intercal \boldsymbol{y}$).

Take derivative and set equal to 0, then solve for $\boldsymbol{\theta}$:

$$\frac{\partial}{\partial \boldsymbol{\theta}} \left( \boldsymbol{\theta}^\intercal \boldsymbol{X}^\intercal \boldsymbol{X} \boldsymbol{\theta} - 2 \boldsymbol{\theta}^\intercal \boldsymbol{X}^\intercal \boldsymbol{y} + \boldsymbol{y}^\intercal \boldsymbol{y} \right) = 0$$

$$(\boldsymbol{X}^\intercal \boldsymbol{X}) \boldsymbol{\theta} - \boldsymbol{X}^\intercal \boldsymbol{y} = 0$$

$$(\boldsymbol{X}^\intercal \boldsymbol{X}) \boldsymbol{\theta} = \boldsymbol{X}^\intercal \boldsymbol{y}$$

Closed Form Solution (in a blue box): $\boldsymbol{\theta} = (\boldsymbol{X}^\intercal \boldsymbol{X})^{-1} \boldsymbol{X}^\intercal \boldsymbol{y}$

Picture: a small 3D bowl surface beside the first bullet (the cost is lowest where the slope is zero). Not worth keeping on its own; slide 31 shows a larger bowl.

Ink (red): the $\boldsymbol{y}^\intercal \boldsymbol{y}$ in the derivative crossed out (it has no θ, so its derivative is 0). Underlines under the derivative line, the 0, and the closed form box. An arrow from the box to "(xᵀx)⁻¹ * xᵀy" (underlined), with "x" and "y" written above it, and from there an arrow to "=> θ = [θ0, θ1, ..., θd]" as a column. Top right: a large empty bracket with "1" and "500" down its left side and "1 --- 20" across its top (a data matrix of 500 rows and 20 columns).

## Slide 27: Vectorization

- Can obtain $\boldsymbol{\theta}$ by simply plugging $\boldsymbol{X}$ and $\boldsymbol{y}$ into

$$\boldsymbol{\theta} = (\boldsymbol{X}^\intercal \boldsymbol{X})^{-1} \boldsymbol{X}^\intercal \boldsymbol{y}$$

$$\boldsymbol{X} = \begin{bmatrix} 1 & x_1^{(1)} & \ldots & x_d^{(1)} \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x_1^{(i)} & \ldots & x_d^{(i)} \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x_1^{(n)} & \ldots & x_d^{(n)} \end{bmatrix} \qquad \boldsymbol{y} = \begin{bmatrix} y^{(1)} \\ y^{(2)} \\ \vdots \\ y^{(n)} \end{bmatrix}$$

- If $\boldsymbol{X}^\intercal \boldsymbol{X}$ is not invertible (i.e., singular), may need to:
  - Use pseudo-inverse instead of the inverse
    - In python, `numpy.linalg.pinv(a)`
  - Remove redundant (not linearly independent) features
  - Remove extra features to ensure that $d \le n$

Ink (red):

- Top right: the matrix $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ "=> 1×4 - 2×2 = 0" (its determinant is zero, so it has no inverse; its second row is twice the first).
- "IID" written after the redundant-features bullet.
- Under the last bullet: "-> feature engineering" and "n >> d", underlined. Beside them a large empty bracket labelled "n×d".
- Underlines under $(\boldsymbol{X}^\intercal \boldsymbol{X})$, X, "inverse", "numpy", "extra features" and "d ≤ n", and a mark after the pseudo-inverse bullet.

Picture: the handwritten singular matrix example. Worth keeping.

## Slide 28: Fit the Linear Regression Model : Using Closed Form - Problem Type 1

The salary table again (X: years of experience 1 to 5; Y: salary in lakhs 2 to 6), top right. Bottom right, as on slide 25:

$$\theta^T = \begin{bmatrix} \theta_0 & \theta_1 \end{bmatrix} \qquad X = \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix} \qquad y = \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \\ 6 \end{bmatrix}$$

Can obtain $\boldsymbol{\theta}$ by simply plugging $\boldsymbol{X}$ and $\boldsymbol{y}$ into $\boldsymbol{\theta} = (\boldsymbol{X}^\intercal \boldsymbol{X})^{-1} \boldsymbol{X}^\intercal \boldsymbol{y}$

The worked steps, down the left side (in the slide's layout, $X^T$ is shown as the 2 by 5 matrix and $X$ as the 5 by 2 matrix):

$$\left( X^T \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix} * X \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \\ 1 & 5 \end{bmatrix} \right)^{-1} * X^T \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix} * y \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \\ 6 \end{bmatrix}$$

$$\left( \begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix} \right)^{-1} * X^T \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix} * y \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \\ 6 \end{bmatrix}$$

$$\left( \begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix} \right) * X^T \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix} * y \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \\ 6 \end{bmatrix}$$

$$\begin{bmatrix} 0.8 & 0.5 & 0.2 & -0.1 & -0.4 \\ -0.2 & -0.1 & 0 & 0.1 & -0.2 \end{bmatrix} * y \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \\ 6 \end{bmatrix}$$

$$\theta = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$

(The "-1" exponents are printed in red. The last entry of the second row is printed -0.2; it should be 0.2, since $-0.3 + 0.1 \times 5 = 0.2$. With 0.2 the second row times y gives 1, matching the answer $\theta_1 = 1$. The inverse checks out: the determinant of $\begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix}$ is 50, and $\frac{1}{50}\begin{bmatrix} 55 & -15 \\ -15 & 5 \end{bmatrix} = \begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix}$.)

The answer: salary = 1 + 1 × years of experience, which fits every row of the table exactly.

Ink (red): "$\frac{\partial}{\partial\theta} J(\theta) = 0$", underlined twice. "=> θ0 = 1, θ1 = 1" beside the answer, which is underlined. The formula in the box underlined; "No.of.Years", "Experience" and "Employee" in the table underlined. A small tick at the first $X^T$.

Picture: the worked matrix steps (typed above). Worth keeping as a worked example.

## Slide 29: Learning Model Parameters, Gradient Descent Approach

Section divider. Only the title "Learning Model Parameters / Gradient Descent Approach" (dark red).

Ink (red): a curly bracket to the left of the title joining "θ's", "β" and "ω" (three letters used for the parameters). "arameters" in "Parameters" and "ent" in "Gradient" underlined.

Picture: none

## Slide 30: Intuition Behind Cost Function

The same slide as 18 (the formula, the "For insight" line, the flat line $\theta_1 = 0$ under the three points, and the U-shaped $J(\theta_1)$ curve with $J([0, 0]) \approx 2.333$), except that the label now reads "J() is concave". (Slide 18 says "convex", which is right: the curve holds water.)

Source Credit : Based on example by Andrew Ng

Ink (red): "2n" and the squared bracket underlined. On the right:

- "J(θ)", underlined, and "θᵀx" with an arrow to $h_\theta(x)$ in the next line.
- $J(\theta) = \frac{1}{2n} \sum \left( h_\theta(x) - y \right)^2$
- $\frac{\partial}{\partial\theta} J(\theta) = \frac{1}{2n} \cdot 2 \sum \left( \theta^T x - y \right) \cdot x$, with the 2 and the 2 of 2n struck out (the end of the line runs off the slide). Below, "1/2" on its own.
- At the bottom, under the J curve: "J(θ) = 0", underlined.
- $J(\theta_1)$ on the axis underlined.

Picture: the plots repeat slide 18; the handwriting adds the derivative of J, which slide 18 does not have. Worth keeping for the ink.

## Slide 31: Intuition Behind Cost Function

Source Credit : Based on example by Andrew Ng

Picture: a 3D mesh surface of the cost $J(\theta_0, \theta_1)$ (vertical axis, 0 to 100) over $\theta_0$ (-20 to 10) and $\theta_1$ (-20 to 10). It is a smooth bowl, coloured blue at the bottom and yellow to red at the rim, with one lowest point. With two parameters the U curve of slide 18 becomes a bowl. Worth keeping.

Ink (red): marks by the J axis label, under $\theta_1$ and under $\theta_0$, and a small curved stroke near -20. No words.

## Slide 32: Basic Search Procedure

- Choose initial value for $\boldsymbol{\theta}$
- Until we reach a minimum:
  - Choose a new value for $\boldsymbol{\theta}$ to reduce $J(\boldsymbol{\theta})$

Source Credit : Figure by Andrew Ng

Picture: a 3D surface $J(\theta_0, \theta_1)$ (vertical axis -3 to 3) over $\theta_0$ and $\theta_1$ (each 0 to 1), with several hills (red) and valleys (blue): not a bowl. A black path of star-shaped steps starts near the top of one hill and zigzags down into a nearby valley. Each step lowers J; where you end up depends on where you start. Worth keeping.

Ink (red): red crosses drawn over most of the steps on the path. Top right, a sketch of a U-shaped curve with a dot at the bottom and an arrow on each side pointing towards the dot (from either side, step towards the bottom).

## Pictures worth keeping

Slides whose picture shows something the slide text does not. Title-only and text-only slides are left out, and so are slides whose ink is only ticks, underlines or a few words (all typed out above).

- A printed chart, diagram, illustration or table drawn as a picture: 7, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 28, 31, 32.
- Handwriting that adds a sketch, a table or a worked example: 5, 6, 22, 24, 26, 27, 30. (Slides 16, 17, 19 and 21 in the first list also carry handwriting of this kind: the worked J values on 16 and 17, the slope table on 19, the descent steps on 21.)

# Slides 33 to 64: CS3 & CS4 Regression

Typed out from `slides.pdf` (95 pages, one slide per page), pages 33 to 64. Each page was
looked at as a picture 1600 px wide.

Notes on this part:

- Every slide carries the footer "BITS Pilani, Pilani Campus" (on some, "BITS Pilani,
  Deemed to be University under Section 3 of UGC Act, 1956") and a header graphic with the
  words "innovate, achieve, lead". They are not repeated below.
- Many slides carry handwritten ink, added by the lecturer while teaching, in red and green.
  Where it can be read it is noted under `Ink:`; where it cannot, that is said.
- Several slides credit their source: "Andrew Ng" (slides 33 to 43) and "Prof. Mohammad
  Hammoud" (slides 45 and 46). These are published authors and are kept.
- Subscripts are written in TeX: $\theta_0$, $\theta_1$, $w_0$, $x_1$.
- The slides use a spaced dash or a long dash in a few titles ("Linear Regression
  -Exercises", "Problem Type 2 -Interpretation"). It is typed here as a hyphen.

## Slide 33: Basic Search Procedure

- Choose initial value for $\theta$
- Until we reach a minimum:
  - Choose a new value for $\theta$ to reduce $J(\theta)$

Source Credit : Figure by Andrew Ng

Picture: a 3D surface plot of the cost $J(\theta_0, \theta_1)$ (vertical axis, from -3 to 3)
over $\theta_0$ (0 to 1) and $\theta_1$ (0 to 1). The surface is coloured from red (high) to
blue (low) and has two hills and two valleys. A black path of crosses starts near the top
of the left red hill and steps downhill into a blue valley on the right. It shows gradient
descent walking down a bumpy surface to a minimum.

Ink: a red mark at the start of the path, near the top of the hill, with a short line
dropping from it to a red dot (the starting point). The last cross of the path, in the
valley, is circled in red (the minimum reached).

## Slide 34: Basic Search Procedure

The same slide as 33, with a box added along the bottom:

> Since the least squares objective function is convex (concave), we don't need to worry
> about local minima

Source Credit : Figure by Andrew Ng

Picture: the same 3D surface and descent path as slide 33, with the lower part covered by
the box.

Ink: in red, "$\theta$" in the first bullet is underlined, "$J(\theta_0, \theta_1)$" on the
axis is underlined (in green and red), and "convex" and "minima" in the box are underlined.
The right side of the slide is covered in handwriting, in green and red:

- Top, in green: "Closed form $\theta = [(X^T X)^{-1} * X^T y]$" (the normal equation; the
  power after the bracket looks like a $T$, but the formula meant is the inverse, $-1$),
  underlined.
- In green: "$J(\theta) \Rightarrow$ min".
- In red, a hand-drawn data table: columns $x_1$, $x_2$, $x_3$ joined by a bracket labelled
  "$X$" (written like "$x_6$"), and a column "$y$" on the right; rows numbered 1, 2, 3, ...
  down the left, ending with what looks like "$n = 50$" written sideways. A large bracket
  frames the table. One row is drawn as a long thin box, with a boxed "2" beside it (one
  data row, row 2). Top right: "* $\theta$ = " followed by a word that cannot be read
  (it looks like "CS7A").
- In red, a sketch of a scatter of crosses with a green straight line drawn through them,
  labelled in green "$y = mx$" and "$y = \theta_0 + \theta_1 x$".
- Bottom right, in green: "$y = \theta_0 + x\theta_1$", with "$\theta_0$" and "$\theta_1$"
  bracketed and labelled "weights".

## Slide 35: Gradient Descent

A small table at the top:

| Size in feet² ($x$) | Price (\$) in 1000's ($y$) |
| --- | --- |
| 2104 | 460 |
| 1416 | 232 |
| 1534 | 315 |
| 852 | 178 |
| ... | ... |

Left: $h_\theta(x)$ (for fixed $\theta_0, \theta_1$, this is a function of $x$)

Right: $J(\theta_0, \theta_1)$ (function of the parameters $\theta_0, \theta_1$)

Source Credit : Slide by Andrew Ng

Picture: two plots side by side. Left: training data (pink crosses) of house price in
\$1000s (0 to 700) against size in square feet (1000 to 4000), with the current hypothesis
as a blue line $h(x) = -900 - 0.1x$ sloping downward, a poor fit. Right: a contour plot of
$J$ over $\theta_0$ (-1000 to 2000) and $\theta_1$ (-0.5 to 0.5); the contours are long
tilted ellipses around a minimum near $\theta_0 \approx 0$ to 250, $\theta_1 \approx 0.15$.
Each value of $(\theta_0, \theta_1)$ on the right is one line on the left.

Ink: in green, "* random choice" beside the title (the starting $\theta$ is picked at
random), with "Size in feet²" and "Price" underlined. On the line's formula, "-900" and
"0.1 $x$" are underlined in green and ticked in red. On the contour plot, red stars mark a
path of five steps from the outer right ellipse in toward the centre; a green dashed line
runs from the start point across to the $\theta_1$ axis and down to the $\theta_0$ axis,
reading off its coordinates. "$\theta_1$" and "$\theta_0$" on the axes are underlined in
red. Bottom, in green: "$\theta_0, \theta_1 \Rightarrow y = \theta_0 + \theta_1 x$".

## Slide 36: Gradient Descent

The same two labels as slide 35: $h_\theta(x)$ (for fixed $\theta_0, \theta_1$, this is a
function of $x$) and $J(\theta_0, \theta_1)$ (function of the parameters $\theta_0,
\theta_1$).

Source Credit : Slide by Andrew Ng

Picture: the first of a run of slides (36 to 43) that step through gradient descent. Left:
the same training data with a blue line still sloping downward, a little higher than on
slide 35 (from 700 at about 850 sq ft to about 220 at 4500). Right: the same contour plot
with two red crosses near $(900, -0.12)$, the start and the first step.

Ink: a red circle on the left plot around the place where the blue line passes through the
cloud of points near 2500 sq ft, \$450k.

## Slide 37: Gradient Descent

Same labels as slide 36.

Source Credit : Slide by Andrew Ng

Picture: step 2. The blue line has turned a little flatter and lower (about 610 at 500 sq
ft). On the contour plot there are now three red crosses moving left and inward.

Ink: none.

## Slide 38: Gradient Descent

Same labels as slide 36.

Source Credit : Slide by Andrew Ng

Picture: step 3. The blue line is flatter still (about 505 at 500 sq ft down to about 140
at 4500). Four red crosses on the contour plot, the newest near $(550, -0.09)$.

Ink: none.

## Slide 39: Gradient Descent

Same labels as slide 36.

Source Credit : Slide by Andrew Ng

Picture: step 4. The blue line now slopes only gently downward (about 445 at 500 sq ft to
about 225 at 4500). Five red crosses, the newest near $(470, -0.05)$.

Ink: none.

## Slide 40: Gradient Descent

Same labels as slide 36.

Source Credit : Slide by Andrew Ng

Picture: step 5. The blue line is flat, at about 355 across the whole range: the slope
$\theta_1$ has reached 0. Six red crosses, the newest at about $(350, 0)$.

Ink: none.

## Slide 41: Gradient Descent

Same labels as slide 36.

Source Credit : Slide by Andrew Ng

Picture: step 6. The blue line now slopes upward (about 295 at 500 sq ft to about 455 at
4500) and starts to follow the points. Seven red crosses, the newest near $(270, 0.04)$.

Ink: none.

## Slide 42: Gradient Descent

Same labels as slide 36.

Source Credit : Slide by Andrew Ng

Picture: step 7. The blue line slopes upward more steeply (about 230 at 500 sq ft to about
545 at 4500) and runs through the middle of the points. Eight red crosses, the newest near
$(180, 0.08)$, inside the inner ellipses.

Ink: in red, dashed lines from the newest cross across to the $\theta_1$ axis (at about
0.08) and down to the $\theta_0$ axis, where "250" is written (the value read off, roughly).
"$\theta_1$" and "$\theta_0$" on the axes are underlined. Below the plots:

- "$J(\theta) \Rightarrow 0$ (min)"
- "$\theta_1 \Rightarrow$ weight of $x_1$"
- "$y = \theta_0 + \theta_1 x$"
- "$y = 250 + 0.1x$" (the line read off the plot; the first digit is written over and hard
  to read)

## Slide 43: Gradient Descent

Same labels as slide 36.

Source Credit : Slide by Andrew Ng

Picture: the last step. The blue line slopes upward (about 155 at 500 sq ft to about 655 at
4500) and fits the cloud of points well. Nine red crosses form a path from the outer
ellipse to near the centre at about $(100, 0.13)$; a large blue arrow points at the last
cross, the minimum of $J$. Taken with slides 35 to 42, it shows each step on the contour
plot (right) moving the fitted line (left) closer to the data.

Ink: none.

## Slide 44: Gradient Descent

In a grey box:

- Initialize $\theta$
- Repeat until convergence

$$\theta_j \leftarrow \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta)$$

simultaneous update for $j = 0 \ldots d$

A blue arrow points at $\alpha$, labelled "learning rate (small) e.g., $\alpha = 0.05$".

Picture: a U-shaped curve of $J(\theta)$ (vertical axis 0 to 3) against $\theta$ (-0.5 to
2.5), with its minimum near $\theta = 1.25$. At $\theta \approx 2.3$ a dashed red vertical
line marks the current point (red dot) on the right side of the U; a red tangent line
touches the curve there, with a positive slope. Two blue dots above it on the curve, and a
bracket labelled $\alpha$, show the size of a step. The point: the slope (derivative) at
the current $\theta$ tells which way and how far to move.

Ink: in red, the update formula is boxed, and $\alpha$ is underlined. Across the top, a
small hand-drawn table:

| slope | curve | $\theta$ |
| --- | --- | --- |
| +ve | ↑ | ↓ |
| -ve | ↓ | ↑ |

(When the slope is positive the curve is going up, so $\theta$ must go down; when it is
negative, $\theta$ must go up.) Down the left:

- "$\theta_{j,\text{new}} \leftarrow \theta_j - \alpha(+\text{ve})$", with "+1.73" written
  above the "(+ve)"
- "$\theta_{j,\text{new}} \leftarrow \theta_j - \alpha(-\text{ve})$", with "-1.73" written
  above the "(-ve)"
- "$\alpha \Rightarrow$ hyperparameter (learning rate)"

## Slide 45: Guarantee of Convergence

$$\theta_1 = \theta_1 - \alpha \frac{d J(\theta_1)}{d \theta_j}$$

$$= \theta_1 - \alpha \,(\text{Positive Number})$$

Decrease $\theta_1$ by a certain value

(On the slide $J(\theta_1)$ in the fraction is in red, and the derivative is written with
$d\theta_j$ underneath, as typed here.)

Source Credit: Prof. Mohammad Hammoud

Picture: two copies of a U-shaped curve $J$ against $\theta_1$ (axes -4 to 4, $J$ 0 to 6,
minimum at $\theta_1 = 1$). Top: a green dot on the right arm at about $\theta_1 = 2.7$ with
a green tangent line, labelled "Positive Derivative". Bottom: the dot moves down the curve
to the left, from "Old $\theta_1$" (about 2.7) to "New $\theta_1$" (about 2.4), with a black
arrow pointing left above the plot. The point: on the right of the minimum the slope is
positive, so the update moves $\theta_1$ left, toward the minimum.

Ink: in red, "Positive Number" is underlined, and two short red marks sit on the tangent
line in the top plot (at the dot and lower down).

## Slide 46: Guarantee of Convergence

$$\theta_1 = \theta_1 - \alpha \frac{d J(\theta_1)}{d \theta_j}$$

$$= \theta_1 - \alpha \,(\text{Negative Number})$$

Increase $\theta_1$ by a certain value

Source Credit: Prof. Mohammad Hammoud

Picture: the mirror of slide 45. Top: a green dot on the left arm at about $\theta_1 =
-0.8$ with a tangent line sloping down, labelled "Negative Derivative". Bottom: the dot
moves down the curve to the right, from "Old $\theta_1$" (about -0.8) to "New $\theta_1$"
(about -0.3), with a black arrow pointing right. On the left of the minimum the slope is
negative, so the update moves $\theta_1$ right, toward the minimum.

Ink: in red, "Negative Number" is underlined. Beside the step arrow in the lower plot:
"step size". To the right: "$\Rightarrow \alpha$ = learning rate", and below it a
hand-drawn U-shaped curve in red with two small green brackets on its arms, one labelled
"$\alpha$" (the size of a step).

## Slide 47: Choosing Learning Rate

Two panels side by side.

$\alpha$ too small: a U-shaped curve with many blue dots packed close together on the right
arm, labelled "slow convergence".

$\alpha$ too large: a U-shaped curve with a zigzag of arrows that jump from one arm to the
other, each landing higher than the last, labelled "Increasing value for $J(\theta)$".

- May overshoot the minimum
- May fail to converge
- May even diverge

In a box along the bottom:

To see if gradient descent is working, print out $J(\theta)$ each iteration

- The value should decrease at each iteration
- If it doesn't, adjust $\alpha$

Picture: the two panels described above. The left shows tiny steps that crawl down the
curve; the right shows steps so big that they bounce outward and climb away from the
minimum.

Ink: in green, "$\alpha = 0.01$" written above "$\alpha$ too large", with a stroke under it.
At the bottom of the right curve, the lowest point is circled with a small mark through it
(the minimum), and a green stroke beside it. A green dot on the lowest arrow's starting
point. "gradient descent" in the box is underlined in green.

## Slide 48: Gradient Descent algorithm : Effect of Learning Rate :

Problem Type 2 - Interpretation of Convergence or Effect of Hyper parameters

Figure 4-8. Gradient Descent with various learning rates

Picture: three scatter plots of the same data ($y$ from 0 to 14 against $x_1$ from 0 to 2;
the points rise from about 4 to about 10). Each panel shows the lines gradient descent
fits over its first steps, starting from a dashed red line near $y = 0$.

- $\eta = 0.02$: the lines rise slowly and after ten steps are still well below the data
  (too slow).
- $\eta = 0.1$: the lines rise quickly and settle on the data within a few steps (a good
  rate).
- $\eta = 0.5$: the lines jump far above the data and get steeper each step (it diverges).

Ink: in green, "$\alpha = 0.02$", "$\alpha = 0.1$" and "$\alpha = 0.5$" written above the
three panels ($\eta$ and $\alpha$ both name the learning rate), each underlined. A few
short green strokes beside the lowest lines in the first panel and near the bottom of the
third. "Interpretation" in the subtitle is underlined. Bottom right, a numbered list:

1. Accuracy
2. Epocs $\Rightarrow$ (epochs)
3. $\varepsilon \Rightarrow$ Threshold

(Three ways to decide when to stop: a target accuracy, a number of epochs, or a threshold
$\varepsilon$ on the change.)

## Slide 49: (no title: a working page)

A page left blank for writing on. The only printed content is a cut-out of the update rule
in the top left corner:

$$\theta_j \leftarrow \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta)$$

Ink: the whole page is a handwritten derivation in green of the slope term, headed "Step 1",
with "Slope" written and underlined under the derivative in the formula.

$$\frac{\partial}{\partial \theta_j}\left[\frac{1}{2n}\sum_{i=1}^{n}\left(\sum_{k=0}^{d}\theta_k x_k^{(i)} - y^{(i)}\right)^2\right]$$

The bracket inside the square is marked with a brace and labelled "$u^2$", with the chain
rule written beside it:

$$\Rightarrow \frac{\partial}{\partial x}(u^2) = 2u\frac{du}{dx}$$

Next line (the 2 in $\frac{1}{2n}$ is crossed out against the 2 from the chain rule):

$$\frac{1}{2n} \cdot 2\left[\sum_{k=0}^{d}\theta_k x_k^{(i)} - y\right] \cdot \frac{\partial}{\partial \theta_j}(\theta_k x_k)$$

$$= \frac{1}{n}\left[\sum_{k=0}^{d}\theta_k x_k - y\right] \cdot x_j$$

Above the sum is written "$\Rightarrow h_\theta(x)$"; under the bracket a brace labelled
"$\hat{y}$"; under $x_j$ a hook labelled "feature contribution". Then, boxed:

$$\theta_j = \theta_j - \alpha\frac{1}{n}\left[h_\theta(x) - y\right] \cdot x_j$$

with $x_j$ underlined. At the bottom: "$\theta_0 = x_j = 1$" (for $\theta_0$ the feature
$x_0$ is 1) and "$\theta_1 \Rightarrow x_1$". (The sum over $i$ is left out in the later
lines of the handwriting.)

Picture: the handwriting is the whole content. It is typed above in full.

## Slide 50: Gradient Descent

In a grey box:

- Initialize $\theta$
- Repeat until convergence

$$\theta_j \leftarrow \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta)$$

simultaneous update for $j = 0 \ldots d$

For Linear Regression:

$$\frac{\partial}{\partial \theta_j} J(\theta) = \frac{\partial}{\partial \theta_j} \frac{1}{2n} \sum_{i=1}^{n} \left(h_\theta\left(x^{(i)}\right) - y^{(i)}\right)^2$$

$$= \frac{\partial}{\partial \theta_j} \frac{1}{2n} \sum_{i=1}^{n} \left(\sum_{k=0}^{d} \theta_k x_k^{(i)} - y^{(i)}\right)^2$$

$$= \frac{1}{n} \sum_{i=1}^{n} \left(\sum_{k=0}^{d} \theta_k x_k^{(i)} - y^{(i)}\right) \times \frac{\partial}{\partial \theta_j} \left(\sum_{k=0}^{d} \theta_k x_k^{(i)} - y^{(i)}\right)$$

$$= \frac{1}{n} \sum_{i=1}^{n} \left(\sum_{k=0}^{d} \theta_k x_k^{(i)} - y^{(i)}\right) x_j^{(i)}$$

($x$ is printed in bold, as a vector, in $h_\theta(\mathbf{x}^{(i)})$.)

Ink: in green, "simultaneous update" is underlined, and a green stroke links the derivative
in the box to the derivative in the first line below.

Picture: none

## Slide 51: Gradient Descent for Linear Regression

In a grey box:

- Initialize $\theta$
- Repeat until convergence

$$\theta_j \leftarrow \theta_j - \alpha \frac{1}{n} \sum_{i=1}^{n} \left(h_\theta\left(x^{(i)}\right) - y^{(i)}\right) x_j^{(i)}$$

simultaneous update for $j = 0 \ldots d$

- To achieve simultaneous update
  - At the start of each GD iteration, compute $h_\theta\left(x^{(i)}\right)$
  - Use this stored value in the update step loop
- Assume convergence when $\left\| \theta_{new} - \theta_{old} \right\|_2 < \epsilon$

In a second box:

$$L_2 \text{ norm:} \quad \|v\|_2 = \sqrt{\sum_i v_i^2} = \sqrt{v_1^2 + v_2^2 + \ldots + v_{|v|}^2}$$

Ink: in green, an arrow points at the update rule, and $\theta_j$ is underlined. Top right,
a numbered list: "1. Accuracy", "2. $\epsilon$" (two ways to stop). Beside the box, "$\theta$
old" and "$\theta_{new}$" over two pairs of square brackets with a minus sign between them
("[ ] - [ ]", the difference of two parameter vectors). "$\theta_{new}$", "$\theta_{old}$"
and "$\epsilon$" in the convergence test are underlined, with an arrow from $\epsilon$ to
"hyperparameter". Left of the norm box: "Home work", with a brace. "L₂ norm" is underlined.
Below the box: "$L_1$ norm $= |v_1| + |v_2| + |v_3|$" and "$L_2$ $\|v_2\|$ $\rightarrow
\epsilon$" (the last part is hard to read).

Picture: none

## Slide 52: Gradient Descent algorithm : Effect of Feature Scaling

Figure 4-7. Gradient Descent with and without feature scaling

Picture: two contour plots of the cost over $\theta_1$ (across) and $\theta_2$ (up), shaded
from light (low cost) to dark (high cost), with a "Cost" scale bar. Left: the contours are
circles, and the path of blue dots goes straight to the centre in a few even steps
(features scaled). Right: the contours are a long flat ellipse; the path first drops
steeply, then crawls along the flat floor toward the centre in many small steps, with an
arrow showing it still has far to go (features not scaled). The point: scaling the
features makes the cost bowl round, so gradient descent reaches the minimum faster.

Ink: in green, "Feature Scaling" in the title is underlined. Beside it: "normalization",
"Standardization" (underlined and ticked), "IID", "initial parameters", and "$\alpha$,
$\epsilon$ - hyper parameters". A tick on the left (scaled) plot; a tick and "unscaled"
beside the right plot.

## Slide 53: Fit a linear Regression Line : Gradient Descent : Problem Type 3

Steps :

(Assuming : 'n' no.of.instances and two predictors $\{x_1, x_2\}$ and linear regression)

1. Identification of the equations $y = w_0 + w_1 X_1 + W_2 X_2$
2. Cost function & derivative
   1. $W_0' = w_0 - \frac{1}{n} \cdot \text{learning rate} \cdot \left(\sum (w_0 + w_1 X_1 + W_2 X_2 - y)\right)$
   2. $W_1' = w_1 - \frac{1}{n} \cdot \text{learning rate} \cdot \left(\sum (w_0 + w_1 X_1 + W_2 X_2 - y) \cdot x_1\right)$
   3. $W_2' = w_2 - \frac{1}{n} \cdot \text{learning rate} \cdot \left(\sum (w_0 + w_1 X_1 + W_2 X_2 - y) \cdot x_2\right)$
3. Apply the equations

(The slide writes the new weight with a backtick, "W0`", and mixes capital and small
letters: w0, W2, X1, x1. They mean the same thing.)

Ink: in green, "weights $w = \theta = \beta$" (three names for the same parameters) written
around "Cost function", with a "2" under it. In the first update, "W0", "w0", "1/n" and
"learning rate" are underlined; "W1" and "W2" are underlined, and "x1" and "x2" at the ends
of the second and third updates are marked. Above the sum: "$h_\theta(x) - y$". After the
first update: "$* x_0$", with an arrow to "1" (the feature for $w_0$ is 1). Above the right
end: "$x_j$", underlined.

Picture: none

## Slide 54: Fit a linear Regression Line : Gradient Descent

Fit a linear regression. Show only the first iteration of Gradient descent algorithm using
learning rate of **0.02** for the following data , if the Relative Risk of Coronary Heart
Disease is believed to be only linearly dependent on BMI as well as Diastolic Pressure.
Assume the intercept of the regression model as **5** and the slope of independent
variables as **-0.03 (negative)**.

| Patient | Systolic Pressure mm Hg | Diastolic Pressure mm Hg | BMI | Waist Circumference Threshold cm | RR-CHD (Relative Risk of Coronary Heart Disease) |
| --- | --- | --- | --- | --- | --- |
| 1 | 140 | 80 | 35 | 100 | 1.81 |
| 2 | 120 | 80 | 25 | 80 | 1.22 |
| 3 | 130 | 100 | 30 | 60 | 1.71 |

Steps :

1. Identification of the equations $y = w_0 + w_1 X_1 + W_2 X_2$
2. Cost function & derivative
   1. $W_0' = w_0 - \frac{1}{3} \cdot \text{learning rate} \cdot \left(\sum (w_0 + w_1 X_1 + W_2 X_2 - y)\right)$
   2. $W_1' = w_1 - \frac{1}{3} \cdot \text{learning rate} \cdot \left(\sum (w_0 + w_1 X_1 + W_2 X_2 - y) \cdot x_1\right)$
   3. $W_2' = w_2 - \frac{1}{3} \cdot \text{learning rate} \cdot \left(\sum (w_0 + w_1 X_1 + W_2 X_2 - y) \cdot x_2\right)$
3. Apply the equations

(The table is a picture on the slide; a line of text above it is cut off.)

Ink: in green, the problem text is bracketed, and "linear regression", "first iteration",
"learning rate of 0.02", "Relative Risk of Coronary Heart", "BMI", "Diastolic",
"intercept", "5", "slope of independent variables" and "-0.03" are underlined. Over the
table columns: "$x_2$" above Diastolic Pressure, "$x_1$" above BMI, "$y$" above RR-CHD.
Below the text:

- "$\alpha = 0.02$"
- "$\rightarrow \theta_0 = 5$"
- "$\rightarrow \theta_1, \theta_1 = -0.03$" (most likely meant as $\theta_1 = \theta_2 = -0.03$)
- "GD $\Rightarrow$ 1 iteration"
- Right: "$y = \theta_0 + \theta_1 x$", with arrows labelling $\theta_0$ "Intercept" and
  $\theta_1$ "slope"
- Bottom: "$\theta_0 = ?$", "$\theta_1 = ?$", "$\theta_2 = ?$"

Picture: the data table (typed above).

## Slide 55: Linear Regression - Exercises

Printed on the left: the same data table as slide 54 (Patient, Systolic Pressure, Diastolic
Pressure, BMI, Waist Circumference Threshold, RR-CHD; rows 140/80/35/100/1.81,
120/80/25/80/1.22, 130/100/30/60/1.71), and the update rule:

$$\theta_j \leftarrow \theta_j - \alpha \frac{1}{n} \sum_{i=1}^{n} \left(h_\theta\left(x^{(i)}\right) - y^{(i)}\right) x_j^{(i)}$$

On the right, part of the slide itself: a photograph of a lined notebook page, worked in
blue pen. It reads:

Linear Regression : Gradient descent

Example:

| | $x_1$ | $x_2$ | $y$ |
| --- | --- | --- | --- |
| 1 | 80 | 35 | 1.81 |
| 2 | 80 | 25 | 1.22 |
| 3 | 100 | 30 | 1.71 |

$\theta_0 = 5$, $\theta_1 = \theta_2 = -0.03$, $\alpha = 0.02$

$$\hat{y}_1 = 5 + (-0.03 \times 35) + (-0.03 \times 80) = 5 - 1.05 - 2.4 = 1.55$$

$$\hat{y}_2 = 5 - 0.03 \times 25 - 0.03 \times 80 = 1.85$$

$$\hat{y}_3 = 5 - 0.03 \times 30 - 0.03 \times 100 = 1.10$$

Error $= \hat{y} - y$

| record | $\hat{y} - y$ | error |
| --- | --- | --- |
| 1st | 1.55 - 1.81 | -0.26 |
| 2nd | 1.85 - 1.22 | 0.63 |
| 3rd | 1.10 - 1.71 | -0.61 |

(The notebook's table heads the Diastolic Pressure column $x_1$ and BMI $x_2$, but the
next page, slide 56, uses BMI as $x_1$ and Diastolic Pressure as $x_2$, as the lecturer's
ink on the printed table does. The predictions come out the same either way, since both
slopes are -0.03.)

Ink: in green, over the printed table "$x_2$" above Diastolic Pressure, "$x_1$" above BMI,
"$y$" above RR-CHD; the Diastolic and BMI columns are boxed; arrows point at rows 1, 2, 3.
On the printed rule, $h_\theta(x^{(i)})$ is circled and labelled "$\hat{y}$", with ticks on it
and on $y^{(i)}$; $\theta_j$, $i=1$ and $x_j^{(i)}$ are underlined. On the notebook page,
"$\theta_0 + \theta_1 x_1$" and "$\theta_2 x_2$" are written above the $\hat{y}_1$ line, the
numbers in it are underlined, "$\hat{y}_1$", "$\hat{y}_2$", "$\hat{y}_3$", "1.55" and "Error"
are underlined, and the three errors are boxed together.

Picture: the notebook page with the worked predictions and errors (typed above).

## Slide 56: Linear Regression - Exercises

Printed on the left: the same data table and update rule as slide 55.

On the right, a second photograph of the notebook page, in blue pen:

Gradient Descent, $n = 3$

$$\theta_0 = \theta_0 - \frac{1}{3} \cdot \alpha \sum (\hat{y} - y) \cdot 1$$

$$= 5 - \frac{1}{3} \cdot 0.02\,[-0.26 + 0.63 - 0.61] = 5.0016$$

$$\theta_1 = \theta_1 - \frac{1}{3} \cdot \alpha \sum (\hat{y} - y) \cdot x_1$$

$$= -0.03 - \frac{1}{3} \cdot 0.02\,[-0.26 \times 35 + 0.63 \times 25 - 0.61 \times 30] = 0.0476$$

$$\theta_2 = \theta_2 - \frac{1}{3} \cdot \alpha \sum (\hat{y} - y) \cdot x_2$$

$$= -0.03 - \frac{1}{3} \cdot 0.02\,[-0.26 \times 80 + 0.68 \times 80 - 0.61 \times 100] = 0.1793$$

(The notebook writes "0.68 × 80" in the last line; with 0.63, the error found on slide 55,
the sum is -31.4 and the answer 0.1793 comes out. With 0.68 it would not. Checked: the
sums are -0.24, -11.65 and -31.4.)

Ink: in green, "$x_1$" over the BMI column, with ticks beside its values. Down the left:

- "$\theta_0 = 5$", "$\theta_1 = \theta_2 = -0.03$"
- "$\theta_0 = 5.0016$", "$\theta_1 = 0.0476$" (circled), "$\theta_2 = 0.1793$"
- "$y = \theta_0 x_0 + \theta_1 x_1 + \theta_2 x_2$", with "BMI" and an arrow to $x_1$; a
  small empty column vector drawn beside it
- by the rule's $x_j^{(i)}$: "$x_0 = 1$"

On the notebook page: "$\theta_0 = $" a column of three 1s labelled "$x_0$" at the top
right, and another column of 1s labelled "$*1$" beside the $\theta_0$ working; the row
"[-0.26, 0.63, -0.61]" written as a vector with the column "[35, 25, 30]" below it, beside
the $\theta_1$ working; the column "[80, 80, 100]" beside the $\theta_2$ working with
"$x_2$"; an empty bracket. "$\theta_0$", "$\theta_1$", "0.02" and the sums are underlined.

Picture: the notebook page with the full first iteration (typed above).

## Slide 57: Fit a linear Regression Line : Gradient Descent

Fit a linear regression. Show only the first iteration of Gradient descent algorithm using
learning rate of **0.02** for the following data , if the Relative Risk of Coronary Heart
Disease is believed to be only linearly dependent on BMI as well as Diastolic Pressure.
Assume the intercept of the regression model as **5** and the slope of independent
variables as **-0.03 (negative)**.

The same data table as slide 54.

Steps :

1. Identification of the equations: RR-CHD = 5 - 0.03 * BMI - 0.03 * DiastolicPressure
2. Cost function & derivative
   1. $W_0' = w_0 - \frac{1}{3} \cdot 0.02 \cdot \left(\sum (5 - 0.03\,\text{BMI} - 0.03\,\text{DiastolicPressure} - \text{RRCHD})\right)$
      $= 5 - \frac{1}{3} \cdot 0.02 \cdot \left(\sum (5 - 0.03\,\text{BMI} - 0.03\,\text{DiastolicPressure} - \text{RRCHD})\right)$
   2. $W_1' = w_1 - \frac{1}{3} \cdot 0.02 \cdot \left(\sum (5 - 0.03\,\text{BMI} - 0.03\,\text{DiastolicPressure} - \text{RRCHD}) \cdot \text{BMI}\right)$
      $= -0.03 - \frac{1}{3} \cdot 0.02 \cdot \left(\sum (5 - 0.03\,\text{BMI} - 0.03\,\text{DiastolicPressure} - \text{RRCHD}) \cdot \text{BMI}\right)$
   3. $W_2' = w_2 - \frac{1}{3} \cdot 0.02 \cdot \left(\sum (5 - 0.03\,\text{BMI} - 0.03\,\text{DiastolicPressure} - \text{RRCHD}) \cdot \text{DiastolicPressure}\right)$
      $= -0.03 - \frac{1}{3} \cdot 0.02 \cdot \left(\sum (5 - 0.03\,\text{BMI} - 0.03\,\text{DiastolicPressure} - \text{RRCHD}) \cdot \text{DiastolicPressure}\right)$
3. Apply the equations : Answer at the end of first iteration:
   $W_0 = 5.0016$, $W_1 = 0.0476$, $w_2 = 0.179$

(The slide spells it "DiastolicPresure" in the formulas.)

Ink: none.

Picture: the data table only (typed on slide 54).

## Slide 58: Closed Form Solution Vs. Gradient Descent

| Gradient Descent | Closed Form Solution |
| --- | --- |
| Requires multiple iterations | Non-iterative |
| Need to choose $\alpha$ | No need for $\alpha$ |
| Works well when n is large | Slow if n is large: computing $(X^T X)^{-1}$ is roughly $O(n^3)$ |
| Can support incremental learning | |

(On the slide the two columns are bullet lists side by side; the table keeps them in the
same order.)

Ink: in green, "Gradient" and "Form" in the headings are underlined. In the left column,
"choose $\alpha$" is underlined and "$\epsilon$" is added after $\alpha$ (also to be chosen),
and "n is" is underlined. In the right column, "need", "$\alpha$", "n is" and "$O(n^3)$" are
underlined, and beside "Non-iterative" is written "$(X^T X)^{-1} X^T y = \theta$" (the
power is drawn like a $T$ again, as on slide 34).

Picture: none

## Slide 59: Types of Gradient Descent Algorithms

Section divider. Only the title, in dark red.

Ink: none.

Picture: none

## Slide 60: Gradient Descent: Variants

- **Batch** gradient descent refers to calculating the derivative from all training data
  before calculating an update.
- **Minibatch** refers to calculating derivative of mini groups of training data before
  calculating an update.
- **Stochastic** gradient descent refers to calculating the derivative from each training
  data instance and calculating the update immediately

In a box (a picture on the slide):

repeat until convergence {

$$\theta_0 := \theta_0 - \alpha \frac{1}{m} \sum_{i=1}^{m} \left(h_\theta(x^{(i)}) - y^{(i)}\right)$$

$$\theta_1 := \theta_1 - \alpha \frac{1}{m} \sum_{i=1}^{m} \left(h_\theta(x^{(i)}) - y^{(i)}\right) \cdot x^{(i)}$$

}

The sum in the first line is boxed in pink, with an arrow to $\frac{\partial}{\partial
\theta_0} J(\theta_0, \theta_1)$; the sum in the second is boxed in blue, with an arrow to
$\frac{\partial}{\partial \theta_1} J(\theta_0, \theta_1)$.

On the right, highlighted in yellow: "Update $\theta_0$ and $\theta_1$ simultaneously", and
below it:

$$\text{temp0} := \theta_0 - \alpha \frac{1}{m} \sum_{i=1}^{m} \left(h_\theta(x^{(i)}) - y^{(i)}\right)$$

$$\text{temp1} := \theta_1 - \alpha \frac{1}{m} \sum_{i=1}^{m} \left(h_\theta(x^{(i)}) - y^{(i)}\right) x^{(i)}$$

$$\theta_0 := \text{temp0}$$

$$\theta_1 := \text{temp1}$$

(This box uses $m$ for the number of examples, where the earlier slides use $n$.)

Ink: in green, "Batch", "Minibatch" (its second line) and "Stochastic" are underlined, with
ticks beside each. In the box, "$\theta_0$ and $\theta_1$" and "simultaneously" are
underlined.

Picture: none (the box is typed above).

## Slide 61: Gradient Descent: Variants

- **Batch** gradient descent refers to calculating the derivative from all training data
  before calculating an update.

In a box:

Initialize the Parameters $(\theta_0^1, \theta_1^1, \ldots)$

K=1

Repeat until Convergence {

$$\theta_0^{k+1} = \theta_0^k - \frac{\alpha}{m} \sum_{i=1}^{m} \left(h_\theta(x^{(i)}) - y^{(i)}\right)$$

$$\theta_1^{k+1} = \theta_1^k - \frac{\alpha}{m} \sum_{i=1}^{m} \left(\left(h_\theta(x^{(i)}) - y^{(i)}\right) \cdot x_1^{(i)}\right)$$

$$\theta_2^{k+1} = \theta_2^k - \frac{\alpha}{m} \sum_{i=1}^{m} \left(\left(h_\theta(x^{(i)}) - y^{(i)}\right) \cdot x_2^{(i)}\right)$$

......

K=k+1

}

return $(\theta_0^1, \theta_1^1, \ldots)$

(The superscript counts the iteration $k$. The return line repeats the superscript 1 as
printed; the final values are meant.)

Ink: in green, "Batch", "data" and "all training" are underlined, "Convergence" is
underlined with "$\epsilon$" written to its right (the stopping threshold), and a large
curly brace groups the three update lines.

Picture: none

## Slide 62: Gradient Descent: Variants

- **Stochastic gradient** descent refers to calculating the derivative from each training
  data instance and calculating the update immediately

In a box:

Randomly shuffle training instances

Initialize the Parameters $(\theta_0^1, \theta_1^1, \ldots)$

K=1

Repeat until Convergence {

  Sample with replacement, only one random training instance "i" at a time

$$\theta_0^{k+1} = \theta_0^k - \alpha\left(h_\theta(x^{(i)}) - y^{(i)}\right)$$

$$\theta_1^{k+1} = \theta_1^k - \alpha\left(h_\theta(x^{(i)}) - y^{(i)}\right) \cdot x_1^{(i)}$$

$$\theta_2^{k+1} = \theta_2^k - \alpha\left(h_\theta(x^{(i)}) - y^{(i)}\right) \cdot x_2^{(i)}$$

  ......

  K=k+1

  }

}

return $(\theta_0^1, \theta_1^1, \ldots)$

(There is no sum and no $\frac{1}{m}$ here: each update uses one example.)

Ink: in green, at the top, "Sampling with replacement" in quotation marks. Top right, a
sketch of a block of data rows with a bracket labelled "Training" and a word under it that
may be "learn" (hard to read), with "10" and "20" down the left side and one row struck
through by a long line (one row picked at a time). Right: "1. large datasets", "2. rare
data" (when to use stochastic descent, it seems). Bottom right: a sketch of a matrix with
"1 - - 10" across the top and "1" to "50" down the side, labelled "50 x 10" (50 rows, 10
columns).

Picture: none

## Slide 63: Gradient Descent: Variants

- **Minibatch** refers to calculating derivative of mini groups of training data before
  calculating an update.

In a box:

Divide the training instances into "N" batches each of size "m"

Initialize the Parameters $(\theta_0^1, \theta_1^1, \ldots)$

K=1

Repeat until Convergence {

  Repeat for every batch in 1 : N , each with 'm' instances {

$$\theta_0^{k+1} = \theta_0^k - \frac{\alpha}{m} \sum_{i=1}^{m} \left(h_\theta(x^{(i)}) - y^{(i)}\right)$$

$$\theta_1^{k+1} = \theta_1^k - \frac{\alpha}{m} \sum_{i=1}^{m} \left(\left(h_\theta(x^{(i)}) - y^{(i)}\right) \cdot x_1^{(i)}\right)$$

$$\theta_2^{k+1} = \theta_2^k - \frac{\alpha}{m} \sum_{i=1}^{m} \left(\left(h_\theta(x^{(i)}) - y^{(i)}\right) \cdot x_2^{(i)}\right)$$

  ......

  K=k+1

  }

}

return $(\theta_0^1, \theta_1^1, \ldots)$

Ink: in green, "Minibatch", "N" batches" and size "m"" are underlined. To the right, a
sketch of a data table cut into horizontal bands by lines, numbered 1 (circled), 2
(circled), 3, ..., n down the left. The first band is marked "{m}" with an arrow to "32"
(a batch of 32 rows). A bracket on the right spans the bands.

Picture: none

## Slide 64: Gradient Descent: Variants - Effect on Convergence

Stochastic Gradient Descent

1. Gradient Descent paths in parameter space

Picture: two figures. Left, "Stochastic Gradient Descent": a round contour plot of the cost
over $\theta_1$ and $\theta_2$, shaded light (low) to dark (high), with a path of blue dots
that zigzags toward the centre and keeps jumping around it once there. Right, "Gradient
Descent paths in parameter space": $\theta_1$ (2.4 to 3.8) against $\theta_0$ (2.5 to 4.5)
with three paths that end near $(4.2, 2.8)$. Batch (blue dots) follows a smooth curve and
stops at the minimum; Mini-batch (green) zigzags and ends in a small tangle around it;
Stochastic (red squares) jumps widely and ends in a large scattered cloud around it. The
point: batch is smooth but each step uses all the data; stochastic is noisy; mini-batch
sits between.

Ink: in green, a smooth line drawn across the stochastic path on the left plot (the
straighter route batch would take), and a tick on the batch path on the right plot.

**Pictures worth keeping:** 33 (3D cost surface with a descent path), 34 (handwritten
normal equation, data table sketch and fitted-line sketch), 35 (data table, fitted line
and contour plot with the hand-drawn path), 36 to 43 (the step-by-step run: line on the
left, path on the contours on the right; 43 is the end state, and 42 carries the
handwritten reading-off of the parameters), 44 (U-shaped cost with tangent and step, and
the handwritten slope/direction table), 45 and 46 (positive and negative derivative, old
and new $\theta_1$), 47 ($\alpha$ too small against too large), 48 (three learning rates on
the same data, with the handwritten stopping rules), 49 (handwritten derivation of the
gradient), 52 (contours with and without feature scaling), 55 and 56 (the notebook pages
with the worked first iteration), 62 and 63 (sketches of sampling one row and of cutting
the data into batches, minor), 64 (batch, mini-batch and stochastic paths).

# Slides 65 to 95: CS3 & CS4 Regression

Part of the typed copy of `slides.pdf` ("CS3 & CS4 Regression", 95 pages, one slide per
page). Each page was looked at as a picture 1600 px wide.

Notes on this part:

- Every slide carries the footer "BITS Pilani, Pilani Campus" and the header graphic with
  the words "innovate, achieve, lead". They are not repeated below.
- Some slides print a page number in the footer (66, 70, 71, 72). It matches the PDF page
  and is left out. Slide 74 prints "51", the page number of the deck it was taken from.
- Handwritten ink, added by the lecturer while teaching, is in green on slides 65 to 67
  (with red on 67), red and purple on 69, purple on 70 to 74, red on 75 to 80 and on 86
  to 92, and green, blue and red on 83 and 84. Slides 68, 73, 81 and 93 to 95 have little
  or none. Where it can be read it is noted under `Ink:`; where it cannot, that is said.
- The slides use a spaced long dash in some titles ("Handling Overfitting - Way 1"). It is
  typed here as a hyphen.

## Slide 65: Evaluation Metrics

Section divider. Only the title "Evaluation Metrics" (dark red).

Ink (green): a recap of how the weights are found, then the idea of an error.

- Top left: "(1) Closed form =>" with an arrow to a bracketed formula, $(X^T X)^{-1} X^T y$.
- "(2) Grad D" (gradient descent), underlined, with three branches numbered 1, 2, 3 (the
  three kinds of gradient descent). Under it, $\theta_0, \theta_1, \theta_2$ joined by a
  curly bracket.
- A lone "32" to the right; its meaning is not clear from the slide.
- "Evaluation" is underlined.
- Below the title: "$x_1, x_2, \dots$" and "$y$" labelled "actual"; "Predicted $\hat{y}$";
  and in square brackets $[\hat{y} - y]$.

Picture: none.

## Slide 66: Evaluation of Linear Regression Model

Left table (training data):

| Mileage (in kmpl) | Car Price (in cr) |
|---|---|
| 9.8 | 10.48 |
| 9.12 | 1.75 |
| 9.5 | 6.95 |
| 10 | 2.51 |
| .... | ..... |

Right table, headed "Unseen Data":

| Mileage (in kmpl) | Car Price (in cr) |
|---|---|
| 7.5 | 9.25 |
| 10 | 6.5 |
| .... | ..... |

Formulas in the middle:

$$MAE = \frac{1}{N}\sum_{i=1}^{N} |y_i - \hat{y}|$$

$$MSE = \frac{1}{N}\sum_{i=1}^{N} (y_i - \hat{y})^2$$

$$RMSE = \sqrt{MSE} = \sqrt{\frac{1}{N}\sum_{i=1}^{N} (y_i - \hat{y})^2}$$

$$R^2 = 1 - \frac{SS_{residual}}{SS_{Total}}$$ (in a box)

Model 1: $CarPrice = 8.5 + 0.5\,Mileage - 1.5\,Mileage^2$

Model 2: $CarPrice = -5.5 + 1.5\,Mileage$

Ink (green): MAE, MSE and RMSE are underlined, and so are $|y_i - \hat{y}|$, $(y_i -
\hat{y})^2$ and the sum under the square root. Above $SS_{residual}$ is written "$y -
\hat{y}$" (the hats are hard to make out); beside $SS_{Total}$ is written "$y - \bar{y}$".
Under the Unseen Data table, a small sketch: two axes, crosses scattered above and below
a dashed line that runs through them (a fitted line among the points).

Picture: two tables and formulas, all typed above. The ink sketch is small.

## Slide 67: Evaluation of Linear Regression Model (R-squared)

The words "R-" (top right) and "squared" (top left) are the slide's subtitle, split
across the page: "R-squared".

Left table: the same training data as slide 66 (Mileage 9.8, 9.12, 9.5, 10, ...; Car Price
10.48, 1.75, 6.95, 2.51, ...).

Right table: one column "Car Price (in cr)" with 10.48, 1.75, 6.95, 2.51, and a last row
"Mean Y".

Text, with formulas:

- variation in 'y' that is explained by a regression model (in red):
  $explained\ variation = \hat{y} - \bar{y}$
- variation in 'y' that is not captured/explained by a regression model (in red):
  $unexplained\ variation = y - \hat{y}$
- $total\ variation = (y - \hat{y}) + (\hat{y} - \bar{y}) = (y - \bar{y})$

$$R^2 = 1 - \frac{SS_{residual}}{SS_{Total}}$$ (in a box)

$$SS_{explained} = \sum_{i=1}^{n} (\hat{y}_i - \bar{y})^2$$

$$SS_{residual} = \sum_{i=1}^{n} (y_i - \hat{y}_i)^2$$

$$SS_{Total} = \sum_{i=1}^{n} (y_i - \bar{y})^2$$

where

- $SS_{explained}$ = explained variation sum of squares
- $SS_{residual}$ = unexplained variation sum of squares
- $SS_{Total}$ = total variation sum of squares

Model 1: $CarPrice = 8.5 + 0.5\,Mileage - 1.5\,Mileage^2$

Bullets (in red):

- variation that is explained by a regression model
- measures the goodness of fit of a regression model

Ink (red and green):

- Top right, a sketch: axes (green), crosses scattered (green), a flat red line through
  them and a steeper thick red line through the crosses. The flat line is labelled
  "worst" (the mean line). Beside it: "=> $y - \hat{y}$ (as small as possible)".
- The fraction $SS_{residual}/SS_{Total}$ in the box is ringed with a dashed red line.
  Above it: "1 => $SS_r$ = = $SS_{total}$" (the reading of the middle sign is unsure).
- Three lines in red, pointing from the box: "$R^2 = 1$ => Perfect fit", "$R^2 = 0$ => no
  better ..." (the last word or two cannot be read; probably "than the mean"), "$R^2 < 0$
  => worst than the mean line".
- In Model 1, a red "2" is written over the 5 of "1.5", so it may read 1.2; the typed
  slide says 1.5.
- Green: $SS_{residual}$ marked "(1)", $SS_{Total}$ marked "(2)", and to the right
  "$SS_r / SS_T$". Under $\bar{y}$ in $SS_{Total}$: "mean" and "average" (red).
- Bottom right, red: "less" over "cost", like a fraction (meaning unclear: perhaps "less
  cost" for a smaller residual).

Picture: the formulas are typed above; the ink sketch of the mean line against a fitted
line, with the three readings of $R^2$, is worth keeping.

## Slide 68: Linear Basis Models

Section divider. Title "Linear Basis Models" (dark red), and at the bottom (blue):

What if output is a non-linear function of input vector?

Ink: "non-linear" is underlined in red.

Picture: none.

## Slide 69: Polynomial Regression

Four plots in a 2 by 2 grid, each with $x$ from 0 to 1 across and $t$ from -1 to 1 up. In
each, ten blue circles (data points), a green curve (one period of a sine wave, the true
function) and a red curve (the fitted polynomial of order $M$):

- $M = 0$: the red fit is a flat line near 0.2.
- $M = 1$: the red fit is a straight line sloping down.
- $M = 3$: the red fit follows the green sine wave closely.
- $M = 9$: the red fit passes through every point but swings wildly between them and off
  the plot at both ends.

(These are the well-known plots from Bishop's Pattern Recognition and Machine Learning,
cited on slide 94.)

Ink (red and purple):

- A red cross above the $M = 0$ and $M = 1$ plots; a red tick above $M = 3$ and $M = 9$.
- In $M = 1$, red circles round the four points the line passes close to.
- In $M = 3$, short red strokes join some points to the curve (the errors), and across
  the plot: "$y = \theta_0 + \theta_1 x_1 + \theta_2 x^2 + \theta_3 x^3$", underlined in
  purple, and "approximately", underlined in red and purple.
- In $M = 9$: "Exact fit level", underlined in red and purple.
- Purple arrows point at the $M = 3$ plot and from it to the $M = 9$ plot.

Picture: worth keeping. It shows underfitting ($M$ = 0, 1), a good fit ($M$ = 3) and
overfitting ($M$ = 9) on the same data.

## Slide 70: Linear Basis Function Models

- The inputs **X** for linear regression can be:
  - Original quantitative inputs
  - Transformation of quantitative inputs
    - e.g. log, exp, square root, square, etc.
  - Polynomial transformation
    - example: $y = \beta_0 + \beta_1 x + \beta_2 x^2 + \beta_3 x^3$
  - Basis expansions
  - Dummy coding of categorical inputs
  - Interactions between variables
    - example: $x_3 = x_1 \cdot x_2$

In a blue box: This allows use of linear regression techniques to fit non-linear
datasets.

Three tables on the right.

Table 1 (an input after an exp transformation):

| Input X | Output Y |
|---|---|
| exp(2) | .... |
| exp(4) | |
| exp(6.3) | |
| exp(9.2) | |

Table 2 (a polynomial transformation):

| X: No. of Years of Experience (in Years) | $X^2$ | Y: Salary Of the Employee (in Lakhs) |
|---|---|---|
| 1 | 1 | 2 |
| 2 | 4 | 3 |
| 3 | 9 | 4 |
| 4 | 16 | 5 |
| 5 | 25 | 6 |

Table 3 (dummy coding of a categorical input):

| X1 = Graduate | X2 = PostGraduate | X3 = Others | Y: Salary Of the Employee |
|---|---|---|---|
| 0 | 0 | 1 | 2 |
| 1 | 0 | 0 | 3 |
| 0 | 0 | 1 | 4 |
| 0 | 1 | 0 | 5 |
| 1 | 0 | 0 | 6 |

Ink (purple): the title, "Transformation", "log", "exp", "square root", "square",
"Polynomial" and "Dummy" are underlined. Under "Basis expansions" is written "onehot",
and after it "-> coding" (one-hot coding). A tick above each of X1, X2 and X3 in table 3.

Picture: the three tables, typed above.

## Slide 71: Linear Basis Function Models

Example: an M-th order polynomial function of one dimensional feature x:

$$y(x, \mathbf{w}) = w_0 + \sum_{j=1}^{M} w_j x^j$$

where $x^j$ = j-th power of x

$$y(x, \mathbf{w}) = w_0 + w_1 x + w_2 x^2 + \dots + w_M x^M = \sum_{j=0}^{M} w_j x^j$$

$$y(\mathbf{x}, \mathbf{w}) = \sum_{j=0}^{M-1} w_j \phi_j(\mathbf{x}) = \mathbf{w}^T \phi(\mathbf{x})$$

$\Phi_j(x)$ are known as *basis functions*. Typically, $\Phi_0(x) = 1$, so that $w_0$ acts
as a bias. In the simplest case, we use linear basis functions: $\Phi_d(x) = x_d$.

They are called linear models because this function is linear in **w**. (in red)

Table (top right), the same as table 2 on slide 70:

| X: No. of Years of Experience (in Years) | $X^2$ | Y: Salary Of the Employee (in Lakhs) |
|---|---|---|
| 1 | 1 | 2 |
| 2 | 4 | 3 |
| 3 | 9 | 4 |
| 4 | 16 | 5 |
| 5 | 25 | 6 |

Ink (purple):

- $x^j$ in the first formula is circled, with an arrow to "$\phi_j(x)$".
- Above the $X^2$ column: "square"; under its heading: "$\phi(x)$". A small cross above
  the X column. Short strokes under the first rows of the X and $X^2$ columns.
- $\phi_j(\mathbf{x})$ in the last formula is underlined.
- Below the second formula: "sigmoid [ ]", an empty bracket (another choice of basis
  function, to be filled in).
- "$x_0$ = " followed by a column of 1s in a bracket (the bias input is 1 for every row).
- "$\Phi_j(x)$" and "$\Phi_0(x) = 1$" are underlined.

Picture: formulas and the table, typed above.

## Slide 72: Linear Basis Function Models - Examples

Three plots side by side, each with x from -1 to 1 across and a family of coloured curves:

- Polynomial basis functions: $\phi_j(x) = x^j$. The plot shows the powers of x: a
  straight line, a parabola and higher powers, all passing through (0, 0) and flattening
  near 0 as the power grows. These are global; a small change in x affect all basis
  functions.
- Gaussian basis functions:
  $$\phi_j(x) = \exp\left\{-\frac{(x - \mu_j)^2}{2s^2}\right\}$$
  The plot shows about a dozen bell curves of height 1, evenly spaced along x. These are
  local; a small change in x only affect nearby basis functions. $\mu_j$ and $s$ control
  location and scale (width).
- Sigmoidal basis functions: where
  $$\phi_j(x) = \sigma\left(\frac{x - \mu_j}{s}\right), \qquad \sigma(a) = \frac{1}{1 + \exp(-a)}.$$
  The plot shows about a dozen S-shaped curves rising from 0 to 1, each shifted along x.
  Also these are local; a small change in x only affect nearby basis functions. $\mu_j$
  and $s$ control location and scale (slope).

Ink (purple): the three headings and the $x^j$ and Gaussian formulas are underlined.

Picture: worth keeping. It shows what the three kinds of basis function look like.

## Slide 73: Notion of Bias - Variance

Section divider. Only the title "Notion of Bias - Variance" (dark red).

Picture: none.

## Slide 74: Quality of Fit

Three small plots of Price (up) against Size (across), each with the same five red
crosses rising and levelling off, and a blue fitted curve:

1. A straight line, $\theta_0 + \theta_1 x$: Underfitting (high bias). It misses the bend.
2. A curve that rises and levels off, $\theta_0 + \theta_1 x + \theta_2 x^2$: Correct fit.
3. A wiggly curve through every cross, $\theta_0 + \theta_1 x + \theta_2 x^2 + \theta_3 x^3
   + \theta_4 x^4$: Overfitting (high variance).

**Overfitting:**

- The learned hypothesis may fit the training set very well ($J(\boldsymbol{\theta})
  \approx 0$)
- ...but fails to generalize to new examples

Based on example by Andrew Ng

Ink (purple): "high bias" above plot 1, marked "(1)"; "(2)" above plot 2 with a short word
after it (perhaps "ok"); "(3)" and "high variance" above plot 3. Arrows point at plot 1's
formula and at "Correct fit". "Size", "Underfitting", "high bias", "Correct fit",
"Overfitting" and the $\theta_4 x^4$ term are underlined.

Picture: worth keeping. The three fits side by side are the standard picture of bias and
variance.

## Slide 75: How to experiment on Model Complexity ?

A chart. Across: Model Complexity, from Low to High. Up: Prediction Error. Two curves:

- Training Sample (cyan): falls steadily as complexity grows.
- Test Sample (red): falls at first, reaches a lowest point in the middle, then rises
  again.

Top left: "High Bias, Low Variance" with an arrow pointing left. Top right: "Low Bias,
High Variance" with an arrow pointing right.

Ink (red):

- At the left end, a brace between the two curves (they start close together).
- Two dotted vertical lines near the middle, where the training curve keeps falling but
  the test curve has nearly levelled.
- "underfitting" under Low, with an arrow pointing right; "overfitting" under High, with
  an arrow pointing left.
- "Bias" and "Variance" in the top labels are underlined.
- To the right, a list: "overcoming overfitting: (1) Increase the sample (2) Decrease the
  complexity (3) Terminate the model Early".

Picture: worth keeping. The U-shaped test error against the falling training error is the
key chart for choosing model complexity, and the ink lists the three remedies that the
next slides cover.

## Slide 76: Handling Overfitting - Way 1

Increase in Size of the data set reduces the over-fitting problem

Two plots, $x$ from 0 to 1 across, $t$ up, green sine curve (true function), blue circles
(data), red curve (a high-order polynomial fit):

- $N = 15$: the red fit wanders away from the green curve, with a sharp wiggle near the
  right end.
- $N = 100$: the red fit lies almost on the green curve.

Ink (red): "data set" underlined; $N = 15$ and $N = 100$ underlined.

Picture: worth keeping. The same model fitted to 15 and to 100 points shows that more data
tames overfitting.

## Slide 77: Effect of Training Size on Over fitting

Subtitle (blue): Problem Type 4 : Interpretation of the Model Fit

- Size of training dataset needs to be large to prevent when higher order model is used.

Two learning curves. Across: Training set size, 0 to 80. Up: RMSE, 0 to 3.0. Red line:
Training set. Blue line: Validation set.

- Lower order model (left): the training error rises from 0 to about 1.7; the validation
  error falls from about 2.4 to about 1.8. The two meet early and stay close, both high.
- Higher order model (right): the training error stays at 0 up to about 10 points, then
  rises to about 0.8; the validation error is off the chart (above 3) for small sizes,
  then falls to about 1.1. The gap between the curves is wider, but both end lower than
  the lower order model.

Ink (red): "Interpretation", "large", "model is used", "Lower order model" and "Higher
order model" are underlined; an arrow points at the left plot's curves. Under the left
plot: "$x^2$"; under the right plot: "$x^3$" (the order of each model).

Picture: worth keeping. The two learning curves show how training size affects a simple
and a complex model.

## Slide 78: Polynomial Fitting can lead to Overfitting

Subtitle: Handling Overfitting - Way 2 - Reduce the complexity of the model

- Underlying target function is quadratic
- Linear model results in under fitting with large bias
- Polynomial of order 300 results in a large variance

A chart: $x_1$ from -3 to 3 across, $y$ from 0 to 10 up. Blue dots (data) that follow a
U shape. Three fits, per the legend: 300 (thin green line that zigzags wildly and shoots
off the chart at both ends), 2 (dashed blue curve that follows the U), 1 (red straight
line rising left to right).

Ink (red): "complexity" underlined; the legend entry "2" is circled; "1" is underlined.

Picture: worth keeping. Degree 1, 2 and 300 on the same data show underfitting, a good
fit and overfitting.

## Slide 79: Handling Overfitting - Way 3

Early Stop the Training

A chart. Across: Epoch, 0 to 500. Up: RMSE, 0.5 to 4.0. Blue solid line: Validation set.
Red dashed line: Training set. Both fall fast at first. The training error keeps falling
slowly to about 0.7. The validation error reaches its lowest, about 1.15, near epoch 240,
marked by a black arrow labelled "Best model", then rises slowly to about 1.4. A dotted
horizontal line marks the lowest validation error.

Ink (red): "Overfitting" in the title underlined. At the left, a brace between the two
curves at about 1.2 and 0.9. Two dashed vertical lines, near epoch 180 and at the best
model. Arrows along the epoch axis point towards the best model from both sides. At the
start of the axis: "less complex".

Picture: worth keeping. It shows where to stop training: where validation error is lowest.

## Slide 80: (no title)

A blank slide with only handwriting, about coursework rather than the topic.

Ink (red): "Assignment - 1 [5M]"; "10 questions - Python code & ..." (the last word is
hard to read; perhaps "O/P", output); "0.5M" underlined; "=> webinar - 1" underlined.

Picture: none worth keeping (course admin).

## Slide 81: Regularization

Section divider. Title "Regularization" (dark red), and under it:

(*This notion is common for both Linear Regression - Module 3 and Logistic Regression -
Module 4)

Ink: a red arrow pointing at the title.

Picture: none.

## Slide 82: Overfitting vs Underfitting

**Overfitting**

- Fitting the data too well
  - Features are noisy / uncorrelated to concept

**Underfitting**

- Learning too little of the true concept
  - Features don't capture concept
  - Too much bias in model

Two charts, both with 0 to 1 on each axis. Under Overfitting: a grey line that swings up
and down between 0 and 1 about ten times. Under Underfitting: a grey straight line rising
gently from 0.3 to 0.6.

Ink (red): "Overfitting" and "Underfitting" underlined.

Picture: worth keeping, but only as a simple contrast: a wild curve against a flat line.

## Slide 83: Regularization

- A method for automatically controlling the complexity of the learned hypothesis
- **Idea**: penalize for large values of $\theta_j$
  - Can incorporate into the cost function
  - Works well when we have a lot of features, each that contributes a bit to predicting
    the label
- Can also address overfitting by eliminating features (either manually or via model
  selection)

Ink (green, red and blue):

- Green, at the top: "$y = \theta_0 + \theta_1 x_1$", with arrows: "weights $\theta$s",
  "slope".
- Three red sketches on the right, each a pair of axes with a line and green guide lines
  showing how far y moves for a step in x:
  - "linear growth": a line at 45 degrees, with a step of 1 across giving a step of 1 up.
  - "(1) steep slope": a steep red line next to a shallower blue one; the same step in x
    moves y much more on the red line.
  - "small slope": a shallow red line; a step in x moves y only a little.
- "(2)" in red beside the last bullet. $\theta_j$ is underlined in green.
- Blue, at the bottom: "low slope -> less sensitivity", "high slope -> high
  [sensitivity]", with a bracket under "high" leading to "overfitting".

Picture: worth keeping for the ink: the slope sketches explain why large weights mean a
model that is too sensitive.

## Slide 84: Regularization

- Linear regression objective function

$$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)^2 + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$$

A bracket under the first term reads "model fit to data"; one under the second reads
"regularization".

- $\lambda$ is the regularization parameter ($\lambda \ge 0$)
- No regularization on $\theta_0$!

Ink:

- Red, at the top: "Ridge Regression -".
- Blue: "objective" and $J(\boldsymbol{\theta})$ underlined; an arrow from $\lambda$ to
  "hyperparameter"; an arrow from $\theta_j^2$ to "Square of weight"; "SSE" under "model
  fit to data"; an arrow pointing up at "regularization". Red: $j=1$ underlined, and
  "$x_0 = 1$, $\theta_0$ = intercept" (red arrow, blue text). $\theta_0$ in the last
  bullet underlined.
- Red: "$\theta_j$: ..." (the word after it cannot be read), underlined.
- A worked example, comparing two lines through two points (crosses):
  - Blue sketch: a steep blue line passing exactly through both crosses, and a green
    dashed line with a smaller slope labelled "new fit". Red: "$\lambda = 1$".
  - For the steep line (blue): $J(\theta) = 0 + (1.5)^2 = 2.25$ (no error, slope 1.5).
  - For the new fit (red), with $\lambda = 1$: $J(\theta) = (0.1)^2 + (0.2)^2 + (1)^2 =
    0.01 + 0.04 + 1 = 1.05$ (two small errors, slope 1).
  - So the line with the smaller slope has the lower cost once the penalty is added, even
    though it fits the points less exactly.

Picture: worth keeping for the ink: the worked example (2.25 against 1.05) is the clearest
picture of what the penalty does.

## Slide 85: Understanding Regularization

$$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)^2 + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$$

- Note that $\displaystyle\sum_{j=1}^{d}\theta_j^2 = \|\boldsymbol{\theta}_{1:d}\|_2^2$
  - This is the magnitude of the feature coefficient vector!
- We can also think of this as:
  $$\sum_{j=1}^{d}(\theta_j - 0)^2 = \|\boldsymbol{\theta}_{1:d} - \vec{\mathbf{0}}\|_2^2$$
  - $L_2$ regularization pulls coefficients toward 0

Ink (red): top right, "$|\ |^2$ => $L_2$ norm" and "$|\ |$ => $L_1$ norm", with an arrow
from the penalty term. Under $\theta_j^2$: "slope (squared)". "$(\theta_j - 0)$" and
"$L_2$" underlined.

Picture: none beyond the formulas.

## Slide 86: Understanding Regularization

$$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)^2 + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$$

- What happens if we set $\lambda$ to be huge (e.g., $10^{10}$)?

A plot of Price (up) against Size (across) with five red crosses rising and levelling off,
and under it the model $\theta_0 + \theta_1 x + \theta_2 x^2 + \theta_3 x^3 + \theta_4 x^4$.

Based on example by Andrew Ng

Ink (red): an arrow pointing at $\lambda$ with two words above it, hard to read (perhaps
"Trade off" and "Error"). $\lambda$, $\theta_j^2$ and $10^{10}$ underlined.

Picture: the question only; the answer is on slide 87.

## Slide 87: Understanding Regularization

The same formula and question as slide 86:

$$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)^2 + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$$

- What happens if we set $\lambda$ to be huge (e.g., $10^{10}$)?

The same plot, now with a flat blue line across it at about the height of the middle
crosses. Under the model $\theta_0 + \theta_1 x + \theta_2 x^2 + \theta_3 x^3 + \theta_4
x^4$, blue arrows on the slide point from each of $\theta_1, \theta_2, \theta_3,
\theta_4$ to a blue "0": a huge $\lambda$ pushes every weight but $\theta_0$ to zero, so
the model becomes the flat line $\theta_0$ and underfits.

Based on example by Andrew Ng

Ink (red): "large $\theta$ => high sens." and "$(\theta_j - 0)$". "small $\lambda$ =>"
with a sketch: from one corner, a steep solid line labelled "$\lambda$" (small) and a
shallower dashed line labelled "larger". Under $\theta_1$ and $\theta_2$, short strokes.

Picture: worth keeping. It shows the answer: with a huge $\lambda$ the fit collapses to a
flat line.

## Slide 88: Regularization

Subtitle (red): Ridge Regression / Tikhonov regularization

- Cost Function (in a box):
  $$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)^2 + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$$
- Fit by solving $\min_{\boldsymbol{\theta}} J(\boldsymbol{\theta})$
- Gradient update (in a box; on the left of each line, in blue, the derivative it comes
  from: $\frac{\partial}{\partial\theta_0}J(\theta)$ and
  $\frac{\partial}{\partial\theta_j}J(\theta)$):
  $$\theta_0 \leftarrow \theta_0 - \alpha\frac{1}{n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)$$
  $$\theta_j \leftarrow \theta_j - \alpha\frac{1}{n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)x_j^{(i)} - \lambda\theta_j$$
  A bracket under $-\lambda\theta_j$ reads "regularization".
- We can rewrite the gradient step as (in a red box):
  $$\theta_j \leftarrow \theta_j(1 - \alpha\lambda) - \alpha\frac{1}{n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)x_j^{(i)}$$

(As printed, the second update has $-\lambda\theta_j$ outside the $\alpha$; the rewritten
step, with $(1 - \alpha\lambda)$, matches $-\alpha\lambda\theta_j$.)

Ink (red): "Ridge" and "Tikhonov" underlined. "$\partial J(\theta) / \partial\theta$"
written above the gradient update. After the $\theta_0$ update: "$* x_0$", and to the
right "$x_0 = 1$". The sum in the $\theta_0$ update, the $\frac{\partial}{\partial
\theta_0}$ label and $\theta_j^2$ underlined. A curved arrow from the second update to the
red box. "$(1 - \alpha\lambda)$" underlined and labelled "Ridge"; "$x_j$" beside the red
box. Bottom right: "$L_2$ => squared" and "$L_1$ => absolute".

Picture: formulas only, typed above.

## Slide 89: Regularization

Subtitle (red): Lasso Regression (Least Absolute Shrinkage and Selection Operator
Regression)

- Cost Function
  $$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)^2 + \lambda\sum_{j=1}^{d}|\theta_j|$$
- Fit by solving $\min_{\boldsymbol{\theta}} J(\boldsymbol{\theta})$
- Gradient update (with the same blue derivative labels as slide 88):
  $$\theta_0 \leftarrow \theta_0 - \alpha\frac{1}{n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)$$
  $$\theta_j = \theta_j - \frac{\alpha}{n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)x_j^{(i)} - \alpha\lambda\,\mathrm{sign}(\theta_j)$$
  A label under the last term reads "regularization".

where

$$\mathrm{sign}(\theta_j) = \begin{cases} -1 & \text{if } \theta_j < 0 \\ 0 & \text{if } \theta_j = 0 \\ +1 & \text{if } \theta_j > 0 \end{cases}$$

Ink (red): "Lasso" underlined; $|\theta_j|$ and "$\min J$" underlined; an arrow to
"sign($\theta_j$)", which is underlined, and "signum" written above the sign formula.
Below: "$\theta_j$ -" followed by a box holding "SSE + LASSO" (the update subtracts the
gradient of the error plus the lasso term).

Picture: formulas only, typed above.

## Slide 90: Regularization

Subtitle (red): Elastic Net

- Cost Function
  $$J(\boldsymbol{\theta}) = \frac{1}{2n}\sum_{i=1}^{n}\left(h_{\boldsymbol{\theta}}\left(\boldsymbol{x}^{(i)}\right) - y^{(i)}\right)^2 + r\frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2 + \frac{(1-r)}{2}\lambda\sum_{j=1}^{d}|\theta_j|$$

Control the regularization using **the Mix Ration "r"**:
When,
r = 1, Elastic Net is equivalent to Ridge Regression,
r = 0, it is equivalent to Lasso Regression

(blue, bottom right)
```python
from sklearn.linear_model import ElasticNet
ElasticNet(alpha=0.1, l1_ratio=0.5)
```

("Mix Ration" is as printed: mix ratio. On the slide the first two terms sit in a blue box
and the last term is pasted on beside it.)

Ink (red): "Elastic Net" underlined; a tick above each penalty term; "Ridge" under the
$\theta_j^2$ term and "Lasso" under the $|\theta_j|$ term; "r" in "$+ r$" underlined.
After the r = 1 line: "> 0 to < 1" (r normally lies between 0 and 1).

Picture: formulas only, typed above.

## Slide 91: How to choose the right Regularization?

Subtitle (red): Common Usage & Observation

- L1 regularization has the ability to set some coefficients to 0 exactly leading to a
  *sparse* model
- L1 regularization helps in feature selection by eliminating the features that are not
  important
- **L1 cannot be used efficiently in gradient-based approaches since it is
  not-differentiable unlike L2**
- L2 will in general lead to small magnitudes of weights but not exactly 0.
- Elastic net - Prefer in Highly correlated features

Ink (red): "irrelevant coefficients" written above "coefficients to 0"; "L1" and "to 0"
underlined.

Picture: none.

## Slide 92: Numerical Exercise - For Student Practice

Fit a linear regression. Show only the first iteration of Gradient descent algorithm
using learning rate of **0.02** for the following data, if the Relative Risk of Coronary
Heart Disease is believed to be only linearly dependent on BMI as well as Diastolic
Pressure. Assume the intercept of the regression model as **5** and the slope of
independent variables as **-0.03 (negative)**.

| Patient | Systolic Pressure mm Hg | Diastolic Pressure mm Hg | BMI | Waist Circumference Threshold cm | RR-CHD (Relative Risk of Coronary Heart Disease) |
|---|---|---|---|---|---|
| 1 | 140 | 80 | 35 | 100 | 1.81 |
| 2 | 120 | 80 | 25 | 80 | 1.22 |
| 3 | 130 | 100 | 30 | 60 | 1.71 |

(in red) Apply a regularization on the same problem with regularization constant 5 and
apply GD for 2 iterations & interpret the results. Try both ridge regression as well as
lasso regression. Below equation is changed only for ridge regression. Students must
apply appropriate GD update equation changes for this problem.

**Steps:**

1. Identification of the equations $y = w_0 + w_1 X_1 + w_2 X_2$
2. Cost function & derivative
   1. $w_0' = w_0 - \frac{1}{3} \cdot \text{learning rate} \cdot \sum (w_0 + w_1 X_1 + w_2 X_2 - y)$
   2. $w_1' = w_1 \cdot (1 - \text{learning rate} \cdot \text{regularization constant}) - \frac{1}{3} \cdot \text{learning rate} \cdot \sum (w_0 + w_1 X_1 + w_2 X_2 - y) \cdot x_1$
   3. $w_2' = w_2 \cdot (1 - \text{learning rate} \cdot \text{regularization constant}) - \frac{1}{3} \cdot \text{learning rate} \cdot \sum (w_0 + w_1 X_1 + w_2 X_2 - y) \cdot x_2$
3. Apply the equations

(The part "(1 - learning rate * regularization constant)" is in blue on the slide. The
$\frac{1}{3}$ is $\frac{1}{n}$ for the 3 patients.)

Ink (red): "$\alpha = 0.02$", "$\theta_0 = 5$", "$\theta_1 = \theta_2 = -0.03$" at the
left; "0.02", "5" and "-0.03" underlined. A tick above "Diastolic Pressure" and above
"BMI" (the two inputs used); "y" above RR-CHD. "$\lambda = 5$" above "constant 5";
"ridge" and "lasso" underlined. A tick beside each of the three update equations. Under
"(1- learning rate * regularization constant)": "$1 - \alpha\lambda$".

Picture: the table and steps, typed above.

## Slide 93: Python Lab Exercise - For Student Practice

Go to your virtual lab file under: Machine Learning -> LabCapsule 2 Linear _ Polynomial
Regression -> 3 Polynomial Regression

Download ML_Lab 5 PolynomialRegression.ipynb

Try to change the degree to {2, 5, 7, 10} in the below function line:
`PolynomialFeatures(degree=3)`

Observe and interpret on the performance of the training data

(in red) Note: Training vs Test Data split is not coded in this implementation. Below are
the suggestions to experiment further:

- Add few hundreds of data (Use synthetic data generation python libraries available :
  Refer here ) ("Refer here" is a link on the slide)
- Split the data into 80% train vs 20% test set
- Built the polynomial model using above four different degree on training set
- For each of the model apply in the test set
- Find the MSE for both training data and separately for test data
- Plot the four experiment results in a plot and interpret the notion of overfit vs
  underfit
- Suggest which degree is a best fit .

(The arrows in the lab path show as empty boxes in the picture; the embedded text has
arrows.)

Picture: none.

## Slide 94: References

- T1 - Chapter 1 - Machine Learning, Tom Mitchell
- Chapter 1, 2 - Introduction to Machine Learning, 2nd edition, Ethem Alpaydin
- R1 - Chapter #1, #3, #4 (Christopher M. Bhisop, Pattern Recognition & Machine Learning)
  & Refresh your MFDS course basics

("Bhisop" is as printed: Bishop. MFDS is another course of the programme.)

This slide is a blurry picture in the PDF; no embedded text.

Picture: none.

## Slide 95: Thank you !

Closing slide: "Thank you !"

Picture: none.

**Pictures worth keeping:** 67 (ink: mean line against fitted line, and the readings of
$R^2$), 69 (polynomial fits $M$ = 0, 1, 3, 9), 72 (polynomial, Gaussian and sigmoid basis
functions), 74 (underfit, correct fit, overfit), 75 (training and test error against
model complexity, with the three remedies in ink), 76 (N = 15 against N = 100), 77
(learning curves, lower and higher order model), 78 (degree 1, 2 and 300 fits), 79 (early
stopping), 82 (overfit and underfit curves), 83 (ink: slope and sensitivity sketches), 84
(ink: worked ridge cost example, 2.25 against 1.05), 87 (huge $\lambda$ gives a flat line).
