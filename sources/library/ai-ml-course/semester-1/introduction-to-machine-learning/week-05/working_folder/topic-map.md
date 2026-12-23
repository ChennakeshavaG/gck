# Topic map: Machine Learning, week 5 (lecturer B, 2026-11-28)

State: posts 01 and 02 are written and on the site. Sections 03 to 07 were mapped again on
2026-12-23, with every number recomputed in Python; their posts are not written yet.

Sources: `transcript.md` (00:00:10 to 02:04:07, six parts). Slides: "R slide N" is the
regression deck (`../../week-03/working_folder/slides.md`; this week taught R slides 75 to
92). "C slide N" is the classification deck (`../slides.pdf`, typed out in `slides.md`
here; this week taught C slides 4 to 33). `file-comparison.md` compares it with the revised
deck. The regularization lab belongs to posts 01 and 02.

Every post: `date: 2026-11-28`, title starting `[Draft] `, picture first, 10 to 15 minutes
of reading. Posts sit in
`src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/`.

Posts 01 and 02 finish regression with regularization (the first 50 minutes). Posts 03 to
07 are the second half, 00:53:07 to 02:01:30: classification, up to the cost function of
logistic regression. Week 6 starts at its gradient descent. In posts 03 to 07 every figure
is a still figure.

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

## Rules for posts 03 to 07

**The running example.** Six candidates; the target is whether a job was offered. $x_1$ is
CGPA. $x_2$ is IQ, brought from its raw range of 90 to 120 onto the range 6 to 8 by min-max
scaling: $6 + 2\,(\text{IQ} - 90)/30$. The same table is used through week 6.

| Row | CGPA $x_1$ | IQ $x_2$ | raw IQ | Job $y$ | $P(\text{job} = 1)$ |
| --- | --- | --- | --- | --- | --- |
| 1 | 5.5 | 6.7 | 100 | 1 | 0.80 |
| 2 | 5 | 7 | 105 | 0 | 0.40 |
| 3 | 8 | 6 | 90 | 1 | 0.75 |
| 4 | 9 | 7 | 105 | 1 | 0.95 |
| 5 | 6 | 8 | 120 | 0 | 0.35 |
| 6 | 7.5 | 7.3 | 110 | 0 | 0.40 |

New candidates with no label: (3, 4), (7, 6), (5.5, 8).

**What other subjects already teach.** Deep Neural Networks (DNN) week-04/02 to 04 teach
the sigmoid, the decision boundary and binary cross-entropy for a single neuron.
Statistical Methods (ISM) week-04/01 to 03 teach Bayes' theorem, prior, likelihood and
posterior. These posts teach this subject's own methods in full, in this subject's letters
($\theta$, $h_\theta(x)$, $m$ rows), and link across once each where a reader wants more.

**Letters.** $m$ rows and $n$ features, as on the C slides. Posts 01 and 02 use $n$ for
rows and $d$ for features: post 07 says so in one line when $m$ first appears.

## 03 `03-classification-and-decision-theory.md`: Classification as a decision

- Transcript: 00:53:07 to 01:10:08. Slides: C 4 to 12.
- Question the post answers: if a model gives a probability for each class, how is the
  class chosen, and why are some mistakes unavoidable?

Headings, in order:

1. **The target is now a class.** Regression predicts a number, classification a label from
   a fixed list. Two labels: binary, $y \in \{0, 1\}$. More: multi-class. The running table.
   Three kinds of target were met in week-03/08; a probability between 0 and 1 is the third
   kind and is what most classifiers produce first. IQ rescaled: raw 100 gives
   $6 + 2(100-90)/30 = 6.67$, printed 6.7. The min-max formula is
   $(x - x_{\min})/(x_{\max} - x_{\min})$ (week-03/06).
2. **Two stages: find the probability, then decide.** Inference (learning): from the
   training rows, learn $p(x, C_k)$ or $P(C_k \mid x)$. Decision: turn the probability into
   a label. Row 2 as a vector $x = (5, 7)$ with $P(\text{job}=1 \mid x) = 0.4$: decide 0.
   Cut the last column at 0.5: rows 1, 3, 4 get 1 and rows 2, 5, 6 get 0, all six right.
   The model is frozen after its training and test errors are acceptable, and then applied
   to new rows with the same pre-processing (link week-02/06).
