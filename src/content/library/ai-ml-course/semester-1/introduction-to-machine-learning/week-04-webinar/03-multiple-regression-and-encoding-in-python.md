---
title: "[Draft] Multiple regression in Python: encoding, coefficients and which features to keep"
date: 2026-11-27
description: "Fit a regression on several columns when one of them is text: turn the text into 0 and 1 columns, read each coefficient, and use p-values to decide which columns stay."
---

A regression with one feature fits a line. With several features it fits a weighted sum, one weight for each column ([Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)):

$$
h_\theta(x) = \theta_0 + \theta_1 x_1 + \cdots + \theta_d x_d
$$

Here $x_j$ is feature $j$ of a row, $\theta_j$ is its coefficient, $\theta_0$ is the intercept and $d$ is the number of features. This is **multiple linear regression**. Three things are new compared with one feature: a feature can be text, every feature has a coefficient to read, and a feature that does not help can be removed.

Loading, splitting, fitting and scoring work as they do for one feature. [Simple linear regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/) explains loading, splitting, fitting and scoring in full, so each of those calls gets one line here.

## The problem: profit of 50 companies

```figure
table
The first four of the 50 rows, in thousands. Four columns are features and Profit is the target. In most rows the three spends add up to the profit.
```

The file `50_CompList.csv` has one row for each of 50 start-up companies: the amount spent on research and development (R&D), on administration and on marketing, the state the company is in, and its profit for the year. Profit is the target and the other four columns are the features. The model has two jobs: predict a company's profit, and show which feature affects profit most.

In this copy of the data, profit is almost exactly the three spends added up. In 34 of the 50 rows the sum equals the profit to within 1, and in the other 16 it is off by a whole number of thousands, 19,000 at most. So the best possible model is "add the three spends and ignore the state". The scores and coefficients near 1 below come from how the file was made, and say nothing about real companies.

```python
import numpy as np
import pandas as pd

data_set = pd.read_csv('50_CompList.csv')
x = data_set.iloc[:, :-1].values
y = data_set.iloc[:, 4].values
```

`read_csv` loads the file as a DataFrame, which is a table. `iloc` cuts out the first four columns as `x` and column 4, Profit, as `y`, and `.values` turns each into a NumPy array. Because State is text, NumPy stores `x` as an array of general objects (`dtype=object`), like an `Object[][]` in Java.

```python
from sklearn.model_selection import train_test_split

x_train, x_test, y_train, y_test = train_test_split(
    x, y, test_size=0.2, random_state=0)
```

`train_test_split` holds back 10 of the 50 rows as test rows, and `random_state=0` fixes which ones, so the run can be repeated. The split comes first so that every later step learns from the 40 training rows only.

## A category column cannot go into the model as text

The model multiplies each column by its coefficient and adds the results, and "New York" times a number means nothing. Numbering the states 0, 1 and 2 gives numbers to multiply, but it tells the model that Florida lies between California and New York, which is false. **One hot encoding** avoids this by giving each category its own column of 0s and 1s ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)).

```figure
encode
State becomes three columns. Each row has a single 1, under its own state.
```

Each new column answers one yes or no question about the row. In SQL the Florida column would be `CASE WHEN state = 'Florida' THEN 1 ELSE 0 END`. Any category column is encoded the same way: a column holding king, queen, man and woman becomes four columns, and a row that says queen has 1 under queen and 0 under the other three.

A 0 or 1 column works as a switch on its coefficient. In the weighted sum, the Florida coefficient is multiplied by 1 in a Florida row, so it is added, and by 0 in every other row, so it disappears. A column that is 1 for one student and 0 for all the others picks out that student's mark in the same way: every other mark is multiplied by 0.

The salary data of the simple regression needed no encoding because its one feature was already a number. Encoding is needed whenever a feature is a category, however many features the model has. It is also a different step from cleaning: cleaning repairs values that are wrong or missing, and encoding rewrites correct values in a form the model can take.

## The dummy variable trap

```figure
trap
The three state columns add to 1 in every row. Dropping one loses nothing: a row with 0 under Florida and 0 under New York is a California row.
```

A 0 or 1 column that stands for a category is called a **dummy variable**. The three state dummies always add to 1, so any one of them can be worked out from the other two. The intercept $\theta_0$ already acts as a coefficient on a column of ones, and the three dummies together are that same column. The same predictions can then be written in many ways: add 100 to the intercept and take 100 off each state coefficient, and no prediction changes. With no single best set of coefficients, the state coefficients cannot be read. This is the **dummy variable trap**.

