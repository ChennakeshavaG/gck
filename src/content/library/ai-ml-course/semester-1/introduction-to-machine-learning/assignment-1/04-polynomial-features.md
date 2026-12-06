---
title: "[Draft] Q5 and Q6: polynomial features, tried and rejected"
date: 2026-12-07
description: "Squares and products of every column turn 39 features into 819. On the test file the model gets much worse and predicts negative energy, Ridge repairs only part of the damage, and the features are rejected."
---

The model from [Q2 and Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/) is a weighted sum of 39 columns: each column is multiplied by one number, and the results are added. A model of that form cannot say that a warm room matters more in the evening than at night, or that energy climbs faster as a reading gets higher. Q5 gives the model the columns that could say such things, all of them at once.

```figure
count
Each small square is one column. The coloured top row is what the Q3 model had; Q5 adds the 780 below it.
```

**Q5** asks for degree-2 polynomial and interaction features on all features, fitted with Linear Regression and with Ridge, and for MAE, RMSE, R² and the number of negative predictions on the test file, in one table beside the Q3 model. **Q6** asks whether the extra complexity helped on the test file, why many polynomial terms can hurt on rows the model has not seen, whether Ridge solved the problem here, and whether to keep the features.

Q6 is answered with three measurements from this data: how many columns there are for the rows, how far the error on the training rows is from the error on other rows, and how many test rows lie outside what the model was trained on.

## How many columns degree 2 makes

```figure
terms
Three columns a, b and c. Degree 2 keeps them and adds every square and every product of two different columns.
```

A **degree-2 polynomial feature** is a new column made by multiplying two columns of the table. A column times itself is a square. A column times a different column is a product, also called an **interaction**, because it lets the effect of one column depend on the value of the other. Adding powers of a column as new columns, and then fitting ordinary linear regression, is [polynomial regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/). With more than one column, the products come as well.

For $n$ columns the count is:

$$
n + n + \frac{n(n-1)}{2} = \frac{n(n+3)}{2}
$$

The first $n$ is the original columns and the second $n$ is their squares. The fraction counts the pairs: each of the $n$ columns can be paired with $n - 1$ others, and that counts every pair twice. For 3 columns the total is $3 \times 6 / 2 = 9$, as in the figure. For 39 columns it is $39 \times 42 / 2 = 819$: the 39 originals, 39 squares and 741 products.

The count starts from 39 and not from the 35 feature columns of the table, because the polynomial step is placed after the preprocessing, where the two category columns have already become six columns of 0s and 1s ([one hot encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)).

Some of the 819 say nothing new. A column of 0s and 1s squared is the same column again. The product of two levels of one category, such as low occupancy times high occupancy, is zero in every row, and 6 columns never change for that reason. The notebook counts 726 **linearly independent** columns, meaning columns that cannot be written as a weighted sum of the others.

Those two cases account for 12 of the 93 columns (819 minus 726) that add nothing. Most of the rest, 72, come from the three levels of a category adding up to 1 in every row. For any column $x$, $x$ times off-peak plus $x$ times standard plus $x$ times peak is $x$ itself, so one of the three products can be built from the other two and $x$. The last 9 come from the time columns of Q2, where identities such as $\sin^2 + \cos^2 = 1$ tie some squares and products to other columns.

The training file has 15,782 rows, which is about 19 rows per column. The rows are also far from independent: a reading taken 10 minutes later is nearly a copy of the one before, so the file holds far fewer distinct situations than rows.

## The pipeline, with one step added

The Q3 pipeline gets one new step, between the preprocessing and the model:

```python
def make_poly_pipe(X, model):
    prep = build_preprocessor(X)
    poly = PolynomialFeatures(
        degree=2,
        include_bias=False)
    return Pipeline([
        ("prep", prep),
        ("poly", poly),
        ("model", model),
    ])
```

`Pipeline` is the scikit-learn chain of steps from Q3: each step is fitted on the rows given to `fit()` and hands its output to the next. `build_preprocessor` is the Q3 preprocessing. `PolynomialFeatures` is the scikit-learn class that takes a table and returns it with the squares and products added ([Polynomial regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python/)). `include_bias=False` leaves out a column of ones, because the model fits its own intercept.

The new step comes after the preprocessing for two reasons. A product with a missing value would be missing, so the gaps are filled first. The products are then made from standardised columns (mean 0, standard deviation 1), so no product is huge only because one sensor is measured in large numbers. Being inside the pipeline, the step is also refitted in every cross-validation fold, like the rest.

Linear Regression has no setting to choose. Ridge has alpha, the strength of its penalty ([Ridge in scikit-learn](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/)), and it is chosen again:

```python
POLY_ALPHAS = np.logspace(-4, 7, 45)
grid = {"model__alpha": POLY_ALPHAS}
pipe = make_poly_pipe(
    X_train, Ridge())
poly_search = GridSearchCV(
    pipe, grid, cv=tscv,
    scoring=SCORING,
    return_train_score=True)
poly_search.fit(X_train, y_train)
```

`np.logspace(-4, 7, 45)` makes 45 values from 0.0001 to 10,000,000, four for each factor of 10. `GridSearchCV` fits the pipeline at every alpha on every fold and keeps the alpha with the lowest mean error. `tscv` is the five time-ordered folds of Q3 and `SCORING` is RMSE, both unchanged, so the new models are judged exactly as the Q3 models were.

The grid is wider than in Q3, where it stopped at 10,000. With 21 times as many columns the penalty may need to be much stronger, and a best value at the edge of a grid would mean the grid was too narrow. The search chose alpha 17,783, ten times the 1,778 chosen for Ridge in Q3 and well inside the new grid. `return_train_score=True` also keeps the error on the training part of each fold, which Q6 uses.

The polynomial step does not standardise its output again. Each scaled column has a standard deviation of 1, but the new columns range from 0.01 (a product of two 0/1 columns) to 3.89 (`current_energy` squared). Ridge penalises the size of each weight, and a column with a small spread needs a larger weight to move a prediction by the same amount. So one alpha for all 819 columns penalises the narrow ones, such as the 0/1 columns and their products, more than the wide ones. A second scaling step after the polynomial step would give every column the same spread; this pipeline has none.

## The result on the test file

```figure
metrics
Linear Regression with the polynomial columns has the largest error and 644 negative predictions. Ridge with them is still above the Q3 model.
```

The Q3 models use 39 columns (Lasso is the one Q3 selected) and the "+ poly" models 819. MAE and RMSE are in Wh, on the 3,947 test rows.

| Model | MAE | RMSE | R² |
| --- | --- | --- | --- |
| Linear (Q3) | 41.35 | 79.74 | 0.233 |
| Ridge (Q3) | 41.52 | 79.37 | 0.240 |
| Lasso (Q3) | 43.44 | 79.95 | 0.229 |
| Linear + poly | 93.32 | 132.24 | -1.110 |
| Ridge + poly | 58.14 | 89.38 | 0.036 |

Linear Regression with the polynomial columns loses to both references of Q2. Its MAE of 93.32 Wh is more than twice the 41.73 Wh of persistence (predicting that energy in 30 minutes equals energy now). Its RMSE of 132.24 Wh is far above the 91.05 Wh of always predicting the training mean. R² compares a model's squared error with that of a flat line at the mean of the test target ([Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/)), so an R² of -1.110 means 2.11 times the squared error of that flat line.

It also predicts negative energy in 644 of the 3,947 test rows (16 %), down to -432.0 Wh. Energy use cannot be negative, and the lowest target in the training file is 10 Wh. The three Q3 models never predict below 20.3 Wh.

Ridge with the polynomial columns is much better than Linear with them, and still worse than all three Q3 models on every metric. Its MAE of 58.14 Wh is worse than the training mean's 52.68 Wh, and it makes 17 negative predictions, the lowest -39.8 Wh.

The added complexity did not improve performance on the test file. Three causes explain it, and each one shows in this data.

## Too many terms, and many of them alike