3. **A rule cuts the line into regions.** One feature only, CGPA. Rule: job if CGPA > 7.
   The set of $x$ values given to class $C_k$ is its decision region $R_k$; the edge between
   regions is the decision boundary (term met in week-01/05). On the six rows this rule
   gets four right; row 1 (5.5, job) and row 6 (7.5, no job) are wrong. No single cut on
   CGPA gets all six: the best is a cut between 7.5 and 8, one mistake (row 1).
4. **Two overlapping curves.** Picture: number of candidates at each CGPA, one bell curve
   for each class. For exact numbers the post uses made-up bell curves: no job centred at
   6, job centred at 8, both with standard deviation 1, and as many candidates of one class
   as of the other. The curve drawn is $p(x, C_k) = p(x \mid C_k)\,P(C_k)$, so each has
   area 0.5. Say that the numbers are chosen for the example. Job is the right-hand curve.
5. **The probability of a mistake.** Two kinds: a job candidate on the no-job side, and a
   no-job candidate on the job side.
   $$p(\text{mistake}) = \int_{R_1} p(x, C_2)\,dx + \int_{R_2} p(x, C_1)\,dx$$
   An integral here is an area under a curve: one-sentence reminder. Each integral covers
   only the part of the curve lying in the wrong region. Numbers for three cuts:

   | Cut | job missed | wrongly offered | p(mistake) |
   | --- | --- | --- | --- |
   | 6 | 0.0114 | 0.2500 | 0.2614 |
   | 7 | 0.0793 | 0.0793 | 0.1587 |
   | 8 | 0.2500 | 0.0114 | 0.2614 |

   (Cuts at 6.5 and 7.5 give 0.1877.)
6. **The best boundary is where the curves cross.** $x_0 = \arg\min p(\text{mistake})$; here
   7. Moving the cut from 7 to $\hat{x} = 8$ adds an area of 0.1027 that no one needed to
   pay. The area below both curves (0.1587) cannot be removed by any cut: the classes
   overlap in this feature. A better feature can lower it.
7. **Choose the class with the larger posterior.** At each $x$ give the class whose curve
   is higher. $p(x, C_1) > p(x, C_2)$ is the same as $P(C_1 \mid x)\,p(x) > P(C_2 \mid
   x)\,p(x)$; $p(x)$ is positive and cancels, so it is the same as $P(C_1 \mid x) > P(C_2
   \mid x)$. With two classes this means "above 0.5". Bayes' rule with its four names:
   posterior = likelihood x prior / evidence. At CGPA 7.5: the curves' heights are 0.3521
   (job) and 0.1295 (no job), equal priors, posterior $0.3521/(0.3521+0.1295) = 0.731$. At
   7 it is 0.5; at 6.5 it is 0.269. Link ISM week-04/03.
8. **When one class is rarer, the boundary moves** (added). Let only 20% get a job. The
   curves now cross at $7 + \ln(4)/2 = 7.69$. Mistakes there: 0.112. Keeping the cut at 7
   gives 0.159. The posterior at 7 is now 0.2. This prepares week 6's rare classes.

- Figures: (1) the table as points on the CGPA axis with the cut at 7 and the two wrong rows
  marked; (2) two-stage flow, data to probability to label; (3) the two curves with the cut
  at 7 and both error areas; (4) small multiples of cuts at 6, 7, 8 with the extra area
  marked; (5) equal priors beside a 20% prior, the crossing point moved.
- Kept questions: is the posterior the conditional probability (01:06:34): yes,
  $P(C \mid x)$. Are $R_1$ and $R_2$ the decision regions (01:07:26): yes. Do the integral
  limits leave out an area (01:08:36): yes, the part of each curve inside its own region,
  which is the correctly classified part.
- Exam practice: from the probabilities of the table, give the class at 0.5 and at 0.78
  (at 0.78 only rows 1 and 4 get 1, and row 3 becomes a mistake).