The way out is to drop one dummy column, so $k$ categories give $k - 1$ columns. The dropped state becomes the reference. With California dropped, the Florida coefficient means "how much more profit than a California company with the same spending".

Multiple linear regression assumes little or no **multicollinearity**: features that are strongly correlated with one another, rising and falling together. The data then cannot say which of them deserves the weight, and a few changed rows can swing the coefficients. The trap is the extreme case, where one column is exactly computable from the others.

## One hot encoding with `ColumnTransformer`

```figure
route
ColumnTransformer sends State through the encoder and passes the three spends through. The encoded columns come first in the output.
```

Only State needs encoding, and the three spends must stay as they are. `ColumnTransformer` applies a step to the columns it is told to, and joins the results into one array.

```python
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder

encoder = OneHotEncoder(drop='first')
ct = ColumnTransformer(
    transformers=[('encoder', encoder, [3])],
    remainder='passthrough')
x_train_enc = np.array(
    ct.fit_transform(x_train), dtype=float)
x_test_enc = np.array(
    ct.transform(x_test), dtype=float)
```

- `OneHotEncoder(drop='first')` finds the categories of a column, sorts them (California, Florida, New York) and makes a 0 or 1 column for each. `drop='first'` leaves out the first, California, which avoids the trap.
- `transformers` is a list of entries, each a name, a step and the columns it applies to. The one entry here has the name `'encoder'` (any label will do), the encoder, and column index `[3]`, State.
- `remainder='passthrough'` keeps the columns that no entry names, unchanged. The default, `'drop'`, would throw the three spends away.
- `fit_transform` does two things in one call. `fit` learns what the step needs from the rows, here the list of states. `transform` applies it.
- `np.array(..., dtype=float)` turns the result from objects into numbers.

The test rows get `transform` only, so they are converted with what was learned from the training rows. An encoder learns little, but a step that learns numbers, such as a mean for scaling, would otherwise let the test rows shape the training ([From a notebook to a full pipeline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/)). A state seen only in new rows raises an error unless the encoder's `handle_unknown` argument says otherwise.

Each row is now five numbers. A New York row starts `0, 1`, a California row `0, 0` and a Florida row `1, 0`, followed by the three spends.

## Fit, and read the coefficients

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(x_train_enc, y_train)
print(model.intercept_)
print(model.coef_)
```

Given five columns, `fit` returns five coefficients in `coef_`, in column order, and one `intercept_`. The stored output, rounded:

| Column | Coefficient |
| --- | --- |
| intercept | $-3320.88$ |
| Florida | $-137.64$ |
| New York | $220.57$ |
| R&D | $0.9857$ |
| Administration | $1.0157$ |
| Marketing | $1.0090$ |

A coefficient is how much the predicted profit changes when its column goes up by one and the other columns stay the same. Each extra unit spent on R&D adds 0.9857 to the predicted profit. All three spend coefficients are close to 1 because profit is close to the sum of the spends. A Florida company is predicted 137.64 less than a California company with the same spending, and a New York company 220.57 more. Both are tiny next to profits in the hundreds of thousands.

```figure
terms
The prediction for the first row of the file, part by part. The three spends make up nearly all of it; the state and the intercept barely show.
```

The three spend coefficients can be compared because the three columns are in the same unit. Features in different units have to be scaled first ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). So the three spends affect profit about equally per unit spent, and the state hardly counts.

```python
print(model.score(x_train_enc, y_train))
print(model.score(x_test_enc, y_test))
```

`score` returns R-squared, which is 1 for a perfect fit and 0 for a model no better than predicting the mean ([Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/), which also has the mean absolute error, the mean squared error and the root mean squared error). On the training rows the stored value is 0.9996. The score that judges a model is the one on the test rows. That line was not run for this page; given how the data was made, it should also be close to 1.

## The same model in statsmodels: the summary table

scikit-learn gives the coefficients and does not say how sure each one is. statsmodels is a statistics library that fits the same model and reports that. Its class is named OLS, for **ordinary least squares**: the method that chooses the coefficients which make the sum of squared residuals as small as possible,

$$
\sum_{i=1}^{n} \left( y^{(i)} - \hat{y}^{(i)} \right)^2
$$

where a residual is the actual value $y^{(i)}$ of row $i$ minus the predicted value $\hat{y}^{(i)}$ ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). `LinearRegression` minimises the same sum, so both libraries find the same coefficients.

```python
import statsmodels.api as sm

