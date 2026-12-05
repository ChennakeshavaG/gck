# Topic map: Machine Learning, week 5 (lecturer B, 2026-11-28)

State: proposed, waiting for the owner's go-ahead.

Sources: `transcript.md` (00:00:10 to 02:04:07, six parts). Slides: "R slide N" is the
regression deck (`../../week-03/working_folder/slides.md`; this week taught R slides 75 to
92). "C slide N" is the classification deck (`../slides.pdf`, typed out in `slides.md`
here; this week taught C slides 4 to 33). The lecture also ran a lab notebook with
sliders, described in the transcript as `[on screen: ...]`. No handwritten notes.

Every post: `date: 2026-11-28`, title starting `[Draft] `, picture first with the `visuals`
skill, about 2,000 to 2,500 words, voice as week 1 post 01. Posts sit in
`src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/`.

The owner's standing wish (2026-12-05): nothing said in the lecture is left out. Every
explanation, example and student question goes into a post; course administration goes on
the week page under "Course notes". There is no "Left out" list.

The lecture has two halves. Posts 01 and 02 finish regression with regularization (the
first 50 minutes). Posts 03 to 06 start classification and reach the cost function of
logistic regression. Posts 01 and 02 are the ones Assignment 1 needs (Ridge, Lasso and
the strength of the penalty).

## 01 `01-regularization-and-ridge-regression.md`: Regularization, and ridge regression

- Transcript: 00:04:30 to 00:27:30, and the overfitting demo at 00:38:38 to 00:43:00.
  Slides: R 75 to 88.
- Headings: Where this sits (a model that fits the training rows too well) / Overfitting
  seen on a slider: the degree of a polynomial / What "bias" means here, and what it does
  not / The idea: make large parameters cost something / Slope and sensitivity / The ridge
  cost function / A worked example: two points, a cost of 2.25 against 1.05 / Why
  $\theta_0$ is not penalised / The penalty as a length: the L2 norm / A very large and a
  very small $\lambda$ / The gradient step for ridge: every step shrinks the weights.
- Tools: reminder of overfitting with a link to week-04/09; side-by-side of a steep line
  through two training points and a flatter ridge line, with test points showing which
  misses less; the worked example drawn with every number; figure of the cost as two parts
  (fit plus penalty) as $\lambda$ grows; figure of $(1 - \alpha\lambda)$ shrinking a weight
  step by step; canvas demo 1: a slider for polynomial degree with training and test
  error (best fit at degree 3 to 6); canvas demo 2: a slider for $\lambda$ on the same data.
- Kept questions: is this bias the bias term of a linear model (00:08:08); is the variance
  the one from statistics (00:09:22); why add the penalty term (00:16:35); does the update
  come from differentiating this cost (00:26:45).
- Corrections: the worked example leaves out the $1/2n$ and $1/2$ factors of the formula;
  the post says which form it uses.
- Added: that the lecture's $\lambda$ is called alpha in scikit-learn, and the lecture's
  $\alpha$ is the learning rate; ridge's other name (Tikhonov, from the slide); why
  features are scaled before a penalty is applied.
- Builds on: week-04/09 (bias, variance, overfitting), week-04/08 (polynomial fits),
  week-04/04 (L2 norm, the gradient), week-03/10 (J), week-03/06 (scaling), week-02/06
  (regularization, named there).

## 02 `02-lasso-elastic-net-and-choosing.md`: Lasso, elastic net, and choosing a penalty

- Transcript: 00:27:30 to 00:38:38, and 00:43:00 to 00:50:30. Slides: R 88 to 92, and the
  regularization demo on the lab tool.
- Headings: A second penalty: the sum of absolute values / Why the absolute value needs
  care: the sign function / What lasso does that ridge does not: weights of exactly zero /
  Ridge and lasso side by side on the same data / Elastic net and its mix ratio / Choosing
  between L1 and L2 / A worked numerical example / Lasso as a way to pick features: the
  gene study / How the strength of the penalty is chosen.