- Links: week-01/05, week-03/06, week-03/08, ISM week-04/03.
- For the writer: the slide draws the job = 1 curve on the left while its rule says CGPA
  above 7 means a job. Draw job on the right.

## 04 `04-generative-and-discriminative-models.md`: Generative and discriminative models

- Transcript: 00:56:18 to 00:58:20, 01:00:22 to 01:00:36, 01:10:08 to 01:17:08. Slides: C 8,
  13 to 16.
- Question: there are two ways to get $P(C_k \mid x)$. What does each learn, and when is
  each the right choice?

Headings:

1. **Two students learning to tell two handwritings apart** (or any everyday pair). One
   learns to write in both styles; the other learns only what differs. The first can also
   produce new writing.
2. **The generative route: learn each class.** Learn $p(x \mid C_k)$, how the features are
   spread inside each class, and $P(C_k)$, how common the class is. Bayes' rule gives the
   posterior. Worked with post 03's numbers: job is a bell curve at 8, no job at 6, spread
   1, priors 0.5. A candidate with CGPA 7.5: posterior 0.731, so job. Multiply out for
   several features: $P(Y \mid X_1 \dots X_d) = P(X_1 \dots X_d \mid Y)\,P(Y) / P(X_1 \dots
   X_d)$. Because it knows how each class is spread, it can produce new rows: pick a class
   by its prior, then draw $x$ from that class's curve. That is where the name comes from.
   It can also say that a row is unlike either class, because $p(x)$ is tiny. Examples:
   Naive Bayes (ISM week-05/01, 02), mixtures of Gaussians (a clustering method,
   week-01/06), generative adversarial networks (named only).
3. **The discriminative route: learn the difference.** Learn $P(C_k \mid x)$ directly, or
   only the boundary: $\theta_0 + \sum_i \theta_i x_i \ge 0$ gives 1, below 0 gives 0. It
   does not learn how the rows of a class are spread, so it cannot make new rows. Examples:
   logistic regression, support vector machines (SVM), decision trees, neural networks,
   nearest neighbour (week-02/05).
   Two kinds inside this family: those that give a probability (logistic regression) and
   those that give only a class or a side (a basic SVM).
4. **A decision tree is discriminative too.** The tree on the running table: CGPA > 6?
   Yes: IQ >= 7 gives 1, IQ < 7 gives 0. No: IQ < 7 gives 1, IQ >= 7 gives 0. As if-else
   rules. Run all six rows: 1 right (1), 2 right (0), 3 gives 0 but the label is 1, 4 right
   (1), 5 right (0), 6 gives 1 but the label is 0. Four of six. New candidates: (3, 4) gives
   1, (7, 6) gives 0, (5.5, 8) gives 0. How a tree is grown is week 7.
5. **Both routes can end at the same boundary** (added). For the two bell curves the log of
   the ratio of posteriors is $2(x - 7)$, so $P(\text{job} \mid x) = 1/(1 + e^{-2(x-7)})$:
   at 7.5 this is 0.731 again. The generative model with equal spreads gives exactly the
   S-shaped curve that logistic regression assumes from the start (post 06).
6. **Side by side, and which to choose.** Table:

   | | Generative | Discriminative |
   | --- | --- | --- |
   | learns | $p(x \mid C)$ and $P(C)$ | $P(C \mid x)$ or the boundary |
   | can make new rows | yes | no |
   | can flag a row unlike all classes | yes, $p(x)$ is small | no |
   | assumes a shape for each class | yes | no |
   | few training rows | often does well when the assumed shape is about right | needs more |
   | many rows, only the label matters | often less accurate | usually the choice |

- Figures: (1) the same eight points twice: contours round each class, and a boundary only;
  (2) the two routes as flows; (3) the tree with counts; (4) the bell curves above, the
  posterior S curve below, sharing one axis.
- Kept questions: explain discriminative models, and the other kind (01:00:22, 01:00:28).
- Exam question worked (mid-sem 2023-24, 2 marks): job applications must be sorted into good
  and bad, and applicants who lie must be found as outliers by density estimation. Which
  kind of classifier? Generative: density estimation needs $p(x \mid y)$, and an outlier is
  a row with a very small density. A discriminative model never learns it.
