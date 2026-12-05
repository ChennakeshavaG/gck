---
title: "[Draft] Ridge and Lasso in practice, and the steps of a regression task"
date: 2026-11-27
description: "Ridge and Lasso are two scikit-learn classes with one setting, alpha. Scaling the columns first makes the penalty treat them alike, and a convergence warning means the fit stopped before it finished."
---

A model with many columns can fit its training rows closely and still predict new rows badly. [Polynomial regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python/) adds a column for every power of a feature, and each added column makes this more likely. Regularization is the usual remedy: the cost gets an extra term that charges for large coefficients. Ridge and lasso are the two common ways to charge.

Why they work is in [Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) and [Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/). In scikit-learn they are two classes, `Ridge` and `Lasso`, with one setting, `alpha`.

The example is six small companies, made up so that the numbers can be checked by hand.

```figure
data
Six companies: three kinds of spending and the profit. Marketing is recorded in dollars and the other columns in thousands of dollars, so its numbers are a thousand times larger.
```

## Why regularize

Overfitting is fitting the training rows so closely that new rows go wrong ([Bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)). A straight line, $\hat{y} = \theta_0 + \theta_1 x$, has two parameters. A polynomial adds the columns $x^2$, $x^3$ and so on, each with a parameter of its own. With enough columns the fit can bend through the noise in the training rows, and it does so with large coefficients.

Regularization adds a penalty to the cost that grows with the size of the coefficients. The fit keeps a large coefficient only when it lowers the error by more than it costs. The method is also called **shrinkage**, because the coefficients come out smaller than plain least squares makes them. A model with smaller coefficients changes less when the training rows change: its variance is lower.

## What Ridge and Lasso add to the cost

The plain least squares fit of the six companies has coefficients 8, 6 and 1 for R&D, marketing and administration, once the columns are put on one scale as shown further down.

```figure
cost
Ridge charges for the squares of the coefficients, 101 in all. Lasso charges for their sizes, 15 in all.
```

**Ridge regression**, also called L2 regularization, adds the squares of the coefficients to the cost. **Lasso regression**, or L1 regularization, adds their absolute values: their sizes with the sign dropped. Lasso stands for least absolute shrinkage and selection operator.

$$
\begin{aligned}
\text{Ridge:} \quad & \sum_{i=1}^{n} \left( y^{(i)} - \hat{y}^{(i)} \right)^2 + \lambda \sum_{j=1}^{d} \theta_j^2 \\
\text{Lasso:} \quad & \sum_{i=1}^{n} \left( y^{(i)} - \hat{y}^{(i)} \right)^2 + \lambda \sum_{j=1}^{d} \left| \theta_j \right|
\end{aligned}
$$

The first term is the sum of squared errors over the $n$ rows. $\theta_j$ is the coefficient of feature $j$, $d$ is the number of features, and $\lambda$ (lambda) sets how much the penalty counts. The intercept $\theta_0$ is not in either penalty.

For the coefficients 8, 6 and 1, ridge adds $101\lambda$ and lasso adds $15\lambda$. The square makes ridge charge most for the largest coefficient: 64 of the 101 come from the 8. Ridge shrinks every coefficient towards zero and leaves none at exactly zero. Lasso can set some to exactly zero, and a column with a zero coefficient is out of the model.

## Lambda in the formulas, alpha in scikit-learn

The strength of the penalty is $\lambda$ in the formulas, and scikit-learn names the same setting `alpha`. The $\alpha$ of gradient descent is a different thing, the learning rate, and neither class takes one.

| Formula | Code | Meaning |
| --- | --- | --- |
| $\lambda$ | `alpha` | penalty strength |
| $\theta_j$ | `coef_` | coefficients |
| $\theta_0$ | `intercept_` | intercept |
| $\alpha$ | not used | learning rate |

`alpha` is a hyperparameter: a setting chosen before training and not learned from the data ([Judging a model, and the workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). `Ridge` uses the sum of squared errors as written above, and `Lasso` divides that sum by $2n$ before adding the penalty. So the same number for `alpha` is a different strength in each class.

## Scale the columns first

```figure
scale
Each value has its column's mean subtracted and is divided by its column's standard deviation (std). The first R&D value, 12, becomes −1.33.
```

A penalty charges for the size of a coefficient, and that size depends on the units of its column. Marketing is in dollars, so its plain coefficient is 0.002: profit rises by 0.002 thousand dollars for each dollar spent. R&D is in thousands, and its plain coefficient is 1.33. The penalty treats 0.002 as almost free and 1.33 as expensive, although both columns matter about as much.

The remedy is z-score standardization ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)): subtract the column's mean $\mu$ and divide by its standard deviation, the typical distance of the values from the mean. Each coefficient then means the change in profit for one standard deviation of its column.

```python
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
```

`X` is the table of the three feature columns and `y` the profit column. `fit_transform` does two jobs. `fit` works out the mean and the standard deviation of each column and keeps them in `scaler.mean_` and `scaler.scale_`. `transform` applies the formula and returns the scaled array. A new row goes through `scaler.transform` only, so that it is scaled with the stored numbers. With six rows, all six are used here; with real data the scaler is fitted on the training rows only.

