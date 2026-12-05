# Topic map: Machine Learning, week 3 (lecturer B, 2026-11-14)

State: approved by the owner on 2026-12-05 with nine posts. Later the same day the owner asked for everything under "Left out" to be brought in: the self-study slides became post 08, the two regression posts moved to 09 and 10, and the other items went into the posts named under "Brought back".

Sources: `transcript.md` (00:00:03 to 02:07:30). Slides: "M2 slide N" is the module 2 deck
(`../../week-02/working_folder/slides.md`, slides 19 to 56 taught this week); "R slide N" is
the regression deck (`slides.md` here, slides 3 to 18 taught this week). No handwritten notes.

Every post: `date: 2026-11-14`, title starting `[Draft] `, picture first with the `visuals`
skill, about 2,000 to 2,500 words, voice as week 1 post 01. Posts sit in
`src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/`.

The lecture has two halves. Posts 01 to 07 finish data pre-processing (an hour and a half).
Post 08 covers the slides set for self-study. Posts 09 and 10 start linear regression (the last 35 minutes).

## 01 `01-data-quality-noise-and-outliers.md`: Data quality, noise and outliers

- Transcript: 00:00:23 to 00:20:43. Slides: M2 19 to 24.
- Headings: Where this sits (clean data before any model) / What makes data good (the six
  conditions) / Why collected data is rarely clean (census, dates, gender codes, currency) /
  Garbage in, garbage out / Noise / Outliers / Noise and outliers are different.
- Tools: figure of the six conditions round "quality"; figure of one date written five
  ways landing in one column; figure of a clean signal against the same signal with noise;
  side-by-side of noise (remove) against outlier (investigate), with the fraud and the
  farmer cases; a short "Test yourself" on the bank table's column types (the recap), with
  answers closed.
- Kept questions: why Card Type is not "asymmetric" (symmetric and asymmetric apply to
  binary columns only); are noise and outliers the same.
- Added: one line on why a regular expression or a date picker at entry is validation at
  the boundary, as in any API.
- Builds on: week-02/08-types-of-attribute (the recap links there, no re-teaching),
  week-01/03-when-the-data-is-wrong, week-01/02 (anomaly detection).
- For the owner: Is Multiple Account Holder was called symmetric in class but the slide ink
  says asymmetric. Proposed: leave that column out of the test.

## 02 `02-data-pre-processing-the-whole-picture.md`: Data pre-processing: the whole picture

- Transcript: 00:20:43 to 00:35:38. Slides: M2 25 to 30.
- Headings: Two jobs: data engineering and feature engineering / A case study: who is
  eligible for the dissertation / Dropping what the question does not need / Building the
  feature the question needs (CGPA; BMI; HDL to LDL ratio) / Clean first or select first /
  Supervised or unsupervised, from the same table / Aggregation.
- Tools: flow figure raw data -> data engineering -> feature engineering -> model, with
  what each stage does; drawn table of the case study with columns struck out and CGPA
  added; step panels for group by (split, apply, combine) with the slide's numbers; drawn
  example of the two purchase rows merged into one transaction.
- Kept questions: how feature engineering differs from data engineering; are irrelevant
  columns noise or outliers; clean all ten columns or only the two that are needed.
- Analogy: group by is SQL `GROUP BY` with an aggregate; one line.
- Added: none beyond the SQL line.
- Builds on: week-01/05 (redundant feature, feature extraction), week-01/04 (supervised
  against unsupervised), week-02/06 (the workflow).
- This post is the map for 03 to 07 and links to each.

## 03 `03-cleaning-data-and-missing-values.md`: Cleaning data, and missing values

- Transcript: 00:34:36 to 00:46:43. Slides: M2 31 to 33.
- Headings: Inconsistent data: one format per column / A mistake or a millionaire / Values
  that are wrong on purpose (1 January, June) / Duplicates that disagree / Missing values:
  to fill or not / Four ways to fill a gap / Why the mean misleads.
- Tools: drawn taxpayer table with the three boxes (odd value, NULLs, record 9 twice);
  figure of the five salaries on a line with the mean marked far from four of them;
  small multiples of one monthly series with three gaps filled four ways (zero, last
  value, mean, spline), same axes; a canvas demo: drag one salary and watch the mean move
  while the median stays.