- Test yourself: sort Naive Bayes, logistic regression, k-nearest neighbours, a decision
  tree and a Gaussian mixture into the two kinds. The mixture has no labels to work with: it
  is a clustering model, and generative.
- For the writer: a decision tree can also give a probability, the share of each class in
  its leaf. The two families differ in what is learned, not in whether a probability comes
  out.

## 05 `05-a-line-as-a-classifier.md`: A line as a classifier, and why it fails

- Transcript: 01:17:08 to 01:33:11. Slides: C 17 to 21.
- Question: linear regression is ready to hand. Can it classify?

Headings:

1. **Fit a line to 0s and 1s, and cut it at 0.5.** Made-up toy data: $x$ = 1, 2, 3, 4 with
   $y$ = 0 and $x$ = 6, 7, 8, 9 with $y$ = 1. The least squares line is $\hat{y} = -0.333 +
   0.1667x$ and reaches 0.5 at $x = 5$. All eight right. "Least squares regression" is
   another name for linear regression: it makes the sum of squared errors smallest
   (week-03/10).
2. **What is odd already.** At $x = 9$ the line says 1.17 and at $x = 1$ it says $-0.17$:
   not probabilities. Their squared errors are charged although both rows are right.
3. **One far point moves the line.** Add a ninth row, $y = 1$, far to the right. The row is
   an easy "yes", yet:

   | Ninth row at | line | cut at 0.5 | mistakes |
   | --- | --- | --- | --- |
   | none | $-0.333 + 0.1667x$ | 5.00 | 0 |
   | 20 | $0.128 + 0.0641x$ | 5.80 | 0 |
   | 30 | $0.289 + 0.0343x$ | 6.16 | 1: $x = 6$ is now called 0 |

   The line bends towards the far point to lower its squared error. The boundary of
   logistic regression hardly moves, because a point far on the right side already has a
   cost near 0 (post 07). The second pair of plots on the slides: a cluster of extra points
   at the lower right swings the least squares line and leaves the logistic one.
4. **A linear discriminant function: only the sign matters.** $f(x) = w_0 + w^T x$;
   $\hat{y} = +1$ if $f(x) \ge 0$, else $-1$. The boundary $w_0 + w^T x = 0$ is a point in
   one dimension, a line in two, a plane in three, a hyperplane beyond. $w$ is at right
   angles to the boundary and points to the $+1$ side; $w_0$ shifts it. Cutting $\hat{y} =
   \theta_0 + \theta_1 x$ at 0.5 is the same as the sign of $\theta_0 - 0.5 + \theta_1 x$.
   A discriminant function takes $x$ and gives one of $K$ classes, with no probability.
   Labels $\{0, 1\}$ and $\{-1, +1\}$ are two codings of the same thing.
5. **A boundary straight from the class means** (exam method, not in the lecture). Give a
   point to the class whose mean is nearer. The boundary is the set of points equally far
   from both means: $2(a - b)^T x = \lVert a \rVert^2 - \lVert b \rVert^2$. Worked from
   mid-sem 2022-23, parts a to c: positives $(-2,-1), (-1,-1), (1,-1), (2,-1)$; negatives
   $(0,0), (-2,4), (2,4)$. Means $(0,-1)$ and $(0, 8/3)$. The means differ only in $x_2$, so
   the boundary is halfway: $x_2 = (-1 + 8/3)/2 = 5/6$. Below it is positive. $(0,0)$ is
   below, so it is wrong: training error $1/7 = 14.3\%$. Parts d and e (leave-one-out) are
   in week-06/04, linked.
6. **What is still missing.** An output between 0 and 1 that can be read as a probability,
   and a cost that does not punish easy rows. Post 06 brings the first, post 07 the second.

- Figures: (1) the 0/1 rows, the line and the cut; (2) the same with the ninth row at 30,
  the old and new line, the wrong row marked; (3) the plane with $w$, the boundary and the
  two sides; (4) the seven points, two means, the halfway line, the wrong point.