The next figure gives the share of each plain coefficient that `Ridge(alpha=6)` keeps.

```figure
units
On the recorded columns the penalty falls by unit: marketing, in dollars, is not shrunk at all. On the scaled columns all three are treated alike.
```

## Ridge in scikit-learn

```figure
ridge
The three Ridge coefficients on the scaled columns, at four values of alpha. All three shrink together, and none reaches zero.
```

```python
from sklearn.linear_model import LinearRegression, Ridge

plain = LinearRegression().fit(X_scaled, y)
ridge = Ridge(alpha=6).fit(X_scaled, y)

print(plain.coef_, plain.intercept_)
print(ridge.coef_, ridge.intercept_)
```

`Ridge` is used exactly as `LinearRegression` is in [Simple linear regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/): create it, call `fit`, then read `coef_` and `intercept_` or call `predict`. The one new argument is `alpha`. The first print gives the coefficients 8, 6 and 1, and the second gives 4, 3 and 0.5, the third panel of the figure. The intercept is 50 both times. It is the mean profit, because every scaled column has mean 0.

The four panels are the four ranges of the setting. At 0 there is no regularization. A small value gives a small penalty, a moderate one shrinks the coefficients clearly, and a very large one pushes them close to zero. The model then predicts almost the mean profit for every company and underfits.

On these six rows the shrinkage can be checked by hand: each plain coefficient is multiplied by $6 / (6 + \lambda)$. The 6 is the number of rows, and the rule is this simple because the three columns were made up to be uncorrelated. The coefficients of real, correlated columns also shrink as `alpha` grows, by unequal amounts.

`Ridge` computes its answer directly, as the closed form solution does, so it always finishes.

## Lasso in scikit-learn

```figure
lasso
The three Lasso coefficients on the scaled columns. Each step of alpha takes the same amount off every coefficient, and one that reaches zero stays there.
```

```python
from sklearn.linear_model import Lasso

lasso = Lasso(alpha=1).fit(X_scaled, y)
print(lasso.coef_)
```

The print gives 7, 5 and 0. Each coefficient has moved 1 towards zero, and administration, which started at 1, is now exactly zero. The rule on these columns: move each plain coefficient towards zero by `alpha`, and stop at zero. At 8 nothing is left, and the model predicts 50 for every company.

A zero coefficient removes the column, so lasso does feature selection ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)) as part of the fit. [Backward elimination](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/) reaches the same end by removing one column at a time. Regularization is sometimes described as removing the features that are not needed, so that the model predicts well on new rows. For lasso that is exact. Ridge keeps every column and makes the weak ones count for less. A column that says nothing about the target, such as a phone number in a table of salaries, gets a zero from lasso and a small coefficient from ridge.

Lasso has no direct formula, because the absolute value has a corner at zero. scikit-learn solves it by **coordinate descent**: a loop that improves one coefficient at a time with the others held fixed, and goes round all of them until a full round changes almost nothing. The argument `max_iter` caps the number of rounds, at 1,000 unless set.

## When Lasso warns that it did not converge

The ten position levels of the polynomial regression post show what happens without scaling. The columns $x$ to $x^4$ come out of `PolynomialFeatures` as they are: the level runs from 1 to 10 and its fourth power from 1 to 10,000.

```python
lasso_reg = Lasso(alpha=0.1)
lasso_reg.fit(x_poly, y)
lasso_reg.predict(poly_regs.transform([[6.5]]))
```

```text
[136029.29557381]
```

With the prediction comes a `ConvergenceWarning`: the objective did not converge, with a duality gap of 5.088e+09 against a tolerance of 8.066e+07. `Ridge(alpha=0.1)` on the same columns predicts 149,764.35 with no warning.

The warning means that the loop used all 1,000 rounds and was stopped by the cap. The duality gap measures how far the cost may still be above its lowest possible value. Fitting is finished when the gap is below the tolerance, and here it is 63 times the tolerance. So 136,029.30 comes from an unfinished calculation and is not lasso's answer for these settings. A warning is not an error: the code runs on and predicts, so it is easy to miss.

The warning suggests three things: more iterations, a check of the scale of the features, and more regularization.

| Columns | `alpha` | Rounds to finish |
| --- | --- | --- |
| as recorded | 0.1 | about 377,000 |
| scaled | 0.1 | about 222,000 |
| scaled | 1,000 | 243 |

Run to the end on the recorded columns, `Lasso(alpha=0.1)` predicts 158,861, one dollar from the 158,862 of the plain polynomial fit. A penalty of 0.1 is nothing beside salaries in the hundreds of thousands.

Two things make the loop slow. The columns differ in scale by a factor of a thousand. They are also powers of the same number and so close to copies of each other, and improving one coefficient undoes part of the last improvement to another. Scaling removes the first cause, and a penalty large enough to matter removes most of the second: at 1,000 the loop keeps two of the four columns.