- Kept questions: one large value moves the mean.
- Added: the median as the measure that does not move (the lecture stops at "the mean
  misleads"); the name "forward fill" for last known value; the mean of the five salaries
  worked out (43,600 dollars, where she guessed 20,000).
- Builds on: post 01 (noise, outlier), week-01/03.
- For the owner: none.

## 04 `04-finding-outliers.md`: Finding outliers: the IQR and the 3 sigma rule

- Transcript: 00:46:43 to 00:55:57. Slides: M2 34 to 37.
- Headings: One column at a time (univariate analysis) / Quartiles and the box plot / The
  1.5 x IQR fences / Worked example, by hand / When is a row an outlier / Other pictures of
  one column (histogram, violin plot; why a scatter plot is not one) / The 3 sigma rule.
- Tools: refresher on median, quartile, standard deviation at the point of use; drawn
  worked example of the twelve values sorted, Q1 = 11, Q2 = 12.5, Q3 = 14.5, IQR = 3.5,
  fences 5.75 and 19.75, 22 outside; box plot figure of the same data; bell curve figure
  with the 68, 95, 99.7 bands; canvas demo: drag a value and watch the box plot fences and
  whether it is flagged.
- Kept questions: how many outlying columns before a row is removed (no fixed rule; it
  depends on the problem); are there other methods.
- Added: 99.7 percent for three sigma (lecture and slide say 99); that quartile rules
  differ a little between tools, and which rule the worked example uses; that the 3 sigma
  rule assumes a bell shape and the IQR does not.
- Builds on: post 01, post 03 (the salary example), week-02/07 (distribution).

## 05 `05-sampling-and-imbalanced-data.md`: Sampling, and imbalanced data

- Transcript: 00:55:57 to 01:08:23. Slides: M2 38 to 40.
- Headings: Why work on a sample / A sample must keep the shape of the data / Four ways to
  pick (random, systematic, stratified, cluster) / When one class is rare / Under sampling
  and over sampling / Synthetic data.
- Tools: small multiples of the same point pattern at 8000, 2000 and 500 points; one
  figure of four panels, the same grid of rows picked four ways; drawn example 490 "no"
  against 10 "yes" before and after resampling; canvas demo: a slider for sample size over
  a pattern of shapes, showing when the shapes stop being readable.
- Kept questions: what under and over sampling mean (the 198 against 2 example); how to do
  this on very large data (the class column is one column: count it); can synthetic data be
  trusted.
- Added: the usual meanings set straight: taking the same share from each group is
  proportional stratified sampling, and cluster sampling takes whole groups. The post
  teaches the usual meanings and notes what the lecture called them.
- Builds on: week-01/03 (class imbalance, biased sample, stratified split), week-02/06
  (majority-class baseline).
- For the owner: confirm the correction above is wanted in the post.

## 06 `06-feature-scaling.md`: Feature scaling

- Transcript: 01:08:23 to 01:12:36. Slides: M2 41 to 43.
- Headings: Why columns on different scales are a problem / Min-max normalization / A range
  other than 0 to 1 / Z-score standardization / Decimal scaling / Which to use.
- Tools: figure of two columns (age, income) before and after scaling, on one axis; drawn
  worked examples with the slide's numbers (73,600 between 12,000 and 98,000 gives 0.716;
  mean 54,000 and standard deviation 16,000 give 1.225; divided by 10^5 gives 0.736);
  canvas demo: a few values on a line, toggled between raw, min-max and z-score.
- Kept questions: none were asked.
- Added: why scale matters, shown with Euclidean distance (income swamps age), since the
  lecture states it without a reason; that min-max is pulled about by one outlier.
- Builds on: week-01/06 (Euclidean distance), week-02/05 (k-nearest neighbours), post 04.
- The shortest post of the week. It could join post 07 if the owner prefers eight posts.

## 07 `07-feature-engineering-binning-and-encoding.md`: Feature engineering: binning and encoding

- Transcript: 01:12:36 to 01:26:33. Slides: M2 45 to 56.
- Headings: Four things done to features (extraction, selection, construction,
  transformation) / Extraction and PCA, in one paragraph / Construction (BMI, area, density) /
  Transformation: marks to GPA to pass or fail / Binning: why (the COVID age groups) /
  Equal width / Equal depth / One hot encoding / Label encoding.
