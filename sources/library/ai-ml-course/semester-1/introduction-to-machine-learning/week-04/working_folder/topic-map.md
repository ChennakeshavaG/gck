# Topic map: Machine Learning, week 4 (lecturer B, 2026-11-21)

State: proposed, waiting for the owner's go-ahead.

Sources: `transcript.md` (00:00:05 to 02:09:40, seven parts). Slides: "R slide N" is the
regression deck, typed out in `../../week-03/working_folder/slides.md` with pictures in
`../../week-03/working_folder/slides/`; this week taught R slides 16 to 79. No handwritten
notes.

Every post: `date: 2026-11-21`, title starting `[Draft] `, picture first with the `visuals`
skill, about 2,000 to 2,500 words, voice as week 1 post 01. Posts sit in
`src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/`.

The owner's standing wish (2026-12-05): nothing said in the lecture is left out. Every
explanation, example and student question goes into a post; course administration goes on
the week page under "Course notes". There is no "Left out" list.

The lecture runs in one line: the cost curve has a lowest point (01); it can be found by a
formula (02) or step by step (03, 04, 05, 06); the fitted model is then scored (07); a
curve can be fitted in place of a line (08); and a model can fit too little or too much
(09).

## 01 `01-finding-the-lowest-point.md`: Finding the lowest point: slope, minima and the cost surface

- Transcript: 00:00:05 to 00:16:40, and 00:41:36 to 00:46:30 (the cost surface, hills and
  valleys, two questions). Slides: R 16 to 21, 31 to 34.
- Headings: Where this sits (week 3 ended on a convex cost curve; now find its bottom) /
  The slope of a curve at a point (tangent; rise over run; the tan of the angle) / What
  the slope says: positive, negative, zero / Maxima and minima / The rule: positive slope,
  move left; negative slope, move right / Local and global minima, and why the start
  matters / Two parameters: the bowl and its contour lines / Why a convex cost is good news.
- Tools: refresher on derivative as slope of the tangent, and on tan for angles below and
  above 90 degrees (corrected values); figure of a curve with tangents at three points
  (falling, flat, rising); figure of the rule as arrows on the J curve; side-by-side of a
  convex bowl against a curve with several valleys, two starts ending in different
  valleys; figure of a 3D bowl beside its contour map with the same point marked on both;
  canvas demo: drag a point along J and see the tangent, its slope and the arrow that says
  which way to move.
- Kept questions: what the global minimum and maximum are for (00:07:08); is the minimum
  taken to reduce the error (00:44:21); what this means for real data, where is the "real
  world problem" (00:44:34); what the third axis of the surface is (00:44 to 00:46).
- Corrections to give without comment: at a minimum the slope turns from negative to
  positive (said the other way); tan values past 90 degrees.
- Added: why linear regression's cost has no local minima (it is a bowl), so the worry
  about the start applies to other models; reading contour lines like a height map.
- Builds on: week-03/10-the-cost-function (J, convex, global and local minimum: reminder
  and link), week-03/09 (slope, theta).

## 02 `02-the-closed-form-solution.md`: The closed form solution: the best line from one formula

- Transcript: 00:16:40 to 00:37:00. Slides: R 22 to 28.
- Headings: The idea: set the slope of the cost to zero and solve / The data as a matrix
  and a vector (rows, columns, sizes) / The column of ones for $x_0$ / From one feature to
  d features / A tiny example: three rows, two unknowns / The cost in matrix form / The
  formula $\theta = (X^T X)^{-1} X^T y$, step by step / Worked example: years of
  experience and salary / When the formula cannot be used, or costs too much.
- Tools: refresher on matrix, transpose, matrix product and inverse at the point of use,
  each with a 2 by 2 example; drawn figure of X, theta and y with their sizes; step panels
  of the worked salary example (build X, $X^T X$, its inverse, $X^T y$, theta = [1, 1]);
  the derivation lined up on the equals sign; figure of what "singular" means (two columns
  that say the same thing); table: closed form cost as d grows; canvas demo: drag data
  points and the closed form line follows at once, with theta shown.
- Kept questions: is all the training data taken together in one equation (00:35:43); so
  there is no iteration, just one calculation (00:36:06).
- Corrections: $X\theta$ (said as X transpose theta); it is $X^T X$ that must be invertible;
  n should be well above d; slide 28 prints -0.2 for 0.2.
- Added: the pseudo inverse in two sentences; why inverting a d by d matrix grows as
  $d^3$; a short Python line with numpy, since the field's tool is the point here.
- Builds on: week-03/09 (theta^T x, x_0 = 1, dot product), week-03/10 (J), week-02/07
  (IID), week-01/05 (redundant feature), week-02/09 (small n, large p).

## 03 `03-gradient-descent.md`: Gradient descent: walking down the cost curve

