# Topic map: DNN lecture 3 (posts in week-03)

Drafted 2026-12-19 by a helper agent, reviewed by the main session, and approved by the owner on 2026-12-19 with all its recommendations.

Blog folder: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-03/`
(not created yet). Date for the posts: 2026-11-15, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:20 to 02:19:38, cleaned in seven parts. Small
  gaps between parts (for example 00:19:38 to 00:20:47) fall inside one post's range each.
- `slides.md`: 10 whiteboard slides, redrawn from the pen strokes. No typed text, no titles.
  Pictures worth keeping: `slides/slide-01-network-sketch.png`,
  `slides/slide-04-lines-and-errors.png`, `slides/slide-07-learning-rate-steps.png`.
- `materials.md`: the 46-page module 3 deck ("M page N" below), the three-patient solution
  document (`lr-solution-gradient-descent.docx`) and the Auto MPG notebook
  (`module3_auto_mpg_regression.ipynb`).
- No handwritten notes. Handout plan for session 3 (`../handout.docx`): single neuron for
  regression, squared loss, no hidden layers, batch gradient descent, prediction; demo on
  Auto MPG with a loss curve and predictions; text T1 chapter 3.

The lecture: a recap of the perceptron and the network picture; the gradient descent
update for one linear neuron derived on the board with the chain rule (the core of the
class, about 30 minutes, with many questions on one minus sign); what regression and a
linear model are (deck); the data as a design matrix; why the loss is half the squared
error and what the learning rate does; one gradient descent step worked by hand; the
perceptron rule set beside gradient descent; the Auto MPG notebook; then metrics,
practical tips, a min-max scaling example and the debugging checklist.

## One convention for the whole week

The sources disagree on two things. The posts use one convention throughout and say once,
in post 02, how the others differ.

- **Error:** $e_i = y_i - \hat y_i$, target minus prediction, as on the board (slides 2, 3,
  8, 9) and in week 2's perceptron rule. Reason: the class's derivation has a step
  $\partial e_i / \partial \hat y_i = -1$, and five of the week's questions are about that
  $-1$; it only exists with this sign. The deck (M pages 17, 22, 28), the solution document
  and the ML posts write $\hat y - y$. Since the error is squared, the loss is the same,
  and so are the gradient and the update; only where the minus sign sits changes. Post 02
  shows both lines side by side once.
- **Loss for one example:** $L_i = \frac{1}{2} e_i^2$. **Cost over $N$ examples:**
  $J = \frac{1}{2N} \sum_{i=1}^{N} e_i^2$ (board slide 4, M pages 17, 18, 27).
- **Gradient and update:** $\frac{\partial J}{\partial w_j} = -\frac{1}{N} \sum_i e_i
  x_{j}^{(i)}$, and $w_j \leftarrow w_j - \eta \frac{\partial J}{\partial w_j}$, which
  becomes $w_j + \frac{\eta}{N} \sum_i e_i x_j^{(i)}$. In matrix form
  $\nabla J = -\frac{1}{N} X^T e$ with $e = y - Xw$, the same as the deck's
  $\frac{1}{N} X^T (Xw - y)$.
- **Others noted, not used:** the notebook's loss is MSE with no $\frac{1}{2}$, so its
  gradients are twice as large (its $\eta = 0.05$ acts like $0.1$ under the half
  convention); M page 33 writes $J_{train}$ and $J_{test}$ without the half (these are
  scores, where the plain MSE is normal); slide 9 writes the batch update as a sum with no
  $\frac{1}{N}$ (the same as folding $\frac{1}{N}$ into $\eta$). Metrics (MSE, RMSE, MAE)
  are always written without the half.
- **Symbols:** weight $w$, bias $b$; in matrix form the bias is $w_0$ on an input
  $x_0 = 1$. The board writes $\theta$ on slides 1 and 4 and the ML posts use $\theta$ and
  $\alpha$; say this once in post 01. Learning rate $\eta$. $N$ examples, $d$ features,
  example index as a bracketed superscript $x_j^{(i)}$, feature as the subscript.

## What the Library already holds

The ML subject teaches linear regression and gradient descent in depth. Week 3's posts
spend their words on the neural-network view (one neuron, the chain-rule derivation as
the first backward pass, the matrix form, the notebook) and give the rest a one-line
reminder and a link. Paths: ml under `introduction-to-machine-learning/`, mfml under
`mathematical-foundation-to-machine-learning/`.

- `ml/week-03/09-linear-regression-the-setup` (slope and intercept, hypothesis
  $h_\theta(x) = \theta^T x$, $\theta_0$ as intercept), `ml/week-03/10-the-cost-function`
  (residuals, squaring, $J$ with $\frac{1}{2n}$, convex, the cost curve).
- `ml/week-03/06-feature-scaling` (min-max, z-score), `ml/week-03/07-feature-engineering-binning-and-encoding`.
- `ml/week-04/01-finding-the-lowest-point` (slope, minima, the bowl and contours),
  `ml/week-04/02-the-closed-form-solution` (design matrix with the column of ones; setting
  the slope to zero), `ml/week-04/03-gradient-descent` (update rule, minus sign, learning
  rate too small or too large, with a canvas demo; epochs; when to stop),
  `ml/week-04/04-the-gradient-and-the-full-algorithm` (chain rule refreshed, the partial
  derivative, why scaling speeds descent), `ml/week-04/05-one-step-by-hand` (**the same
  three-patient problem** as this week's solution document),
  `ml/week-04/06-batch-stochastic-and-mini-batch`, `ml/week-04/07-scoring-a-regression-model`
  (MAE, MSE, RMSE, R-squared in full), `ml/week-04/09-bias-variance-and-overfitting`
  (early stopping), `ml/week-04/12-gradient-descent-derived-in-full` (the gradient as
  $\frac{1}{n} X^T(X\theta - y)$, the largest stable learning rate),
  `ml/week-05/01-regularization-and-ridge-regression`.
- `ml/week-02/06-judging-a-model-and-the-workflow` (training and test sets, hyperparameter,
  generalization).
- `mfml/week-01/05-matrices-and-row-operations` (transpose), `mfml/week-03/02-inner-products`
  (dot product $x^T y$, vectorised).
- DNN week 1: `01-what-deep-learning-is` (layers, fully connected),
  `03-data-features-and-labels` ($\mathcal{D}$, $N$, $d$),
  `04-how-a-model-learns-from-its-error` (MSE, the four core components, RMSE, training
  loop), `05-why-deep-learning-and-how-a-network-trains` (one linear neuron, chain rule
  refresher, backpropagation in outline).
- DNN week 2 (map drafted in parallel): the perceptron, its learning rule shown briefly at
  the end of class with a plus sign and $x_i$ outside the derivative, XOR, activation
  functions. Link by the file names in the week 2 map.

## Posts

Six posts, picture first (the `visuals` skill), about 2,000 to 2,500 words each (06 can be
shorter: most of it is reminders with links).

### 01-one-neuron-for-regression.md: "One neuron for regression: the model and its symbols"

- Time: 00:00:20 to 00:12:48 (recap: the perceptron's limit, $\hat y = \theta x + b$, the
  network sketch, sum form against $\theta^T x$, the index question); 00:43:44 to
  00:57:13 (no hidden layer yet, one input to many inputs, the deck's definition of
  regression, why $\approx$, the three examples, why "linear", the fitted and true lines).
- Slides: 1, 4 (the neuron and the line family part). M pages 4, 5, 7, 8, 9, 11, 13, 14,
  15, 16.
- Headings:
  1. Where this sits: the four components of week 1 post 04 filled in for regression
     (M page 11): data with a number as target, a single neuron, squared error, gradient
     descent. Figure: the four boxes as a loop (M page 43 redrawn small), each labelled
     with what it is this week. Recap in two lines: the perceptron of week 2 can only draw
     a straight boundary (link week 2).
  2. Regression: predicting a number. $x \in \mathbb{R}^d$, $y \in \mathbb{R}$,
     $f : \mathbb{R}^d \to \mathbb{R}$ with $y \approx f(x)$ (M page 4); house price,
     temperature, stock price (M page 5) as one line. Link
     `ml/week-01/05-supervised-learning`. Why $\approx$ and not $=$ (instructor asks,
     00:52:13): real data has noise, so no model passes through every point.
  3. The model as one neuron. Figure: inputs $1, x_1, \ldots, x_d$, weights
     $w_0, \ldots, w_d$ on the arrows, a $\Sigma$ node, $f(z) = z$, output $\hat y$
     (M page 13 redrawn; slide 1's sketch is the class's version). The identity activation
     $f(z) = z$, its slope 1 (M pages 15, 16): why regression keeps the output unbent (any
     real number allowed, gradient passes unchanged). Small figure: $f(z) = z$ and its
     flat derivative side by side.
  4. The same model as a line: $y = mx + c$ beside $\hat y = wx + b$ (weight as slope,
     bias as intercept; slide 4 writes "intercept" and corrects it to "bias"). One-line
     reminder of `ml/week-03/09-linear-regression-the-setup`; note that ML writes $\theta$
     and the board wrote $\theta$ on slides 1 and 4, $w$ from slide 2 on.
  5. From one feature to $d$: salary from experience, crop yield from rainfall and
     fertilizer, energy from temperature, hour and day (M page 8), as a small table of
     how many weights each learns. The bias is always learned.
  6. Symbols for many examples: subscript is the feature, bracketed superscript is the
     example, $x_1^{(3)}$. Kept question 00:09:52 (where does the $i$ in $x_{ij}$ come
     from): one index counts examples, the other features; the post uses the superscript
     form throughout and says the class wrote $x_{ij}$ once.
  7. One example as a dot product: $\hat y = \theta_0 x_0 + \cdots + \theta_n x_n =
     \theta^T x$; why $\theta$ must be transposed (a row times a column, term by term,
     then summed; one-line reminder of the dot product, link
     `mfml/week-03/02-inner-products`); the bias is $\theta_0$ on an input $x_0 = 1$
     (slide 1, star). Drawn worked example: $w = [0.5, 2, -1]$, $x = [1, 3, 2]$ (added
     numbers), row times column. The full matrix for all examples is post 03.
  8. Why "linear": the output is a weighted sum of the inputs (instructor asks, 00:54:17).
     Correction: the class said "linearly separable", which is a classification term
     (week 2); for regression the right words are "a linear relationship".
  9. Fitted line and true line (M page 9 redrawn with made-up points of the same shape):
     the gap between them and between points and the line is the error. No hidden layer
     yet (kept question 00:43:44): this network is input layer and one output neuron;
     slide 1's sketch with a hidden layer is the general picture, taught in week 6.
  10. What to remember; Test yourself.
- Kept questions: 00:09:52; 00:43:44; 00:50:55 (where in the slides: one clause, it is
  why the class turned to the deck); instructor asks 00:52:13 and 00:54:17.
- Added beyond the lecture: the dot product numbers; why identity suits regression in
  plain words; the "linearly separable" correction.
- Links: `ml/week-03/09-linear-regression-the-setup`, `ml/week-01/05-supervised-learning`,
  `mfml/week-03/02-inner-products`, week 1 posts 01, 04, 05, week 2 (perceptron), post 03.

### 02-the-update-rule-by-the-chain-rule.md: "Gradient descent for one neuron, derived with the chain rule"

- Time: 00:12:48 to 00:43:44 (the perceptron rule recalled; error and loss; steps 1, 2, 3;
  the chain rule for the weight and the bias; why the chain rule; the sign correction;
  the update rules; the line analogy; the question on general versus perceptron);
  00:50:41 (η is the learning rate).
- Slides: 2, 3, 4 (the line family and the vertical error). M pages 17, 22 for the
  general form.
- Headings:
  1. What is being found: how to change $w$ and $b$ so the error shrinks. The perceptron
     rule from week 2, $w \leftarrow w + \eta e_i x_i$, $b \leftarrow b + \eta e_i$, was
     given without a reason (00:12:48 to 00:14:54); this post derives the rule from a
     loss. Link week 2.
  2. The three quantities: $e_i = y_i - \hat y_i$, $L_i = \frac{1}{2} e_i^2$,
     $\hat y_i = w x_i + b$. Why square (sign removed, bowl shape: details in post 04) and
     why the half (it cancels in step 1). The loss as a function of the error,
     $L_i = f(e_i)$ (slide 2).
  3. Why a chain is needed (kept question 00:26:41, moved up so the steps make sense):
     $L$ holds no $w$; it holds $e$; $e$ holds $\hat y$; only $\hat y$ holds $w$. Figure:
     the computation as a chain of boxes $w, x \to \hat y \to e \to L$ (forward values
     above the arrows), then the same chain run backwards with each local derivative
     under its arrow. This is the backward pass of week 1 post 05 for the smallest
     possible network; week 6 does it through layers.
  4. Step 1: $\partial L_i / \partial e_i = e_i$.
  5. Step 2: $\partial e_i / \partial \hat y_i = -1$. Kept questions 00:21:33, 00:22:09,
     00:22:36, 00:22:40 and 00:23:05: why $y_i$ is a constant here (it is a number from
     the data; a partial derivative holds everything but one variable fixed; one-line
     refresher, link week 1 post 05). Small figure: $e$ against $\hat y$ is a line of
     slope $-1$.
  6. Step 3: $\partial \hat y_i / \partial w = x_i$; and for the bias
     $\partial \hat y_i / \partial b = 1$.
  7. Multiply: $\partial L_i/\partial w = -e_i x_i = -(y_i - \hat y_i) x_i$,
     $\partial L_i/\partial b = -(y_i - \hat y_i)$ (slide 3, the two boxed results; the
     board lost a minus at 00:31:57 and the class put it back). Set as aligned `$$` steps.
     A numeric check (added): $x = 2$, $y = 5$, $w = 1$, $b = 0$ gives $-6$ and $-3$; nudge
     $w$ to $1.01$ and the loss moves from $4.5$ to $4.4402$, a change of about
     $-6 \times 0.01$. (Recomputed: $\hat y = 2.02$, $e = 2.98$, $L = 4.4402$.) The same
     numbers are post 04's worked step.
  8. The update rule (kept question 00:31:52, "what now?"): $w \leftarrow w - \eta\,
     \partial L/\partial w$, $b \leftarrow b - \eta\, \partial L/\partial b$; put the
     gradients in and the two minus signs make a plus: $w \leftarrow w + \eta (y_i - \hat
     y_i) x_i$ (slide 3, then slide 9). Kept question 00:50:41 (η is the learning rate;
     post 04 explains it). Side by side, the same derivation with the deck's
     $e = \hat y - y$: step 2 gives $+1$, the gradient is the same, the update is the
     same. This is where the convention is stated for the week.
  9. What an update does to the line (00:35:40 to 00:42:40, slide 4): changing $w$ and $b$
     tilts and lifts the line; the line with the smallest errors is kept. Figure: slide
     4's candidate lines through a scatter redrawn, with the vertical errors of the best
     one, and three small panels of the line after successive updates (small multiples).
     Link `ml/week-04/03-gradient-descent` for the same picture in the ML notation.
  10. The rule is general (kept question 00:42:40): it holds for linear regression in
      machine learning and for any neuron trained on a differentiable loss; how it
      relates to the perceptron rule is post 05.
  11. What to remember (the four lines the instructor said to remember for life: the
      three local derivatives and their product); Test yourself.
- Added beyond the lecture: the numeric nudge check; the side-by-side with the deck's sign;
  the framing as the first backward pass, linking week 1 post 05 and week 6.
- Links: week 1 post 05 (chain rule refresher, backpropagation), week 2 (perceptron
  rule), `ml/week-04/04-the-gradient-and-the-full-algorithm` and
  `ml/week-04/12-gradient-descent-derived-in-full` (the same result reached with sums and
  $\theta$), posts 03, 04, 05.

### 03-the-matrix-form.md: "All examples at once: the design matrix and the gradient in matrix form"

- Time: 00:57:13 to 01:12:25 (matrix form of the data, the column of ones, the five-row
  table, the size, the bias questions, the deck's neuron, gradient and update);
  01:36:36 to 01:37:40 (the deck's house price example set up in matrix form).
- Slides: 5, 6 (the $w_0 \Rightarrow b$ lines). M pages 12, 14, 21, 22, 23, 24, 26 to 31.
- Headings:
  1. Why matrices: one product computes every prediction, the way a library does it
     (vectorised, link `mfml/week-03/02-inner-products`). Analogy: one set-based SQL
     statement over a table instead of a loop over rows.
  2. The design matrix. The five-row table of slide 5 drawn as a table, then as $X$
     with the green column of ones. Reading entries: $x_1^{(1)} = 2$, $x_1^{(3)} = 4$,
     $x_1^{(5)} = 6$, $x_2^{(4)} = 20$, $y^{(4)} = 4$, $y^{(1)} = -1$. Its size
     $N \times (d + 1) = 5 \times 3$. Correction: the class said and wrote "3 x 5" (and
     once "N by d"); with one row per example, as on M page 12, it is 5 rows by 3 columns.
  3. The column of ones is always there (kept questions 00:59:23, 01:00:24, 01:07:14):
     $x_0 = 1$ for every row; its weight $w_0$ is the bias and is learned; it is not
     always 1 (slide 6: $[w_0 \ldots w_n] = [b \ldots w_n]$). Link
     `ml/week-04/02-the-closed-form-solution`, which uses the same column.
  4. Every prediction at once: $\hat y = Xw$ (M page 14). Drawn worked example on the
     five-row table with $w = [0, 1, 0]$ (added), a $5 \times 3$ times $3 \times 1$ giving
     $5 \times 1$; the shapes written under each factor.
  5. The cost in matrix form: $J = \frac{1}{2N} \lVert y - Xw \rVert^2$ (M page 18), the
     squared length of the error vector (one-line reminder of the norm).
  6. From one example to all: post 02's $-e_i x_i$ summed over rows and divided by $N$,
     then written as $\nabla J = -\frac{1}{N} X^T e$ (M pages 22, 23; the class tied the
     board to these pages at 01:09:42 to 01:11:50). Figure: $X^T$ ($3 \times 5$) times $e$
     ($5 \times 1$) with one row of $X^T$ and $e$ highlighted, showing that each entry of
     the gradient is "error times that feature, added over the rows". Shapes check:
     $(d+1) \times N$ times $N \times 1$ gives one number per weight. Note the deck's
     $\frac{1}{N} X^T(Xw - y)$ is the same thing.
  7. The batch algorithm (M page 21): start at zero, compute the gradient, update, stop
     when $\lVert \nabla J \rVert < \epsilon$. Short Java-like pseudocode (added), with the
     matrix product as one call. "Batch" because each update reads every row; stochastic
     and mini-batch come in week 4 (link `ml/week-04/06-batch-stochastic-and-mini-batch`).
  8. Worked example, two iterations on the house data (M pages 26 to 30): $X$ with rows
     $(1,1), (1,2), (1,3)$, $y = (2, 4, 5)$, $w^{(0)} = 0$, $\eta = 0.1$. Drawn step
     panels, every number recomputed:
     - $J^{(0)} = \frac{1}{6}(4 + 16 + 25) = 7.5$; $e^{(0)} = (2, 4, 5)$;
       $\nabla J = -\frac{1}{3}(11, 25) = (-3.667, -8.333)$;
       $w^{(1)} = (0.367, 0.833)$; $\hat y^{(1)} = (1.200, 2.033, 2.867)$;
       $J^{(1)} = 1.510$ (a fall of 80 percent, as the deck says).
     - Second iteration (added; the exam asks for up to two): $e^{(1)} = (0.800, 1.967,
       2.133)$; $\nabla J = (-1.633, -3.711)$; $w^{(2)} = (0.530, 1.204)$;
       $\hat y^{(2)} = (1.734, 2.939, 4.143)$; $J^{(2)} = 0.322$.
     - Where it is heading (added): the best line is $\hat y = 0.667 + 1.5x$ with
       $J = 0.028$.
     Correction: M pages 27 and 29 write the predictions as the row $[w_0\ w_1]$ times
     $X^T$, which gives a row; the column of predictions is $Xw$. The numbers are right.
  9. The walk on the cost surface (M page 24 redrawn): one parameter as a bowl, two as
     contour rings, the path crossing rings at right angles. Note on the deck's picture:
     the path stops at "Converged" short of "Optimal", which is what stopping on a
     tolerance or an iteration limit looks like. The computational graph of one step
     (M page 31) redrawn: forward $w, X \to \hat y \to e \to J$, backward through $X^T$ and
     $\frac{1}{N}$ to the update, the matrix version of post 02's chain.
  10. What to remember; Test yourself.
- Kept questions: 00:59:23, 01:00:24, 01:07:14; instructor asks 01:11:50 (one clause).
- Added beyond the lecture: the second iteration and the best line; the shape-check habit;
  pseudocode; the $Xw$ correction.
- Links: `ml/week-04/02-the-closed-form-solution`, `ml/week-04/12-gradient-descent-derived-in-full`
  (the matrix gradient derived in full), `ml/week-04/06-batch-stochastic-and-mini-batch`,
  `mfml/week-01/05-matrices-and-row-operations`, posts 01, 02, 04.

### 04-the-loss-bowl-and-the-learning-rate.md: "The loss bowl, the learning rate, and one step by hand"

- Time: 01:12:25 to 01:36:36 (why the loss is half the squared error, differentiable and
  bowl shaped, the slide 6 error table, descent down the bowl, the minus sign, the
  learning rate, choosing it, grid search, hyperparameter, the worked step);
  01:37:40 to 01:43:17 (where $\frac{1}{N}$ comes from, the hand example with two and
  three rows, are the updated weights final).
- Slides: 6, 7, 8, 9 (the new loss). M pages 17 to 20, 23, 39 (learning rate tips).
- Headings:
  1. Why the loss is $\frac{1}{2}e^2$ (01:12:25 to 01:16:38): it must be differentiable,
     because the method follows the slope; squaring removes the sign. Drawn example: the
     slide 6 table, $y = (1, 2, 3)$, $\hat y = (1.2, 1.9, 2.8)$, errors $(-0.2, 0.1,
     0.2)$; plain sum $0.1$ hides the errors, squares $(0.04, 0.01, 0.04)$, half the mean
     $0.015$. Why not the absolute error (added): it has a corner at zero where the slope
     jumps. One-line reminder of `ml/week-03/10-the-cost-function`.
  2. The bowl (M pages 18, 19): squared error is convex for a linear model, one lowest
     point. Figure: M page 19 redrawn, vertical errors on the left building a parabola of
     $J$ against $w$ on the right. Kept question 01:17:27 (the bottom, where the slope is
     0, is the minimum). Precision added: the class said "set the derivative to zero";
     that is the closed form (link `ml/week-04/02-the-closed-form-solution`); gradient
     descent instead steps until the slope is near zero.
  3. Why the minus sign brings you down from either side (01:17:27 to 01:19:51): on the
     right the slope is positive and the step goes left, and the reverse. Figure: bowl
     with a tangent at a point on each side and the step arrows. Link
     `ml/week-04/03-gradient-descent` (same idea, done there in full); keep this short.
  4. The learning rate (01:19:51 to 01:28:08). Figure: slide 7 redrawn, three paths down
     one bowl: small steps that crawl, medium steps that arrive, large steps that zigzag
     past the bottom. Kept questions: 01:22:13 (why have a learning rate at all: without
     one the step is the raw gradient, which is the same as $\eta = 1$, and that may be
     far too big or too small; added: on the one-point example below, $\eta = 1$ gives
     $w = 7$, $b = 3$, $\hat y = 17$ and a loss of 72, up from 4.5); 01:23:09 and 01:24:21
     (try several values, 0.1, 0.01, 0.5; plot loss against epochs for each; grid search);
     01:27:59 (it is a hyperparameter, link `ml/week-02/06-judging-a-model-and-the-workflow`).
     M page 39's starting set 0.001, 0.01, 0.1, 1.0 and its rules (loss rises or NaN:
     lower it; too slow: raise it). The class's "differentiable and bowl shaped functions
     are convergent" made precise: convex and a small enough $\eta$ (link
     `ml/week-04/12-gradient-descent-derived-in-full` for the largest stable rate).
     No new demo here: link the learning-rate demo in `ml/week-04/03-gradient-descent`;
     post 05's demo also has a learning-rate control.
  5. Worked example: one step on one point (slides 8, 9; 01:28:08 to 01:36:36). Drawn
     step panels: $x = 2$, $y = 5$, $w = 1$, $b = 0$, $\eta = 0.1$; $\hat y = 2$; $e = 3$;
     $L = 4.5$; $\partial L/\partial w = -6$, $\partial L/\partial b = -3$; $w = 1.6$,
     $b = 0.3$; $\hat y = 3.5$; $L = 1.125$. All checked. Corrections: the class said "up
     to 80%", the fall is 75 percent; the slips "minus e times w" (corrected in class to
     $x$) and "0 + 0.2" (0.3) are not repeated. Figure beside the panels: the point and the
     line before and after. Slide 8 labels this "epoch: 1".
  6. More than one row: where $\frac{1}{N}$ comes from (01:37:40 to 01:41:57). Rows
     $(2, 5)$, $(3, 6)$, $(2, 4)$ with $w = 1$, $b = 0$: errors $3, 3, 2$, squares
     $9, 9, 4$; two rows give $\frac{1}{2} \cdot \frac{1}{2} \cdot 18 = 4.5$, three give
     $\frac{1}{2} \cdot \frac{1}{3} \cdot 22 = 3.667$ (the board wrote 3.66). Then
     $J = \frac{1}{2N}\sum e_i^2$. Added: one batch step on these three rows,
     $\partial J/\partial w = -\frac{1}{3}(6 + 9 + 4) = -6.333$,
     $\partial J/\partial b = -\frac{8}{3} = -2.667$, $w = 1.633$, $b = 0.267$, predictions
     $(3.533, 5.167, 3.533)$, $J = 0.511$. (The slide 8 side table is a reconstruction:
     say so in the list for the owner, not in the post.) The class referred to a sample
     problem with three or four instances to be shared (02:05:32): that is the
     three-patient document, worked in week 4 (link by the week 4 map's file name) and in
     `ml/week-04/05-one-step-by-hand`; one line only.
  7. When to stop (kept question 01:41:57, are the new weights final?): no, one step only
     shows the loss falls; repeat until the loss stops changing or $y - \hat y \approx 0$
     (slide 9's box); the stopping rules of M page 39 named, detail in post 06.
  8. What to remember; Test yourself (include the exam-style questions the instructor
     listed at 02:04:28: what the learning rate is, very small or very large, why squared
     error, what goes wrong without it, the bowl and its advantage).
- Kept questions: 01:17:27, 01:22:13, 01:23:09, 01:24:21, 01:27:59, 01:41:57; instructor
  asks 01:33:14, 01:34:25, 01:35:50 (folded into the worked example).
- Added beyond the lecture: the absolute-error corner; the $\eta = 1$ overshoot numbers; the
  batch step on three rows; the precise convergence condition; closed form versus
  stepping.
- Links: `ml/week-03/10-the-cost-function`, `ml/week-04/01-finding-the-lowest-point`,
  `ml/week-04/03-gradient-descent`, `ml/week-04/05-one-step-by-hand`,
  `ml/week-04/12-gradient-descent-derived-in-full`, posts 02, 03, 05, 06, week 4.

### 05-perceptron-rule-and-the-auto-mpg-notebook.md: "The perceptron rule against gradient descent, and one neuron trained in TensorFlow"

- Time: 01:43:17 to 02:03:57 (the perceptron rule recalled and set beside gradient
  descent; the notebook from download to plots; the questions on epochs, learning rates
  and `tape.gradient`; the week 2 XOR notebook recalled).
- Slides: 9 (the two boxes). M pages 37, 45. The notebook, all cells.
- Headings:
  1. Two rules that look alike (slide 9). Perceptron: $w \leftarrow w + \eta(y_i - \hat
     y_i)x_i$ from one example; gradient descent (batch): $w \leftarrow w + \frac{\eta}{N}
     \sum_i (y_i - \hat y_i) x_i$ (slide 9 leaves out the $\frac{1}{N}$; say it folds into
     $\eta$). Figure: the two boxes side by side with the differences marked.
  2. What really differs (added, and needs care): for a linear neuron with the half
     squared loss, the per-example gradient step is exactly the perceptron's formula
     (this one-example form is known as the LMS or Widrow-Hoff rule, and is stochastic
     gradient descent, week 4). The perceptron proper has a step function for its output,
     which has no useful derivative, so its rule was not derived from a loss; that is the
     sense of "no gradient descent in the perceptron" and "a special case" (01:44:49,
     02:03:04). Gradient descent is derived from a differentiable loss, so it extends to
     any such neuron and to deep networks. Also settles week 2's version of the rule (plus
     sign, $x_i$ outside the derivative). Owner to confirm the framing.
  3. The notebook in one picture: load, pick one column, split, scale, train, test, plot.
     Figure: a pipeline strip of the cells.
  4. The data: Auto MPG, 392 cars after dropping missing values, horsepower in, MPG out.
     Correction: the class twice said MPG predicts horsepower (01:45:52, 01:48:56,
     01:59:57); the notebook predicts MPG from horsepower. 80/20 split: 313 train, 79 test
     (the class later said 330 and 75 from memory).
  5. Scaling both columns with `StandardScaler` (z-score, link
     `ml/week-03/06-feature-scaling`); fit on training data only, then apply to test.
     Why it matters here: post 06 and `ml/week-04/04-the-gradient-and-the-full-algorithm`.
  6. The neuron and the loss in code: `forward` is $Xw + b$, `mse_loss` is the mean of
     squared errors with no half (the convention note: gradients doubled, $\eta = 0.05$
     here behaves like $0.1$ with the half). Short Python quoted, each line explained.
  7. The training loop and `tf.GradientTape` (kept question 01:55:58): the tape records
     the forward computation and runs the chain of post 02 backwards for you
     (automatic differentiation, added in one paragraph); `assign_sub` is the update.
     Added: the same loop in plain Python with the hand-derived gradients, about ten
     lines, giving the same numbers, so the reader sees the tape does post 02's work.
  8. Epochs (kept questions 01:52:26, 01:53:49): one epoch here is one pass over all 313
     rows and so one update, because this is batch descent; the hand example was one
     epoch; each learning rate tried gets its own full run. Kept question 01:54:31 (common
     learning rates come from experience; the class's rule of thumb that larger data
     allows a larger rate is noted as a rule of thumb only: what matters most is the scale
     of the features, which is why the notebook standardizes).
  9. Reading the output: MSE 1.020 at epoch 1, 0.399 at 20, 0.388 at 40, 0.387881 from
     about 80. Added: why it starts near 1 (weights start near zero, so the prediction is
     the mean, and standardized MPG has variance 1); why it flattens at 0.388 (that is the
     lowest possible MSE for a straight line on this data, about $1 - r^2$ where $r$ is the
     correlation of horsepower and MPG; the fit has converged). Correction to the checklist
     reading at 02:17:59: the flat loss here is convergence, not a learning rate that is too
     small. Test MSE 22.15 is in MPG squared on the original scale (RMSE about 4.7 MPG); the
     training figure is on the standardized scale, so the two cannot be compared directly.
  10. The two plots (redrawn with made-up points of the same shape): the loss curve, and
      the test cars with the fitted falling line; the points curve and level off at high
      horsepower, so the line under-predicts there, which one neuron with no bend cannot
      fix (link week 2 on activation functions, week 6 for hidden layers).
  11. Back to the perceptron notebook (02:01:00 to 02:03:57): OR converged in 5 epochs,
      AND in 7, XOR never (notebook prediction 1 0 0 0, accuracy 0.25; the class read it
      as 1 0 0 1). One paragraph with a link to week 2, which covers it.
  12. Canvas demo (proposed): "one neuron, trained live". Made-up horsepower and MPG
      points of the notebook's shape, standardized. Buttons "1 epoch" and "20 epochs", a
      learning-rate track (0.001 to 1.5), and two panels drawn as the notebook draws them:
      the line moving through the points and the loss curve growing. A large rate shows
      the zigzag and divergence of slide 7. Text before the script says what the demo
      shows, so the page reads without it.
  13. What to remember; Test yourself.
- Kept questions: 01:52:26, 01:53:49, 01:54:31, 01:55:58.
- Added beyond the lecture: the LMS framing; automatic differentiation; the plain Python
  loop; why the loss starts at 1 and stops at 0.388; the scale note on test MSE.
- Links: week 2 (perceptron and XOR notebook), week 4 (stochastic gradient descent),
  week 6, `ml/week-03/06-feature-scaling`, `ml/week-04/06-batch-stochastic-and-mini-batch`,
  posts 02, 04, 06.

### 06-scoring-the-model-and-practical-tips.md: "Scoring a regression network, and making training work"

- Time: 02:08:41 to 02:19:02 (training and test error, MSE, RMSE, MAE, R-squared, the
  tips on learning rate, stopping, initialization, feature engineering and scaling, the
  min-max example, the debugging checklist, the summary diagram); kept question 02:14:48.
- Slides: 10. M pages 33, 34, 35, 39, 40, 41, 43, 44, 45.
- Headings:
  1. Train error and test error (M page 33): same formula, different rows and $N$;
     the test error is the one that counts (link
     `ml/week-02/06-judging-a-model-and-the-workflow`).
  2. Four scores on one small example. Reminder of each with a link to
     `ml/week-04/07-scoring-a-regression-model`, which teaches them in full; here one drawn
     worked example on the slide 6 numbers ($y = (1, 2, 3)$, $\hat y = (1.2, 1.9, 2.8)$):
     MSE $= 0.09/3 = 0.030$, RMSE $= 0.173$, MAE $= 0.5/3 = 0.167$, $\bar y = 2$,
     $SS_{tot} = 2$, $SS_{res} = 0.09$, $R^2 = 0.955$ (added). MAE is less sensitive to
     outliers (an error of 3 stays 3). The R-squared readings of M page 35; the "0.7 to
     0.9 is good" rule noted as field dependent. The notebook's test RMSE of about 4.7 MPG
     as the real-data example.
  3. Choosing the learning rate and when to stop (M page 39): plot loss against epochs for
     several rates; stop on a small gradient, a small change in loss, an iteration limit,
     or a rising validation loss. Early stopping with the notebook's curve: flat after
     about 75 epochs, so 200 were not needed. Link `ml/week-04/09-bias-variance-and-overfitting`.
  4. Starting weights (M page 40): zeros work for linear regression because the bowl has
     one bottom; added one line: for networks with hidden layers zeros fail (every hidden
     node would learn the same thing), taught in week 6.
  5. Feature engineering: price per square foot as a derived feature. One line, link
     `ml/week-03/07-feature-engineering-binning-and-encoding`.
  6. Feature scaling. Drawn worked example, slide 10 completed (the class did two values
     and left the brackets empty): values $2, 200, 500, 10, 50$, min 2, max 500, scaled
     $0, 0.398, 1, 0.016, 0.096$. Standardization formula; scikit-learn's
     `MinMaxScaler` and `StandardScaler` (kept question 02:14:48: available in Python,
     the formulas can still be asked in the exam). Figure: a stretched contour map
     against a round one, why scaling shortens the walk; link `ml/week-03/06-feature-scaling`
     and `ml/week-04/04-the-gradient-and-the-full-algorithm`. Note: the class first called
     min-max "standard scaling".
  7. The debugging checklist (M page 41) as a table of symptom, cause, fix, including the
     NaN row the class did not read out and the "check signs" row (tie to the sign
     convention of post 02). Note: "training works but test error high" is overfitting,
     next week; link `ml/week-04/09-bias-variance-and-overfitting`.
  8. The whole method on one page (M page 43 redrawn): data and initialization, model,
     objective, learning, in a loop; the takeaways of M page 44 as the recap.
  9. What to remember; Test yourself.
- Kept questions: 02:14:48.
- Added beyond the lecture: the worked scores; the completed min-max column; zero
  initialization fails with hidden layers; the NaN row.
- Links: `ml/week-04/07-scoring-a-regression-model`, `ml/week-03/06-feature-scaling`,
  `ml/week-04/09-bias-variance-and-overfitting`, posts 04, 05, week 4.

### Week page

Course notes (one line each): slides shared at the break (00:01:44); what the exam asks
from this module (02:03:57: compute up to two iterations of gradient descent on a small
data set, the MSE over several instances, and conceptual questions on the learning rate,
squared error, the bowl, the perceptron against gradient descent and the perceptron's
limits); no coding in the exam, coding in the assignment (02:05:14, 02:06:29); a sample
problem with three or four instances, the notebooks, slides and annotations to be shared
(02:05:32, 02:05:58); sample questions after each module and personal notes after four
lectures (02:07:11); labs through webinars and the virtual lab (02:07:50, 02:08:41); next
class starts classification with overfitting and underfitting (02:19:02).

## Questions from the lecture

All are kept:

- Post 01: 00:09:52, 00:43:44, 00:50:55; instructor asks 00:52:13, 00:54:17.
- Post 02: 00:21:33, 00:22:09, 00:22:36, 00:22:40 (with 00:23:05), 00:26:41 (with the
  class's answer at 00:27:48), 00:31:52, 00:42:40, 00:50:41.
- Post 03: 00:59:23, 01:00:24, 01:07:14; instructor asks 01:11:50.
- Post 04: 01:17:27, 01:22:13, 01:23:09, 01:24:21, 01:27:59, 01:41:57; instructor asks
  01:33:14, 01:34:25, 01:35:50.
- Post 05: 01:52:26, 01:53:49, 01:54:31, 01:55:58.
- Post 06: 02:14:48.
- Week page: 00:01:44, 02:03:57, 02:05:14, 02:05:58, 02:06:29.

## Shared terms (each defined once, in the post named)

| Term | Post |
| --- | --- |
| regression (reminder), $y \approx f(x)$ | 01 |
| single neuron for regression, identity (linear) activation | 01 |
| bias as $w_0$ on the input $x_0 = 1$ | 01 |
| example superscript, feature subscript ($x_j^{(i)}$) | 01 |
| linear relationship (against linearly separable) | 01 |
| error $e_i = y_i - \hat y_i$ and the week's sign convention | 02 |
| loss for one example $L_i = \frac{1}{2}e_i^2$ | 02 |
| chain rule applied to one neuron, local derivative | 02 |
| gradient descent update rule (reminder, derived here) | 02 |
| design matrix, augmented input | 03 |
| vectorised prediction $\hat y = Xw$, matrix gradient $-\frac{1}{N}X^T e$ | 03 |
| batch gradient descent (reminder), tolerance $\epsilon$ | 03 |
| computational graph | 03 |
| convex loss, error surface (reminder) | 04 |
| learning rate (in full for this subject), grid search | 04 |
| epoch | 05 |
| automatic differentiation, `GradientTape` | 05 |
| LMS (Widrow-Hoff) rule | 05 |
| training error, test error (reminder) | 06 |
| MAE, R-squared (reminders; MSE and RMSE from week 1 post 04) | 06 |
| early stopping (reminder), weight initialization | 06 |
| min-max scaling, standardization (reminders) | 06 |

Terms taught elsewhere get a one-line reminder and a link: linear regression, slope and
intercept, residual, cost function, convex, gradient descent, closed form solution,
partial derivative, hyperparameter, training and test sets, feature scaling, feature
engineering, overfitting, dot product, transpose.

## For the owner

1. **Sign convention.** Recommendation: $e = y - \hat y$ and the half in the loss, as on
   the board, with one side-by-side in post 02 showing the deck's $\hat y - y$ gives the
   same update. The ML posts use $\hat y - y$ and $\theta$, $\alpha$; post 01 says so.
2. **The perceptron rule against gradient descent (post 05).** The class called the
   perceptron rule "a special case" with "no gradient descent". The two formulas are the
   same for a linear neuron; the difference is the perceptron's step output, which has no
   derivative. Recommendation: say it that way and name the LMS rule.
3. **Corrections to confirm:** MPG is predicted from horsepower (the class said the
   reverse); the design matrix is $5 \times 3$, not "3 x 5"; "linear relationship", not
   "linearly separable"; the one-point step lowers the loss by 75 percent, not 80; the
   notebook's flat loss at 0.388 is convergence, not a learning rate that is too small;
   M pages 27 and 29 should read $Xw$.
4. **Slide pictures.** Slides 1, 4 and 7 are worth seeing; recommendation: redraw all
   three as site figures (the ink is low resolution and the redraws teach the same).
5. **The three-patient problem.** It is in this week's materials, worked aloud at the
   start of week 4, and already worked in `ml/week-04/05-one-step-by-hand`.
   Recommendation: week 3 gives it one line and a link; week 4's map should link the ML
   post for the arithmetic and show only the matrix view, so the problem is not worked a
   third time.
6. **One demo (post 05).** Recommendation: build "one neuron, trained live" as a one-off
   in that post; the learning-rate demo in `ml/week-04/03-gradient-descent` covers post 04,
   so no second demo there.
7. **Six posts.** Post 06 is mostly reminders with links and will run shorter.
   Recommendation: keep it separate, because posts 04 and 05 are already full.
8. **Uncertain reading.** The slide 8 side table (rows $(2,5)$, $(3,6)$, $(2,4)$) is a
   reconstruction from partly unreadable ink that matches the spoken working; the
   transcript confirms the first two rows and an error of 2 for the third, so the post
   uses it.

## Main session review (2026-12-19)

Read against the other weeks' maps. Decisions taken here, binding on writers:

- The three-patient problem: one line and a link here (to week 4 post 01 and `ml/week-04/05-one-step-by-hand`); it is worked in week 4.