- Tools: figure of the four kinds, each with a before and after column; drawn worked
  example of the 24 sorted values into 3 equal width bins (width 9.33; edges 53, 62.33,
  71.67, 81) and 3 equal depth bins of 8; side-by-side of the same values binned both
  ways with the counts per bin; drawn table of Car and Fuel before and after one hot and
  label encoding; canvas demo: slider for the number of bins, toggle width or depth.
- Kept questions: how the edge 62 was found; round against square brackets; can the
  original column be dropped after one hot encoding; strings against numbers, and why
  binning still pays (the ICU study).
- Added: label encoding gives nominal values a false order (Gas 1, Diesel 2), the reason
  one hot encoding exists; the square root of n rule of thumb is one of several.
- Builds on: week-02/01 (dimensionality reduction), week-02/09 (small n large p, curse of
  dimensionality), week-02/08 (nominal, ordinal), post 02 (the case study).
- For the owner: the 24 values are read from M2 slide 54; the lecture rounds the edges to
  62 and 72.

## 08 `08-the-words-of-the-textbook.md`: The workflow on one example, and the words of the textbook

- Transcript: none. These slides were set for self-study at 01:29:54. Slides: M2 57 to 66.
- Headings: Where this sits (the bridge from data to the first model) / The workflow on one
  example: predicting marks / Training example, target function, hypothesis / Concept,
  positive and negative examples, classifier / Hypothesis space and version space / The
  inductive learning hypothesis / Three kinds of target: a class, a number, a probability.
- Tools: flow figure of the seven workflow steps with the marks example beside each step;
  the loan table drawn with its target column marked; a figure of f (unknown) against h
  (proposed) agreeing on the training rows; step panels of a small hypothesis space
  shrinking to a version space as training rows arrive; the three weather tables drawn side
  by side, differing only in the target column; a canvas demo: tap training rows on and
  off and watch which candidate rules survive.
- Kept questions: none were asked (self-study).
- Added: everything beyond the slide text is general knowledge, since there is no
  transcript: why the inductive learning hypothesis is an assumption and when it fails
  (data that is not IID, too few rows); a worked version space on four or five rows.
- Builds on: week-02/06 (the workflow, loss, generalization: reminder and link, not a
  second telling), week-02/07 (IID), week-01/05 (classification, regression, classifier).
- Owns: target function, hypothesis, hypothesis space, concept, version space, inductive
  learning hypothesis, probability estimation. Post 09 uses hypothesis and hypothesis
  space for lines, with a reminder and a link here.

## 09 `09-linear-regression-the-setup.md`: Linear regression: the line, the hypothesis and its parameters

- Transcript: 01:32:10 to 01:53:59. Slides: R 3 to 10.
- Headings: Where this sits (first model of the course; supervised; target is a number) /
  A line has two numbers: slope and intercept / The same line as a hypothesis,
  $h_\theta(x) = \theta_0 + \theta_1 x$ / Many lines: the hypothesis space / Three kinds of
  target (class, number, probability) / A straight line is not always the right shape / Why
  only a best fit (a sample, and unobserved causes) / From one feature to many:
  $h(x) = \theta^T x$.
- Tools: refresher on slope as dy/dx; figure of a line with rise and run marked; figure of
  one scatter with several candidate lines; side-by-side of a straight fit and a curved fit
  on falling data shaped like the sea ice chart (made-up data); drawn table of the house
  sizes and prices; canvas demo: two sliders, $\theta_0$ and $\theta_1$, moving a line over
  points; the vector form shown with a three-feature worked row.
- Kept questions: is the intercept dy/dx (no, that is the slope); why $h_\theta(x)$ is a
  function of x with theta as subscript; why aim for only the best approximation; can
  y = mx + c fit a polynomial.
- Analogy: theta is configuration, x is the request; the same code path with different
  settings. One line.
- Added: the names table (cost, loss, error, objective; coefficients, parameters, weights,
  thetas, betas) tied to the terms already used in weeks 1 and 2 (w, b); $x_0 = 1$ stated
  correctly (said and written as 0 in class); a short refresher on the dot product.
- Builds on: week-01/05 (regression, fitting, regression line), week-02/05 (weights, bias,
  weighted sum, parameter), week-02/06 (loss).

## 10 `10-the-cost-function.md`: The cost function