- Transcript: 00:37:00 to 00:41:36, 00:46:30 to 01:03:00. Slides: R 29, 30, 35 to 48.
- Headings: The idea: start anywhere, step downhill, repeat / Why the cost has a half in
  front / One step: the update rule $\theta := \theta - \alpha \, dJ/d\theta$ / Why the
  minus sign does the right thing on both sides / The housing example: each step on the
  contour map is a new line / The learning rate $\alpha$: too small, too large, about right
  / How the learning rate changes the fitted line / When to stop.
- Tools: step panels of three updates on the J curve with numbers; figure of the minus
  sign at work left and right of the minimum (the 1.73 example); paired panels of a point
  moving on the contour map and the line it gives on the house data (made-up data of the
  same shape); small multiples of three learning rates; canvas demo: slider for alpha and
  a step button, showing the path on J and the line, including overshoot and divergence.
- Kept questions: on the contour plot theta one is not zero at the centre (00:52:16); is
  0.01 a default for alpha, how is it chosen (01:00:49); the repeated step-size question
  (00:57:18).
- Corrections: theta_0 read off the plot is about 250.
- Added: the analogy of walking downhill in fog, one line; alpha as a hyperparameter with
  a link; that the steps shrink by themselves near the bottom because the slope shrinks.
- Builds on: post 01 (slope, the rule), week-03/10 (J, the half), week-02/06
  (hyperparameter).

## 04 `04-the-gradient-and-the-full-algorithm.md`: The gradient, worked out, and the full algorithm

- Transcript: 01:03:00 to 01:15:44. Slides: R 49 to 53.
- Headings: What has to be computed: one partial derivative per parameter / The chain rule,
  refreshed / Deriving $\partial J / \partial \theta_j$ step by step / The update for
  $\theta_0$ and for $\theta_1$ / Update all parameters at once / Testing for convergence:
  the L2 norm and the threshold epsilon / L1 and L2 norms / Why feature scaling makes
  gradient descent faster / What else affects convergence.
- Tools: refresher on partial derivative and chain rule with one small example each; the
  derivation in aligned steps, each line with a plain-words note; figure of simultaneous
  against one-at-a-time update on two numbers; figure of the L1 and L2 length of one
  vector; side-by-side contour maps, stretched ellipses against round ones, with the path
  on each; Java snippet of the loop (compute all gradients, then assign); canvas demo: the
  same descent on unscaled and scaled features.
- Kept questions: what epsilon is, a constant or something else (01:09:54).
- Corrections: epsilon (said as eta); the learned numbers are thetas (said as alphas).
- Added: the L1 and L2 norms worked on one vector (set as homework in class); gradient as
  the vector of all partial derivatives, named.
- Builds on: post 03, week-03/06-feature-scaling, week-03/10.

## 05 `05-one-step-by-hand.md`: One step of gradient descent, by hand

- Transcript: 01:15:44 to 01:27:20. Slides: R 53 to 57.
- Headings: The problem: three patients, two features, one target / Step 1: predictions
  with the starting parameters / Step 2: the errors / Step 3: the three updates / What
  changed, and which way / What the size of a coefficient says / Who does this in practice.
- Tools: the whole iteration as drawn step panels with every number (updates to 5.0016,
  0.0476 and 0.1793), recomputed; drawn table of the data with the column of ones; figure
  of the three parameters before and after; canvas demo: a "next step" button that runs
  further iterations and shows J falling.
- Kept questions: nobody does this by hand, so can the weights still be seen in a
  library's model (01:25:14); what the column of 1s under theta_0 is (01:26:39).
- Corrections: the notebook's 0.68 is 0.63; a large weight means a feature matters more
  only when features are on the same scale.
- Added: the cost J before and after the step, to show it fell; a second iteration in the
  demo.
- Builds on: posts 03 and 04, week-03/09 (x_0 = 1).

## 06 `06-batch-stochastic-and-mini-batch.md`: Closed form or gradient descent, and three ways to descend

- Transcript: 01:27:20 to 01:39:15. Slides: R 58 to 64.
- Headings: Closed form against gradient descent / What "one step" uses: all rows, one
  row, or a few / Batch gradient descent / Stochastic gradient descent / Mini-batch
  gradient descent / How each path looks on the way down / Choosing among so many methods.
- Tools: comparison table of closed form and gradient descent; figure of one data table
  cut three ways (whole, one row, small groups); small multiples of the three paths on one
  contour map; table of the three kinds (rows per step, cost per step, smoothness, when to
  use); canvas demo: pick batch, stochastic or mini-batch and watch the path.
- Kept questions: there seem to be many approaches, how do they relate (01:36:12); class
  solves one example, but how is this done on real problems (01:37:00).
- Added: the word epoch defined; that stochastic steps can use data too large for memory.
- Builds on: week-02/04-batch-mini-batch-and-online-learning (reminder and link: there the
  idea, here the mechanics), post 02, post 03.

## 07 `07-scoring-a-regression-model.md`: Scoring a regression model: MAE, MSE, RMSE and R-squared