x_ols = sm.add_constant(x_train_enc)
ols_model = sm.OLS(y_train, x_ols)
results = ols_model.fit()
print(results.summary())
```

- `sm.add_constant` puts a column of ones at the front. statsmodels adds no intercept by itself, and this column gives it one.
- `sm.OLS(y_train, x_ols)` takes the target first, the reverse of scikit-learn's `fit(X, y)`.
- `fit()` returns a separate results object, and `summary()` prints its report.

The summary stored from the session is of a fit with four features: one state column, New York (1 for New York, 0 for California or Florida), and the three spends. The printout calls them `x1` to `x4`, in column order; the figure gives them their names.

```figure
summary
The middle of the summary: one row per coefficient. t is coef divided by std err, and P>|t| is the p-value of the next section.
```

`coef` is the fitted coefficient. `std err`, the standard error, is how much that coefficient would vary from one sample of companies to another. `t` is the first divided by the second: for New York, $271.1976 / 1217.413 = 0.223$, an estimate much smaller than its own uncertainty. Two more columns, `[0.025` and `0.975]`, give a range the true coefficient probably lies in, called the 95 percent confidence interval.

Above this table the summary prints facts about the whole fit: what was fitted and when, the 40 observations, R-squared on the training rows (1.000 after rounding), and `Log-Likelihood`, `AIC` and `BIC`, which only serve to compare two models on the same data.

Next to R-squared is `Adj. R-squared`, the **adjusted R-squared**: R-squared lowered a little for each feature in the model. Plain R-squared never falls when a column is added, even a useless one, so the adjusted value is the one to compare between models with different numbers of features.

Below the table are checks on the residuals. They show that the residuals are far from a normal, bell-shaped distribution, which the p-values assume. Two printed notes follow. The first note says the standard errors assume that the covariance matrix of the errors is correctly specified: the `std err` column is right only if the residuals behave as the model assumes. The second says the condition number is large (`1.48e+06`), which may mean strong multicollinearity or other numerical problems. Here it is mostly scale: a 0 or 1 column beside spends in the hundreds of thousands.

## Reading a p-value

A **p-value** answers one question about a coefficient. Suppose the column truly has no effect, so its true coefficient is 0. The p-value is the probability that chance alone, in which companies happened to be sampled, gives an estimate at least as far from 0 as the one found.

```figure
interval
The 95 percent confidence interval of two coefficients, each on its own scale. The ring is the estimate.
```

- For New York, $p = 0.825$. An estimate like 271 would turn up about 8 times in 10 even if the state had no effect, so the data gives no evidence that the state matters.
- For the three spends, $p$ prints as 0.000, a rounded value: chance cannot explain these coefficients.
- The **significance level** is a threshold chosen before looking, usually 0.05. A coefficient with $p \le 0.05$ is called significant. A column with no effect still passes 1 time in 20.
- A p-value of 0.825 is not an 82.5 percent chance that the state has no effect, and a p-value does not measure how large an effect is. A large one says only that this data cannot tell the coefficient from 0.
- The 95 percent confidence interval contains 0 exactly when $p$ is above 0.05.

## Backward elimination, step by step

**Backward elimination** starts with every feature and removes the least useful one at a time, judged by its p-value.

```figure
back
Each bar is a p-value, and the dashed line is the level 0.05. Round 1 is the stored summary. Round 2 was not run for this page: the spends are expected to stay far below the line.
```

1. Choose the significance level a feature needs to stay in the model, 0.05.
2. Fit the model with all the features.
3. Find the feature with the highest p-value. If it is 0.05 or below, stop: the model is ready.
4. Otherwise remove that feature.
5. Fit again with the features that are left, and go back to step 3.

In round 1, New York has the highest p-value, 0.825, so it goes. The intercept is not a feature and stays, whatever its p-value (0.278 here).

```python
x_round2 = np.delete(x_ols, 1, axis=1)
results2 = sm.OLS(y_train, x_round2).fit()
print(results2.summary())
```

`np.delete(x_ols, 1, axis=1)` returns a copy of the array without column 1; `axis=1` means columns. In the stored run column 0 is the constant and column 1 is New York. With both state columns in, as in the code above, they are columns 1 and 2. The spends had t values of 42 to 145 in round 1, so their p-values stay far below 0.05 and the procedure stops. What is left predicts profit from the three spends, which is how the file was made.

Only one feature is removed in each round, because removing a column changes the coefficients and the p-values of the others. When a category has several dummy columns, they are kept or removed together.

## Other ways to choose features

| Method | How it works |
| --- | --- |
| All-in | Keep every feature |
| Backward elimination | Start with all, remove the worst one at a time |
| Forward selection | Start with none, add the best one at a time |
| Bidirectional elimination | Forward selection with a backward check after each addition. Also called stepwise regression |
| Score comparison | Fit every subset and keep the one with the best score, such as adjusted R-squared |

All-in is also step 2 of backward elimination. Score comparison is the most thorough and the most costly: $d$ features have $2^d - 1$ subsets, 1,023 for 10 features.

Regularization is a further route. It adds a penalty on large coefficients to the cost, which keeps the model from overfitting. Ridge regression shrinks the coefficients of weak features towards 0 and keeps every feature. Lasso regression can set a coefficient to exactly 0, which removes that feature ([Lasso, elastic net and choosing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/); the code is in [Ridge and Lasso in practice](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/)).

For a table with more than ten columns, some are settled before any model is fitted. To predict a salary, years of experience matter; two or three phone numbers and three addresses cannot predict what a person earns, so they are dropped by judgement. The rest are left to p-values, to score comparison or to lasso.

## What to remember

- A category column is one hot encoded: a 0 or 1 column per category, with one dropped to avoid the dummy variable trap. The dropped category is the reference.
- `ColumnTransformer` applies a step to named columns and passes the rest through: `fit_transform` on the training rows, `transform` on the test rows.
- A coefficient is the change in the prediction for one more unit of its column, the others held fixed. A dummy's coefficient is the difference from the reference category.
- A p-value is the chance of an estimate this far from 0 if the true coefficient were 0. Backward elimination removes the feature with the highest p-value above 0.05, fits again, and repeats.

## Test yourself

1. A Colour column holds red, green, blue and green in four rows. Write the encoded columns that `OneHotEncoder(drop='first')` produces, with their names.
2. Using the coefficient table, two companies spend exactly the same, one in Florida and one in New York. Which has the higher predicted profit, and by how much?
3. Which fits: a summary shows four features with p-values 0.03, 0.40, 0.72 and 0.001, and the level is 0.05. Remove the two above the level together, or one of them? Say which and why.
4. Draw from memory how `ColumnTransformer` treats a table with the columns Age, City and Income, where City is text and holds Delhi, Mumbai and Pune. Write the output columns in order, with `drop='first'`.

> **Answers.**
>
> 1. The sorted categories are blue, green and red, and blue is dropped. The columns are green and red: red is 0 1, green is 1 0, blue is 0 0, green is 1 0.
> 2. New York, by $220.57 - (-137.64) = 358.21$.
> 3. It removes the feature with 0.72 and fits again. The p-value of 0.40 may change once that column is gone, so it is judged again in the next round.
> 4. City goes through the encoder and comes out as Mumbai and Pune, with Delhi dropped as the reference. Age and Income pass through. The output order is Mumbai, Pune, Age, Income.

## Figures

```html figure=table
<svg viewBox="0 0 300 150" role="img" aria-label="The first four of the 50 rows, amounts in thousands. Features: R and D 165, Admin 137, Marketing 472, State New York; then 163, 151, 444, California; 153, 101, 408, Florida; 144, 119, 383, New York. Target, Profit: 774, 759, 663, 646. In row 1 the three spends add to the profit: 165 + 137 + 472 = 774.">
  <path class="fig-line" d="M8 24 V20 H236 V24"/>
  <text class="fig-note" x="122" y="14" text-anchor="middle">x: four features</text>
  <path class="fig-line fig-focus" d="M248 24 V20 H292 V24"/>
  <text class="fig-text" x="270" y="14" text-anchor="middle">y</text>
  <text class="fig-note" x="44" y="40" text-anchor="end">R&amp;D</text>
  <text class="fig-note" x="96" y="40" text-anchor="end">Admin</text>
  <text class="fig-note" x="164" y="40" text-anchor="end">Marketing</text>
  <text class="fig-note" x="174" y="40">State</text>
  <text class="fig-note" x="290" y="40" text-anchor="end">Profit</text>
  <path class="fig-line" d="M8 46 H292"/>
  <text class="fig-note" x="44" y="62" text-anchor="end">165</text>
  <text class="fig-note" x="96" y="62" text-anchor="end">137</text>
  <text class="fig-note" x="164" y="62" text-anchor="end">472</text>
  <text class="fig-note" x="174" y="62">New York</text>
  <text class="fig-text" x="290" y="62" text-anchor="end">774</text>
  <text class="fig-note" x="44" y="78" text-anchor="end">163</text>
  <text class="fig-note" x="96" y="78" text-anchor="end">151</text>
  <text class="fig-note" x="164" y="78" text-anchor="end">444</text>
  <text class="fig-note" x="174" y="78">California</text>
  <text class="fig-text" x="290" y="78" text-anchor="end">759</text>
  <text class="fig-note" x="44" y="94" text-anchor="end">153</text>
  <text class="fig-note" x="96" y="94" text-anchor="end">101</text>
  <text class="fig-note" x="164" y="94" text-anchor="end">408</text>
  <text class="fig-note" x="174" y="94">Florida</text>
  <text class="fig-text" x="290" y="94" text-anchor="end">663</text>
  <text class="fig-note" x="44" y="110" text-anchor="end">144</text>
  <text class="fig-note" x="96" y="110" text-anchor="end">119</text>
  <text class="fig-note" x="164" y="110" text-anchor="end">383</text>
  <text class="fig-note" x="174" y="110">New York</text>
  <text class="fig-text" x="290" y="110" text-anchor="end">646</text>
  <path class="fig-line" d="M8 118 H292"/>
  <text class="fig-text" x="8" y="136">row 1: 165 + 137 + 472 = 774</text>