- Kept questions: is the aim here also to reduce the squared error (01:23:05): yes, it is
  linear regression, and that is the trouble. What does "$h_\theta(x)$ is the estimated
  probability that $y = 1$" mean (01:23:53): the line's number is being used as if it were a
  probability and compared with the threshold; post 06 makes it one. Is the threshold based
  on the data or picked (01:26:32): it is chosen to suit the problem and the data; 0.5 is
  only the default (week-06/06 chooses it).
- Exam question worked (Q&A sheet): why not cut a linear regression at 0.5? Its output leaves
  $[0, 1]$, one far point moves the cut, and squared error punishes confident right answers.
- Links: week-01/05, week-03/09, week-03/10, week-03/01 (outliers), DNN week-04/02.

## 06 `06-the-sigmoid-and-the-log-odds.md`: The sigmoid, the odds and the log odds

- Transcript: 01:33:11 to 01:41:28, and 01:46:40. Slides: C 22 to 24.
- Question: how does $\theta^T x$, which can be any number, become a probability, and what
  does $\theta^T x$ then mean?

Headings:

1. **Any number in, a number between 0 and 1 out.** $\theta^T x$ runs from minus to plus
   infinity. The sigmoid $g(z) = \dfrac{1}{1 + e^{-z}} = \dfrac{e^z}{1 + e^z}$. The model is
   $h_\theta(x) = g(\theta^T x)$, called logistic regression: a classifier, in spite of
   the name. Values: $z = -4, -2, -1, 0, 1, 2, 4$ give 0.018, 0.119, 0.269, 0.5, 0.731,
   0.881, 0.982. Never exactly 0 or 1. $g(-z) = 1 - g(z)$.
2. **Reading it as a probability.** $h_\theta(x) = P(y = 1 \mid x; \theta)$, and $P(y = 0
   \mid x) = 1 - h_\theta(x)$. 0.7 means: of many candidates like this one, about 70 in 100
   would be class 1, if the model is right.
3. **Odds.** $\text{odds} = p/(1-p)$: probability of the event over probability of no event.
   0.8 is odds of 4, "4 to 1".

   | $p$ | 0.1 | 0.2 | 0.5 | 0.7 | 0.8 | 0.9 | 0.99 |
   | --- | --- | --- | --- | --- | --- | --- | --- |
   | odds | 0.111 | 0.25 | 1 | 2.333 | 4 | 9 | 99 |
   | log odds | -2.197 | -1.386 | 0 | 0.847 | 1.386 | 2.197 | 4.595 |

   Odds run from 0 to infinity and are lopsided round 1; their natural log runs over all
   numbers and is even round 0: 0.2 and 0.8 are $\mp 1.386$.
4. **The derivation.** $p = 1/(1+e^{-z})$, $1 - p = e^{-z}/(1+e^{-z})$, so $p/(1-p) = e^{z}$
   and $\ln\frac{p}{1-p} = z = \theta_0 + \theta_1 x_1 + \dots + \theta_n x_n$. Logistic
   regression is linear in the log odds. It is a linear model for a new quantity.
5. **What a coefficient says.** One unit more of $x_j$, the others unchanged, adds
   $\theta_j$ to the log odds and multiplies the odds by $e^{\theta_j}$. Shown once in
   symbols; week-06/02 works it with numbers.
6. **The weight sets the steepness.** $g(wx)$ for $w$ = 1, 10, 100 at $x$ = 0.1: 0.525,
   0.731, 1.000 (0.99995); at $x$ = 0.5: 0.622, 0.993, 1.000. With $w = 100$ it is nearly a
   step at 0. Larger weights mean the model is surer, sooner. Exam sketch (mid-sem 2024-25,
   4 marks); why this means overfitting is in week-06/02.

- Figures: (1) the line's output and the sigmoid's output for the same $z$; (2) the sigmoid
  with its table points marked; (3) three number lines, $p$, odds, log odds, with the same
  points joined; (4) the three curves for $w$ = 1, 10, 100.
- Kept questions: is all this done to bring the range down to 0 to 1 (01:37:55): the sigmoid
  does that; the log odds show what the linear part means. Why was the log taken (01:46:40):
  to undo the exponential, $\ln(e^z) = z$; the log keeps the order of the values.