- Tools: figure of $\theta^2$ against $|\theta|$ and their slopes near zero; bar chart of
  ten weights under no penalty, ridge and lasso (ridge shrinks all, lasso zeroes some);
  the numerical exercise of R slide 92 drawn as a worked example for ridge and for lasso;
  table: ridge, lasso, elastic net (penalty, effect on weights, when to use); canvas demo:
  a slider for $\lambda$ and a ridge or lasso switch, showing the weights as bars.
- Kept questions: since lasso takes the modulus, must the value be positive (00:30:54);
  is the sign simply 1 on the steep side (00:31:44); more numerical examples (00:38:38);
  the weight of feature 7 went up under ridge (00:45:27); is lasso applied to the test
  data to see which weights shrank (00:47:17).
- Corrections: lasso removes irrelevant coefficients (captions say relevant); the exercise
  ticks diastolic pressure and BMI only.
- Added: choosing $\lambda$ by trying values on held-back rows (a validation set, and
  cross-validation named and explained in a short paragraph), since the lecture leaves
  the choice open; why the absolute value has no slope at zero.
- Builds on: post 01, week-02/06 (validation set, hyperparameter), week-03/07 (feature
  selection), week-02/09 (small n, large p).

## 03 `03-classification-and-decision-theory.md`: Classification as a decision

- Transcript: 00:50:30 to 01:10:30. Slides: C 4 to 12.
- Headings: Where this sits (the target is now a class) / Regression against classification
  / Binary and multi-class / The running example: CGPA and IQ / Two stages: estimate
  probabilities, then decide / Decision regions and the decision boundary / Why some
  mistakes cannot be avoided / The probability of a mistake / Choose the class with the
  largest posterior / The words of Bayes' rule: prior, likelihood, evidence, posterior /
  The best place for the boundary.
- Tools: drawn table of the CGPA and IQ example; figure of two overlapping class curves
  with a boundary and the two shaded error areas; step panels moving the boundary and
  watching the total error area change; refresher on conditional probability and on an
  integral as an area, each with a small example; figure of Bayes' rule with each term
  labelled; canvas demo: drag the boundary, see the two kinds of mistake.
- Kept questions: is the posterior probability the conditional probability (01:06:34);
  are R_1 and R_2 the decision regions (01:07:26); do the integral limits leave out an
  area (01:08:36).
- Corrections: min-max is $(x - min)/(max - min)$; the deck is module 4 (said as 5).
- Added: Bayes' rule worked on small numbers; that the boundary which gives the fewest
  mistakes sits where the two curves cross.
- Builds on: week-01/05 (classification, decision boundary, threshold), week-03/08
  (probability estimation), week-03/06 (min-max), week-02/06 (false positive, false
  negative).

## 04 `04-generative-and-discriminative-models.md`: Generative and discriminative models

- Transcript: 00:55:00 to 01:00:28 (first mention), 01:10:30 to 01:17:30. Slides: C 8, 13
  to 16.
- Headings: Two ways to get to a decision / Generative models: learn how each class
  produces its data / Discriminative models: learn the boundary directly / The same data,
  seen both ways / A decision tree as a discriminative model / Which linear models the
  course covers next.
- Tools: side-by-side of the same two classes, once with a curve fitted to each class and
  once with only a boundary drawn; flow figure of each route from data to decision; drawn
  decision tree on the CGPA example with the corrected row; table of the two kinds (what
  is learned, examples, cost, what else it can do).
- Kept questions: explain discriminative models, and the other kind (01:00:22, 01:00:28).
- Corrections: the label in the 7.5 / 7.3 row of the tree, as fixed in class.
- Added: that a generative model can also produce new rows, which is where the name
  comes from; one line each on naive Bayes and Gaussian mixtures, with links.
- Builds on: post 03, week-01/06 (Gaussian mixture model), week-01/01 (decision tree).
- The shortest post of the week. It could join post 03 if the owner prefers five posts.

## 05 `05-from-a-line-to-logistic-regression.md`: From a straight line to logistic regression