```python
scaler = StandardScaler()
x_scaled = scaler.fit_transform(x_poly)

lasso_reg = Lasso(alpha=1000, max_iter=10000)
lasso_reg.fit(x_scaled, y)

x_new = scaler.transform(poly_regs.transform([[6.5]]))
lasso_reg.predict(x_new)
```

`max_iter=10000` raises the cap, and the new level is scaled with the stored numbers before it is predicted. Ridge's 149,764.35 has the other fault: it was fitted on unscaled columns, so it depends on the units.

## Ridge or Lasso

| | Ridge | Lasso |
| --- | --- | --- |
| Adds | squares (L2) | sizes (L1) |
| Effect | all shrink, none is 0 | some are exactly 0 |
| Solved | directly | by a loop |
| Suits | many useful or correlated columns | a few useful columns among many |

Elastic net, in the lasso post, mixes the two penalties.

Neither class says which `alpha` to use: the values above are examples. It is chosen by trying several values on rows held back from training, a method called cross-validation, for which scikit-learn has `RidgeCV` and `LassoCV`. The scaler and the model are best joined in one `Pipeline`, so that the scaling cannot be left out. Both are in [From a notebook to a full pipeline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/).

## The steps of a regression task, in order

```figure
steps
A regression task from the raw file to a model in use. The split comes before every step that learns numbers from the data.
```

`Ridge`, `Lasso` and `StandardScaler` are part of scikit-learn, so there is nothing more to install. Looking at the data, its size, column types, gaps and plots, is called exploratory data analysis (EDA).

The order matters most at the split. A scaler learns means, a filler of missing values learns a median, and lasso learns which columns to keep. Each of these is fitted on the training rows and then applied to the test rows unchanged. If the test rows take part, the score on them is better than the model deserves. Preparing the columns is the pre-processing of [Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), with building and selecting features.

The scores are those of [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/): MAE, MSE, RMSE and R-squared. Two more tools compare models with different numbers of features. Adjusted R-squared is R-squared lowered a little for every feature added. Stepwise regression adds or removes one feature at a time, and backward elimination is one form of it.

## How a trained model reaches the people who use it

```figure
serve
Training and serving are two programs. The model file is all that passes between them.
```

Training ends with numbers held in memory: the means and standard deviations in the scaler, and the coefficients and the intercept in the model. To be used outside the training script they are written to a file, which `joblib`, a library installed with scikit-learn, does in one call.

```python
import joblib

joblib.dump(model, "profit_model.joblib")
```

`model` here is the scaler and the regressor saved together as one `Pipeline`, since a regressor saved alone would later be given unscaled values. A serving program loads the file once and calls `predict` for each request.

```python
import joblib
import streamlit as st

model = joblib.load("profit_model.joblib")

rd = st.number_input("R&D spend")
marketing = st.number_input("Marketing spend")
admin = st.number_input("Administration spend")

st.write(model.predict([[rd, marketing, admin]]))
```

**Streamlit** is a Python library that turns a script like this one into a web page. `number_input` draws an input box and returns the number typed into it, `st.write` shows a value on the page, and the command `streamlit run app.py` starts the page. It suits showing a model to people.

When the caller is another program, the same load and predict sit behind an API: an HTTP endpoint that takes the feature values as JSON and returns the prediction. In software terms the model file is a build artifact: training produces it, and a web page or a service is deployed with it.

## What to remember

- Ridge (L2) adds the squares of the coefficients to the cost and shrinks all of them. Lasso (L1) adds their absolute values and can set some to exactly zero, which removes those columns.
- The $\lambda$ of the formulas is `alpha` in scikit-learn. At 0 the fit is plain least squares, and a very large value underfits. The same `alpha` is a different strength in `Ridge` and in `Lasso`.
- Scale the columns first, with `StandardScaler`: `fit_transform` on the training rows, `transform` on everything else. Without scaling the penalty depends on the units of each column.
- A `ConvergenceWarning` from `Lasso` means the loop stopped at `max_iter` before it finished. Scale, use a penalty of a size that matters, and raise `max_iter`.
- The split comes before every step that learns from the data. A fitted model reaches its users as a saved file that a web page or an API loads.

## Test yourself

1. On the scaled six companies, what are the three coefficients of `Ridge(alpha=12)`, and of `Lasso(alpha=2)`?
2. A new company has R&D 26, marketing 33,000 and administration 10. Scale the three values, then predict its profit with the plain fit, with `Ridge(alpha=6)` and with `Lasso(alpha=1)`.
3. Marketing is recorded again in thousands of dollars and the columns are not scaled. Say what happens to its plain coefficient, and whether `Ridge` now shrinks it more or less than before.
4. Which fits, ridge or lasso: a table of 200 columns of which about ten are expected to matter, and a table of five correlated columns that all matter.
5. The plain fit predicts 35, 46, 46, 55, 68 and 50 for the six companies. Find its RMSE.
6. Draw from memory the steps of a regression task as a column of boxes, and mark the first step that must use the training rows only.