- Exam question worked (mid-sem 2023-24, 3 marks): how do the coefficients relate to the log
  odds? Headings 4 and 5 are the answer; the post gives it in five lines.
- Test yourself: $p = 0.75$: odds 3, log odds 1.099. Log odds 0: $p = 0.5$. $z = 0.3$:
  $p = 0.574$.
- Naming: $p/(1-p)$ is the odds. An odds ratio compares two odds, such as $e^{\theta_j}$,
  the odds after one more unit over the odds before.
- Links: DNN week-04/03 (the same function in a neuron, with its slope), week-03/09.

## 07 `07-the-boundary-and-the-cost-of-logistic-regression.md`: The boundary and the cost of logistic regression

- Transcript: 01:41:28 to 02:01:30 (without 01:46:40). Slides: C 24 to 33.
- Question: where does logistic regression change its answer, and what does training
  minimise?

Headings:

1. **The boundary is where $\theta^T x = 0$.** $g(z) \ge 0.5$ exactly when $z \ge 0$. Worked:
   $\theta = (-3, 1, 1)$: predict 1 when $x_1 + x_2 \ge 3$. Points: (1, 1) $z = -1$, $h =
   0.269$; (1, 2) $z = 0$, $h = 0.5$, on the line; (2, 2) $z = 1$, $h = 0.731$. The curve is
   bent but the boundary is straight.
   Another threshold $t$ gives a parallel line, $\theta^T x = \ln\frac{t}{1-t}$.
2. **Curved boundaries from squared features.** $\theta = (-1, 0, 0, 1, 1)$ on $1, x_1, x_2,
   x_1^2, x_2^2$: predict 1 when $x_1^2 + x_2^2 \ge 1$, outside a circle of radius 1. (0, 0)
   gives $z = -1$, $h = 0.269$; (1, 1) gives $z = 1$, $h = 0.731$. More product terms give
   any free shape. The model is still linear in $\theta$ (week-04/08).
3. **When it does not suit.** The true boundary is complicated and no one knows which terms
   to add; or there are far more features than rows, when many boundaries separate the
   training rows perfectly and most predict badly. Then a penalty (week-06/02) or another
   model.
4. **Training: the same six steps, one changed.** Table, linear beside logistic: start with
   some $\theta$; set $\alpha$ and $\lambda$; predict ($\theta^T x$; $g(\theta^T x)$);
   measure the cost (squared error; cross entropy); find the slopes; update and repeat.
5. **Why not squared error.** With a sigmoid inside, squared error is not convex: it has flat
   stretches and can have dips that are not the lowest point. One row, $x = 1$, $y = 1$,
   $J = (g(\theta) - 1)^2/2$: at $\theta$ = -6, -3, 0 it is 0.498, 0.454, 0.125. The value at
   the middle, 0.454, is above the average of the ends, 0.311, which a bowl never allows.
   And at $\theta = -6$, where the model is badly wrong, its slope is only $-0.0025$, so
   descent hardly moves. Cross entropy has slope $-0.998$ there.
6. **The cost of one row.** $y = 1$: $-\ln h$. $y = 0$: $-\ln(1-h)$. For $y = 1$:

   | $h$ | 0.99 | 0.9 | 0.7 | 0.5 | 0.3 | 0.1 | 0.01 |
   | --- | --- | --- | --- | --- | --- | --- | --- |
   | cost | 0.010 | 0.105 | 0.357 | 0.693 | 1.204 | 2.303 | 4.605 |

   A sure right answer costs about 0; a sure wrong answer costs without limit. The minus
   sign is there because the log of a number below 1 is negative.
7. **One formula: cross entropy.** $J(\theta) = -\frac1m \sum_i \left[ y^{(i)} \ln h^{(i)} +
   (1 - y^{(i)}) \ln(1 - h^{(i)}) \right]$; one of the two terms is always 0. It is convex
   in $\theta$. Worked on the running table with its six probabilities: costs 0.223, 0.511,
   0.288, 0.051, 0.431, 0.511; sum 2.015; $J = 0.336$. A model that says 0.5 for every row
   has $J = 0.693$, a useful yardstick. The mean ($1/m$) is this course's form. Some exam
   questions ask for the total, without $1/m$: read the question.