Columns that move together, so that one is close to a weighted sum of others, are called multicollinear ([Multiple regression in Python](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/)). Polynomial features make many more of them. The clearest case in this data is the tariff. Its three 0/1 columns (off-peak, standard and peak) add up to 1 in every row, and each hour of the day has one band ([the clock figure in Q4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/03-one-change-at-a-time/#fig-clock)). So a product such as `hour_sin` times peak, where `hour_sin` is one of the two columns that place the hour on a circle, is close to a weighted sum of other columns.

Least squares cannot tell which of these columns deserves the weight. It can give one a large positive weight and another a large negative one, so that on the training rows the two almost cancel and the small remainder is tuned to the noise in those rows (the random part of each reading). The six largest weights of Linear Regression on the 819 columns are all on the tariff and its products with the hour:

| Column | Weight |
| --- | --- |
| `hour_sin` × peak | -1,440 |
| `hour_cos` × peak | +782 |
| peak, and peak squared | -664 each |
| `hour_sin` × standard | +598 |
| `hour_sin` × off-peak | +562 |

Peak squared is the same column as peak, so least squares split one weight between them. The three products with `hour_sin` add up to `hour_sin` itself in every row, and their weights of -1,440, +598 and +562 sit beside -280 on `hour_sin` alone. On the 39 columns the largest weight is 32. The eight indoor temperature sensors also move together (correlations from 0.37 to 0.89 between pairs, median 0.73, in the cleaned training file), but no product of two temperature columns gets a weight above 65. On new rows the cancelling is no longer exact, and the prediction swings far from the truth.

Whether 819 weights end up fitting noise depends on how many rows they are fitted to. The folds of the cross-validation show it, because each fold trains on more rows than the one before.

```figure
folds
Each fold trains on more rows. The error of Linear Regression on the 819 columns falls from 1,294.4 Wh, and stays above the plain model in every fold.
```

The first fold has 2,632 training rows, about 3 per column, and the error there is more than ten times that of the plain model. The last fold has 13,152 rows, about 16 per column, and the error is still 131.6 Wh against 86.2.

## Low error on its own rows, high error on others

```figure
gap
For the plain model, and for Ridge with the polynomial columns, the two errors almost coincide. For Linear Regression with the polynomial columns they are 357 Wh apart.
```

A model that has fitted noise does well on the rows it was fitted on and badly on any others. That is **high variance** ([Bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)), and it is found by setting the two errors side by side. The figure does that with the RMSE on the whole training file and the mean RMSE over the five validation folds (CV).

Linear Regression with the polynomial columns has a training RMSE of 79.75 Wh, which is better than the plain model's 90.16 Wh. Judged on its own rows, it looks like an improvement. Its validation RMSE is 436.91 Wh. The plain model's two numbers are 90.16 and 93.57 Wh.

The validation figure (436.91) is higher than the test figure (132.24) because the folds train on fewer rows, as few as 2,632, while the final model is trained on all 15,782.

## A warmer month

```figure
square
The curve is the square of the scaled outdoor temperature. One test row at 26.1 °C gives a square of 24.6, and the largest square in training was 11.5.
```

The training file ends before May and the test file is May. The mean outdoor temperature (`T_out`) is 5.9 °C in training and 13.6 °C in the test file. Predicting for inputs outside the range a model was fitted on is called **extrapolation**. In 2,548 of the 3,947 test rows (65 %), at least one of the 39 columns is outside its training range. The columns this happens to most are all temperatures: `T4` in 1,998 rows, `T1` in 1,702 and `T7` in 1,634.

A straight-line term grows in step with the reading. A square or a product grows faster. The warmest training row (19.7 °C) has a scaled outdoor temperature of 3.39, and the warmest test row (26.1 °C) has 4.96, which is 1.5 times as far from the mean. Their squares are 11.5 and 24.6, more than twice as far. Counting the polynomial columns too, 3,420 test rows (87 %) have at least one of the 819 columns outside its training range.

Splitting the test rows by whether all 39 columns lie inside their training range shows where the extra error is. All 39 are inside in 1,399 rows, and at least one is outside in the other 2,548. Inside here means inside on the 39 columns only: 872 of the 1,399 rows still have a polynomial column outside its range. The table gives the RMSE in Wh in each group:

| Model | Inside | Outside |
| --- | --- | --- |
| Linear | 69.21 | 84.97 |
| Linear + poly | 102.13 | 146.16 |
| Ridge | 68.70 | 84.66 |
| Ridge + poly | 72.88 | 97.25 |

Rows outside the range are harder for every model. The polynomial columns add about 33 Wh to Linear Regression's RMSE inside the range and about 61 Wh outside it. For Ridge they add about 4 Wh inside and 13 Wh outside.

The negative predictions show both causes. A least-squares fit has no floor: nothing in the formula knows that energy stops at zero, even though every training target is at least 10 Wh. Linear Regression with the polynomial columns predicts below zero for 120 of its own 15,782 training rows, the lowest at -57.2 Wh. Plain Linear Regression does so for 2, the lowest at -2.2 Wh. On the test file, Ridge with the polynomial columns makes all 17 of its negative predictions in rows outside the range of the 39 columns, so they appear only where it extrapolates. Linear Regression with them makes 456 in rows outside that range (18 % of those rows) and 188 in rows inside it (13 %). In 107 of those 188 rows, all 819 columns are inside their training range. Its unstable weights give impossible values even there, and the warmer month adds more.

## What Ridge fixed and what it did not

```figure
alpha
Ridge on the 819 columns. With almost no penalty the validation error is 437.59 Wh and the training error 70.23. At the chosen alpha both are near 93.
```

Ridge adds the squared weights, times alpha, to the cost, so a large weight is kept only where it lowers the squared error by more than it adds to the penalty ([Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)). That acts directly on the second cause. As alpha grows, the gap between the two curves closes: 70.23 against 437.59 Wh at alpha 0.0001, and 93.13 against 93.43 Wh at 17,783. The largest weight falls from 1,440 to 6.35, the test RMSE from 132.24 to 89.38 Wh, and the negative predictions from 644 to 17. Past the chosen alpha both errors rise, because the weights are now too small to follow the pattern.

Ridge did not make the polynomial columns useful, for three reasons.

- The lowest point of the validation curve, 93.43 Wh, is still above what the Q3 models reached on the same folds without the extra columns: 90.20 Wh for Ridge and 89.62 Wh for Lasso. The training file alone already said the columns do not help, before the test file was used.
- Ridge shrinks every weight by the same rule. It cannot keep a few useful terms and drop the rest, which is what [Lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) does. Keeping 819 weights small took ten times the alpha of Q3, and that shrinks the useful weights too: the largest is 6.35, against 30.59 for Ridge in Q3.
- A small weight on a squared column still multiplies a square that has more than doubled. Ridge's extra error is three times larger outside the training range than inside it (13 against 4 Wh), and all 17 of its negative predictions are outside.

Ridge solved the variance, and the model it leaves is still worse than Q3.

## The decision

The polynomial features are rejected, and the Lasso model from Q3 stays. Cross-validation on the training file and the test file agree that the features make the model worse. They produce negative energy predictions, which no Q3 model does. And they turn 39 columns into 819, which makes the model much harder to explain.

The result has limits. All 780 extra columns together, with Linear Regression or Ridge, are worse than none. That leaves open whether one particular interaction matters in this house. Q5 names Linear Regression and Ridge, so Lasso, which could set most of the 819 weights to exactly zero, was not tried on them. If one effect is suspected, such as the hour of day acting differently at weekends, the better test is to add that one column and keep it only if the cross-validation error falls.

## Test yourself

1. A table has 10 numeric columns. How many columns does `PolynomialFeatures(degree=2, include_bias=False)` return, and how many of them are products of two different columns?
2. Linear Regression with the polynomial columns has a lower training RMSE than the plain model (79.75 against 90.16 Wh). Why is that not evidence that the columns help, and which number settles it?
3. Draw the two curves of Ridge on the 819 columns against alpha, from memory. Mark the chosen alpha, and say what is wrong with the model on each side of it.
4. Ridge with the polynomial columns makes 17 negative predictions, all in rows where at least one of the 39 columns is outside its training range. Linear Regression with them makes 188 in rows where all 39 are inside it. Which cause does each number point to: weights fitted to noise, or extrapolation?
5. Why was the alpha grid of Q3 (0.0001 to 10,000) not reused for Ridge on the 819 columns?

> **Answers.**
>
> 1. $10 \times 13 / 2 = 65$ columns: 10 originals, 10 squares and $10 \times 9 / 2 = 45$ products.
> 2. A model with 819 weights can match the noise in its training rows, so its training error falls whether or not it has learned anything that holds on other rows. The validation RMSE settles it: 436.91 Wh against 93.57 Wh for the plain model.
> 3. The training curve starts near 70 Wh and rises slowly to about 111. The validation curve starts near 438 Wh, falls to 93.43 at alpha 17,783, where it meets the training curve, and then rises to about 102. To the left the weights are free to fit noise (high variance). To the right they are shrunk so far that the model misses the pattern (high bias).
> 4. The 17 point to extrapolation: with the variance under control, negative values appear only where a column is outside the training range. The 188 point mainly to weights fitted to noise. In 107 of those rows all 819 columns are inside their training range, and the model still predicts impossible energy. It does the same on 120 of its own training rows.
> 5. With 21 times as many columns the best penalty can be much stronger. The chosen alpha, 17,783, is above the old upper limit of 10,000, so the old grid would have returned its edge value and hidden the true lowest point.

## Figures

```html figure=count
<svg viewBox="0 0 300 162" role="img" aria-label="A grid of 819 small cells, 39 across and 21 down. The first row, filled, is the 39 columns of the Q3 model. The second row is their 39 squares. The other 19 rows are the 741 products of two different columns. 819 columns is 21 times 39.">
  <style>.count-old { fill: var(--accent); } .count-new { fill: var(--muted); fill-opacity: 0.45; }</style>
  <g data-count="21">
    <path class="count-old" d="M8 12h3.8v3.8h-3.8zM12.8 12h3.8v3.8h-3.8zM17.6 12h3.8v3.8h-3.8zM22.4 12h3.8v3.8h-3.8zM27.2 12h3.8v3.8h-3.8zM32 12h3.8v3.8h-3.8zM36.8 12h3.8v3.8h-3.8zM41.6 12h3.8v3.8h-3.8zM46.4 12h3.8v3.8h-3.8zM51.2 12h3.8v3.8h-3.8zM56 12h3.8v3.8h-3.8zM60.8 12h3.8v3.8h-3.8zM65.6 12h3.8v3.8h-3.8zM70.4 12h3.8v3.8h-3.8zM75.2 12h3.8v3.8h-3.8zM80 12h3.8v3.8h-3.8zM84.8 12h3.8v3.8h-3.8zM89.6 12h3.8v3.8h-3.8zM94.4 12h3.8v3.8h-3.8zM99.2 12h3.8v3.8h-3.8zM104 12h3.8v3.8h-3.8zM108.8 12h3.8v3.8h-3.8zM113.6 12h3.8v3.8h-3.8zM118.4 12h3.8v3.8h-3.8zM123.2 12h3.8v3.8h-3.8zM128 12h3.8v3.8h-3.8zM132.8 12h3.8v3.8h-3.8zM137.6 12h3.8v3.8h-3.8zM142.4 12h3.8v3.8h-3.8zM147.2 12h3.8v3.8h-3.8zM152 12h3.8v3.8h-3.8zM156.8 12h3.8v3.8h-3.8zM161.6 12h3.8v3.8h-3.8zM166.4 12h3.8v3.8h-3.8zM171.2 12h3.8v3.8h-3.8zM176 12h3.8v3.8h-3.8zM180.8 12h3.8v3.8h-3.8zM185.6 12h3.8v3.8h-3.8zM190.4 12h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 26.8h3.8v3.8h-3.8zM12.8 26.8h3.8v3.8h-3.8zM17.6 26.8h3.8v3.8h-3.8zM22.4 26.8h3.8v3.8h-3.8zM27.2 26.8h3.8v3.8h-3.8zM32 26.8h3.8v3.8h-3.8zM36.8 26.8h3.8v3.8h-3.8zM41.6 26.8h3.8v3.8h-3.8zM46.4 26.8h3.8v3.8h-3.8zM51.2 26.8h3.8v3.8h-3.8zM56 26.8h3.8v3.8h-3.8zM60.8 26.8h3.8v3.8h-3.8zM65.6 26.8h3.8v3.8h-3.8zM70.4 26.8h3.8v3.8h-3.8zM75.2 26.8h3.8v3.8h-3.8zM80 26.8h3.8v3.8h-3.8zM84.8 26.8h3.8v3.8h-3.8zM89.6 26.8h3.8v3.8h-3.8zM94.4 26.8h3.8v3.8h-3.8zM99.2 26.8h3.8v3.8h-3.8zM104 26.8h3.8v3.8h-3.8zM108.8 26.8h3.8v3.8h-3.8zM113.6 26.8h3.8v3.8h-3.8zM118.4 26.8h3.8v3.8h-3.8zM123.2 26.8h3.8v3.8h-3.8zM128 26.8h3.8v3.8h-3.8zM132.8 26.8h3.8v3.8h-3.8zM137.6 26.8h3.8v3.8h-3.8zM142.4 26.8h3.8v3.8h-3.8zM147.2 26.8h3.8v3.8h-3.8zM152 26.8h3.8v3.8h-3.8zM156.8 26.8h3.8v3.8h-3.8zM161.6 26.8h3.8v3.8h-3.8zM166.4 26.8h3.8v3.8h-3.8zM171.2 26.8h3.8v3.8h-3.8zM176 26.8h3.8v3.8h-3.8zM180.8 26.8h3.8v3.8h-3.8zM185.6 26.8h3.8v3.8h-3.8zM190.4 26.8h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 41.6h3.8v3.8h-3.8zM12.8 41.6h3.8v3.8h-3.8zM17.6 41.6h3.8v3.8h-3.8zM22.4 41.6h3.8v3.8h-3.8zM27.2 41.6h3.8v3.8h-3.8zM32 41.6h3.8v3.8h-3.8zM36.8 41.6h3.8v3.8h-3.8zM41.6 41.6h3.8v3.8h-3.8zM46.4 41.6h3.8v3.8h-3.8zM51.2 41.6h3.8v3.8h-3.8zM56 41.6h3.8v3.8h-3.8zM60.8 41.6h3.8v3.8h-3.8zM65.6 41.6h3.8v3.8h-3.8zM70.4 41.6h3.8v3.8h-3.8zM75.2 41.6h3.8v3.8h-3.8zM80 41.6h3.8v3.8h-3.8zM84.8 41.6h3.8v3.8h-3.8zM89.6 41.6h3.8v3.8h-3.8zM94.4 41.6h3.8v3.8h-3.8zM99.2 41.6h3.8v3.8h-3.8zM104 41.6h3.8v3.8h-3.8zM108.8 41.6h3.8v3.8h-3.8zM113.6 41.6h3.8v3.8h-3.8zM118.4 41.6h3.8v3.8h-3.8zM123.2 41.6h3.8v3.8h-3.8zM128 41.6h3.8v3.8h-3.8zM132.8 41.6h3.8v3.8h-3.8zM137.6 41.6h3.8v3.8h-3.8zM142.4 41.6h3.8v3.8h-3.8zM147.2 41.6h3.8v3.8h-3.8zM152 41.6h3.8v3.8h-3.8zM156.8 41.6h3.8v3.8h-3.8zM161.6 41.6h3.8v3.8h-3.8zM166.4 41.6h3.8v3.8h-3.8zM171.2 41.6h3.8v3.8h-3.8zM176 41.6h3.8v3.8h-3.8zM180.8 41.6h3.8v3.8h-3.8zM185.6 41.6h3.8v3.8h-3.8zM190.4 41.6h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 46.4h3.8v3.8h-3.8zM12.8 46.4h3.8v3.8h-3.8zM17.6 46.4h3.8v3.8h-3.8zM22.4 46.4h3.8v3.8h-3.8zM27.2 46.4h3.8v3.8h-3.8zM32 46.4h3.8v3.8h-3.8zM36.8 46.4h3.8v3.8h-3.8zM41.6 46.4h3.8v3.8h-3.8zM46.4 46.4h3.8v3.8h-3.8zM51.2 46.4h3.8v3.8h-3.8zM56 46.4h3.8v3.8h-3.8zM60.8 46.4h3.8v3.8h-3.8zM65.6 46.4h3.8v3.8h-3.8zM70.4 46.4h3.8v3.8h-3.8zM75.2 46.4h3.8v3.8h-3.8zM80 46.4h3.8v3.8h-3.8zM84.8 46.4h3.8v3.8h-3.8zM89.6 46.4h3.8v3.8h-3.8zM94.4 46.4h3.8v3.8h-3.8zM99.2 46.4h3.8v3.8h-3.8zM104 46.4h3.8v3.8h-3.8zM108.8 46.4h3.8v3.8h-3.8zM113.6 46.4h3.8v3.8h-3.8zM118.4 46.4h3.8v3.8h-3.8zM123.2 46.4h3.8v3.8h-3.8zM128 46.4h3.8v3.8h-3.8zM132.8 46.4h3.8v3.8h-3.8zM137.6 46.4h3.8v3.8h-3.8zM142.4 46.4h3.8v3.8h-3.8zM147.2 46.4h3.8v3.8h-3.8zM152 46.4h3.8v3.8h-3.8zM156.8 46.4h3.8v3.8h-3.8zM161.6 46.4h3.8v3.8h-3.8zM166.4 46.4h3.8v3.8h-3.8zM171.2 46.4h3.8v3.8h-3.8zM176 46.4h3.8v3.8h-3.8zM180.8 46.4h3.8v3.8h-3.8zM185.6 46.4h3.8v3.8h-3.8zM190.4 46.4h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 51.2h3.8v3.8h-3.8zM12.8 51.2h3.8v3.8h-3.8zM17.6 51.2h3.8v3.8h-3.8zM22.4 51.2h3.8v3.8h-3.8zM27.2 51.2h3.8v3.8h-3.8zM32 51.2h3.8v3.8h-3.8zM36.8 51.2h3.8v3.8h-3.8zM41.6 51.2h3.8v3.8h-3.8zM46.4 51.2h3.8v3.8h-3.8zM51.2 51.2h3.8v3.8h-3.8zM56 51.2h3.8v3.8h-3.8zM60.8 51.2h3.8v3.8h-3.8zM65.6 51.2h3.8v3.8h-3.8zM70.4 51.2h3.8v3.8h-3.8zM75.2 51.2h3.8v3.8h-3.8zM80 51.2h3.8v3.8h-3.8zM84.8 51.2h3.8v3.8h-3.8zM89.6 51.2h3.8v3.8h-3.8zM94.4 51.2h3.8v3.8h-3.8zM99.2 51.2h3.8v3.8h-3.8zM104 51.2h3.8v3.8h-3.8zM108.8 51.2h3.8v3.8h-3.8zM113.6 51.2h3.8v3.8h-3.8zM118.4 51.2h3.8v3.8h-3.8zM123.2 51.2h3.8v3.8h-3.8zM128 51.2h3.8v3.8h-3.8zM132.8 51.2h3.8v3.8h-3.8zM137.6 51.2h3.8v3.8h-3.8zM142.4 51.2h3.8v3.8h-3.8zM147.2 51.2h3.8v3.8h-3.8zM152 51.2h3.8v3.8h-3.8zM156.8 51.2h3.8v3.8h-3.8zM161.6 51.2h3.8v3.8h-3.8zM166.4 51.2h3.8v3.8h-3.8zM171.2 51.2h3.8v3.8h-3.8zM176 51.2h3.8v3.8h-3.8zM180.8 51.2h3.8v3.8h-3.8zM185.6 51.2h3.8v3.8h-3.8zM190.4 51.2h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 56h3.8v3.8h-3.8zM12.8 56h3.8v3.8h-3.8zM17.6 56h3.8v3.8h-3.8zM22.4 56h3.8v3.8h-3.8zM27.2 56h3.8v3.8h-3.8zM32 56h3.8v3.8h-3.8zM36.8 56h3.8v3.8h-3.8zM41.6 56h3.8v3.8h-3.8zM46.4 56h3.8v3.8h-3.8zM51.2 56h3.8v3.8h-3.8zM56 56h3.8v3.8h-3.8zM60.8 56h3.8v3.8h-3.8zM65.6 56h3.8v3.8h-3.8zM70.4 56h3.8v3.8h-3.8zM75.2 56h3.8v3.8h-3.8zM80 56h3.8v3.8h-3.8zM84.8 56h3.8v3.8h-3.8zM89.6 56h3.8v3.8h-3.8zM94.4 56h3.8v3.8h-3.8zM99.2 56h3.8v3.8h-3.8zM104 56h3.8v3.8h-3.8zM108.8 56h3.8v3.8h-3.8zM113.6 56h3.8v3.8h-3.8zM118.4 56h3.8v3.8h-3.8zM123.2 56h3.8v3.8h-3.8zM128 56h3.8v3.8h-3.8zM132.8 56h3.8v3.8h-3.8zM137.6 56h3.8v3.8h-3.8zM142.4 56h3.8v3.8h-3.8zM147.2 56h3.8v3.8h-3.8zM152 56h3.8v3.8h-3.8zM156.8 56h3.8v3.8h-3.8zM161.6 56h3.8v3.8h-3.8zM166.4 56h3.8v3.8h-3.8zM171.2 56h3.8v3.8h-3.8zM176 56h3.8v3.8h-3.8zM180.8 56h3.8v3.8h-3.8zM185.6 56h3.8v3.8h-3.8zM190.4 56h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 60.8h3.8v3.8h-3.8zM12.8 60.8h3.8v3.8h-3.8zM17.6 60.8h3.8v3.8h-3.8zM22.4 60.8h3.8v3.8h-3.8zM27.2 60.8h3.8v3.8h-3.8zM32 60.8h3.8v3.8h-3.8zM36.8 60.8h3.8v3.8h-3.8zM41.6 60.8h3.8v3.8h-3.8zM46.4 60.8h3.8v3.8h-3.8zM51.2 60.8h3.8v3.8h-3.8zM56 60.8h3.8v3.8h-3.8zM60.8 60.8h3.8v3.8h-3.8zM65.6 60.8h3.8v3.8h-3.8zM70.4 60.8h3.8v3.8h-3.8zM75.2 60.8h3.8v3.8h-3.8zM80 60.8h3.8v3.8h-3.8zM84.8 60.8h3.8v3.8h-3.8zM89.6 60.8h3.8v3.8h-3.8zM94.4 60.8h3.8v3.8h-3.8zM99.2 60.8h3.8v3.8h-3.8zM104 60.8h3.8v3.8h-3.8zM108.8 60.8h3.8v3.8h-3.8zM113.6 60.8h3.8v3.8h-3.8zM118.4 60.8h3.8v3.8h-3.8zM123.2 60.8h3.8v3.8h-3.8zM128 60.8h3.8v3.8h-3.8zM132.8 60.8h3.8v3.8h-3.8zM137.6 60.8h3.8v3.8h-3.8zM142.4 60.8h3.8v3.8h-3.8zM147.2 60.8h3.8v3.8h-3.8zM152 60.8h3.8v3.8h-3.8zM156.8 60.8h3.8v3.8h-3.8zM161.6 60.8h3.8v3.8h-3.8zM166.4 60.8h3.8v3.8h-3.8zM171.2 60.8h3.8v3.8h-3.8zM176 60.8h3.8v3.8h-3.8zM180.8 60.8h3.8v3.8h-3.8zM185.6 60.8h3.8v3.8h-3.8zM190.4 60.8h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 65.6h3.8v3.8h-3.8zM12.8 65.6h3.8v3.8h-3.8zM17.6 65.6h3.8v3.8h-3.8zM22.4 65.6h3.8v3.8h-3.8zM27.2 65.6h3.8v3.8h-3.8zM32 65.6h3.8v3.8h-3.8zM36.8 65.6h3.8v3.8h-3.8zM41.6 65.6h3.8v3.8h-3.8zM46.4 65.6h3.8v3.8h-3.8zM51.2 65.6h3.8v3.8h-3.8zM56 65.6h3.8v3.8h-3.8zM60.8 65.6h3.8v3.8h-3.8zM65.6 65.6h3.8v3.8h-3.8zM70.4 65.6h3.8v3.8h-3.8zM75.2 65.6h3.8v3.8h-3.8zM80 65.6h3.8v3.8h-3.8zM84.8 65.6h3.8v3.8h-3.8zM89.6 65.6h3.8v3.8h-3.8zM94.4 65.6h3.8v3.8h-3.8zM99.2 65.6h3.8v3.8h-3.8zM104 65.6h3.8v3.8h-3.8zM108.8 65.6h3.8v3.8h-3.8zM113.6 65.6h3.8v3.8h-3.8zM118.4 65.6h3.8v3.8h-3.8zM123.2 65.6h3.8v3.8h-3.8zM128 65.6h3.8v3.8h-3.8zM132.8 65.6h3.8v3.8h-3.8zM137.6 65.6h3.8v3.8h-3.8zM142.4 65.6h3.8v3.8h-3.8zM147.2 65.6h3.8v3.8h-3.8zM152 65.6h3.8v3.8h-3.8zM156.8 65.6h3.8v3.8h-3.8zM161.6 65.6h3.8v3.8h-3.8zM166.4 65.6h3.8v3.8h-3.8zM171.2 65.6h3.8v3.8h-3.8zM176 65.6h3.8v3.8h-3.8zM180.8 65.6h3.8v3.8h-3.8zM185.6 65.6h3.8v3.8h-3.8zM190.4 65.6h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 70.4h3.8v3.8h-3.8zM12.8 70.4h3.8v3.8h-3.8zM17.6 70.4h3.8v3.8h-3.8zM22.4 70.4h3.8v3.8h-3.8zM27.2 70.4h3.8v3.8h-3.8zM32 70.4h3.8v3.8h-3.8zM36.8 70.4h3.8v3.8h-3.8zM41.6 70.4h3.8v3.8h-3.8zM46.4 70.4h3.8v3.8h-3.8zM51.2 70.4h3.8v3.8h-3.8zM56 70.4h3.8v3.8h-3.8zM60.8 70.4h3.8v3.8h-3.8zM65.6 70.4h3.8v3.8h-3.8zM70.4 70.4h3.8v3.8h-3.8zM75.2 70.4h3.8v3.8h-3.8zM80 70.4h3.8v3.8h-3.8zM84.8 70.4h3.8v3.8h-3.8zM89.6 70.4h3.8v3.8h-3.8zM94.4 70.4h3.8v3.8h-3.8zM99.2 70.4h3.8v3.8h-3.8zM104 70.4h3.8v3.8h-3.8zM108.8 70.4h3.8v3.8h-3.8zM113.6 70.4h3.8v3.8h-3.8zM118.4 70.4h3.8v3.8h-3.8zM123.2 70.4h3.8v3.8h-3.8zM128 70.4h3.8v3.8h-3.8zM132.8 70.4h3.8v3.8h-3.8zM137.6 70.4h3.8v3.8h-3.8zM142.4 70.4h3.8v3.8h-3.8zM147.2 70.4h3.8v3.8h-3.8zM152 70.4h3.8v3.8h-3.8zM156.8 70.4h3.8v3.8h-3.8zM161.6 70.4h3.8v3.8h-3.8zM166.4 70.4h3.8v3.8h-3.8zM171.2 70.4h3.8v3.8h-3.8zM176 70.4h3.8v3.8h-3.8zM180.8 70.4h3.8v3.8h-3.8zM185.6 70.4h3.8v3.8h-3.8zM190.4 70.4h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 75.2h3.8v3.8h-3.8zM12.8 75.2h3.8v3.8h-3.8zM17.6 75.2h3.8v3.8h-3.8zM22.4 75.2h3.8v3.8h-3.8zM27.2 75.2h3.8v3.8h-3.8zM32 75.2h3.8v3.8h-3.8zM36.8 75.2h3.8v3.8h-3.8zM41.6 75.2h3.8v3.8h-3.8zM46.4 75.2h3.8v3.8h-3.8zM51.2 75.2h3.8v3.8h-3.8zM56 75.2h3.8v3.8h-3.8zM60.8 75.2h3.8v3.8h-3.8zM65.6 75.2h3.8v3.8h-3.8zM70.4 75.2h3.8v3.8h-3.8zM75.2 75.2h3.8v3.8h-3.8zM80 75.2h3.8v3.8h-3.8zM84.8 75.2h3.8v3.8h-3.8zM89.6 75.2h3.8v3.8h-3.8zM94.4 75.2h3.8v3.8h-3.8zM99.2 75.2h3.8v3.8h-3.8zM104 75.2h3.8v3.8h-3.8zM108.8 75.2h3.8v3.8h-3.8zM113.6 75.2h3.8v3.8h-3.8zM118.4 75.2h3.8v3.8h-3.8zM123.2 75.2h3.8v3.8h-3.8zM128 75.2h3.8v3.8h-3.8zM132.8 75.2h3.8v3.8h-3.8zM137.6 75.2h3.8v3.8h-3.8zM142.4 75.2h3.8v3.8h-3.8zM147.2 75.2h3.8v3.8h-3.8zM152 75.2h3.8v3.8h-3.8zM156.8 75.2h3.8v3.8h-3.8zM161.6 75.2h3.8v3.8h-3.8zM166.4 75.2h3.8v3.8h-3.8zM171.2 75.2h3.8v3.8h-3.8zM176 75.2h3.8v3.8h-3.8zM180.8 75.2h3.8v3.8h-3.8zM185.6 75.2h3.8v3.8h-3.8zM190.4 75.2h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 80h3.8v3.8h-3.8zM12.8 80h3.8v3.8h-3.8zM17.6 80h3.8v3.8h-3.8zM22.4 80h3.8v3.8h-3.8zM27.2 80h3.8v3.8h-3.8zM32 80h3.8v3.8h-3.8zM36.8 80h3.8v3.8h-3.8zM41.6 80h3.8v3.8h-3.8zM46.4 80h3.8v3.8h-3.8zM51.2 80h3.8v3.8h-3.8zM56 80h3.8v3.8h-3.8zM60.8 80h3.8v3.8h-3.8zM65.6 80h3.8v3.8h-3.8zM70.4 80h3.8v3.8h-3.8zM75.2 80h3.8v3.8h-3.8zM80 80h3.8v3.8h-3.8zM84.8 80h3.8v3.8h-3.8zM89.6 80h3.8v3.8h-3.8zM94.4 80h3.8v3.8h-3.8zM99.2 80h3.8v3.8h-3.8zM104 80h3.8v3.8h-3.8zM108.8 80h3.8v3.8h-3.8zM113.6 80h3.8v3.8h-3.8zM118.4 80h3.8v3.8h-3.8zM123.2 80h3.8v3.8h-3.8zM128 80h3.8v3.8h-3.8zM132.8 80h3.8v3.8h-3.8zM137.6 80h3.8v3.8h-3.8zM142.4 80h3.8v3.8h-3.8zM147.2 80h3.8v3.8h-3.8zM152 80h3.8v3.8h-3.8zM156.8 80h3.8v3.8h-3.8zM161.6 80h3.8v3.8h-3.8zM166.4 80h3.8v3.8h-3.8zM171.2 80h3.8v3.8h-3.8zM176 80h3.8v3.8h-3.8zM180.8 80h3.8v3.8h-3.8zM185.6 80h3.8v3.8h-3.8zM190.4 80h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 84.8h3.8v3.8h-3.8zM12.8 84.8h3.8v3.8h-3.8zM17.6 84.8h3.8v3.8h-3.8zM22.4 84.8h3.8v3.8h-3.8zM27.2 84.8h3.8v3.8h-3.8zM32 84.8h3.8v3.8h-3.8zM36.8 84.8h3.8v3.8h-3.8zM41.6 84.8h3.8v3.8h-3.8zM46.4 84.8h3.8v3.8h-3.8zM51.2 84.8h3.8v3.8h-3.8zM56 84.8h3.8v3.8h-3.8zM60.8 84.8h3.8v3.8h-3.8zM65.6 84.8h3.8v3.8h-3.8zM70.4 84.8h3.8v3.8h-3.8zM75.2 84.8h3.8v3.8h-3.8zM80 84.8h3.8v3.8h-3.8zM84.8 84.8h3.8v3.8h-3.8zM89.6 84.8h3.8v3.8h-3.8zM94.4 84.8h3.8v3.8h-3.8zM99.2 84.8h3.8v3.8h-3.8zM104 84.8h3.8v3.8h-3.8zM108.8 84.8h3.8v3.8h-3.8zM113.6 84.8h3.8v3.8h-3.8zM118.4 84.8h3.8v3.8h-3.8zM123.2 84.8h3.8v3.8h-3.8zM128 84.8h3.8v3.8h-3.8zM132.8 84.8h3.8v3.8h-3.8zM137.6 84.8h3.8v3.8h-3.8zM142.4 84.8h3.8v3.8h-3.8zM147.2 84.8h3.8v3.8h-3.8zM152 84.8h3.8v3.8h-3.8zM156.8 84.8h3.8v3.8h-3.8zM161.6 84.8h3.8v3.8h-3.8zM166.4 84.8h3.8v3.8h-3.8zM171.2 84.8h3.8v3.8h-3.8zM176 84.8h3.8v3.8h-3.8zM180.8 84.8h3.8v3.8h-3.8zM185.6 84.8h3.8v3.8h-3.8zM190.4 84.8h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 89.6h3.8v3.8h-3.8zM12.8 89.6h3.8v3.8h-3.8zM17.6 89.6h3.8v3.8h-3.8zM22.4 89.6h3.8v3.8h-3.8zM27.2 89.6h3.8v3.8h-3.8zM32 89.6h3.8v3.8h-3.8zM36.8 89.6h3.8v3.8h-3.8zM41.6 89.6h3.8v3.8h-3.8zM46.4 89.6h3.8v3.8h-3.8zM51.2 89.6h3.8v3.8h-3.8zM56 89.6h3.8v3.8h-3.8zM60.8 89.6h3.8v3.8h-3.8zM65.6 89.6h3.8v3.8h-3.8zM70.4 89.6h3.8v3.8h-3.8zM75.2 89.6h3.8v3.8h-3.8zM80 89.6h3.8v3.8h-3.8zM84.8 89.6h3.8v3.8h-3.8zM89.6 89.6h3.8v3.8h-3.8zM94.4 89.6h3.8v3.8h-3.8zM99.2 89.6h3.8v3.8h-3.8zM104 89.6h3.8v3.8h-3.8zM108.8 89.6h3.8v3.8h-3.8zM113.6 89.6h3.8v3.8h-3.8zM118.4 89.6h3.8v3.8h-3.8zM123.2 89.6h3.8v3.8h-3.8zM128 89.6h3.8v3.8h-3.8zM132.8 89.6h3.8v3.8h-3.8zM137.6 89.6h3.8v3.8h-3.8zM142.4 89.6h3.8v3.8h-3.8zM147.2 89.6h3.8v3.8h-3.8zM152 89.6h3.8v3.8h-3.8zM156.8 89.6h3.8v3.8h-3.8zM161.6 89.6h3.8v3.8h-3.8zM166.4 89.6h3.8v3.8h-3.8zM171.2 89.6h3.8v3.8h-3.8zM176 89.6h3.8v3.8h-3.8zM180.8 89.6h3.8v3.8h-3.8zM185.6 89.6h3.8v3.8h-3.8zM190.4 89.6h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 94.4h3.8v3.8h-3.8zM12.8 94.4h3.8v3.8h-3.8zM17.6 94.4h3.8v3.8h-3.8zM22.4 94.4h3.8v3.8h-3.8zM27.2 94.4h3.8v3.8h-3.8zM32 94.4h3.8v3.8h-3.8zM36.8 94.4h3.8v3.8h-3.8zM41.6 94.4h3.8v3.8h-3.8zM46.4 94.4h3.8v3.8h-3.8zM51.2 94.4h3.8v3.8h-3.8zM56 94.4h3.8v3.8h-3.8zM60.8 94.4h3.8v3.8h-3.8zM65.6 94.4h3.8v3.8h-3.8zM70.4 94.4h3.8v3.8h-3.8zM75.2 94.4h3.8v3.8h-3.8zM80 94.4h3.8v3.8h-3.8zM84.8 94.4h3.8v3.8h-3.8zM89.6 94.4h3.8v3.8h-3.8zM94.4 94.4h3.8v3.8h-3.8zM99.2 94.4h3.8v3.8h-3.8zM104 94.4h3.8v3.8h-3.8zM108.8 94.4h3.8v3.8h-3.8zM113.6 94.4h3.8v3.8h-3.8zM118.4 94.4h3.8v3.8h-3.8zM123.2 94.4h3.8v3.8h-3.8zM128 94.4h3.8v3.8h-3.8zM132.8 94.4h3.8v3.8h-3.8zM137.6 94.4h3.8v3.8h-3.8zM142.4 94.4h3.8v3.8h-3.8zM147.2 94.4h3.8v3.8h-3.8zM152 94.4h3.8v3.8h-3.8zM156.8 94.4h3.8v3.8h-3.8zM161.6 94.4h3.8v3.8h-3.8zM166.4 94.4h3.8v3.8h-3.8zM171.2 94.4h3.8v3.8h-3.8zM176 94.4h3.8v3.8h-3.8zM180.8 94.4h3.8v3.8h-3.8zM185.6 94.4h3.8v3.8h-3.8zM190.4 94.4h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 99.2h3.8v3.8h-3.8zM12.8 99.2h3.8v3.8h-3.8zM17.6 99.2h3.8v3.8h-3.8zM22.4 99.2h3.8v3.8h-3.8zM27.2 99.2h3.8v3.8h-3.8zM32 99.2h3.8v3.8h-3.8zM36.8 99.2h3.8v3.8h-3.8zM41.6 99.2h3.8v3.8h-3.8zM46.4 99.2h3.8v3.8h-3.8zM51.2 99.2h3.8v3.8h-3.8zM56 99.2h3.8v3.8h-3.8zM60.8 99.2h3.8v3.8h-3.8zM65.6 99.2h3.8v3.8h-3.8zM70.4 99.2h3.8v3.8h-3.8zM75.2 99.2h3.8v3.8h-3.8zM80 99.2h3.8v3.8h-3.8zM84.8 99.2h3.8v3.8h-3.8zM89.6 99.2h3.8v3.8h-3.8zM94.4 99.2h3.8v3.8h-3.8zM99.2 99.2h3.8v3.8h-3.8zM104 99.2h3.8v3.8h-3.8zM108.8 99.2h3.8v3.8h-3.8zM113.6 99.2h3.8v3.8h-3.8zM118.4 99.2h3.8v3.8h-3.8zM123.2 99.2h3.8v3.8h-3.8zM128 99.2h3.8v3.8h-3.8zM132.8 99.2h3.8v3.8h-3.8zM137.6 99.2h3.8v3.8h-3.8zM142.4 99.2h3.8v3.8h-3.8zM147.2 99.2h3.8v3.8h-3.8zM152 99.2h3.8v3.8h-3.8zM156.8 99.2h3.8v3.8h-3.8zM161.6 99.2h3.8v3.8h-3.8zM166.4 99.2h3.8v3.8h-3.8zM171.2 99.2h3.8v3.8h-3.8zM176 99.2h3.8v3.8h-3.8zM180.8 99.2h3.8v3.8h-3.8zM185.6 99.2h3.8v3.8h-3.8zM190.4 99.2h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 104h3.8v3.8h-3.8zM12.8 104h3.8v3.8h-3.8zM17.6 104h3.8v3.8h-3.8zM22.4 104h3.8v3.8h-3.8zM27.2 104h3.8v3.8h-3.8zM32 104h3.8v3.8h-3.8zM36.8 104h3.8v3.8h-3.8zM41.6 104h3.8v3.8h-3.8zM46.4 104h3.8v3.8h-3.8zM51.2 104h3.8v3.8h-3.8zM56 104h3.8v3.8h-3.8zM60.8 104h3.8v3.8h-3.8zM65.6 104h3.8v3.8h-3.8zM70.4 104h3.8v3.8h-3.8zM75.2 104h3.8v3.8h-3.8zM80 104h3.8v3.8h-3.8zM84.8 104h3.8v3.8h-3.8zM89.6 104h3.8v3.8h-3.8zM94.4 104h3.8v3.8h-3.8zM99.2 104h3.8v3.8h-3.8zM104 104h3.8v3.8h-3.8zM108.8 104h3.8v3.8h-3.8zM113.6 104h3.8v3.8h-3.8zM118.4 104h3.8v3.8h-3.8zM123.2 104h3.8v3.8h-3.8zM128 104h3.8v3.8h-3.8zM132.8 104h3.8v3.8h-3.8zM137.6 104h3.8v3.8h-3.8zM142.4 104h3.8v3.8h-3.8zM147.2 104h3.8v3.8h-3.8zM152 104h3.8v3.8h-3.8zM156.8 104h3.8v3.8h-3.8zM161.6 104h3.8v3.8h-3.8zM166.4 104h3.8v3.8h-3.8zM171.2 104h3.8v3.8h-3.8zM176 104h3.8v3.8h-3.8zM180.8 104h3.8v3.8h-3.8zM185.6 104h3.8v3.8h-3.8zM190.4 104h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 108.8h3.8v3.8h-3.8zM12.8 108.8h3.8v3.8h-3.8zM17.6 108.8h3.8v3.8h-3.8zM22.4 108.8h3.8v3.8h-3.8zM27.2 108.8h3.8v3.8h-3.8zM32 108.8h3.8v3.8h-3.8zM36.8 108.8h3.8v3.8h-3.8zM41.6 108.8h3.8v3.8h-3.8zM46.4 108.8h3.8v3.8h-3.8zM51.2 108.8h3.8v3.8h-3.8zM56 108.8h3.8v3.8h-3.8zM60.8 108.8h3.8v3.8h-3.8zM65.6 108.8h3.8v3.8h-3.8zM70.4 108.8h3.8v3.8h-3.8zM75.2 108.8h3.8v3.8h-3.8zM80 108.8h3.8v3.8h-3.8zM84.8 108.8h3.8v3.8h-3.8zM89.6 108.8h3.8v3.8h-3.8zM94.4 108.8h3.8v3.8h-3.8zM99.2 108.8h3.8v3.8h-3.8zM104 108.8h3.8v3.8h-3.8zM108.8 108.8h3.8v3.8h-3.8zM113.6 108.8h3.8v3.8h-3.8zM118.4 108.8h3.8v3.8h-3.8zM123.2 108.8h3.8v3.8h-3.8zM128 108.8h3.8v3.8h-3.8zM132.8 108.8h3.8v3.8h-3.8zM137.6 108.8h3.8v3.8h-3.8zM142.4 108.8h3.8v3.8h-3.8zM147.2 108.8h3.8v3.8h-3.8zM152 108.8h3.8v3.8h-3.8zM156.8 108.8h3.8v3.8h-3.8zM161.6 108.8h3.8v3.8h-3.8zM166.4 108.8h3.8v3.8h-3.8zM171.2 108.8h3.8v3.8h-3.8zM176 108.8h3.8v3.8h-3.8zM180.8 108.8h3.8v3.8h-3.8zM185.6 108.8h3.8v3.8h-3.8zM190.4 108.8h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 113.6h3.8v3.8h-3.8zM12.8 113.6h3.8v3.8h-3.8zM17.6 113.6h3.8v3.8h-3.8zM22.4 113.6h3.8v3.8h-3.8zM27.2 113.6h3.8v3.8h-3.8zM32 113.6h3.8v3.8h-3.8zM36.8 113.6h3.8v3.8h-3.8zM41.6 113.6h3.8v3.8h-3.8zM46.4 113.6h3.8v3.8h-3.8zM51.2 113.6h3.8v3.8h-3.8zM56 113.6h3.8v3.8h-3.8zM60.8 113.6h3.8v3.8h-3.8zM65.6 113.6h3.8v3.8h-3.8zM70.4 113.6h3.8v3.8h-3.8zM75.2 113.6h3.8v3.8h-3.8zM80 113.6h3.8v3.8h-3.8zM84.8 113.6h3.8v3.8h-3.8zM89.6 113.6h3.8v3.8h-3.8zM94.4 113.6h3.8v3.8h-3.8zM99.2 113.6h3.8v3.8h-3.8zM104 113.6h3.8v3.8h-3.8zM108.8 113.6h3.8v3.8h-3.8zM113.6 113.6h3.8v3.8h-3.8zM118.4 113.6h3.8v3.8h-3.8zM123.2 113.6h3.8v3.8h-3.8zM128 113.6h3.8v3.8h-3.8zM132.8 113.6h3.8v3.8h-3.8zM137.6 113.6h3.8v3.8h-3.8zM142.4 113.6h3.8v3.8h-3.8zM147.2 113.6h3.8v3.8h-3.8zM152 113.6h3.8v3.8h-3.8zM156.8 113.6h3.8v3.8h-3.8zM161.6 113.6h3.8v3.8h-3.8zM166.4 113.6h3.8v3.8h-3.8zM171.2 113.6h3.8v3.8h-3.8zM176 113.6h3.8v3.8h-3.8zM180.8 113.6h3.8v3.8h-3.8zM185.6 113.6h3.8v3.8h-3.8zM190.4 113.6h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 118.4h3.8v3.8h-3.8zM12.8 118.4h3.8v3.8h-3.8zM17.6 118.4h3.8v3.8h-3.8zM22.4 118.4h3.8v3.8h-3.8zM27.2 118.4h3.8v3.8h-3.8zM32 118.4h3.8v3.8h-3.8zM36.8 118.4h3.8v3.8h-3.8zM41.6 118.4h3.8v3.8h-3.8zM46.4 118.4h3.8v3.8h-3.8zM51.2 118.4h3.8v3.8h-3.8zM56 118.4h3.8v3.8h-3.8zM60.8 118.4h3.8v3.8h-3.8zM65.6 118.4h3.8v3.8h-3.8zM70.4 118.4h3.8v3.8h-3.8zM75.2 118.4h3.8v3.8h-3.8zM80 118.4h3.8v3.8h-3.8zM84.8 118.4h3.8v3.8h-3.8zM89.6 118.4h3.8v3.8h-3.8zM94.4 118.4h3.8v3.8h-3.8zM99.2 118.4h3.8v3.8h-3.8zM104 118.4h3.8v3.8h-3.8zM108.8 118.4h3.8v3.8h-3.8zM113.6 118.4h3.8v3.8h-3.8zM118.4 118.4h3.8v3.8h-3.8zM123.2 118.4h3.8v3.8h-3.8zM128 118.4h3.8v3.8h-3.8zM132.8 118.4h3.8v3.8h-3.8zM137.6 118.4h3.8v3.8h-3.8zM142.4 118.4h3.8v3.8h-3.8zM147.2 118.4h3.8v3.8h-3.8zM152 118.4h3.8v3.8h-3.8zM156.8 118.4h3.8v3.8h-3.8zM161.6 118.4h3.8v3.8h-3.8zM166.4 118.4h3.8v3.8h-3.8zM171.2 118.4h3.8v3.8h-3.8zM176 118.4h3.8v3.8h-3.8zM180.8 118.4h3.8v3.8h-3.8zM185.6 118.4h3.8v3.8h-3.8zM190.4 118.4h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 123.2h3.8v3.8h-3.8zM12.8 123.2h3.8v3.8h-3.8zM17.6 123.2h3.8v3.8h-3.8zM22.4 123.2h3.8v3.8h-3.8zM27.2 123.2h3.8v3.8h-3.8zM32 123.2h3.8v3.8h-3.8zM36.8 123.2h3.8v3.8h-3.8zM41.6 123.2h3.8v3.8h-3.8zM46.4 123.2h3.8v3.8h-3.8zM51.2 123.2h3.8v3.8h-3.8zM56 123.2h3.8v3.8h-3.8zM60.8 123.2h3.8v3.8h-3.8zM65.6 123.2h3.8v3.8h-3.8zM70.4 123.2h3.8v3.8h-3.8zM75.2 123.2h3.8v3.8h-3.8zM80 123.2h3.8v3.8h-3.8zM84.8 123.2h3.8v3.8h-3.8zM89.6 123.2h3.8v3.8h-3.8zM94.4 123.2h3.8v3.8h-3.8zM99.2 123.2h3.8v3.8h-3.8zM104 123.2h3.8v3.8h-3.8zM108.8 123.2h3.8v3.8h-3.8zM113.6 123.2h3.8v3.8h-3.8zM118.4 123.2h3.8v3.8h-3.8zM123.2 123.2h3.8v3.8h-3.8zM128 123.2h3.8v3.8h-3.8zM132.8 123.2h3.8v3.8h-3.8zM137.6 123.2h3.8v3.8h-3.8zM142.4 123.2h3.8v3.8h-3.8zM147.2 123.2h3.8v3.8h-3.8zM152 123.2h3.8v3.8h-3.8zM156.8 123.2h3.8v3.8h-3.8zM161.6 123.2h3.8v3.8h-3.8zM166.4 123.2h3.8v3.8h-3.8zM171.2 123.2h3.8v3.8h-3.8zM176 123.2h3.8v3.8h-3.8zM180.8 123.2h3.8v3.8h-3.8zM185.6 123.2h3.8v3.8h-3.8zM190.4 123.2h3.8v3.8h-3.8z" data-item/>
    <path class="count-new" d="M8 128h3.8v3.8h-3.8zM12.8 128h3.8v3.8h-3.8zM17.6 128h3.8v3.8h-3.8zM22.4 128h3.8v3.8h-3.8zM27.2 128h3.8v3.8h-3.8zM32 128h3.8v3.8h-3.8zM36.8 128h3.8v3.8h-3.8zM41.6 128h3.8v3.8h-3.8zM46.4 128h3.8v3.8h-3.8zM51.2 128h3.8v3.8h-3.8zM56 128h3.8v3.8h-3.8zM60.8 128h3.8v3.8h-3.8zM65.6 128h3.8v3.8h-3.8zM70.4 128h3.8v3.8h-3.8zM75.2 128h3.8v3.8h-3.8zM80 128h3.8v3.8h-3.8zM84.8 128h3.8v3.8h-3.8zM89.6 128h3.8v3.8h-3.8zM94.4 128h3.8v3.8h-3.8zM99.2 128h3.8v3.8h-3.8zM104 128h3.8v3.8h-3.8zM108.8 128h3.8v3.8h-3.8zM113.6 128h3.8v3.8h-3.8zM118.4 128h3.8v3.8h-3.8zM123.2 128h3.8v3.8h-3.8zM128 128h3.8v3.8h-3.8zM132.8 128h3.8v3.8h-3.8zM137.6 128h3.8v3.8h-3.8zM142.4 128h3.8v3.8h-3.8zM147.2 128h3.8v3.8h-3.8zM152 128h3.8v3.8h-3.8zM156.8 128h3.8v3.8h-3.8zM161.6 128h3.8v3.8h-3.8zM166.4 128h3.8v3.8h-3.8zM171.2 128h3.8v3.8h-3.8zM176 128h3.8v3.8h-3.8zM180.8 128h3.8v3.8h-3.8zM185.6 128h3.8v3.8h-3.8zM190.4 128h3.8v3.8h-3.8z" data-item/>
  </g>
  <text class="fig-text" x="204" y="18">39 columns</text>
  <text class="fig-note" x="204" y="32.8">39 squares</text>
  <text class="fig-note" x="204" y="82.7">741 products</text>
  <text class="fig-note" x="204" y="96.7">of 2 columns</text>
  <text class="fig-text" x="8" y="151.8">819 = 21 × 39</text>
</svg>
```

```html figure=terms
<svg viewBox="0 0 300 172" role="img" aria-label="Three columns a, b and c in a row. Under them a triangle of six new columns: the squares a², b² and c² on the shaded diagonal, and the products ab, ac and bc above it. The cells below the diagonal are empty, because b times a is ab again. 3 columns plus 3 squares plus 3 products make 9 columns.">
  <style>.terms-empty { fill: none; stroke: var(--muted); stroke-opacity: 0.45; stroke-dasharray: 2 3; } .terms-sq { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="28.5" y="8.5" width="40" height="24" rx="3"/>
  <text class="fig-note" x="48" y="25" text-anchor="middle">a</text>
  <rect class="fig-box" x="72.5" y="8.5" width="40" height="24" rx="3"/>
  <text class="fig-note" x="92" y="25" text-anchor="middle">b</text>
  <rect class="fig-box" x="116.5" y="8.5" width="40" height="24" rx="3"/>
  <text class="fig-note" x="136" y="25" text-anchor="middle">c</text>
  <rect class="terms-sq" x="28.5" y="44.5" width="40" height="24" rx="3"/>
  <text class="fig-text" x="48" y="61" text-anchor="middle">a²</text>
  <rect class="fig-box" x="72.5" y="44.5" width="40" height="24" rx="3"/>
  <text class="fig-note" x="92" y="61" text-anchor="middle">ab</text>
  <rect class="fig-box" x="116.5" y="44.5" width="40" height="24" rx="3"/>
  <text class="fig-note" x="136" y="61" text-anchor="middle">ac</text>
  <rect class="terms-empty" x="28.5" y="72.5" width="40" height="24" rx="3"/>
  <rect class="terms-sq" x="72.5" y="72.5" width="40" height="24" rx="3"/>
  <text class="fig-text" x="92" y="89" text-anchor="middle">b²</text>
  <rect class="fig-box" x="116.5" y="72.5" width="40" height="24" rx="3"/>
  <text class="fig-note" x="136" y="89" text-anchor="middle">bc</text>
  <rect class="terms-empty" x="28.5" y="100.5" width="40" height="24" rx="3"/>
  <rect class="terms-empty" x="72.5" y="100.5" width="40" height="24" rx="3"/>
  <rect class="terms-sq" x="116.5" y="100.5" width="40" height="24" rx="3"/>
  <text class="fig-text" x="136" y="117" text-anchor="middle">c²</text>
  <path class="fig-line" d="M157 20.5 H164"/>
  <text class="fig-text" x="168" y="24.5">3 columns</text>
  <text class="fig-text" x="168" y="56.5">3 products,</text>
  <text class="fig-note" x="168" y="70.5">above the diagonal</text>
  <text class="fig-text" x="168" y="108.5">3 squares,</text>
  <text class="fig-note" x="168" y="122.5">on the diagonal</text>
  <text class="fig-note" x="28" y="144">empty: b times a is ab again</text>
  <text class="fig-text" x="28" y="162">3 + 3 + 3 = 9</text>
</svg>
```

```html figure=metrics
<svg viewBox="0 0 300 184" role="img" aria-label="Two sets of three bars. RMSE on the test file: Lasso from Q3 79.95 Wh, Linear with polynomial features 132.24 Wh, Ridge with polynomial features 89.38 Wh; a line marks 91.05 Wh, the RMSE of always predicting the training mean. Negative predictions out of 3,947 test rows: Lasso 0, Linear with polynomial features 644, Ridge with polynomial features 17.">
  <style>.metrics-bar { fill: var(--muted); fill-opacity: 0.55; } .metrics-hot { fill: var(--accent); } .metrics-ref { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="8" y="18">RMSE on the test file (Wh)</text>
  <text class="fig-note" x="8" y="37">Lasso (Q3)</text>
  <rect class="metrics-bar" x="100" y="28" width="85.7" height="10" data-value="79.95" data-dim="w"/>
  <text class="fig-note" x="292" y="37" text-anchor="end">79.95</text>
  <text class="fig-text" x="8" y="55">Linear + poly</text>
  <rect class="metrics-hot" x="100" y="46" width="141.7" height="10" data-value="132.24" data-dim="w"/>
  <text class="fig-text" x="292" y="55" text-anchor="end">132.24</text>
  <text class="fig-note" x="8" y="73">Ridge + poly</text>
  <rect class="metrics-bar" x="100" y="64" width="95.8" height="10" data-value="89.38" data-dim="w"/>
  <text class="fig-note" x="292" y="73" text-anchor="end">89.38</text>
  <path class="metrics-ref" d="M197.6 24 V80"/>
  <text class="fig-note" x="197.6" y="94" text-anchor="middle">training mean, 91.05</text>
  <text class="fig-note" x="8" y="120">Negative predictions of 3,947</text>
  <text class="fig-note" x="8" y="139">Lasso (Q3)</text>
  <text class="fig-note" x="292" y="139" text-anchor="end">0</text>
  <text class="fig-text" x="8" y="157">Linear + poly</text>
  <rect class="metrics-hot" x="100" y="148" width="138" height="10"/>
  <text class="fig-text" x="292" y="157" text-anchor="end">644</text>
  <text class="fig-note" x="8" y="175">Ridge + poly</text>
  <rect class="metrics-bar" x="100" y="166" width="3.6" height="10"/>
  <text class="fig-note" x="292" y="175" text-anchor="end">17</text>
</svg>
```

```html figure=folds
<svg viewBox="0 0 300 184" role="img" aria-label="Validation RMSE in each of the five folds. Linear Regression with the polynomial columns: 1,294.4 Wh when trained on 2,632 rows, then 260.1, 255.0, 243.5 and 131.6 Wh as the training rows grow to 13,152. Linear Regression on the 39 columns in the same folds: 110.6, 85.0, 95.7, 90.4 and 86.2 Wh.">
  <style>.folds-poly { fill: var(--accent); } .folds-plain { fill: var(--muted); fill-opacity: 0.55; }</style>
  <text class="fig-note" x="8" y="18">rows</text>
  <text class="fig-note" x="84" y="18">validation RMSE (Wh)</text>
  <text class="fig-note" x="8" y="41">2,632</text>
  <rect class="folds-poly" x="84" y="28" width="149.4" height="9" data-value="1294.4" data-dim="w"/>
  <text class="fig-text" x="238.4" y="37">1,294.4</text>
  <rect class="folds-plain" x="84" y="42" width="12.8" height="5" data-value="110.6" data-dim="w"/>
  <text class="fig-note" x="101.8" y="50">110.6</text>
  <text class="fig-note" x="8" y="72">5,262</text>
  <rect class="folds-poly" x="84" y="59" width="30" height="9" data-value="260.1" data-dim="w"/>
  <text class="fig-text" x="119" y="68">260.1 Linear + poly</text>
  <rect class="folds-plain" x="84" y="73" width="9.8" height="5" data-value="85.0" data-dim="w"/>
  <text class="fig-note" x="98.8" y="81">85.0 Linear</text>
  <text class="fig-note" x="8" y="103">7,892</text>
  <rect class="folds-poly" x="84" y="90" width="29.4" height="9" data-value="255.0" data-dim="w"/>
  <text class="fig-text" x="118.4" y="99">255.0</text>
  <rect class="folds-plain" x="84" y="104" width="11" height="5" data-value="95.7" data-dim="w"/>
  <text class="fig-note" x="100" y="112">95.7</text>
  <text class="fig-note" x="8" y="134">10,522</text>
  <rect class="folds-poly" x="84" y="121" width="28.1" height="9" data-value="243.5" data-dim="w"/>
  <text class="fig-text" x="117.1" y="130">243.5</text>
  <rect class="folds-plain" x="84" y="135" width="10.4" height="5" data-value="90.4" data-dim="w"/>
  <text class="fig-note" x="99.4" y="143">90.4</text>
  <text class="fig-note" x="8" y="165">13,152</text>
  <rect class="folds-poly" x="84" y="152" width="15.2" height="9" data-value="131.6" data-dim="w"/>
  <text class="fig-text" x="104.2" y="161">131.6</text>
  <rect class="folds-plain" x="84" y="166" width="9.9" height="5" data-value="86.2" data-dim="w"/>
  <text class="fig-note" x="98.9" y="174">86.2</text>
</svg>
```

```html figure=gap
<svg viewBox="0 0 300 178" role="img" aria-label="For three models, a line from the RMSE on the training rows to the mean RMSE on the cross-validation folds. Linear with 39 columns: 90.16 to 93.57, a gap of 3.41 Wh. Linear with polynomial features: 79.75 to 436.91, a gap of 357.16 Wh. Ridge with polynomial features: 87.72 to 93.43, a gap of 5.71 Wh.">
  <style>.gap-hot { fill: none; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">Linear</text>
  <path class="fig-line" d="M72.1 31 H74.1 M72.1 26 V36 M74.1 26 V36"/>
  <text class="fig-note" x="82.1" y="35">90.16 to 93.57</text>
  <text class="fig-text" x="8" y="62">Linear + poly</text>
  <path class="gap-hot" d="M66.1 85 H272.4 M66.1 80 V90 M272.4 80 V90"/>
  <text class="fig-text" x="169.3" y="78" text-anchor="middle">79.75 to 436.91</text>
  <text class="fig-note" x="8" y="114">Ridge + poly</text>
  <path class="fig-line" d="M70.7 127 H74 M70.7 122 V132 M74 122 V132"/>
  <text class="fig-note" x="82" y="131">87.72 to 93.43</text>
  <path class="fig-line" d="M20 146 H280 M20 146 V150 M77.8 146 V150 M135.6 146 V150 M193.3 146 V150 M251.1 146 V150"/>
  <text class="fig-note" x="20" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="77.8" y="162" text-anchor="middle">100</text>
  <text class="fig-note" x="135.6" y="162" text-anchor="middle">200</text>
  <text class="fig-note" x="193.3" y="162" text-anchor="middle">300</text>
  <text class="fig-note" x="251.1" y="162" text-anchor="middle">400</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">training to CV RMSE (Wh)</text>
</svg>
```

```html figure=square
<svg viewBox="0 0 300 186" role="img" aria-label="The square of the scaled outdoor temperature, drawn as a curve. The training rows cover scaled values from minus 2.66 to 3.39, which is 19.7 °C at the top, where the square is 11.5. The warmest test row is at 4.96, which is 26.1 °C, and its square is 24.6: more than twice the largest square seen in training.">
  <style>.square-band { fill: var(--surface); stroke: none; } .square-row { fill: var(--fg); } .square-new { fill: var(--bg); stroke: var(--accent); }</style>
  <rect class="square-band" x="46.4" y="14" width="185.9" height="136"/>
  <path class="fig-line" d="M36 150 H288 M36 150 V14 M32 150 H36 M32 100.4 H36 M32 50.7 H36 M128.2 150 V154 M232.4 150 V154 M280.6 150 V154"/>
  <text class="fig-note" x="28" y="154" text-anchor="end">0</text>
  <text class="fig-note" x="28" y="104.4" text-anchor="end">10</text>
  <text class="fig-note" x="28" y="54.7" text-anchor="end">20</text>
  <path class="fig-line fig-focus" d="M36 105.3 L39 108.2 L42 110.9 L44.9 113.6 L47.9 116.1 L50.9 118.6 L53.9 121 L56.9 123.3 L59.9 125.5 L62.8 127.6 L65.8 129.6 L68.8 131.5 L71.8 133.3 L74.8 135 L77.8 136.6 L80.7 138.2 L83.7 139.6 L86.7 141 L89.7 142.2 L92.7 143.4 L95.7 144.4 L98.6 145.4 L101.6 146.3 L104.6 147.1 L107.6 147.8 L110.6 148.4 L113.6 148.9 L116.5 149.3 L119.5 149.6 L122.5 149.8 L125.5 150 L128.5 150 L131.5 149.9 L134.4 149.8 L137.4 149.6 L140.4 149.2 L143.4 148.8 L146.4 148.3 L149.4 147.6 L152.3 146.9 L155.3 146.1 L158.3 145.2 L161.3 144.2 L164.3 143.2 L167.3 142 L170.2 140.7 L173.2 139.3 L176.2 137.9 L179.2 136.3 L182.2 134.7 L185.2 132.9 L188.1 131.1 L191.1 129.2 L194.1 127.2 L197.1 125.1 L200.1 122.8 L203.1 120.5 L206 118.2 L209 115.7 L212 113.1 L215 110.4 L218 107.6 L221 104.8 L223.9 101.8 L226.9 98.8 L229.9 95.6 L232.9 92.4 L235.9 89.1 L238.9 85.6 L241.8 82.1 L244.8 78.5 L247.8 74.8 L250.8 71 L253.8 67.1 L256.8 63.1 L259.7 59.1 L262.7 54.9 L265.7 50.6 L268.7 46.3 L271.7 41.8 L274.7 37.3 L277.6 32.6 L280.6 27.9"/>
  <text class="fig-note" x="52.4" y="44">training range</text>
  <circle class="square-row" cx="232.4" cy="93" r="3"/>
  <text class="fig-note" x="225.4" y="90" text-anchor="end">11.5</text>
  <circle class="square-new" cx="280.6" cy="27.9" r="3.5"/>
  <text class="fig-text" x="268.6" y="36" text-anchor="end">24.6</text>
  <text class="fig-text" x="238" y="17">test row</text>
  <text class="fig-note" x="128.2" y="166" text-anchor="middle">mean 5.9</text>
  <text class="fig-note" x="232.4" y="166" text-anchor="middle">19.7</text>
  <text class="fig-note" x="280.6" y="166" text-anchor="middle">26.1</text>
  <text class="fig-note" x="288" y="180" text-anchor="end">outdoor temperature (°C)</text>
  <text class="fig-note" x="42" y="26">square of scaled value</text>
</svg>
```

```html figure=alpha
<svg viewBox="0 0 300 186" role="img" aria-label="RMSE of Ridge with 819 polynomial columns against alpha from 0.0001 to 10,000,000, averaged over the five folds. On the training part of the folds it rises slowly from 70.23 to 111.21 Wh. On the validation part it falls from 437.59 Wh to its lowest value, 93.43 Wh, at alpha 17,783, where the training part is 93.13, and then rises to 101.72.">
  <style>.alpha-pick { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M36 150 H288 M36 150 V14 M32 150 H36 M32 119.8 H36 M32 89.6 H36 M32 59.3 H36 M32 29.1 H36 M36 150 V154 M127.6 150 V154 M173.5 150 V154 M288 150 V154"/>
  <text class="fig-note" x="28" y="154" text-anchor="end">0</text>
  <text class="fig-note" x="28" y="123.8" text-anchor="end">100</text>
  <text class="fig-note" x="28" y="93.6" text-anchor="end">200</text>
  <text class="fig-note" x="28" y="63.3" text-anchor="end">300</text>
  <text class="fig-note" x="28" y="33.1" text-anchor="end">400</text>
  <path class="alpha-pick" d="M225 14 V150"/>
  <path class="fig-line" d="M36 128.8 L41.7 128.8 L47.5 128.8 L53.2 128.8 L58.9 128.8 L64.6 128.8 L70.4 128.8 L76.1 128.8 L81.8 128.8 L87.5 128.7 L93.3 128.7 L99 128.7 L104.7 128.7 L110.5 128.7 L116.2 128.6 L121.9 128.5 L127.6 128.5 L133.4 128.3 L139.1 128.2 L144.8 128 L150.5 127.8 L156.3 127.5 L162 127.2 L167.7 126.9 L173.5 126.5 L179.2 126.1 L184.9 125.7 L190.6 125.2 L196.4 124.7 L202.1 124.2 L207.8 123.6 L213.5 123.1 L219.3 122.5 L225 121.9 L230.7 121.2 L236.5 120.5 L242.2 119.7 L247.9 118.9 L253.6 118.2 L259.4 117.6 L265.1 117.1 L270.8 116.8 L276.5 116.6 L282.3 116.5 L288 116.4"/>
  <path class="fig-line fig-focus" d="M36 17.8 L41.7 17.7 L47.5 17.7 L53.2 17.8 L58.9 18 L64.6 18.3 L70.4 18.8 L76.1 19.3 L81.8 19.8 L87.5 20.5 L93.3 21.4 L99 22.7 L104.7 25 L110.5 28.8 L116.2 34.4 L121.9 42 L127.6 51.2 L133.4 61.3 L139.1 71.2 L144.8 80 L150.5 87.1 L156.3 93 L162 97.8 L167.7 101.8 L173.5 105.4 L179.2 108.7 L184.9 111.9 L190.6 114.7 L196.4 117.1 L202.1 119 L207.8 120.3 L213.5 121.1 L219.3 121.6 L225 121.8 L230.7 121.8 L236.5 121.6 L242.2 121.3 L247.9 120.9 L253.6 120.5 L259.4 120.2 L265.1 119.9 L270.8 119.6 L276.5 119.4 L282.3 119.3 L288 119.3"/>
  <text class="fig-text" x="42" y="46">validation</text>
  <text class="fig-note" x="42" y="121.8">training</text>
  <text class="fig-text" x="219" y="26" text-anchor="end">alpha 17,783</text>
  <text class="fig-text" x="231" y="109.8">93.43</text>
  <text class="fig-note" x="36" y="166" text-anchor="start">0.0001</text>
  <text class="fig-note" x="127.6" y="166" text-anchor="middle">1</text>
  <text class="fig-note" x="173.5" y="166" text-anchor="middle">100</text>
  <text class="fig-note" x="288" y="166" text-anchor="end">10 million</text>
  <text class="fig-note" x="288" y="180" text-anchor="end">alpha, log scale</text>
  <text class="fig-note" x="288" y="72" text-anchor="end">RMSE (Wh)</text>
</svg>
```