- Transcript: 01:39:15 to 01:48:30. Slides: R 65 to 67, and R 11 again.
- Headings: Why a separate score, when the cost already exists / Mean absolute error / Mean
  squared error / Root mean squared error / Which to use / R-squared: how much better than
  the mean line / Residual and total sums of squares / Why the mean line is the baseline.
- Tools: one small data set scored three ways as a drawn worked example; figure of the
  same residuals as bars (MAE) and as squares (MSE); figure of the two sums of squares,
  distances to the line against distances to the mean; number line for R-squared from 0
  to 1 with what each end means; canvas demo: tilt a line and watch all four numbers.
- Kept questions: the residual and total parts explained again (01:42:57); is the residual
  the same difference as before (01:46:11); should the denominator be larger than the
  numerator (01:46:22); the mean feels like a good line, so why call it the worst (01:47:09).
- Added: R-squared can go below 0 for a line worse than the mean; units of each measure.
- Builds on: week-03/10 (residual, SSE, MSE, the tips), week-02/06 (training and test set).

## 08 `08-polynomial-regression-and-basis-functions.md`: When a line does not fit: polynomial regression and basis functions

- Transcript: 01:48:30 to 01:59:44. Slides: R 68 to 72.
- Headings: Data that bends / A polynomial of degree M / Degree 0, 1, 3 and 9 on the same
  points / Why a close fit beats an exact one / The other route: transform the data / Basis
  functions: polynomial, Gaussian, sigmoid / Why it is still linear regression.
- Tools: small multiples of the four fits on ten points; figure of a log transform
  straightening a curve; figure of the three basis function shapes; drawn example of one x
  turned into the columns x, x squared, x cubed; canvas demo: a slider for the degree.
- Kept questions: are log and exponential transforms meant to lower the degree, how are
  they used (01:56:15).
- Corrections: the degree 3 equation is cubic (said as quadratic).
- Added: "linear" means linear in the parameters, with the reason the closed form and
  gradient descent still work unchanged.
- Builds on: week-03/09 (polynomial regression, basis function: named there, taught here),
  post 02, week-03/07 (feature construction and transformation).

## 09 `09-bias-variance-and-overfitting.md`: Fitting too little and too much: bias, variance and overfitting

- Transcript: 01:59:44 to 02:07:30. Slides: R 73 to 79.
- Headings: Three fits of the same data / Bias and variance, in plain words / Training error
  and test error as the model grows / Handling overfitting: more data / A simpler model /
  Early stopping / Handling underfitting / What comes next: regularization.
- Tools: side-by-side of an underfit, a good fit and an overfit; figure of the two error
  curves against model complexity with the best point marked; small multiples of a degree
  9 fit on 10, 15 and 100 points; figure of training and validation error over
  iterations with the stopping point; canvas demo: a complexity slider with both errors.
- Kept questions: none on the topic (the two after the close are about the exam: week page).
- Corrections: the third way is early stopping (said as "reduce the complexity").
- Added: the dartboard picture of bias and variance; that the gap between the two errors
  is the sign to watch.
- Builds on: week-02/05 (overfitting, noise), week-02/06 (generalization, regularization,
  validation set), post 08.

## Week page: Course notes

- 00:00:05, how the session will run.
- 00:30 to 00:31, the closed form derivation is not asked in the exam; knowing when to use
  it is.
- 01:10 to 01:11, homework on L1 and L2 norms, with the remark that it is asked in
  interviews (the norms themselves are in post 04).
- 01:58:57, formulas such as the sigmoid and basis functions would mostly be given; the
  paper is set by about eight to ten faculty.
- 02:07:43 and 02:08:48, about 80 percent problems and 20 percent concepts; no proofs or
  derivations.

## Shared terms

Each term is defined in one post; the others give a reminder and a link.

| Term | Post |
| --- | --- |
| tangent, derivative as slope, maximum, minimum | 01 |
| cost surface, contour line | 01 |
| local minimum, global minimum (reminder; first met in week-03/10) | 01 |
| closed form solution, normal equation | 02 |
| matrix, transpose, inverse, singular matrix, pseudo inverse | 02 |
| design matrix X | 02 |
| gradient descent, update rule, iteration | 03 |
| learning rate | 03 |
| convergence, stopping rule | 03 (the idea); 04 (the test) |
| partial derivative, chain rule, gradient | 04 |
| simultaneous update | 04 |
| L1 norm, L2 norm, epsilon | 04 |
| coefficient size as importance | 05 |
| batch, stochastic, mini-batch gradient descent, epoch | 06 |
| mean absolute error (MAE), root mean squared error (RMSE) | 07 |
| R-squared, residual sum of squares, total sum of squares | 07 |
| polynomial regression, degree | 08 (named in week-03/09) |
| basis function, Gaussian and sigmoid basis | 08 |
| linear in the parameters | 08 |
| bias, variance, underfitting | 09 |
| model complexity, early stopping | 09 |
| regularization | named in 09; taught in week 5 |