- Transcript: 01:17:30 to 01:40:28. Slides: C 17 to 24.
- Headings: The obvious first try: fit a line and cut it at 0.5 / The decision as the sign
  of a linear function / Why it fails: one far-off point moves the line / What is needed:
  an output between 0 and 1 / The sigmoid function / $h_\theta(x)$ as a probability / Odds
  and log odds / The derivation: the log odds are a linear function of the features.
- Tools: figure of a line through 0 and 1 labels with the 0.5 cut; paired panels of the
  same data with and without one outlier, showing the cut point move; the sigmoid drawn
  with its key values; refresher on $e$ and the logarithm; drawn table from probability to
  odds to log odds; the derivation in aligned steps; canvas demo: drag one outlier and
  compare where the line and the sigmoid put the boundary.
- Kept questions: is the aim here also to reduce the squared error (01:23:05); what
  "$h_\theta(x)$ is the estimated probability that y = 1" means (01:23:53); is the
  threshold based on the data or picked (01:26:32); is all this done to bring the range
  down to 0 to 1 (01:37:55); why the log was taken (01:46:40).
- Corrections: $p/(1-p)$ is the odds (said as odds ratio); the extra points on C slide 21
  are at the lower right.
- Added: none beyond the refreshers.
- Builds on: posts 03 and 04, week-03/09 (hypothesis, theta^T x), week-04/08 (sigmoid as
  a basis function), week-03/08 (probability estimation).

## 06 `06-logistic-regression-boundary-and-cost.md`: Logistic regression: its boundary and its cost

- Transcript: 01:40:28 to 02:01:30. Slides: C 24 to 33.
- Headings: Linear in the log odds / The decision boundary is where $\theta^T x = 0$ / A
  worked boundary: $-3 + x_1 + x_2 \ge 0$ / Curved boundaries, and when logistic
  regression may not work / Choosing the parameters / Why the squared error does not suit
  it / Training, step by step, beside linear regression / The cost when the true class is
  1 / The cost when the true class is 0 / One formula for both: cross entropy.
- Tools: figure of the CGPA and IQ plane with the line $x_1 + x_2 = 3$ and both regions;
  figure of a circular boundary from squared features; figure of the squared error cost
  for a sigmoid model, with its many dips, beside the cross entropy bowl; the two cost
  curves, $-\log(h)$ and $-\log(1 - h)$, with worked points; table of the six training
  steps for the two models; canvas demo: a slider for the predicted probability showing
  the cost for each true class.
- Kept questions: is high dimensional data the reason ridge and lasso were used (01:45:54).
- Corrections: the cost curves follow the slide where "actual" and "predicted" were
  swapped in speech.
- Added: one worked row of the cross entropy with numbers; why the logarithm punishes a
  confident wrong answer.
- Builds on: post 05, week-04/01 (convex, local minima), week-04/03 (gradient descent),
  week-03/10 (cost function), posts 01 and 02.

## Week page: Course notes

- 00:00:10 to 00:04:30, Assignment 1: what it asks, the lab, the screenshot.
- 00:50, the lab platform and where the notebooks are shared.
- 02:01:34, the derivation up to the cost function is not examined.
- 02:02:04 and 02:02:45, where to review: the reading list on C slide 80 and what was
  said about books and videos.
- What comes next: gradient descent for logistic regression (C slides 34 to 40).

## Shared terms

| Term | Post |
| --- | --- |
| regularization, penalty, regularization strength lambda | 01 |
| ridge regression (L2) | 01 |
| lasso regression (L1), sign function | 02 |
| elastic net, mix ratio | 02 |
| cross-validation | 02 |
| decision theory, inference stage, decision stage | 03 |
| decision region, misclassification rate | 03 |
| prior, likelihood, evidence, posterior, Bayes' rule | 03 |
| generative model, discriminative model | 04 |
| discriminant function | 05 |
| sigmoid (logistic) function | 05 (met as a basis function in week-04/08) |
| odds, log odds (logit) | 05 |
| logistic regression | 05 (the model); 06 (boundary and cost) |
| cross entropy (log loss) | 06 |