> **Answers.**
>
> 1. Ridge multiplies each plain coefficient by $6 / (6 + 12) = 1/3$: 2.67, 2 and 0.33. Lasso takes 2 off each and stops at zero: 6, 4 and 0.
> 2. The scaled values are $(26 - 20) / 6 = 1$, $(33{,}000 - 30{,}000) / 3{,}000 = 1$ and $(10 - 10) / 3 = 0$. Plain: $50 + 8 + 6 = 64$. Ridge: $50 + 4 + 3 = 57$. Lasso: $50 + 7 + 5 = 62$. All in thousands of dollars.
> 3. Its plain coefficient becomes 2, a thousand times 0.002. A larger coefficient costs more in the penalty, so Ridge shrinks it more than before.
> 4. Lasso for the 200 columns, since it can set the rest to zero. Ridge for the five, since it keeps them all.
> 5. The residuals are $-2$, 1, 2, 0, $-1$ and 0. Their squares add to 10, the MSE is $10 / 6 \approx 1.67$ and the RMSE is about 1.29 thousand dollars.
> 6. Load, look, split, prepare, fit, choose alpha, score, save and serve. Preparing the columns is the first step that must use the training rows only.

## Figures

```html figure=data
<svg viewBox="0 0 300 168" role="img" aria-label="A table of six companies. Features: R&amp;D spend in thousands of dollars, 12, 13, 19, 22, 27, 27; marketing spend in dollars, 28,000, 32,000, 29,000, 32,000, 34,000, 25,000; administration spend in thousands of dollars, 9, 14, 8, 5, 12, 12. Target: profit in thousands of dollars, 33, 47, 48, 55, 67, 50.">
  <rect class="fig-box" x="8" y="20" width="204" height="140" rx="3"/>
  <rect class="fig-box fig-focus" x="224" y="20" width="68" height="140" rx="3"/>
  <text class="fig-note" x="110" y="14" text-anchor="middle">features</text>
  <text class="fig-text" x="258" y="14" text-anchor="middle">target</text>
  <text class="fig-text" x="42" y="36" text-anchor="middle">R&amp;D</text>
  <text class="fig-note" x="42" y="50" text-anchor="middle">thousands</text>
  <text class="fig-text" x="110" y="36" text-anchor="middle">marketing</text>
  <text class="fig-note" x="110" y="50" text-anchor="middle">dollars</text>
  <text class="fig-text" x="178" y="36" text-anchor="middle">admin</text>
  <text class="fig-note" x="178" y="50" text-anchor="middle">thousands</text>
  <text class="fig-text" x="258" y="36" text-anchor="middle">profit</text>
  <text class="fig-note" x="258" y="50" text-anchor="middle">thousands</text>
  <path class="fig-line" d="M14 56 H206 M230 56 H286"/>
  <text class="fig-text" x="42" y="72" text-anchor="middle">12</text>
  <text class="fig-text" x="110" y="72" text-anchor="middle">28,000</text>
  <text class="fig-text" x="178" y="72" text-anchor="middle">9</text>
  <text class="fig-text" x="258" y="72" text-anchor="middle">33</text>
  <text class="fig-text" x="42" y="87" text-anchor="middle">13</text>
  <text class="fig-text" x="110" y="87" text-anchor="middle">32,000</text>
  <text class="fig-text" x="178" y="87" text-anchor="middle">14</text>
  <text class="fig-text" x="258" y="87" text-anchor="middle">47</text>
  <text class="fig-text" x="42" y="102" text-anchor="middle">19</text>
  <text class="fig-text" x="110" y="102" text-anchor="middle">29,000</text>
  <text class="fig-text" x="178" y="102" text-anchor="middle">8</text>
  <text class="fig-text" x="258" y="102" text-anchor="middle">48</text>
  <text class="fig-text" x="42" y="117" text-anchor="middle">22</text>
  <text class="fig-text" x="110" y="117" text-anchor="middle">32,000</text>
  <text class="fig-text" x="178" y="117" text-anchor="middle">5</text>
  <text class="fig-text" x="258" y="117" text-anchor="middle">55</text>
  <text class="fig-text" x="42" y="132" text-anchor="middle">27</text>
  <text class="fig-text" x="110" y="132" text-anchor="middle">34,000</text>
  <text class="fig-text" x="178" y="132" text-anchor="middle">12</text>
  <text class="fig-text" x="258" y="132" text-anchor="middle">67</text>
  <text class="fig-text" x="42" y="147" text-anchor="middle">27</text>
  <text class="fig-text" x="110" y="147" text-anchor="middle">25,000</text>
  <text class="fig-text" x="178" y="147" text-anchor="middle">12</text>
  <text class="fig-text" x="258" y="147" text-anchor="middle">50</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 236" role="img" aria-label="A model with coefficients 8, 6 and 1. Ridge: a square on each coefficient, with areas 64, 36 and 1, which add to 101. Lasso: a bar for the size of each coefficient, 8, 6 and 1, which add to 15.">
  <style>.cost-sq { fill: var(--muted); fill-opacity: 0.3; stroke: var(--muted); } .cost-bar { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">Ridge: each coefficient squared</text>
  <rect class="cost-sq" x="12" y="28" width="64" height="64" data-value="8" data-dim="w"/>
  <text class="fig-note" x="44" y="106" text-anchor="middle">64</text>
  <rect class="cost-sq" x="92" y="44" width="48" height="48" data-value="6" data-dim="w"/>
  <text class="fig-note" x="116" y="106" text-anchor="middle">36</text>
  <rect class="cost-sq" x="156" y="84" width="8" height="8" data-value="1" data-dim="w"/>
  <text class="fig-note" x="160" y="106" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 92 H172"/>
  <text class="fig-note" x="184" y="60">64 + 36 + 1</text>
  <text class="fig-text" x="184" y="76">= 101</text>
  <text class="fig-text" x="8" y="134">Lasso: each coefficient, sign dropped</text>
  <rect class="cost-bar" x="12" y="150" width="14" height="64" data-value="8" data-dim="h"/>
  <text class="fig-note" x="19" y="228" text-anchor="middle">8</text>
  <rect class="cost-bar" x="92" y="166" width="14" height="48" data-value="6" data-dim="h"/>
  <text class="fig-note" x="99" y="228" text-anchor="middle">6</text>
  <rect class="cost-bar" x="156" y="206" width="14" height="8" data-value="1" data-dim="h"/>
  <text class="fig-note" x="163" y="228" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 214 H172"/>
  <text class="fig-note" x="184" y="182">8 + 6 + 1</text>
  <text class="fig-text" x="184" y="198">= 15</text>
</svg>
```