</svg>
```

```html figure=encode
<svg viewBox="0 0 300 118" role="img" aria-label="The State column of four rows, New York, California, Florida, New York, becomes three columns, California, Florida and New York. Each row has a 1 under its own state and 0 under the other two: 0 0 1, 1 0 0, 0 1 0, 0 0 1.">
  <style>.encode-hot { fill: var(--accent); fill-opacity: 0.25; stroke: var(--accent); }</style>
  <defs><marker id="encode-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">State</text>
  <text class="fig-note" x="143" y="16" text-anchor="middle">California</text>
  <text class="fig-note" x="208" y="16" text-anchor="middle">Florida</text>
  <text class="fig-note" x="265" y="16" text-anchor="middle">New York</text>
  <path class="fig-line" d="M8 22 H74 M110 22 H292"/>
  <text class="fig-note" x="8" y="40">New York</text>
  <text class="fig-note" x="143" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="40" text-anchor="middle">0</text>
  <rect class="encode-hot" x="256" y="27" width="18" height="18" rx="3"/>
  <text class="fig-text" x="265" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="60">California</text>
  <rect class="encode-hot" x="134" y="47" width="18" height="18" rx="3"/>
  <text class="fig-text" x="143" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="208" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="265" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="80">Florida</text>
  <text class="fig-note" x="143" y="80" text-anchor="middle">0</text>
  <rect class="encode-hot" x="199" y="67" width="18" height="18" rx="3"/>
  <text class="fig-text" x="208" y="80" text-anchor="middle">1</text>
  <text class="fig-note" x="265" y="80" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="100">New York</text>
  <text class="fig-note" x="143" y="100" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="100" text-anchor="middle">0</text>
  <rect class="encode-hot" x="256" y="87" width="18" height="18" rx="3"/>
  <text class="fig-text" x="265" y="100" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 66 H104" marker-end="url(#encode-arrow)"/>
</svg>
```

```html figure=route
<svg viewBox="0 0 300 186" role="img" aria-label="ColumnTransformer sends each column of x one of two ways. Columns 0, 1 and 2, R and D, Admin and Marketing, pass through unchanged. Column 3, State, goes through OneHotEncoder and comes out as two columns, Florida and New York. The output puts the encoded columns first: Florida, New York, R and D, Admin, Marketing.">
  <style>.route-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <defs><marker id="route-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="14">x, by column index</text>
  <rect class="fig-box" x="8" y="22" width="44" height="22" rx="3"/>
  <text class="fig-note" x="30" y="37" text-anchor="middle">R&amp;D</text>
  <text class="fig-note" x="30" y="58" text-anchor="middle">0</text>
  <rect class="fig-box" x="58" y="22" width="50" height="22" rx="3"/>
  <text class="fig-note" x="83" y="37" text-anchor="middle">Admin</text>
  <text class="fig-note" x="83" y="58" text-anchor="middle">1</text>
  <rect class="fig-box" x="114" y="22" width="72" height="22" rx="3"/>
  <text class="fig-note" x="150" y="37" text-anchor="middle">Marketing</text>
  <text class="fig-note" x="150" y="58" text-anchor="middle">2</text>
  <rect class="fig-box" x="192" y="22" width="48" height="22" rx="3"/>
  <text class="fig-note" x="216" y="37" text-anchor="middle">State</text>
  <text class="fig-note" x="216" y="58" text-anchor="middle">3</text>
  <path class="fig-line" d="M8 64 V68 H186 V64"/>
  <path class="fig-line" d="M97 68 V84" marker-end="url(#route-arrow)" data-to="route-pass"/>
  <path class="fig-line" d="M216 64 V84" marker-end="url(#route-arrow)" data-to="route-enc"/>
  <rect id="route-pass" class="fig-box" x="50" y="84" width="94" height="24" rx="3"/>
  <text class="fig-note" x="97" y="100" text-anchor="middle">passthrough</text>
  <rect id="route-enc" class="fig-box fig-focus" x="164" y="84" width="104" height="24" rx="3"/>
  <text class="fig-text" x="216" y="100" text-anchor="middle">OneHotEncoder</text>
  <text class="fig-note" x="8" y="134">output: encoded columns first</text>
  <rect class="route-new" x="8" y="142" width="58" height="22" rx="3"/>
  <text class="fig-text" x="37" y="157" text-anchor="middle">Florida</text>
  <rect class="route-new" x="69" y="142" width="65" height="22" rx="3"/>
  <text class="fig-text" x="101.5" y="157" text-anchor="middle">New York</text>
  <rect class="fig-box" x="137" y="142" width="32" height="22" rx="3"/>
  <text class="fig-note" x="153" y="157" text-anchor="middle">R&amp;D</text>
  <rect class="fig-box" x="172" y="142" width="45" height="22" rx="3"/>
  <text class="fig-note" x="194.5" y="157" text-anchor="middle">Admin</text>
  <rect class="fig-box" x="220" y="142" width="72" height="22" rx="3"/>
  <text class="fig-note" x="256" y="157" text-anchor="middle">Marketing</text>
  <text class="fig-note" x="37" y="178" text-anchor="middle">0</text>
  <text class="fig-note" x="101.5" y="178" text-anchor="middle">1</text>
  <text class="fig-note" x="153" y="178" text-anchor="middle">2</text>
  <text class="fig-note" x="194.5" y="178" text-anchor="middle">3</text>
  <text class="fig-note" x="256" y="178" text-anchor="middle">4</text>
</svg>
```

```html figure=trap
<svg viewBox="0 0 300 126" role="img" aria-label="Three rows, New York, California and Florida, with their three state columns. Every row adds to 1 across the three columns. The California column is marked as dropped. With it gone, a row with 0 under Florida and 0 under New York is a California row.">
  <style>.trap-drop { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="115" y="30" text-anchor="middle">California</text>
  <text class="fig-note" x="181" y="30" text-anchor="middle">Florida</text>
  <text class="fig-note" x="236" y="30" text-anchor="middle">New York</text>
  <text class="fig-text" x="280" y="30" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 36 H292"/>
  <text class="fig-note" x="8" y="54">New York</text>
  <text class="fig-note" x="115" y="54" text-anchor="middle">0</text>
  <text class="fig-note" x="181" y="54" text-anchor="middle">0</text>
  <text class="fig-note" x="236" y="54" text-anchor="middle">1</text>
  <text class="fig-text" x="280" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="72">California</text>
  <text class="fig-note" x="115" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="181" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="236" y="72" text-anchor="middle">0</text>
  <text class="fig-text" x="280" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="90">Florida</text>
  <text class="fig-note" x="115" y="90" text-anchor="middle">0</text>
  <text class="fig-note" x="181" y="90" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="90" text-anchor="middle">0</text>
  <text class="fig-text" x="280" y="90" text-anchor="middle">1</text>
  <rect class="trap-drop" x="78" y="16" width="74" height="82" rx="3"/>
  <text class="fig-text" x="115" y="114" text-anchor="middle">dropped</text>
  <text class="fig-note" x="258" y="114" text-anchor="end">always 1</text>
  <path class="fig-line" d="M262 110 H280 V98"/>
</svg>
```

```html figure=terms
<svg viewBox="0 0 300 150" role="img" aria-label="The prediction for row 1 of the file, in thousands, as five parts. R and D: 163.0. Admin: 139.0. Marketing: 476.0. New York: 0.2. Intercept: minus 3.3. They add to 775.0; the actual profit is 774.0.">
  <style>.terms-bar { fill: var(--muted); fill-opacity: 0.5; } .terms-small { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">row 1, in thousands</text>
  <path class="fig-line" d="M80 22 V112"/>
  <text class="fig-note" x="8" y="38">R&amp;D</text>
  <rect class="terms-bar" x="80" y="27" width="50.9" height="14" data-value="163.0" data-dim="w"/>
  <text class="fig-note" x="136.935" y="38">163.0</text>
  <text class="fig-note" x="8" y="56">Admin</text>
  <rect class="terms-bar" x="80" y="45" width="43.5" height="14" data-value="139.0" data-dim="w"/>
  <text class="fig-note" x="129.452" y="56">139.0</text>
  <text class="fig-note" x="8" y="74">Marketing</text>
  <rect class="terms-bar" x="80" y="63" width="148.8" height="14" data-value="476.0" data-dim="w"/>
  <text class="fig-note" x="234.756" y="74">476.0</text>
  <text class="fig-note" x="8" y="92">New York</text>
  <rect class="terms-small" x="80.0" y="81" width="0.6" height="14"/>
  <text class="fig-text" x="88" y="92">0.2</text>
  <text class="fig-note" x="8" y="110">intercept</text>
  <rect class="terms-small" x="79.0" y="99" width="1.0" height="14"/>
  <text class="fig-text" x="88" y="110">−3.3</text>
  <path class="fig-line" d="M8 120 H292"/>
  <text class="fig-text" x="8" y="138">predicted 775.0</text>
  <text class="fig-note" x="292" y="138" text-anchor="end">actual 774.0</text>
</svg>
```

```html figure=summary
<svg viewBox="0 0 300 138" role="img" aria-label="The coefficient table of the summary. Columns: coef, std err, t and P greater than absolute t. const: minus 3341.5216, 3032.495, minus 1.102, 0.278. New York: 271.1976, 1217.413, 0.223, 0.825. R and D: 0.9859, 0.020, 49.359, 0.000. Admin: 1.0155, 0.024, 42.095, 0.000. Marketing: 1.0088, 0.007, 145.399, 0.000. The New York p-value, 0.825, is marked.">
  <style>.summary-mark { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <text class="fig-note" x="128" y="16" text-anchor="end">coef</text>
  <text class="fig-note" x="190" y="16" text-anchor="end">std err</text>
  <text class="fig-note" x="244" y="16" text-anchor="end">t</text>
  <text class="fig-note" x="290" y="16" text-anchor="end">P&gt;|t|</text>
  <path class="fig-line" d="M8 22 H292"/>
  <text class="fig-note" x="8" y="40">const</text>
  <text class="fig-note" x="128" y="40" text-anchor="end">−3341.5216</text>
  <text class="fig-note" x="190" y="40" text-anchor="end">3032.495</text>
  <text class="fig-note" x="244" y="40" text-anchor="end">−1.102</text>
  <text class="fig-note" x="290" y="40" text-anchor="end">0.278</text>
  <text class="fig-note" x="8" y="58">New York</text>
  <text class="fig-note" x="128" y="58" text-anchor="end">271.1976</text>
  <text class="fig-note" x="190" y="58" text-anchor="end">1217.413</text>
  <text class="fig-note" x="244" y="58" text-anchor="end">0.223</text>
  <rect class="summary-mark" x="252" y="45" width="42" height="18" rx="3"/>
  <text class="fig-text" x="290" y="58" text-anchor="end">0.825</text>
  <text class="fig-note" x="8" y="76">R&amp;D</text>
  <text class="fig-note" x="128" y="76" text-anchor="end">0.9859</text>
  <text class="fig-note" x="190" y="76" text-anchor="end">0.020</text>
  <text class="fig-note" x="244" y="76" text-anchor="end">49.359</text>
  <text class="fig-note" x="290" y="76" text-anchor="end">0.000</text>
  <text class="fig-note" x="8" y="94">Admin</text>
  <text class="fig-note" x="128" y="94" text-anchor="end">1.0155</text>
  <text class="fig-note" x="190" y="94" text-anchor="end">0.024</text>
  <text class="fig-note" x="244" y="94" text-anchor="end">42.095</text>
  <text class="fig-note" x="290" y="94" text-anchor="end">0.000</text>
  <text class="fig-note" x="8" y="112">Marketing</text>
  <text class="fig-note" x="128" y="112" text-anchor="end">1.0088</text>
  <text class="fig-note" x="190" y="112" text-anchor="end">0.007</text>
  <text class="fig-note" x="244" y="112" text-anchor="end">145.399</text>
  <text class="fig-note" x="290" y="112" text-anchor="end">0.000</text>
  <path class="fig-line" d="M8 120 H292"/>
</svg>
```

```html figure=interval
<svg viewBox="0 0 300 150" role="img" aria-label="Two 95 percent confidence intervals. New York: the estimate is 271 and the interval runs from minus 2200 to 2743, so 0 is inside it; p is 0.825. R and D: the estimate is 0.986 and the interval runs from 0.945 to 1.026, far from 0; p is 0.000.">
  <style>.interval-est { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .interval-zero { stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">New York: 0 is inside</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">p = 0.825</text>
  <path class="fig-line" d="M20 40 H280"/>
  <path class="fig-line fig-focus" d="M54.7 35 V45 M54.7 40 H268.9 M268.9 35 V45"/>
  <path class="fig-line interval-zero" d="M150 31 V49"/>
  <circle class="interval-est" cx="161.8" cy="40" r="4"/>
  <text class="fig-note" x="54.6667" y="62" text-anchor="middle">−2200</text>
  <text class="fig-text" x="150" y="62" text-anchor="middle">0</text>
  <text class="fig-note" x="268.863" y="62" text-anchor="middle">2743</text>
  <text class="fig-text" x="8" y="90">R&amp;D: 0 is far outside</text>
  <text class="fig-note" x="292" y="90" text-anchor="end">p = 0.000</text>
  <path class="fig-line" d="M20 116 H290"/>
  <path class="fig-line fig-focus" d="M226.9 111 V121 M226.9 116 H243.8 M243.8 111 V121"/>
  <path class="fig-line interval-zero" d="M30 107 V125"/>
  <circle class="interval-est" cx="235.4" cy="116" r="4"/>
  <text class="fig-text" x="30" y="138" text-anchor="middle">0</text>
  <text class="fig-note" x="222.875" y="138" text-anchor="end">0.945</text>
  <text class="fig-note" x="247.75" y="138">1.026</text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 226" role="img" aria-label="Backward elimination in two rounds, p-values drawn as bars against a dashed line at 0.05. Round 1, four features: New York 0.825, far above the line, is removed; R and D, Admin and Marketing are 0.000. Round 2, three features: all below 0.05, so the procedure stops.">
  <style>.back-bar { fill: var(--accent); fill-opacity: 0.5; stroke: var(--accent); } .back-sl { stroke-dasharray: 4 3; } .back-low { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">Round 1: four features</text>
  <path class="fig-line" d="M78 22 V98"/>
  <path class="fig-line back-sl" d="M86.5 22 V98"/>
  <text class="fig-note" x="8" y="38">New York</text>
  <rect class="back-bar" x="78" y="27" width="140.2" height="14" data-value="0.825" data-dim="w"/>
  <text class="fig-text" x="224.25" y="38">0.825</text>
  <text class="fig-note" x="8" y="56">R&amp;D</text>
  <rect class="back-low" x="78" y="45" width="2" height="14"/>
  <text class="fig-note" x="94.5" y="56">0.000</text>
  <text class="fig-note" x="8" y="74">Admin</text>
  <rect class="back-low" x="78" y="63" width="2" height="14"/>
  <text class="fig-note" x="94.5" y="74">0.000</text>
  <text class="fig-note" x="8" y="92">Marketing</text>
  <rect class="back-low" x="78" y="81" width="2" height="14"/>
  <text class="fig-note" x="94.5" y="92">0.000</text>
  <text class="fig-note" x="86.5" y="111" text-anchor="middle">0.05</text>
  <text class="fig-text" x="292" y="111" text-anchor="end">remove New York</text>
  <text class="fig-text" x="8" y="138">Round 2: three features</text>
  <path class="fig-line" d="M78 146 V204"/>
  <path class="fig-line back-sl" d="M86.5 146 V204"/>
  <text class="fig-note" x="8" y="162">R&amp;D</text>
  <rect class="back-low" x="78" y="151" width="2" height="14"/>
  <text class="fig-note" x="94.5" y="162">below 0.05</text>
  <text class="fig-note" x="8" y="180">Admin</text>
  <rect class="back-low" x="78" y="169" width="2" height="14"/>
  <text class="fig-note" x="94.5" y="180">below 0.05</text>
  <text class="fig-note" x="8" y="198">Marketing</text>
  <rect class="back-low" x="78" y="187" width="2" height="14"/>
  <text class="fig-note" x="94.5" y="198">below 0.05</text>
  <text class="fig-note" x="86.5" y="217" text-anchor="middle">0.05</text>
  <text class="fig-text" x="292" y="217" text-anchor="end">none above: stop</text>
</svg>
```

