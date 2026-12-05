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
- Added: the cost J before and after the step; a second iteration in the demo. Found
  while writing (2026-12-05) and confirmed by the checker: with the lecture's rate of 0.02
  on its unscaled columns the cost rises, from 0.14 to 209. It falls only for rates below
  about 0.00024. The post shows this and ties it to post 04's point about scaling.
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

## Going deeper (added 2026-12-05 at the owner's request)

The owner asked for three more posts in week 4: the L1 and L2 norms on their own, in more
depth (the lecture set them as homework and said they come up in interviews), and the two
derivations written out in full, every step with its reason: "keep it lengthy, maths is a
bit tricky during derivation, I understand enough but having them feels good, especially
for gradient descent ... closed form too". These three posts have no word limit. They are
still picture first where an idea has a shape, but the derivations themselves are the
content: every line of algebra is shown, lined up on the equals sign, with a plain-words
note on what was done and why it is allowed. Nothing is called "standard" or skipped.
Each maths tool is refreshed at the point of use with a small numeric example. Each
general step is followed by the same step on small numbers, so it can be checked by hand.
They link back to posts 02, 03 and 04, which stay as the shorter tellings.

### 10 `10-l1-and-l2-norms-in-depth.md`: The L1 and L2 norms, in depth

- Sources: transcript 01:09:00 to 01:11:30 (the convergence test, the homework and the
  interview remark), R slide 51; week 5 transcript 00:21:24 to 00:36:00 and R slides 85,
  88 to 91, where the same two norms return as penalties. Everything else is added from
  sound general knowledge, and the post says so in its opening.
- Headings: What a norm is: the size of a list of numbers / The L2 norm: straight-line
  length, with Pythagoras worked / The L1 norm: the sum of the sizes, walking a street
  grid / The same vector under both, and which is larger / What "all vectors of size 1"
  looks like: a circle and a diamond / How each treats one large entry / Where each one
  has appeared so far: Euclidean distance, MAE and RMSE, the stopping test, ridge and
  lasso / Why the diamond's corners give lasso its zeros / The slope of each: why L2 is
  smooth and L1 has a kink at zero / Squared L2 against L2 / The family: L-infinity and
  the general p in one short section / Questions of the kind asked in interviews.
- Tools: figure of one vector with its L2 length (hypotenuse) and its L1 length (the two
  legs); the unit circle and unit diamond on one grid; small multiples of several vectors
  with both norms; figure of cost contour rings meeting a circle and meeting a diamond
  (the classic picture of why lasso lands on an axis); a table of where each norm appears
  in the course with links; canvas demo: drag a point and see both norms, with the unit
  circle and diamond drawn.
- Worked numbers: (3, 4): L1 = 7, L2 = 5; (1, 1): 2 and 1.41; (5, 0): 5 and 5; a vector
  with one large entry; the stopping test of post 04 worked with both norms.
- Facts to state and show: L2 is never larger than L1, and L1 is never larger than L2
  times the square root of the number of entries, with the reason; the three properties
  that make something a norm (zero only for the zero vector, scaling, triangle
  inequality), each shown on numbers.
- Builds on: week-04/04 (first meeting of the norms, the stopping test), week-04/07 (MAE,
  RMSE), week-05/01 and 02 (penalties), week-01/06 (Euclidean distance).

### 11 `11-the-closed-form-derived-in-full.md`: The closed form solution, derived in full

- Sources: transcript 00:16:40 to 00:32:00, R slides 22 to 27. The lecture gives the
  result and the main lines; the steps between are added.
- Headings: What is being proved, and the plan / Route one, with ordinary calculus and
  sums: one feature, two parameters / The two equations that come out (the normal
  equations), solved by hand / The same result as formulas: slope as covariance over
  variance, intercept from the means / Route two, with matrices: writing every row's
  error at once / Expanding $(X\theta - y)^T (X\theta - y)$ term by term / Why the two
  middle terms are equal (a number is its own transpose) / Differentiating each term,
  with each rule first proved on a 2 by 2 case / Setting the gradient to zero: the normal
  equation / Solving it: when the inverse exists / Why this point is a minimum and not a
  maximum or a saddle / The two routes give the same numbers: checked on the five
  deliveries / What the formula hides: cost, and when it fails.
- Tools: flow figure of the plan (cost, derivative, zero, solve); every derivation step
  in aligned display maths with a one-line reason beside or under it; for each matrix
  calculus rule (the derivative of $a^T\theta$, of $\theta^T A \theta$), a 2 by 2 worked
  proof written out in components; drawn figure of the shapes of every matrix and vector
  in the expansion, so each product can be seen to fit; the five deliveries worked both
  ways to $\theta = (1, 2)$; a figure of the bowl with its flat point for the minimum
  argument.
- Refreshers at the point of use: sum notation, the derivative of a square and the chain
  rule, transpose of a product, what an inverse is, what "positive" means for $X^T X$
  (shown as: $v^T X^T X v$ is a sum of squares).
- Builds on: week-04/02 (the short telling, and its worked examples), week-04/01 (slope
  zero at the lowest point), week-03/10 (J), week-03/09 (theta^T x).

### 12 `12-gradient-descent-derived-in-full.md`: Gradient descent, derived in full

- Sources: transcript 00:37:00 to 00:41:36, 00:53:00 to 01:09:00, R slides 29, 30, 44 to
  51. The lecture derives the partial derivative in a few lines; the rest is added.
- Headings: What is being derived, and the plan / The cost for one row first / Its
  derivative with respect to $\theta_0$, step by step / With respect to $\theta_1$, and
  where the extra $x$ comes from / From one row to all rows: the derivative of a sum /
  Where the half goes, and what would change without it / The general parameter
  $\theta_j$, and the trick $x_0 = 1$ / All the partial derivatives at once: the gradient
  as $\frac{1}{n} X^T (X\theta - y)$ / Why step against the gradient: the cost after a
  small step, worked out / Why the step must be small: the one-parameter bowl solved
  exactly / The largest learning rate that still converges / Why the steps shrink on
  their own / Why both parameters must use the old values / Where the walk stops is where
  the closed form lands / What changes when only some rows are used.
- Tools: every derivation step in aligned display maths with its reason; the chain rule
  drawn as a flow for one row; a drawn table computing each partial derivative on the
  five deliveries at a chosen line, matching post 04's numbers; figure of the cost before
  and after one step for three step sizes; the one-parameter recurrence
  $\theta_{new} - 2 = (1 - 2\alpha)(\theta_{old} - 2)$ derived and tabulated; figure of
  the gradient arrow and its opposite on the contour map; canvas demo: choose a start and
  a rate, see each step's numbers written out (slope, step, new value, new cost).
- Refreshers at the point of use: derivative as slope, power rule, chain rule, derivative
  of a sum, partial derivative, what a vector of derivatives means.
- Builds on: week-04/03 (the idea, the update rule, the learning rate), week-04/04 (the
  shorter derivation, simultaneous update, the stopping test), week-04/11 (the same
  gradient set to zero), week-04/06 (batch, stochastic, mini-batch).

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