```html figure=scale
<svg viewBox="0 0 300 312" role="img" aria-label="The three feature columns before and after scaling. Before: R&amp;D has mean 20 and standard deviation 6, marketing 30,000 and 3,000, administration 10 and 3. Each value has its column mean subtracted and is divided by the column standard deviation: the first R&amp;D value, 12, becomes minus 1.33. After: every column has mean 0 and standard deviation 1.">
  <style>.scale-ring { fill: none; stroke: var(--accent); }</style>
  <defs><marker id="scale-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="14">as recorded</text>
  <text class="fig-text" x="116" y="14" text-anchor="end">R&amp;D</text>
  <text class="fig-text" x="190" y="14" text-anchor="end">marketing</text>
  <text class="fig-text" x="264" y="14" text-anchor="end">admin</text>
  <text class="fig-note" x="116" y="32" text-anchor="end">12</text>
  <text class="fig-note" x="190" y="32" text-anchor="end">28,000</text>
  <text class="fig-note" x="264" y="32" text-anchor="end">9</text>
  <text class="fig-note" x="116" y="47" text-anchor="end">13</text>
  <text class="fig-note" x="190" y="47" text-anchor="end">32,000</text>
  <text class="fig-note" x="264" y="47" text-anchor="end">14</text>
  <text class="fig-note" x="116" y="62" text-anchor="end">19</text>
  <text class="fig-note" x="190" y="62" text-anchor="end">29,000</text>
  <text class="fig-note" x="264" y="62" text-anchor="end">8</text>
  <text class="fig-note" x="116" y="77" text-anchor="end">22</text>
  <text class="fig-note" x="190" y="77" text-anchor="end">32,000</text>
  <text class="fig-note" x="264" y="77" text-anchor="end">5</text>
  <text class="fig-note" x="116" y="92" text-anchor="end">27</text>
  <text class="fig-note" x="190" y="92" text-anchor="end">34,000</text>
  <text class="fig-note" x="264" y="92" text-anchor="end">12</text>
  <text class="fig-note" x="116" y="107" text-anchor="end">27</text>
  <text class="fig-note" x="190" y="107" text-anchor="end">25,000</text>
  <text class="fig-note" x="264" y="107" text-anchor="end">12</text>
  <path class="fig-line" d="M8 113 H272"/>
  <text class="fig-note" x="8" y="128">mean</text>
  <text class="fig-note" x="8" y="143">std</text>
  <text class="fig-text" x="116" y="128" text-anchor="end">20</text>
  <text class="fig-text" x="116" y="143" text-anchor="end">6</text>
  <text class="fig-text" x="190" y="128" text-anchor="end">30,000</text>
  <text class="fig-text" x="190" y="143" text-anchor="end">3,000</text>
  <text class="fig-text" x="264" y="128" text-anchor="end">10</text>
  <text class="fig-text" x="264" y="143" text-anchor="end">3</text>
  <rect class="scale-ring" x="94" y="21" width="26" height="15" rx="2"/>
  <path class="fig-line" d="M107 150 V172" marker-end="url(#scale-arrow)"/>
  <text class="fig-text" x="118" y="165">(12 - 20) / 6 = -1.33</text>
  <text class="fig-note" x="8" y="190">scaled</text>
  <text class="fig-text" x="116" y="190" text-anchor="end">R&amp;D</text>
  <text class="fig-text" x="190" y="190" text-anchor="end">marketing</text>
  <text class="fig-text" x="264" y="190" text-anchor="end">admin</text>
  <text class="fig-note" x="116" y="208" text-anchor="end">-1.33</text>
  <text class="fig-note" x="190" y="208" text-anchor="end">-0.67</text>
  <text class="fig-note" x="264" y="208" text-anchor="end">-0.33</text>
  <text class="fig-note" x="116" y="223" text-anchor="end">-1.17</text>
  <text class="fig-note" x="190" y="223" text-anchor="end">0.67</text>
  <text class="fig-note" x="264" y="223" text-anchor="end">1.33</text>
  <text class="fig-note" x="116" y="238" text-anchor="end">-0.17</text>
  <text class="fig-note" x="190" y="238" text-anchor="end">-0.33</text>
  <text class="fig-note" x="264" y="238" text-anchor="end">-0.67</text>
  <text class="fig-note" x="116" y="253" text-anchor="end">0.33</text>
  <text class="fig-note" x="190" y="253" text-anchor="end">0.67</text>
  <text class="fig-note" x="264" y="253" text-anchor="end">-1.67</text>
  <text class="fig-note" x="116" y="268" text-anchor="end">1.17</text>
  <text class="fig-note" x="190" y="268" text-anchor="end">1.33</text>
  <text class="fig-note" x="264" y="268" text-anchor="end">0.67</text>
  <text class="fig-note" x="116" y="283" text-anchor="end">1.17</text>
  <text class="fig-note" x="190" y="283" text-anchor="end">-1.67</text>
  <text class="fig-note" x="264" y="283" text-anchor="end">0.67</text>
  <rect class="scale-ring" x="78" y="197" width="42" height="15" rx="2"/>
  <text class="fig-note" x="8" y="304">every column: mean 0, std 1</text>
</svg>
```