8. **Exam questions worked.**
   - NOT gate (mid-sem 2022-23, part i): $w_0 = 0$, $w_1 = 1$; rows $x = 0, y = 1$ and $x =
     1, y = 0$. Outputs 0.5 and 0.731. Total loss $0.693 + 1.313 = 2.006$. Parts ii and iii
     are in week-06/01 and 02.
   - Range of $w_0$ for $g(w_0 + 7.5x + 7.5y)$ to get AND right: (1,1) needs $w_0 + 15 \ge 0$;
     (0,1) and (1,0) need $w_0 + 7.5 < 0$; (0,0) then holds. So $-15 \le w_0 < -7.5$, with
     $h \ge 0.5$ meaning class 1.
   - $J(\theta_0, \theta_1) = 0$ (mid-sem 2023-24, 6 marks): (a) new rows predicted without
     error: false, only the training rows are fitted. (b) $h = y$ for every training row:
     true, every row's cost is 0 or more. (c) both parameters are 0: false, then every $h$
     is 0.5 and $J = 0.693$. (d) $J$ cannot be 0: the key says false. Add the care: with
     finite weights $h$ is never exactly 0 or 1, so $J$ only comes as close to 0 as you
     like, when a line separates the classes. Give the key's answer and this reason.

- Figures: (1) the plane with the line $x_1 + x_2 = 3$, the three points and their $h$; (2)
  the circle; (3) squared error beside cross entropy for the one row, over $\theta$ from -8
  to 8; (4) the two cost curves with table points; (5) the six costs of the table as bars.
- Kept question: were ridge and lasso used because of high dimensional data (01:45:54): they
  are used against overfitting, which many features or high powers bring.
- The derivation up to the cost is not asked in the exam (02:01:46); using the cost is.
- Links: DNN week-04/04 (where the formula comes from: maximum likelihood), week-04/01
  (convex), week-04/08, posts 01 and 02 (the penalties).
- For the writer: C slide 29's ink sets "cross entropy" beside the non-convex curve. The
  non-convex one is squared error on a sigmoid.

## Week page: Course notes

- 00:00:10 to 00:04:30, Assignment 1: what it asks, the lab, the screenshot.
- 00:50, the lab platform and where the notebooks are shared.
- 02:01:34, the derivation up to the cost function is not examined, and no partial
  derivative steps will be asked.
- 02:02:04 and 02:02:45, where to review: Mitchell, chapter 6; Bishop, chapters 3 and 4; the
  3Blue1Brown videos.
- What comes next: gradient descent for logistic regression (C slides 34 to 40).
- In your own notes, check these: min-max scaling is $(x - x_{\min})/(x_{\max} - x_{\min})$;
  $p/(1-p)$ is the odds; the extra points on C slide 21 are at the lower right; squared error
  on a sigmoid is the non-convex cost and cross entropy the convex one; the deck is module 4;
  $J$ is an average, with $-1/m$ in front; on C slide 31 the drawn curve is for actual class
  1, whatever the prediction; on C slide 10 the two curves are on the opposite sides from the
  rule; the tree on C slide 16 gets four of the six rows right.

## Shared terms

| Term | Post |
| --- | --- |
| regularization, penalty, regularization strength lambda | 01 |
| ridge regression (L2) | 01 |
| lasso regression (L1), sign function | 02 |
| elastic net, mix ratio | 02 |
| cross-validation | 02 (in a paragraph; week-06/04 in full) |
| inference stage, decision stage, decision theory | 03 |
| decision region, probability of a mistake (misclassification rate), optimal boundary | 03 |
| prior, likelihood, evidence, posterior | ISM week-04/03; reminder in 03 |
| generative model, discriminative model | 04 |
| least squares regression (as a name) | 05 |
| linear discriminant function, sign rule, hyperplane as a boundary | 05 |
| boundary from class means | 05 |
| sigmoid (logistic) function | 06 (met in week-04/08; DNN week-04/03) |
| logistic regression | 06 |
| odds, log odds (logit) | 06 |
| linear and curved boundary of logistic regression | 07 |
| cross entropy (log loss) | 07 (DNN week-04/04) |
