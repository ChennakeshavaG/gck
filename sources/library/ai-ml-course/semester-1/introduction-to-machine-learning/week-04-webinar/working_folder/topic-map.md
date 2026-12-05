# Topic map: Machine Learning, webinar 1 (2026-11-27)

State: proposed, waiting for the owner's go-ahead.

Sources: `transcript.md` (00:00:10 to 01:45:20, five parts, 53 questions), `slides.md` (25
slides, "W slide N"), `lab.md` (the three notebooks written up cell by cell; the notebooks
and their data are in `../lab/`). No handwritten notes.

The folder name `week-04-webinar` is a working name: it sorts between week 4 and week 5,
which matches the dates. The title shown would be "Webinar 1". The owner has not yet
confirmed the name or the place.

Every post: `date: 2026-11-27`, title starting `[Draft] `, picture first with the `visuals`
skill, voice as week 1 post 01. This is a lab subject, so the mix differs from the
lectures: code that runs and what its output means come first. Each post shows the code in
Python (the field's tool is the point here), explains every library call the first time
it appears, and draws what the code does to the table of data at each step. Posts sit in
`src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/`.

The owner's standing wish (2026-12-05): nothing said in the session is left out. Every
explanation, example and question goes into a post; the virtual lab, the assignment's
logistics and the deadline go on the week page under "Course notes".

The session shows three notebooks and stops short of what Assignment 1 needs. Posts 01 to
05 follow the session. Post 06 is added: it covers the steps the session did not reach
(the presenter said they are planned for the second webinar, on 8 December).

## 01 `01-simple-linear-regression-in-python.md`: Simple linear regression in Python, start to finish

- Transcript: 00:13:00 to 00:18:32 (the problem and the five steps), 00:26:00 to 00:42:06
  (the notebook). Slides: W 4 to 13. Notebook: `Simple_Linear_Regression - SV.ipynb`, up
  to the performance measures.
- Headings: What regression analysis is, and its words / The problem: salary from years of
  experience / The five steps / Loading and looking at the data / Features and target as
  arrays / Splitting into training and test rows, and what the seed does / Fitting the
  model / Slope, intercept and R-squared / Predicting / Plotting the training and the test
  results / Predicting for 7 years / Performance measures.
- Tools: flow figure of the five steps; drawn figure of the table split into X and y,
  then into training and test rows; the fitted line over the points (made-up data of the
  same shape); table of each library call with what goes in and what comes out
  (`read_csv`, `iloc`, `train_test_split`, `LinearRegression`, `fit`, `predict`, `score`,
  `coef_`, `intercept_`); the code in short blocks, each followed by its output; canvas
  demo: change the seed and the test share and see which rows are held back and how the
  score moves.
- Kept questions: the questions from the chat at 00:25 to 00:26; what `random_state`
  does; whether graphs are needed (01:35:58).
- Corrections: the held-back rows are test rows (called training once); salary is the
  target and experience the feature (said the other way once); what `random_state` does
  (it fixes which rows fall in each part, so a run can be repeated).
- Added: the eight types of regression of W slide 8 in one table with a line each;
  `score` on a regressor returns R-squared; why the score is read on the test rows.
- Builds on: week-03/09 (hypothesis, slope, intercept), week-04/07 (MAE, RMSE,
  R-squared), week-02/06 (training and test set).

## 02 `02-gradient-descent-in-code.md`: Gradient descent, written out in code

- Transcript: 00:41:00 to 00:49:30, 01:39:30 to 01:43:00. Notebook: the gradient descent
  cell of `Simple_Linear_Regression - SV.ipynb`.
- Headings: Why write it by hand once / Normalising x first / The column of ones / The
  learning rate and the number of iterations / The loop, line by line / The cost after
  each iteration / The two plots / What changes from one iteration to the next.
- Tools: the cell shown in pieces, each beside the formula from week 4 that it implements;
  figure of the arrays and their shapes at each line; the cost curve over 1,000
  iterations; a Java version of the same loop, since that is the language the reader
  thinks in; canvas demo: the loop run step by step with the line and the cost.
- Kept questions: how the loss and the weights change across iterations (01:39 to 01:43);
  the four questions at 00:42 to 00:49, each inferred from its answer.
- Corrections: none known.
- Added: the link between each line of code and the update rule; that scikit-learn's
  `LinearRegression` uses a direct solution and not this loop.
- Builds on: week-04/03, week-04/04, week-04/05, week-03/06 (scaling).
- A short post. It could join post 01 if the owner prefers five posts.

## 03 `03-multiple-regression-and-encoding-in-python.md`: Multiple regression in Python: encoding, coefficients and which features to keep

- Transcript: 00:16:00 to 00:21:00, 00:49:30 to 01:04:00, 01:30:00 to 01:31:52. Slides:
  W 14 to 18. Notebook: `Multiple_Linear_Regression.ipynb`.
- Headings: The problem: profit of 50 companies from their spending and their state / A
  category column cannot go into the model as text / One hot encoding with
  `ColumnTransformer` / The dummy variable trap / Split, fit, read the coefficients / The
  same model in statsmodels: the summary table / Reading a p-value / Backward elimination,
  step by step / Other ways to choose features.
- Tools: drawn table before and after encoding, with the dropped column marked; figure of
  `ColumnTransformer` routing columns (encode this one, pass the rest through); the
  statsmodels summary redrawn with each number labelled; step panels of backward
  elimination at a significance level of 0.05; canvas demo: none planned (a table of the
  elimination rounds carries it).
- Kept questions: one hot encoding explained a second way (the king and queen example and
  the student marks example, 00:55 to 00:59); deciding which features to keep (01:30);
  regularization as a way to drop features (01:22).
- Corrections: what the notebook's encoding does, where the spoken explanation was loose.
- Added: p-value refreshed in four lines (what it is, what 0.05 means, what it does not
  mean); why one dummy column is dropped; that lasso is the other route to dropping
  features, with a link to week 5.
- Builds on: week-03/07 (one hot encoding), week-03/09 (multiple regression), post 01,
  week-05/02 (lasso).

## 04 `04-polynomial-regression-in-python.md`: Polynomial regression in Python: the bluff detector

- Transcript: 00:21:00 to 00:25:00, 01:04:00 to 01:12:00, 01:43:00 to 01:45:20. Slides:
  W 19 to 24. Notebook: `Linear_Polynomial.ipynb`.
- Headings: The problem: is the salary a candidate claims believable / A straight line
  first, and where it misses / Adding powers of x with `PolynomialFeatures` / Degree 4:
  the fit and the plot / Predicting for level 6.5, both ways / Choosing the degree /
  Underfitting and overfitting on ten rows / Linear or polynomial: how to tell.
- Tools: drawn table of level and salary; side-by-side of the straight fit and the degree
  4 fit (made-up data of the same shape); figure of one column becoming the columns x,
  x squared, x cubed, x to the fourth; the two predictions for 6.5 on one figure; canvas
  demo: a degree slider on the ten points.
- Kept questions: how to choose the degree (01:11, 01:43); linear or polynomial (01:44);
  the questions at 01:04 to 01:12.
- Corrections: which factors make a relationship non-linear, where the answer went against
  the slides; the slide formulas with the wrong subscripts (W 19 and 22).
- Added: that with ten rows and no test rows the notebook cannot show overfitting, and
  what would; degree chosen on held-back rows.
- Builds on: week-04/08, week-04/09, post 01.

## 05 `05-ridge-and-lasso-in-practice.md`: Ridge and Lasso in practice, and the steps of a regression task

- Transcript: 00:25:00 to 00:26:00, 01:12:00 to 01:20:00, 01:22:00 to 01:23:00,
  01:43:00 (Streamlit). Slides: W 16, 25.
- Headings: Why regularize / What Ridge and Lasso add to the cost / Lambda in the lecture,
  alpha in scikit-learn / The steps of a regression task, in order / How a trained model
  reaches the people who use it.
- Tools: flow figure of the whole task from raw file to a served model; table of Ridge
  against Lasso; a short code block for each (`Ridge(alpha=...)`, `Lasso(alpha=...)`) on
  the 50 companies data, with the coefficients before and after as bars.
- Kept questions: the lambda or alpha question (01:15); the flowchart question; what
  regularization is for (01:22); how a model reaches end users (01:43).
- Corrections: none known.
- Added: the code for Ridge and Lasso, which the session names but does not run.
- Builds on: week-05/01 and 02 (the theory), post 03 (the data).

## 06 `06-what-the-session-did-not-reach.md`: From a notebook to a full pipeline: what the session did not reach

- Transcript: 01:23:22 to 01:24:37 and 01:34:38 to 01:35:58 (students list what was not
  shown; the presenter says it is planned for the second webinar). No slides. Everything
  else in this post is added, and the post says so in its first paragraph.
- Headings: What a real table adds: gaps, text columns, a timestamp, faulty readings /
  Look first: size, target, missing values, categories / A baseline before any model /
  Fit every step on the training rows only / Missing values, scaling and encoding inside
  one `Pipeline` / Features from a timestamp / Choosing alpha by cross-validation / A
  score that is too good: data leakage / One change at a time / Error by group, and the
  signed error.
- Tools: flow figure of a `Pipeline` with a `ColumnTransformer` inside it, fitted on
  training rows and applied to test rows; figure of five-fold cross-validation; figure of
  a leaked column (known only after the moment of prediction) on a timeline; table of an
  experiment log, one change per row; drawn example of overall error against error in two
  groups; short code blocks for each step on a small made-up data set (a shop's hourly
  sales), not the assignment's data.
- Kept questions: the two exchanges named above.
- Added: all of it beyond those two exchanges. Each idea is standard practice; the post
  uses its own small data set so that the assignment's answers stay the owner's.
- Builds on: week-03/01, 03, 04, 06, 07 (the ideas), week-04/07 (the scores), week-05/01
  and 02, week-02/06 (validation set, baseline), posts 01 to 05.

## Week page: Course notes

- 00:00:10, how the session ran.
- 00:04 to 00:06, 01:23 to 01:24, 01:31 to 01:36: what was said about Assignment 1. The
  presenter's summary of the questions differs from the assignment document in places
  (for example Q2 uses the baseline code the document gives, on the files as provided,
  with no split of one's own). The document is the authority; the page says so.
- 00:06 to 00:13, 01:17 to 01:20, 01:21 to 01:31: the virtual lab, as a how-to: launching
  it, saving only in the workspace folder, bringing files in and out by mail in the lab's
  browser, about 22 hours of lab time, the upgrade command.
- 01:36 to 01:38: the screenshot must show the whole lab window with the login; submit on
  the course portal as the document asks.
- 01:23 to 01:24, 01:16: the deadline and the second webinar on 8 December.

## Shared terms

| Term | Post |
| --- | --- |
| regression analysis, the types of regression | 01 |
| `train_test_split`, random seed | 01 |
| `fit`, `predict`, `score`, coefficient and intercept of a fitted model | 01 |
| normalising inside gradient descent, iterations | 02 |
| `ColumnTransformer`, `OneHotEncoder` | 03 |
| dummy variable trap | 03 |
| p-value, significance level, ordinary least squares summary | 03 |
| backward elimination | 03 |
| `PolynomialFeatures` | 04 |
| `Ridge`, `Lasso`, alpha | 05 |
| `Pipeline` | 06 |
| baseline, persistence baseline | 06 |
| cross-validation, fold | 06 (named in week-05/02) |
| data leakage | 06 |
| signed error | 06 |