```html figure=units
<svg viewBox="0 0 300 150" role="img" aria-label="How much of each plain coefficient Ridge with alpha 6 keeps. With the columns as recorded: R&amp;D 97 percent, marketing 100 percent, administration 90 percent. With the columns scaled first: 50 percent of each.">
  <style>.units-off { fill: var(--muted); fill-opacity: 0.4; } .units-on { fill: var(--accent); fill-opacity: 0.5; }</style>
  <text class="fig-note" x="8" y="14">columns as recorded</text>
  <text class="fig-note" x="8" y="31">R&amp;D</text>
  <rect class="units-off" x="76" y="22" width="155.7" height="10" data-value="97.3" data-dim="w"/>
  <text class="fig-note" x="237.7" y="31">97%</text>
  <text class="fig-note" x="8" y="47">marketing</text>
  <rect class="units-off" x="76" y="38" width="160" height="10" data-value="100" data-dim="w"/>
  <text class="fig-note" x="242" y="47">100%</text>
  <text class="fig-note" x="8" y="63">admin</text>
  <rect class="units-off" x="76" y="54" width="144" height="10" data-value="90" data-dim="w"/>
  <text class="fig-note" x="226" y="63">90%</text>
  <text class="fig-text" x="8" y="90">columns scaled first</text>
  <text class="fig-note" x="8" y="107">R&amp;D</text>
  <rect class="units-on" x="76" y="98" width="80" height="10" data-value="50" data-dim="w"/>
  <text class="fig-text" x="162" y="107">50%</text>
  <text class="fig-note" x="8" y="123">marketing</text>
  <rect class="units-on" x="76" y="114" width="80" height="10" data-value="50" data-dim="w"/>
  <text class="fig-text" x="162" y="123">50%</text>
  <text class="fig-note" x="8" y="139">admin</text>
  <rect class="units-on" x="76" y="130" width="80" height="10" data-value="50" data-dim="w"/>
  <text class="fig-text" x="162" y="139">50%</text>
</svg>
```