- Transcript: 01:53:59 to 02:07:30. Slides: R 10 to 18.
- Headings: The question: which line is best / Residuals / Why the residuals cannot simply
  be added / Squaring: the sum of squared errors / The cost function $J(\theta)$ and its
  $1/2n$ / A full example with a feature (bill and tip) / $J$ as a curve: one line, one
  point / The lowest point is the best line / What comes next (two ways to find it).
- Tools: figure of the six tips with the mean line and each residual drawn as a bar; drawn
  worked example: residuals -5, 7, 1, -2, 4, -5, sum 0, squares 25, 49, 1, 4, 16, 25,
  SSE 120; drawn table of the bill and tip predictions; step panels for $\theta_1$ = 1,
  0.5 and 0 giving J = 0, 0.58 and 2.33, each a line on the left and a point on the right;
  canvas demo: one slider for $\theta_1$, the line on the left, the J curve traced on the
  right.
- Kept questions: can the residuals just be summed; why $1/2n$; is the cost a variance.
- Added: the cost of the mean line worked through (120 / 12 = 10) and the cost of the bill
  line worked to its number, which the lecture left unfinished; why squaring and not the
  absolute value, in two lines; "convex" explained (one bowl, one lowest point).
- Builds on: post 09, week-02/06 (loss, objective function), week-01/06 (SSE in clustering:
  the same idea, distance to a centroid in place of distance to a line).

## Brought back

The owner asked on 2026-12-05 for everything first left out to be in week 3.

| Item | Where it went |
| --- | --- |
| M2 slides 57 to 66, self-study | post 08 |
| 00:01:25 to 00:08:42, recap of data types and the bank table, column by column | post 01, as a worked table |
| 00:18:36, signals changed on purpose in communication systems | post 01, in Noise |
| 00:20:43, Naive Bayes as a model that expects bell-shaped data | post 02 |
| 00:24:44, whether data scientists do feature engineering | post 02 |
| 01:27:39 to 01:29:54, how to practise pre-processing, own scripts, no one pipeline, DataOps and MLOps | post 02 |
| 00:37:44, birthdays in the US bunched round Christmas | post 03 |
| 01:24:50, women recovered faster than men; 01:13:41, rare diseases | post 07 |
| 01:26:33, whether binning comes back later | week page |
| 01:32:10, the agenda for regression; 01:35:33, car mileage and price; 01:51:57, library hours | post 09 |
| 01:54:04, whether the cost function is the "transformer function" of deep learning | post 10, with the answer filled in |
| 00:00:23, 01:29:54, 01:30:56: how the session runs, the forum, the second evaluation, webinar 1, notebooks | week page, under Course notes |

## Shared terms

Each term is defined in one post; the others give a reminder and a link.

| Term | Post |
| --- | --- |
| data quality, garbage in garbage out | 01 |
| noise, outlier | 01 |
| data pre-processing, data engineering, feature engineering | 02 |
| aggregation, group by | 02 |
| feature construction (first met as BMI and CGPA) | 02; named and listed with the other three in 07 |
| data cleansing, inconsistent data, duplicate | 03 |
| missing value, imputation, forward fill, interpolation, spline | 03 |
| mean, median (refresher) | 03 |
| univariate analysis | 04 |
| quartile, interquartile range (IQR), box plot, whisker | 04 |
| histogram, violin plot, normal distribution, standard deviation, 3 sigma rule | 04 |
| representative sample, random, systematic, stratified, cluster sampling | 05 |
| under sampling, over sampling, synthetic data | 05 |
| feature scaling, min-max normalization, z-score standardization, decimal scaling | 06 |
| feature extraction (PCA), feature selection, feature transformation | 07 |
| discretization, binning, equal width, equal depth | 07 |
| one hot encoding, label encoding | 07 |
| dependent, independent variable; slope; intercept (reminder) | 09 |
| hypothesis, hypothesis space | 08 (general); 09 uses them for lines |
| regression coefficient, theta | 09 |
| simple, multiple linear regression; polynomial regression; basis function (named only) | 09 |
| probability estimation | 08 |
| target function, concept, positive and negative example, version space, inductive learning hypothesis | 08 |
| residual | 10 |
| cost function, J(theta), mean squared error | 10 |
| sum of squared errors as a cost | 10 (first met for clusters in week-01/06) |
| convex | 10 |
| closed form solution, gradient descent | 10, named only; taught in week 4 |
