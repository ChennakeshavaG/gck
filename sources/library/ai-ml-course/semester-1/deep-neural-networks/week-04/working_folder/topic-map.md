# Topic map: DNN lecture 4 (posts in week-04)

Drafted 2026-12-19 by a helper agent, reviewed by the main session, and approved by the owner on 2026-12-19 with all its recommendations.

Blog folder: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-04/`
(not created yet). Date for the posts: 2026-11-22, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:03 to 02:07:45, cleaned in six parts. Small
  gaps between parts (00:21:30 to 00:22:33, 00:44:05 to 00:44:28, 01:01:26 to 01:02:30)
  each fall inside one post's range. The transcript is the spine.
- `slides.md`: the 100-page module 4 PDF ("M page N"), which weeks 4 and 5 share. Week 4's
  transcript reaches M page 41 (classification metrics). Week 5 opens with a recap of M
  pages 44 and 45 and then teaches multi-class classification from M page 47. Pictures in
  `slides/` (09, 10, 13, 18, 23, 28, 36 belong to this week). The PDF has no handwriting.
  The class was taught from a PPT copy of the same deck, written on by hand; that copy was
  not shared.
- `materials.md`: the notebook `module4_classification_breast_cancer_iris.ipynb`. It is not
  opened in the week 4 class; week 5 runs both of its parts (week 5 transcript from
  01:54:41). So no week 4 post uses it. See "For the owner".
- `../week-03/lr-solution-gradient-descent.docx`, typed out in
  `../week-03/working_folder/materials.md` section 2: the three-patient linear regression
  problem the week 4 class opens with. Week 3's transcript only promises it (week 3,
  02:05:32: "one sample problem as notes with three or four instances"); week 4 works it
  (00:00:46 to 00:11:03). So it belongs in week 4. See "For the owner".
- Handout, session 4: "single neuron for classification: data, linear model with a single
  neuron, sigmoid activation function, and binary cross-entropy loss (no hidden layers);
  training using the stochastic gradient descent algorithm and prediction or inference".
  The multi-class half of session 4 is week 5.

The lecture: a worked linear regression problem first (one batch gradient descent step on
three patients); then what classification is and how a threshold turns a regression output
into a class; the types of classification; why a straight line cannot give probabilities;
the sigmoid and logistic regression as one neuron; binary cross-entropy, built up from its
two terms; the three kinds of gradient descent; a worked SGD example on four students; and
the classification metrics, drawn on ten points, with the precision-recall trade-off.

## Corrected values used in this map

Every number below was recomputed. Where the class or the deck differs, the map uses the
right value and the post says so in one line.

- **M page 35 (checking progress after two SGD steps).** The four predictions are right
  (0.724, 0.859, 0.934, 0.971), but "examples 1 and 2 moving toward 0" is wrong, and the
  class repeated it (01:42:39, 01:45:47). After step 1 ($w = [-0.25, -0.25]$) all four
  predictions fell: 0.378, 0.321, 0.269, 0.223. After step 2 ($w = [0.116, 0.847]$) all
  four rose, and all four are now class 1. Neither step moves the two pairs apart; each SGD
  step moves every prediction the same way, because there is one feature and every $x$ is
  positive. The pairs separate only over several epochs (see post 05).
- **M pages 75, 76, 77** are in week 5's part of the deck (the mini-batch softmax example);
  week 4 does not use them.
- **The three-patient problem.** The document's arithmetic is right: predictions 1.55,
  1.85, 1.10; errors $-0.26$, 0.63, $-0.61$; gradients $-0.08$, $-3.883$, $-10.467$; new
  weights 5.0016, 0.0477, 0.1793. But the learning rate 0.02 is far too large for features
  of size 25 to 100: with the new weights the predictions become 21.02, 20.54, 24.36, and
  the cost $J$ (with $\frac{1}{2m}$) jumps from 0.139 to 209. A second step takes it to
  about 6 million. Any learning rate above about 0.00024 diverges on these raw features
  (2 divided by the largest eigenvalue of $\frac{1}{m}X^\top X$, about 8,493). Scaling the
  features first fixes it (week 3 taught min-max scaling and standardization).
- **The table at 00:51:50.** The class wrote $z$ = 50, 20, $-10$, $-5$, 2 and sigmoid values
  0.6, 0.4, 0.6, 0.2, 0.6 "for illustration". They do not match: $\sigma(50) \approx 1$,
  $\sigma(20) \approx 1$, $\sigma(-10) = 0.00005$, $\sigma(-5) = 0.007$, $\sigma(2) = 0.881$.
  Values of $z$ that give the class's sigmoid column are 0.4, $-0.4$, 0.4, $-1.4$, 0.6
  (sigmoid 0.599, 0.401, 0.599, 0.198, 0.646). The predicted and true labels, and the
  lesson (three right, two wrong), stay as in class.
- **Logits to probabilities (00:38:13)**, not computed in class: $\sigma(0.3) = 0.574$,
  $\sigma(0.5) = 0.622$, $\sigma(-0.1) = 0.475$.
- **The ten-point metrics example (01:48:58)**: TP = 4, TN = 3, FP = 2, FN = 1 (the class
  said FP = 1 once and settled on 2). Precision $4/6 = 0.667$, recall $4/5 = 0.8$, F1
  $= 8/11 = 0.727$ (not computed in class), accuracy $7/10 = 70\%$.

## What the Library already holds

Paths: ml under `introduction-to-machine-learning/`, mfml under
`mathematical-foundation-to-machine-learning/`, ism under
`introduction-to-statistical-methods/`, dnn under `deep-neural-networks/`.

- Classification basics: `ml/week-01/05-supervised-learning` (classification, threshold,
  binary and multi-class, decision boundary; logistic regression named as a classifier
  "despite its name"); `dnn/week-01/03-data-features-and-labels` (multi-label).
- Metrics: `ml/week-01/03-when-the-data-is-wrong` (confusion matrix, class imbalance,
  accuracy misleading, recall); `ml/week-01/02-where-machine-learning-is-used` (false
  positive, false negative); `ml/week-02/06-judging-a-model-and-the-workflow` (precision and
  F1 named, "taught properly later": this week teaches them in full);
  `ism/week-04/02-bayes-theorem-worked-examples` (detection rate is recall).
- Regression and gradient descent: `ml/week-03/10-the-cost-function` (MSE with
  $\frac{1}{2n}$, convex); `ml/week-04/03-gradient-descent`;
  `ml/week-04/05-one-step-by-hand`; `ml/week-04/06-batch-stochastic-and-mini-batch` (all
  three kinds, with the paths drawn: this week's post 05 leans on it and stays short on the
  kinds); `ml/week-04/07-scoring-a-regression-model`; `ml/week-03/06-feature-scaling`.
- Maths: `mfml/week-01/02-linear-equations-lines-planes-hyperplanes` (hyperplane
  $w^\top x + b = 0$); `mfml/week-01/05-matrices-and-row-operations` (transpose);
  `mfml/week-03/02-inner-products` (dot product);
  `ism/week-05/06-probability-distributions-and-expected-value` (Bernoulli distribution).
- DNN: `dnn/week-01/04-how-a-model-learns-from-its-error` (BCE introduced with a two-row
  example, the sigmoid named, four core components); `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`
  (one neuron, chain rule, backpropagation). Week 2 (perceptron, activation functions:
  sigmoid named with its 0 to 1 range) and week 3 (one neuron trained by gradient descent,
  the chain rule derivation, epochs, MSE, RMSE, MAE, $R^2$, feature scaling, the
  computational graph) are being mapped in parallel: link them by the file names in their
  maps.
- `mid-sem-revision/02-deep-neural-networks`: past papers ask "logistic regression with
  classification metrics" every year. Link from the week page.

## Posts

Six posts, about 2,000 to 2,500 words each (post 01 shorter), picture first (the `visuals`
skill). Sample post: **03** (the most new ideas and figures; 01 is a worked problem and
does not show the week's voice well).

### 01-one-gradient-descent-step-on-three-patients.md: "One step of gradient descent on three patients"

- Time: 00:00:46 to 00:11:03.
- Sources: `../week-03/working_folder/materials.md` section 2 (the document, every number
  rechecked); no module 4 page.
- Headings:
  1. The problem. Table of the three patients (systolic, diastolic, BMI, waist, RR-CHD);
     the question says the risk depends only on BMI and diastolic pressure, so two columns
     are ignored. Why this problem: week 3's hand example had one instance, so dividing by
     $m$ never showed. This is what a library does under the hood.
  2. The model and its starting point. $\hat{y} = w_0 + w_1 \cdot \text{BMI} + w_2 \cdot
     \text{DP}$, the bias as the weight on $x_0 = 1$; $w_0 = 5$, $w_1 = w_2 = -0.03$,
     $\alpha = 0.02$. One line: the class said the two features in both orders; the post
     uses the document's (w_1 with BMI).
  3. The cost and the gradients. $J = \frac{1}{2m}\sum(\hat{y}_i - y_i)^2$; the
     $\frac{1}{2}$ cancels the 2 from the square, so
     $\frac{\partial J}{\partial w_j} = \frac{1}{m}\sum(\hat{y}_i - y_i)x_{ij}$; for $w_0$
     the factor is 1. Short, with a reminder and link to the week 3 derivation and
     `ml/week-03/10-the-cost-function`.
  4. The step, drawn. A drawn worked example as one table that fills in column by column:
     prediction, error, error times BMI, error times DP; column sums; divide by 3; times
     $\alpha$; new weights. Numbers: predictions 1.55, 1.85, 1.10; errors $-0.26$, 0.63,
     $-0.61$; error times BMI $-9.10$, 15.75, $-18.30$ (sum $-11.65$); error times DP
     $-20.8$, 50.4, $-61.0$ (sum $-31.4$); gradients $-0.08$, $-3.883$, $-10.467$; new
     weights 5.0016, 0.0477, 0.1793. This is one epoch (all instances, one update); ten
     repeats would be ten epochs.
  5. Check the step: did the cost go down? Added beyond the lecture. Cost before 0.139;
     with the new weights the predictions are 21.02, 20.54, 24.36 and the cost is 209. The
     step overshot. Figure: the three predictions before and after against the true values
     (a small dot chart). Why: the gradient for $w_2$ is large because DP is around 80 to
     100, and $\alpha = 0.02$ multiplies it into a jump of 0.21 in a weight that multiplies
     80. Two fixes, each in one line with a link: scale the features first (week 3,
     `ml/week-03/06-feature-scaling`), or use a much smaller rate (here below about
     0.00024). In an exam the question asks for one step, and the step is what is marked.
  6. What to remember; Test yourself (one more step by hand on a scaled version, or the
     same step with $\alpha = 0.0001$; answers with numbers the writer recomputes).
- Kept questions: none from students. Course note at 00:10:01 (this kind of problem can
  come in the exam; rework it) goes on the week page.
- Added beyond the lecture: the cost check after the step and the divergence; why the
  $\frac{1}{2}$ disappears from the gradient.
- Links: week 3 posts (gradient descent for one neuron, epochs, feature scaling) by their
  map's file names; `ml/week-04/05-one-step-by-hand`; post 05 (the same step for a
  classifier).

### 02-from-regression-to-classification.md: "From regression to classification"

- Time: 00:11:03 to 00:27:47.
- Slides: M pages 4, 5, 6, 8, 9, 10.
- Headings:
  1. Continuous or discrete. Classification maps $\mathbb{R}^d$ to a finite set
     $\{1, \dots, K\}$ (M page 4). One-line reminder and link to
     `ml/week-01/05-supervised-learning`. The four examples of M page 5 in a small table
     (input, output).
  2. A threshold turns a regression into a classification. The CGPA example (predict the
     CGPA; or only "above 8?") and the class's answer at 00:18:12 (ranges). Drawn example:
     the coronary risk values 1.2, 2.8, 3.2 on a number line with the threshold 2.5,
     mapping to no, yes, yes. $K = 2$ for yes or no, $K = 3$ for yes, no, maybe.
  3. Three kinds of classification (M page 6). Figure: small multiples, one example each:
     binary (spam or not), multi-class (digits 0 to 9; cat, dog, tiger), multi-label (a
     film tagged action and comedy). One line on multi-label with a link to
     `dnn/week-01/03-data-features-and-labels`; the course treats it as multi-class with a
     small change. Multi-class is week 5; link forward.
  4. Binary classification: positive class 1, negative class 0; the rule
     $\hat{y} = 1$ if $f(x) \ge 0.5$ (M page 8); the 0.5 is a probability (class answer at
     00:26:41). Decision boundary figure redrawn from M page 9 (dots and crosses, a line
     between, a misclassified point or two, as the class said at 00:21:30).
  5. Why a straight line cannot give probabilities (M page 10). Figure redrawn: 0 and 1
     labelled points with a fitted line that leaves the band from 0 to 1 at both ends.
     Added beyond the slide: a second reason, one far-away point tilts the line and moves
     the 0.5 crossing (a short before-and-after pair). What is needed: a function from
     $(-\infty, \infty)$ to $(0, 1)$; leads to post 03.
  6. What to remember; Test yourself.
- Kept questions: class discussion at 00:15:18 and 00:17:20 with the class answer at
  00:18:12; instructor's question at 00:26:41.
- Added beyond the lecture: the outlier tilting a regression line used as a classifier.
  One-line correction: the class said "binary classification is also called logistic
  regression"; logistic regression is the model the course uses for binary
  classification, and binary classification is the task.
- Links: `ml/week-01/05-supervised-learning`; `dnn/week-01/03-data-features-and-labels`;
  post 01 (the coronary data); post 03.

### 03-the-sigmoid-and-logistic-regression.md: "The sigmoid, and logistic regression as one neuron"

- Time: 00:27:47 to 00:57:50.
- Slides: M pages 12, 13, 14, 16, 17, 18, 19, 20.
- Headings:
  1. Linear model, then a squeeze. $z = w^\top x + w_0$, then $\hat{y} = \sigma(z) =
     \frac{1}{1 + e^{-z}}$, read as $P(y = 1 \mid x)$ (M page 12). The values before the
     squeeze are the **logits**; after it, probabilities. Everything up to $z$ is linear
     regression (00:39:17); the only new step is the sigmoid.
  2. The matrix form (M page 17, 00:31:23). Design matrix $X$ with a first column of 1s,
     $w = [w_0, \dots, w_d]^\top$, $w^\top x$ as a dot product; refresher one-liners and
     links for transpose and dot product (mfml).
  3. The sigmoid's shape. Figure: M page 13 redrawn, the S curve and its bell-shaped
     derivative side by side, $(0, 0.5)$ and $(0, 0.25)$ marked. **Demo:** a canvas with
     sliders for $w$ and $b$ on one feature: the curve $\sigma(wx + b)$ over $x$, the 0.5
     line, and the crossing point $x = -b/w$ marked as the decision boundary; a larger
     $|w|$ makes the S steeper, $b$ slides it. Before any script, the page shows a static
     figure of three curves ($w$ = 0.5, 1, 3).
  4. Logits to probabilities, worked. $z$ = 0.3, 0.5, $-0.1$ give 0.574, 0.622, 0.475; with
     the 0.5 rule: 1, 1, 0 (the class left these to a calculator). Kept question 00:30:58
     (asked for this example). Large values (5, 7) as in 00:43:41: 0.993, 0.999.
  5. Properties (M page 14): range, monotonic, smooth, symmetry
     $\sigma(-z) = 1 - \sigma(z)$, behaviour at $\pm\infty$ and 0. The derivative
     $\sigma'(z) = \sigma(z)(1 - \sigma(z))$ with its four-line derivation (added: the
     class said to remember it; the derivation is short and uses only the quotient rule);
     peak 0.25. Kept questions 00:33:13 (must the formula be memorised? yes, it is a
     definition), 00:42:39 (as $z$ grows $e^{-z}$ shrinks, so $\sigma$ rises to 1; the
     student was right), 00:50:17 (outputs tend to 0 or 1 but the label comes from the
     threshold).
  6. Why $e^{-z}$ and not $e^{z}$. Kept question 00:36:11. The right answer: $1/(1 + e^{z})$
     also lies between 0 and 1 but falls as $z$ grows, so a larger score would mean a
     smaller chance of class 1. With $e^{-z}$ the curve rises. Figure: the two curves
     together. One line: the class's first reason (the minus sign "because gradients flow
     in the negative direction") is not the reason; the sign is part of the definition so
     that the curve increases.
  7. From probability to label. Table: 0.9, 0.7, 0.3, 0.2, 0.5 to 1, 1, 0, 0, 1 (0.5 is the
     uncertain point and goes to 1). Then the class's second table with corrected $z$
     (0.4, $-0.4$, 0.4, $-1.4$, 0.6) against true labels 1, 0, 1, 1, 0: three right, two
     wrong. That is why training, and a loss, are needed: kept questions 00:44:28,
     00:45:17, 00:45:57 (why the sigmoid alone is not the model: it only turns scores into
     probabilities; the weights still have to be learned by minimising a loss). Leads to
     post 04.
  8. Logistic regression is one neuron (M pages 18 to 20). Figure: M page 18 redrawn (inputs
     $1, x_1, \dots, x_d$, weights, $\Sigma$, $\sigma$, $\hat{y}$). $z$ is the
     pre-activation, $\hat{y}$ the post-activation. Since $\sigma(z) \ge 0.5$ exactly when
     $z \ge 0$, the boundary is $w^\top x = 0$, a hyperplane (M page 20; link mfml). The
     four components (M page 16): data, one sigmoid neuron, BCE, SGD; link
     `dnn/week-01/04-how-a-model-learns-from-its-error`. Kept question 00:41:57 (why "activation"?
     The class deferred it; one line added: an activation is the function a neuron applies
     to its weighted sum, as week 2 named; link week 2).
  9. What to remember; Test yourself.
- Kept questions: 00:30:58, 00:33:13, 00:36:11, 00:41:57, 00:42:39, 00:44:28, 00:45:17,
  00:45:57, 00:50:17; instructor's question at 00:34:31 (why this curve matters: smooth,
  with a simple derivative).
- Added beyond the lecture: the derivative derived; the $e^{z}$ curve for comparison; the
  computed probabilities; the corrected $z$ column; the slip "z ≥ 0.5" at 00:47:20 written
  as $\sigma(z) \ge 0.5$.
- Links: post 02; post 04; week 2 (activation functions); `dnn/week-01/05-why-deep-learning-and-how-a-network-trains`
  (one neuron); mfml transpose, dot product, hyperplane.

### 04-binary-cross-entropy.md: "Binary cross-entropy: the loss for one neuron that says yes or no"

- Time: 00:57:50 to 01:18:49.
- Slides: M pages 21, 22, 23, 24 (the update rule), 26 (the gradient).
- Headings:
  1. The loss for each kind of problem: MSE for regression, BCE for binary
     classification, categorical cross-entropy for multi-class (week 5). Class answer at
     00:58:39. Reminder and link: `dnn/week-01/04-how-a-model-learns-from-its-error`
     introduced BCE with a two-row example; this post teaches where each part comes from.
  2. Two terms, one for each class. $\ell_i = -[y_i \log \hat{y}_i + (1 - y_i)\log(1 -
     \hat{y}_i)]$ (M page 21). $y_i$ is the true label, $\hat{y}_i$ the predicted chance of
     class 1, $1 - \hat{y}_i$ the predicted chance of class 0 (the pass example: 0.8 pass
     means 0.2 re-sit; 0.95 means 0.05). If $y = 1$ only $-\log\hat{y}$ counts; if $y = 0$
     only $-\log(1 - \hat{y})$. Kept: instructor's questions at 01:00:30 and 01:01:07 (what
     $y$ and $\hat{y}$ are; a student answered "negative").
  3. How the log punishes a wrong answer. Figure: M page 23 redrawn, $-\log\hat{y}$ for
     $y = 1$ and $-\log(1 - \hat{y})$ for $y = 0$, crossing at 0.5. A small table for $y = 1$:
     $\hat{y}$ = 0.9, 0.6, 0.5, 0.1, 0.01 give losses 0.105, 0.511, 0.693, 2.303, 4.605. The
     penalty for a confident wrong answer grows without limit. The minus sign: the log of a
     number below 1 is negative, so the minus makes the loss positive and "lower is better"
     (the class promised this reason and gave it via the curve). One line: M page 23 says
     the loss rises "exponentially"; it rises like $-\log$, without limit.
  4. Building the formula instead of memorising it (01:14:36 to 01:17:45): two penalties,
     each multiplied by its class's true label, added, minus taken outside. Step panels in
     that order. Then the average over $N$ (M page 22): $J(w) = -\frac{1}{N}\sum[\dots]$ and
     $w^* = \arg\min_w J(w)$, with "argmin" explained.
  5. Why not squared error? Kept question 01:04:08. The right answer, added: the outputs
     are probabilities and the labels are 0 or 1, and with a sigmoid output MSE behaves
     badly in two ways. Its gradient with respect to $z$ is $(\hat{y} - y)\hat{y}(1 -
     \hat{y})$, which is almost 0 when the model is confidently wrong (for $y = 1$,
     $\hat{y} = 0.01$: MSE gives $-0.0098$, BCE gives $-0.99$, a hundred times stronger),
     and the MSE loss as a function of the weights is not a single bowl. Table of the two
     gradients at $\hat{y}$ = 0.01, 0.1, 0.5, 0.9. One line: the class's answer said the
     predictions are discrete; they are probabilities between 0 and 1, and the reason is
     the gradient and the shape.
  6. One bowl. The class recalled the MSE bowl (01:12:31) and said the two curves add up to
     a bowl. Corrected, added: what gradient descent needs is a bowl in the weights. For
     one example the active term is $\log(1 + e^{-z})$ or $\log(1 + e^{z})$, each convex in
     $z$, and $z$ is linear in $w$; a sum of convex functions is convex, so $J(w)$ has one
     lowest point (M page 23: "convex, a single global minimum"). Figure: $J$ against one
     weight for the four-student data of post 05, a single bowl. Link
     `ml/week-03/10-the-cost-function` for "convex".
  7. Where the formula comes from, added: M page 23 says BCE is "derived from maximum
     likelihood". The model gives each example the probability $\hat{y}^y(1 - \hat{y})^{1-y}$
     of its true label (a Bernoulli distribution; link ism). Multiply over the examples,
     take the log, flip the sign, average: that is $J$. Short, as an aside.
  8. The gradient, and why the update is so simple. The update rule $w \leftarrow w - \eta
     \frac{\partial J}{\partial w}$ (M page 24, 01:17:45). Added: the chain rule derivation
     of M page 26's result, $\frac{\partial \ell}{\partial w_j} = (\hat{y} - y)x_j$, in
     three factors: $\frac{\partial \ell}{\partial \hat{y}} = -\frac{y}{\hat{y}} +
     \frac{1 - y}{1 - \hat{y}}$, $\frac{\partial \hat{y}}{\partial z} = \hat{y}(1 -
     \hat{y})$ (from post 03), $\frac{\partial z}{\partial w_j} = x_j$; the $\hat{y}(1 -
     \hat{y})$ cancels. Same form as the linear regression gradient in post 01. Figure: the
     chain as three boxes with their local slopes. Link
     `dnn/week-01/05-why-deep-learning-and-how-a-network-trains` (chain rule).
  9. What to remember; Test yourself.
- Kept questions: 01:04:08; instructor's questions at 00:58:20, 01:00:30, 01:01:07.
- Added beyond the lecture: the right answer to "why not MSE"; convexity in the weights
  instead of "two curves add to a bowl"; maximum likelihood; the gradient derived.
- Links: post 03; post 05; `dnn/week-01/04-how-a-model-learns-from-its-error`;
  `ml/week-03/10-the-cost-function`; ism Bernoulli.

### 05-stochastic-gradient-descent-by-hand.md: "Batch, stochastic and mini-batch, and SGD worked by hand"

- Time: 01:18:49 to 01:46:50.
- Slides: M pages 24, 25, 27, 28, 29, 31, 32, 33, 34, 35, 36.
- Headings:
  1. Three kinds, one difference: when the weights are updated. Brief (the ML post teaches
     the kinds with drawn paths; one-line reminder and link to
     `ml/week-04/06-batch-stochastic-and-mini-batch`). The class's 100-record summary as a
     figure: one strip of 100 records cut three ways (all 100 then one update; one random
     record per update; four batches of 25, one update each). The loss in the update can
     be MSE, BCE or CCE.
  2. Why batch is slow and SGD noisy. Kept instructor's question 01:25:24 (a million
     records). Batch: smooth and deterministic, sure to converge, slow. SGD: one random
     example per update, noisy, may wobble near the minimum, fast; the class's illustration
     of final errors (SGD 0.1, mini-batch 0.09, batch 0.08) given as an illustration only.
     Figure: M page 28 redrawn (contours, a straight batch path, a zigzag SGD path).
     M page 29's benefits and challenges as a two-column table (the class did not read it).
  3. Mini-batch, the one used in practice. Batch size $B$. Kept questions 01:31:14 and
     01:31:37 (how to pick batches; batch sizes 25, 10, 5 giving 4, 10, 20 batches). One line
     each, added: batch sizes are usually powers of 2 (16, 32, 64) rather than "multiples
     of 4", because they fit memory well; and when $N$ is not a multiple of $B$ the last
     batch is simply smaller (or dropped). The SGD algorithm of M page 27 as a short
     code block (shuffle each epoch, then one example at a time); a Java-like loop is fine.
  4. The worked example: setup. Four students, hours 1 to 4, pass 0, 0, 1, 1 (M page 31).
     $X$ with a column of 1s (kept instructor's question at 01:38:38: the 1s belong to
     $w_0$). $\eta = 0.5$, $w^{(0)} = [0, 0]$, so every $z = 0$ and every $\hat{y} = 0.5$ (M
     page 32). Kept question 01:40:40 ($\sigma(0) = 0.5$ because $e^0 = 1$, not because there
     are two classes). Starting loss $\ln 2 = 0.693$.
  5. Step 1, drawn (M page 33). Step panels: forward ($z = 0$, $\hat{y} = 0.5$), error 0.5,
     gradient $[0.5, 0.5]$, update to $[-0.25, -0.25]$. Kept question 01:44:04 (the class
     went over this step again). Then the four predictions after step 1: 0.378, 0.321,
     0.269, 0.223, all lower.
  6. Step 2, drawn (M page 34). Example 3: $z = -1.0$, $\hat{y} = 0.269$, error $-0.731$,
     gradient $[-0.731, -2.193]$, $w^{(2)} = [0.116, 0.847]$. Predictions after step 2:
     0.724, 0.859, 0.934, 0.971 (M page 35), all higher; all four are now class 1.
  7. Is it working? The correction of M page 35 and of 01:45:47, told plainly: each step
     pushes all four predictions the same way (one positive feature), so after two steps
     examples 1 and 2 are further from 0, not closer. The full loss went 0.693, 0.919, 0.836:
     up, which is normal for SGD, where one step serves one example. Over epochs the pairs
     separate. Added: with the order 1, 3, 2, 4 each epoch, all four are classified right
     after epoch 11 (0.171, 0.499, 0.828, 0.959) and the boundary settles near 2.5 hours
     (epoch 50: $w = [-6.87, 2.73]$, loss 0.122). Figure: small multiples of the sigmoid
     curve over hours 1 to 4 with the four points, at start, after step 1, after step 2,
     after epochs 1, 5, 11, 50. **Demo:** an SGD stepper on this data set: buttons "one
     step" and "one epoch", a learning rate slider, the curve and the four points, the
     weights and the loss shown; picks a random example each step. One line, added: the
     data can be split perfectly, so the weights keep growing and the loss keeps falling
     towards 0; in practice training stops early.
  8. The computational graph (M page 36). Figure redrawn: $w$ and $x$ to $z$, $\sigma$ to
     $\hat{y}$, minus $y$ to $e$, $e \cdot x$ to the gradient, $-\eta$ to the new $w$. Ties
     to week 3's graph for regression (only the $\sigma$ box is new).
  9. What to remember; Test yourself (the third SGD step on example 2 or 4, with numbers:
     example 2 from $w^{(2)}$ gives $\hat{y} = 0.859$, error 0.859, $w^{(3)} = [-0.314,
     -0.013]$).
- Kept questions: 01:31:14, 01:31:37, 01:40:40, 01:44:04; instructor's questions at
  01:25:24 and 01:38:38.
- Added beyond the lecture: the predictions after step 1; the corrected progress claim;
  the run over many epochs; powers of 2 and the last batch; perfect separation.
- Links: `ml/week-04/06-batch-stochastic-and-mini-batch`; post 01 (the same update for
  regression); post 03; post 04 (the gradient); week 3's computational graph; week 5
  (mini-batch SGD worked for softmax).

### 06-judging-a-classifier.md: "Judging a classifier: the confusion matrix, precision, recall and F1"

- Time: 01:46:50 to 02:03:03; 02:05:17 to 02:06:03 (data leakage question).
- Slides: M pages 38, 39, 40, 41; M page 42 (when to use which metric) and M page 43 (a
  second worked example), both added: see "For the owner".
- Headings:
  1. Why regression's metrics do not fit. Regression used MSE, MAE and $R^2$ (reminder,
     link week 3 and `ml/week-04/07-scoring-a-regression-model`); a classifier is right or
     wrong per example, and the kind of mistake matters.
  2. Ten points and a boundary, drawn. Figure: ten points (crosses class 1, dots class 0)
     with a line; four crosses and three dots on their own sides, one cross and two dots on
     the wrong side. The class drew this; positions are made up to give those counts. Kept
     instructor's questions at 01:49:51 and 01:50:39 (the class's answers TP = 4, FP = 2).
  3. The confusion matrix (M page 39). Actual rows, predicted columns: TP 4, FN 1, FP 2,
     TN 3. Type I error (FP) and Type II error (FN). Reminder and link to
     `ml/week-01/03-when-the-data-is-wrong`. One line: the class said FP = 1 once, then 2.
  4. Accuracy, precision, recall, F1, worked on the ten points. Accuracy 7/10; precision
     4/6 = 0.667 (of the points called positive, how many are); recall 4/5 = 0.8 (of the
     real positives, how many were found; also called sensitivity, and detection rate in
     ism, link); F1 = 8/11 = 0.727 (added, the class left it). Harmonic mean explained with
     a refresher (added): it stays near the smaller of the two, so one poor number cannot
     hide behind a good one (precision 1.0 with recall 0.1 gives F1 0.18, the plain mean
     0.55). Kept question 01:55:52 (what F1 means).
  5. Why precision and recall pull against each other (01:58:06). Added mechanism: a
     classifier gives each example a score and a threshold turns it into a label; raising
     the threshold turns some false positives into true negatives but some true positives
     into false negatives. **Demo:** ten (or twenty) scored points on a line with a
     threshold slider; the confusion matrix, precision, recall, F1 and accuracy update
     live. Without script: a static figure at three thresholds.
  6. Which mistake costs more (M page 42 and the class's three cases). Table: medical
     diagnosis (a missed cancer is worse: recall; class answer at 01:59:42), catching
     cheating in an exam (a false accusation is worse: precision), spam filter (losing a
     real email is worse: precision). Kept question 02:02:43 (which metrics apply depends
     on the problem). Accuracy: fine when classes are balanced, misleading when one class
     is rare (M page 42; link `ml/week-01/03-when-the-data-is-wrong`). One line: the class
     said accuracy is "never a proper measure on its own"; M page 42's balanced-classes
     condition is the precise version.
  7. A second worked example (M page 43, added): eight examples, TP 3, TN 3, FP 1, FN 1, all
     four metrics 0.75. Good as a Test yourself item.
  8. Data leakage, one paragraph. Kept question 02:05:17: yes, it matters for classifiers
     too; the class deferred it to week 5. Added: data leakage is information from the test
     rows reaching training (for example, fitting a scaler on all rows before splitting;
     the module notebook fits its scaler on the training rows only), which makes the test
     score look better than it will be on new data.
  9. What to remember; Test yourself.
- Kept questions: 01:55:52, 02:02:43, 02:05:17; instructor's questions at 01:49:51,
  01:50:39, 01:59:08.
- Added beyond the lecture: F1 computed; the harmonic mean refresher; the threshold as the
  reason for the trade-off, with a demo; M pages 42 and 43; data leakage defined.
- Links: `ml/week-01/03-when-the-data-is-wrong`; `ml/week-02/06-judging-a-model-and-the-workflow`;
  `ism/week-04/02-bayes-theorem-worked-examples`; post 03 (the 0.5 threshold); week 5
  (multi-class metrics).

### Week page

Course notes, one line each:

- 00:00:03, 00:00:28: the recording; ask if it is not started.
- 00:10:01: the three-patient kind of problem can come in the exam; rework it and check
  against the document.
- 01:19:51 to 01:20:10 (instructor's check, class answer): listen to the lecture more than
  once; ask anything, in class or outside; a numerical problem promised (the SGD example).
- 01:37:36: the PDF of the module shows the numerical more cleanly than the PPT used in
  class.
- 02:03:03: plan to the mid-sem: finish classification, then backpropagation for the MLP,
  then CNNs (classes 6 to 8 end the mid-sem syllabus). The class ended at about 12:33.
- 02:06:03 (kept question): before week 5, read about the softmax function and the
  categorical cross-entropy loss (sigmoid and BCE today; softmax and categorical
  cross-entropy next).

Link `mid-sem-revision/02-deep-neural-networks` (logistic regression with metrics is asked
every year).

## Questions from the lecture

All are kept (nothing said is left out):

- Post 02: 00:15:18 and 00:17:20 (instructor asks), 00:18:12 (class answer), 00:26:41
  (instructor asks).
- Post 03: 00:30:58, 00:33:13, 00:34:31 (instructor asks), 00:36:11, 00:41:57, 00:42:39,
  00:44:28, 00:45:17, 00:45:57, 00:50:17.
- Post 04: 00:58:20 (instructor asks), 01:00:30 and 01:01:07 (instructor asks), 01:04:08.
- Post 05: 01:25:24 (instructor asks), 01:31:14, 01:31:37, 01:38:38 (instructor asks),
  01:40:40, 01:44:04.
- Post 06: 01:49:51 and 01:50:39 (instructor asks), 01:55:52, 01:59:08 (instructor asks),
  02:02:43, 02:05:17.
- Week page: 00:28 (late joiner), 01:19:51 (instructor's check), 02:06:03.

## Shared terms (each defined once, in the post named)

| Term | Post |
| --- | --- |
| epoch, batch update over $m$ rows (reminders; week 3 defines them) | 01 |
| divergence (a step that raises the cost), learning rate too large | 01 |
| class label, $K$ classes, positive and negative class | 02 |
| threshold turning a score into a class (reminder of ml's threshold) | 02 |
| binary, multi-class, multi-label classification (reminders) | 02 |
| logistic regression | 03 |
| sigmoid (taught in full), its derivative and symmetry | 03 |
| logit, pre-activation, post-activation | 03 |
| design matrix, $P(y = 1 \mid x)$ | 03 |
| decision boundary as $w^\top x = 0$ (reminder of decision boundary and hyperplane) | 03 |
| binary cross-entropy (taught in full; introduced in dnn week 1) | 04 |
| argmin, convex in the weights (reminder of convex) | 04 |
| maximum likelihood (named, with the Bernoulli link) | 04 |
| the gradient $(\hat{y} - y)x$ | 04 |
| batch, stochastic, mini-batch gradient descent (reminders), batch size $B$, shuffling | 05 |
| deterministic and noisy paths, online learning | 05 |
| computational graph (reminder from week 3) | 05 |
| true and false positives and negatives, Type I and Type II error | 06 |
| confusion matrix, accuracy (reminders) | 06 |
| precision, recall (sensitivity), F1 score, harmonic mean | 06 |
| precision-recall trade-off | 06 |
| data leakage | 06 |

Terms already taught elsewhere get a one-line reminder and a link: classification,
decision boundary, threshold, mean squared error, cost function, convex, gradient descent,
batch, stochastic and mini-batch, feature scaling, transpose, dot product, hyperplane,
activation function, chain rule, confusion matrix, accuracy, class imbalance, recall,
false positive and false negative, Bernoulli distribution.

## For the owner

1. **The three-patient problem goes in week 4 (post 01).** Week 3's transcript only
   promises it; week 4's class works it. Week 3's map, drafted in parallel, should not plan
   a post on it; at most a line linking to this post. Recommendation: keep it here.
2. **The divergence after the step.** The document's one step is right, but with
   $\alpha = 0.02$ the cost rises from 0.139 to 209. Recommendation: show the step as the
   exam wants it, then the check, with the fix (scale the features) in two lines.
3. **M page 35 and the class say examples 1 and 2 moved towards 0.** They did not: after
   step 1 all four predictions fell, after step 2 all four rose. Recommendation: show the
   real numbers, explain why one example's step moves all four, and show the pairs
   separating over epochs (all right after epoch 11).
4. **The $z$ column at 00:51:50 does not match the sigmoid values written.**
   Recommendation: use $z$ = 0.4, $-0.4$, 0.4, $-1.4$, 0.6, which give the class's sigmoid
   values, and keep the labels and the lesson.
5. **Answers corrected in place:** why the minus sign in $e^{-z}$ (00:37:08), why not MSE
   (01:04:23), "two curves add to a bowl" (01:13:32), batch sizes as "multiples of 4"
   (01:31:23). Recommendation: give the right answer in the post and the class's version
   in one line, as above.
6. **M pages 42 and 43 were not read in class** (the class's three examples cover page
   42's idea; page 43 is a second worked example). Week 5 recaps pages 44 and 45 only, so
   no week teaches 42 and 43 otherwise. Recommendation: add both to post 06, marked as
   added.
7. **M page 38's data split** (training 90 to 99%, validation 10 to 15%, test 1 to 10%)
   was not read in class and does not add up to 100%. Recommendation: leave it out of week
   4; train, validation and test splits come up in week 5 with data leakage.
8. **The notebook** is shared with week 4 but run in week 5 (both parts).
   Recommendation: week 5's posts cover it, Part A included; week 4 only mentions, in post
   06's leakage paragraph, that it fits the scaler on training rows only.
9. **Overlap with week 7.** Post 04 derives the BCE gradient for one neuron; week 7
   finishes the week 6 deck with "BCE and cross-entropy derivatives". Recommendation: keep
   the one-neuron derivation here (the worked example uses it), and have week 7 link back
   and spend its words on the network case.
10. **Overlap with ML week 4.** The kinds of gradient descent are already taught with drawn
    paths in `ml/week-04/06-batch-stochastic-and-mini-batch`. Recommendation: post 05
    keeps that part short and spends its words on the SGD worked example and the demo.
11. **Three demos proposed:** the sigmoid with $w$ and $b$ sliders (post 03), the SGD
    stepper (post 05) and the threshold slider with live metrics (post 06). Each needs a
    small one-off canvas piece inside its post. Recommendation: build all three; the SGD
    stepper teaches the most.
12. **Sample post: 03.** Recommendation: yes; it carries the most new ideas, two figures,
    a demo and a worked example.

## Main session review (2026-12-19)

Read against the other weeks' maps. Decisions taken here, binding on writers:

- No new sample post: the subject's voice was approved on week 1 post 01.
- Post 01 (three patients) is kept, because the class worked it in this week, but short (about 1,200 words): the matrix view of the step in brief, a link to `ml/week-04/05-one-step-by-hand` for the arithmetic, then the check after the step (cost 0.139 to 209) and the fix (scale the features). Do not repeat the ML post's full working.
- Post 04 keeps the one-neuron BCE gradient; week 7 links back.