```html figure=ridge
<svg viewBox="0 0 300 250" role="img" aria-label="Ridge coefficients of R&amp;D, marketing and administration at four values of alpha. Alpha 0: 8, 6 and 1. Alpha 0.1: 7.87, 5.90 and 0.98. Alpha 6: 4, 3 and 0.5. Alpha 600: 0.08, 0.06 and 0.01.">
  <style>.ridge-off { fill: var(--muted); fill-opacity: 0.4; } .ridge-on { fill: var(--accent); fill-opacity: 0.5; }</style>
  <text class="fig-note" x="8" y="14">alpha 0: the plain fit</text>
  <text class="fig-note" x="8" y="30">R&amp;D</text>
  <rect class="ridge-off" x="76" y="21" width="160" height="10" data-value="8" data-dim="w"/>
  <text class="fig-text" x="242" y="30">8</text>
  <text class="fig-note" x="8" y="44">marketing</text>
  <rect class="ridge-off" x="76" y="35" width="120" height="10" data-value="6" data-dim="w"/>
  <text class="fig-text" x="202" y="44">6</text>
  <text class="fig-note" x="8" y="58">admin</text>
  <rect class="ridge-off" x="76" y="49" width="20" height="10" data-value="1" data-dim="w"/>
  <text class="fig-text" x="102" y="58">1</text>
  <text class="fig-note" x="8" y="76">alpha 0.1: almost no change</text>
  <rect class="ridge-off" x="76" y="83" width="157.4" height="10" data-value="7.87" data-dim="w"/>
  <text class="fig-text" x="239.4" y="92">7.87</text>
  <rect class="ridge-off" x="76" y="97" width="118" height="10" data-value="5.9" data-dim="w"/>
  <text class="fig-text" x="200" y="106">5.90</text>
  <rect class="ridge-off" x="76" y="111" width="19.6" height="10" data-value="0.98" data-dim="w"/>
  <text class="fig-text" x="101.6" y="120">0.98</text>
  <text class="fig-text" x="8" y="138">alpha 6: every one halved</text>
  <rect class="ridge-on" x="76" y="145" width="80" height="10" data-value="4" data-dim="w"/>
  <text class="fig-text" x="162" y="154">4</text>
  <rect class="ridge-on" x="76" y="159" width="60" height="10" data-value="3" data-dim="w"/>
  <text class="fig-text" x="142" y="168">3</text>
  <rect class="ridge-on" x="76" y="173" width="10" height="10" data-value="0.5" data-dim="w"/>
  <text class="fig-text" x="92" y="182">0.5</text>
  <text class="fig-note" x="8" y="200">alpha 600: all close to zero</text>
  <rect class="ridge-off" x="76" y="207" width="1.6" height="10" data-value="0.08" data-dim="w"/>
  <text class="fig-text" x="83.6" y="216">0.08</text>
  <rect class="ridge-off" x="76" y="221" width="1.2" height="10" data-value="0.06" data-dim="w"/>
  <text class="fig-text" x="83.2" y="230">0.06</text>
  <rect class="ridge-off" x="76" y="235" width="0.2" height="10" data-value="0.01" data-dim="w"/>
  <text class="fig-text" x="82.2" y="244">0.01</text>
</svg>
```

```html figure=lasso
<svg viewBox="0 0 300 250" role="img" aria-label="Lasso coefficients of R&amp;D, marketing and administration at four values of alpha. Alpha 0: 8, 6 and 1. Alpha 1: 7, 5 and exactly 0. Alpha 6: 2, 0 and 0. Alpha 8: 0, 0 and 0.">
  <style>.lasso-off { fill: var(--muted); fill-opacity: 0.4; } .lasso-on { fill: var(--accent); fill-opacity: 0.5; }</style>
  <text class="fig-note" x="8" y="14">alpha 0: the plain fit</text>
  <text class="fig-note" x="8" y="30">R&amp;D</text>
  <rect class="lasso-off" x="76" y="21" width="160" height="10" data-value="8" data-dim="w"/>
  <text class="fig-text" x="242" y="30">8</text>
  <text class="fig-note" x="8" y="44">marketing</text>
  <rect class="lasso-off" x="76" y="35" width="120" height="10" data-value="6" data-dim="w"/>
  <text class="fig-text" x="202" y="44">6</text>
  <text class="fig-note" x="8" y="58">admin</text>
  <rect class="lasso-off" x="76" y="49" width="20" height="10" data-value="1" data-dim="w"/>
  <text class="fig-text" x="102" y="58">1</text>
  <text class="fig-text" x="8" y="76">alpha 1: admin is dropped</text>
  <rect class="lasso-on" x="76" y="83" width="140" height="10" data-value="7" data-dim="w"/>
  <text class="fig-text" x="222" y="92">7</text>
  <rect class="lasso-on" x="76" y="97" width="100" height="10" data-value="5" data-dim="w"/>
  <text class="fig-text" x="182" y="106">5</text>
  <text class="fig-text" x="82" y="120">0</text>
  <text class="fig-note" x="8" y="138">alpha 6: only R&amp;D is left</text>
  <rect class="lasso-off" x="76" y="145" width="40" height="10" data-value="2" data-dim="w"/>
  <text class="fig-text" x="122" y="154">2</text>
  <text class="fig-text" x="82" y="168">0</text>
  <text class="fig-text" x="82" y="182">0</text>
  <text class="fig-note" x="8" y="200">alpha 8: nothing is left</text>
  <text class="fig-text" x="82" y="216">0</text>
  <text class="fig-text" x="82" y="230">0</text>
  <text class="fig-text" x="82" y="244">0</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 322" role="img" aria-label="A flow of eight steps from top to bottom: load the file; look at the data, its size, types and gaps; split the rows into training and test; prepare the columns by filling, encoding and scaling, fitted on the training rows; fit the model, plain, Ridge or Lasso; choose alpha by cross-validation; score on the test rows with MAE, RMSE and R-squared; save and serve, as a file and then an app.">
  <style>.fig-box.steps-key { fill: var(--accent); fill-opacity: 0.12; }</style>
  <defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="140" height="26" rx="3" id="steps-b0"/>
  <text class="fig-text" x="78" y="25" text-anchor="middle">Load the file</text>
  <path class="fig-line" d="M78 34 V48" marker-end="url(#steps-arrow)" data-to="steps-b1"/>
  <rect class="fig-box" x="8" y="48" width="140" height="26" rx="3" id="steps-b1"/>
  <text class="fig-text" x="78" y="65" text-anchor="middle">Look at the data</text>
  <text class="fig-note" x="158" y="65">size, types, gaps</text>
  <path class="fig-line" d="M78 74 V88" marker-end="url(#steps-arrow)" data-to="steps-b2"/>
  <rect class="fig-box fig-focus steps-key" x="8" y="88" width="140" height="26" rx="3" id="steps-b2"/>
  <text class="fig-text" x="78" y="105" text-anchor="middle">Split the rows</text>
  <text class="fig-note" x="158" y="105">training and test</text>
  <path class="fig-line" d="M78 114 V128" marker-end="url(#steps-arrow)" data-to="steps-b3"/>
  <rect class="fig-box" x="8" y="128" width="140" height="26" rx="3" id="steps-b3"/>
  <text class="fig-text" x="78" y="145" text-anchor="middle">Prepare the columns</text>
  <text class="fig-note" x="158" y="138">fill, encode, scale:</text>
  <text class="fig-note" x="158" y="152">fit on training rows</text>
  <path class="fig-line" d="M78 154 V168" marker-end="url(#steps-arrow)" data-to="steps-b4"/>
  <rect class="fig-box" x="8" y="168" width="140" height="26" rx="3" id="steps-b4"/>
  <text class="fig-text" x="78" y="185" text-anchor="middle">Fit the model</text>
  <path class="fig-line" d="M78 194 V208" marker-end="url(#steps-arrow)" data-to="steps-b5"/>
  <rect class="fig-box" x="8" y="208" width="140" height="26" rx="3" id="steps-b5"/>
  <text class="fig-text" x="78" y="225" text-anchor="middle">Choose alpha</text>
  <text class="fig-note" x="158" y="225">by cross-validation</text>
  <path class="fig-line" d="M78 234 V248" marker-end="url(#steps-arrow)" data-to="steps-b6"/>
  <rect class="fig-box" x="8" y="248" width="140" height="26" rx="3" id="steps-b6"/>
  <text class="fig-text" x="78" y="265" text-anchor="middle">Score on test rows</text>
  <text class="fig-note" x="158" y="265">MAE, RMSE, R-squared</text>
  <path class="fig-line" d="M78 274 V288" marker-end="url(#steps-arrow)" data-to="steps-b7"/>
  <rect class="fig-box" x="8" y="288" width="140" height="26" rx="3" id="steps-b7"/>
  <text class="fig-text" x="78" y="305" text-anchor="middle">Save and serve</text>
</svg>
```

```html figure=serve
<svg viewBox="0 0 300 196" role="img" aria-label="A flow: the training script saves the fitted model to a model file; a serving program loads the file; the serving program answers through a web page for people, or through an API for other programs.">
  <style>.fig-box.serve-key { fill: var(--accent); fill-opacity: 0.12; }</style>
  <defs><marker id="serve-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="80" y="8" width="140" height="26" rx="3" id="serve-b0"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle">Training script</text>
  <rect class="fig-box fig-focus serve-key" x="80" y="54" width="140" height="26" rx="3" id="serve-b1"/>
  <text class="fig-text" x="150" y="71" text-anchor="middle">Model file</text>
  <rect class="fig-box" x="80" y="100" width="140" height="26" rx="3" id="serve-b2"/>
  <text class="fig-text" x="150" y="117" text-anchor="middle">Serving program</text>
  <rect class="fig-box" x="8" y="146" width="132" height="26" rx="3" id="serve-b3"/>
  <text class="fig-text" x="74" y="163" text-anchor="middle">Web page</text>
  <rect class="fig-box" x="160" y="146" width="132" height="26" rx="3" id="serve-b4"/>
  <text class="fig-text" x="226" y="163" text-anchor="middle">API</text>
  <path class="fig-line" d="M150 34 V54" marker-end="url(#serve-arrow)" data-to="serve-b1"/>
  <path class="fig-line" d="M150 80 V100" marker-end="url(#serve-arrow)" data-to="serve-b2"/>
  <path class="fig-line" d="M110 126 V146" marker-end="url(#serve-arrow)" data-to="serve-b3"/>
  <path class="fig-line" d="M190 126 V146" marker-end="url(#serve-arrow)" data-to="serve-b4"/>
  <text class="fig-note" x="160" y="48">save</text>
  <text class="fig-note" x="160" y="94">load</text>
  <text class="fig-note" x="74" y="188" text-anchor="middle">for people</text>
  <text class="fig-note" x="226" y="188" text-anchor="middle">for other programs</text>
</svg>
```
