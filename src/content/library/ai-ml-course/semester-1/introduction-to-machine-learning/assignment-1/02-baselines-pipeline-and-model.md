---
title: "[Draft] Q2 and Q3: baselines, the pipeline and the model"
date: 2026-12-07
description: "Two predictions that need no model set the bar: one wins on MAE and the other on RMSE. Then a pipeline fitted on the training file only, alpha chosen on folds in time order, and a Lasso model that beats both references on RMSE and loses to one of them on MAE."
---

Question 2 asks for the scores of two predictions that need no model, which of them is the stronger reference for MAE and which for RMSE, and what a negative $R^2$ says about one of them. Question 3 asks for a preprocessing pipeline, three linear models scored on the test file, how the penalty strength was chosen, which features Lasso removed, and whether the best model is a meaningful improvement over the baseline on both MAE and RMSE.

Two things make the pair harder than it looks. The two references disagree: one is better on MAE and the other on RMSE, so "does the model beat the baseline" has two answers. And every preprocessing step learns numbers from data, so each one can carry information from rows the model is later scored on.

## Q2: two predictions that need no model

The target is `energy_30min_ahead`, the energy the house uses in the 10-minute reading that comes 30 minutes later, in watt-hours (Wh). A baseline is a prediction that takes no learning, and a model is worth having only if it does better. The assignment gives two.

```python
# persistence: energy in 30 minutes = energy now
pred_persistence = test["current_energy"]

# always the mean of the training target
pred_mean = np.full(len(test), train["energy_30min_ahead"].mean())
```

`np.full(n, v)` makes an array of `n` copies of `v`, here the training mean, 98.0 Wh. The mean comes from the training file because a reference, like a model, may not look at the test target.

Each is scored with the three numbers from [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/): MAE is the average size of the misses, RMSE squares the misses before averaging and takes the root, and $R^2$ compares the squared error with that of a flat line at the mean.

- Persistence: MAE 41.73 Wh, RMSE 96.98 Wh, $R^2 = -0.135$.
- Training mean: MAE 52.68 Wh, RMSE 91.05 Wh, $R^2 = -0.0003$.

Persistence is the stronger reference for MAE and the training mean for RMSE. A model has to beat persistence on MAE and the training mean on RMSE before it is better than both.

## Why the two metrics disagree

The way in is to look at one burst of demand in the test file and at what each reference predicts around it.

```figure
burst
One burst on 8 May. The persistence prediction is the actual line 30 minutes late, so it misses twice: by 330 Wh when the burst starts and by 350 Wh after it has ended.
```

In the quiet rows on the right persistence is off by 0 to 10 Wh. The training mean, the dashed line, misses the burst once and is off by about 40 to 50 Wh in every quiet row, because the mean (98 Wh) sits well above a typical reading: the median target is 60 Wh ([Q1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/)).

The whole test file shows the same two facts.

```figure
errs
Share of the 3,947 test rows, per 100, on one scale. Persistence is within 10 Wh far more often, and it is also off by more than 200 Wh more often.
```

MAE gives every row the same weight, so the many quiet rows decide it, and persistence wins. RMSE squares each miss first, so a miss of 350 Wh counts as much as 1,225 misses of 10 Wh. For both references about three quarters of the squared error comes from the worst 5 percent of rows, so the few large misses decide RMSE. Persistence makes more of them: 249 rows off by more than 200 Wh, against 183. A constant equal to the mean is also the constant with the smallest squared error, which is why the mean is hard to beat on RMSE.

## What the negative R-squared says

$R^2$ is 1 minus the model's squared error divided by the squared error of always predicting the mean of the test target. It is negative when the model's squared error is the larger of the two. For persistence, $R^2 = -0.135$: it has about 13.5 percent more squared error than that one constant. By squared error, copying the current reading is worse than ignoring it. The current reading is a poor guess whenever use is about to change, and the changes are what a forecast for planning has to catch.

The training mean's $R^2$ is almost exactly zero, which says that the training mean (98.0 Wh) is almost the same as the test mean.

## Q3: which columns go in

Five columns are never features.

```python
DROP_COLS = ["record_id", "rv1", "rv2",
             "energy_efficiency_index", TARGET]
```

`record_id` is a row number, and `rv1` and `rv2` are random numbers. `energy_efficiency_index` is known only at the end of the 30-minute window, so it would leak the answer ([Q7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/05-the-r2-that-was-too-good/)). The timestamp `date` stays for now, because it is turned into features next.

## The timestamp becomes seven features

A linear model cannot use a timestamp as it is, so the first check is how the target changes over the day.

```figure
hours
Mean target by hour of day in the training file, in Wh. There are two rises a day: a broad one in the morning and a sharper one at 18:00.
```

`add_time_features` replaces `date` with the seven columns in `TIME_FEATURES`. The hour, with minutes as a fraction ($h$ is 17.5 at 17:30), is written as a point on a circle:

$$
\begin{aligned}
\text{hour\_sin} &= \sin\!\left(\frac{2\pi h}{24}\right) \\
\text{hour\_cos} &= \cos\!\left(\frac{2\pi h}{24}\right)
\end{aligned}
$$

A plain number from 0 to 23 would put 23:50 and 00:00 at opposite ends, and on the circle they are neighbours. One sine and cosine pair can draw only one rise and one fall a day. The figure has two, so a second pair, `hour2_sin` and `hour2_cos`, uses $4\pi h / 24$ and goes round twice a day. The day of the week gets a pair of its own, `dow_sin` and `dow_cos`, and `is_weekend` is 1 on Saturday and Sunday.

Month and day of year are left out. The training file runs from 11 January to 30 April at 07:10, and the test file from 30 April at 07:50 to 27 May. All but 97 of the test rows fall in May, a month the training file never saw, so a month feature would take a value the model never learned from.

`make_X` does both steps: it drops `DROP_COLS` and calls `add_time_features`. The result has 35 columns.

## One pipeline for gaps, scale and categories

```figure
pipe
The columns split by type, each side is prepared its own way, and the two sides join again in front of the model.
```

```python
def build_preprocessor(X):
    num_cols = X.select_dtypes(include="number").columns.tolist()
    cat_cols = X.select_dtypes(exclude="number").columns.tolist()
    return ColumnTransformer([
        ("num", make_pipeline(SimpleImputer(strategy="median"),
                              StandardScaler()), num_cols),
        ("cat", make_pipeline(SimpleImputer(strategy="most_frequent"),
                              OneHotEncoder(handle_unknown="ignore")), cat_cols)],
        verbose_feature_names_out=False)

def make_pipe(X, model):
    return Pipeline([("prep", build_preprocessor(X)), ("model", model)])
```

`select_dtypes` returns the columns of a given type, so the function still works when a later question adds or removes a column. Here the two columns that are not numbers are `occupancy_level` and `tariff_band`. `ColumnTransformer` sends each list of columns through its own steps and puts the results side by side, and `verbose_feature_names_out=False` keeps each output column's plain name (`T3`, not `num__T3`).

- **Numeric columns.** `SimpleImputer(strategy="median")` fills each gap with the column's median, which a few extreme readings do not move ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)). The faulty readings that Q1 set to missing are filled here too. `StandardScaler` then gives each column mean 0 and standard deviation 1 ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). Ridge and Lasso penalise the size of each weight, and a weight's size depends on its column's units, so without scaling the penalty would fall unevenly.
- **Categorical columns.** Gaps get the most frequent category, since a median of words does not exist. `OneHotEncoder` turns each category into its own column of 0 and 1 ([Feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)). These columns are not scaled. With `handle_unknown="ignore"`, a category that training never had becomes all zeros instead of an error.

`Pipeline` chains the preprocessing and the model into one object with one `fit` and one `predict`.

## Why every step is fitted on the training file only

Each step learns numbers when it is fitted: 33 medians, 33 means and standard deviations, the list of categories, and then the model's weights. Because everything is inside one `Pipeline`, calling `fit(X_train, y_train)` learns all of them from the training file, and `predict(X_test)` only applies them ([From a notebook to a full pipeline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/)). The same holds inside cross-validation: each fold refits the whole pipeline on that fold's training rows, so the rows it is scored on never contribute to a median or a scale.

## Folds in time order

The penalty strength `alpha` is a setting chosen before training ([Ridge and Lasso in practice](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/)). The test file cannot choose it, so it is chosen by cross-validation on the training file, which splits the rows into blocks called folds and scores each fold with a model trained on other rows ([Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)). The decision here is how to cut the folds.

```figure
folds
TimeSeriesSplit(5): every fold is scored on the 2,630 rows that come right after the rows it trained on. In a shuffled fold the scored rows lie between training rows.
```

The folds should copy how the model will be used: trained on January to April, then asked about May. `TimeSeriesSplit(n_splits=5)` does that, since every fold trains on earlier weeks and is scored on the weeks after them. It cuts the rows by position and never reads the dates, so the rows must be in time order, which the notebook checks (it prints `True`).

Shuffled folds would go wrong in two ways. Neighbouring rows, 10 minutes apart, are near copies: room temperatures hardly move, and two neighbouring targets come from the same quiet stretch or the same burst. A shuffled fold trains on a scored row's neighbours on both sides, so its score can come out too good. It also trains on rows from every week, so it cannot show that a relationship learned in winter stops holding in spring, the likely reason Lasso drops the room and weather readings (below). With shuffled folds (`KFold(5, shuffle=True, random_state=42)`) the same search picks much weaker penalties: alpha 0.1 for Lasso instead of 1.78, and 100 for Ridge instead of 1,778.

## Choosing alpha

```python
tscv = TimeSeriesSplit(n_splits=5)
ALPHAS = np.logspace(-4, 4, 33)
search = GridSearchCV(make_pipe(X_train, Lasso(max_iter=50_000)),
                      {"model__alpha": ALPHAS}, cv=tscv,
                      scoring="neg_root_mean_squared_error")
search.fit(X_train, y_train)
```

`np.logspace(-4, 4, 33)` gives 33 values from 0.0001 to 10,000, four per factor of 10. The grid is on a log scale because the useful alpha could lie anywhere across eight factors of 10. `GridSearchCV` fits the pipeline for every alpha on every fold, 165 fits, averages the five scores for each alpha, keeps the best, and refits it on the whole training file. `model__alpha` means the parameter `alpha` of the step named `model`. The score is RMSE with a minus sign, because scikit-learn always looks for the highest score.

`max_iter=50_000` raises the cap on rounds of coordinate descent, the method scikit-learn uses to fit Lasso: it adjusts one weight at a time, round after round, until the weights stop changing. At small alphas the default cap of 1,000 rounds can end before they settle. The same search with `Ridge()` chooses Ridge's alpha. Linear has no alpha: `cross_val_score` scores it on the same five folds, and the mean of the five scores is 93.57.

RMSE is the score for two reasons. The models are fitted by least squares, so RMSE judges them on the error they minimise. And RMSE weights the large misses at demand peaks, which are the costly ones for energy planning.

```figure
alpha
Mean RMSE over the five folds, in Wh, against alpha. Each curve has its lowest point inside the grid, with the error rising on both sides of it.
```

| Model | Chosen alpha | Mean CV RMSE (Wh) |
| --- | --- | --- |
| Linear | none | 93.57 |
| Ridge | 1,778 | 90.20 |
| Lasso | 1.78 | 89.62 |

At a tiny alpha both models are the same as Linear. A lowest point at either end of the grid would mean the grid was too narrow; both lie inside it. From alpha 56 upward Lasso has set every weight to zero and predicts a constant, which is the flat stretch at 102.03.

The two alphas cannot be compared with each other. scikit-learn's Ridge adds its penalty to the squared error summed over all rows, and its Lasso adds it to half the mean squared error, so the same number means a very different strength in each.

## What Lasso set to zero

Lasso's penalty can push a weight to exactly zero, which removes the feature ([Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)). To see which, the fitted weights are matched to the names of the 39 columns that leave the preprocessor:

```python
lasso = search.best_estimator_
names = lasso.named_steps["prep"].get_feature_names_out()
coef = pd.Series(lasso.named_steps["model"].coef_, index=names)
print(", ".join(coef.index[coef == 0]))
```

`best_estimator_` is the pipeline refitted at the chosen alpha, and `named_steps` picks a step by name. `get_feature_names_out()` gives the 39 column names in the order of the weights in `coef_`. The `pd.Series` pairs each name with its weight, like a map, and `coef == 0` keeps the names whose weight is exactly zero. At alpha 1.78 Lasso set 28 of the 39 weights to zero:

- every room temperature except `T3`, and all eight room humidities;
- the outdoor sensors `T6` and `RH_6`, and `T_out`, `Press_mm_hg`, `RH_out`, `Visibility` and `Tdewpoint` from the airport weather station;
- all three `occupancy_level` columns;
- `dow_cos` and `is_weekend`;
- `tariff_band_standard`. This one is not a real removal: the three tariff columns always add up to 1, so with `peak` and `off_peak` kept, `standard` is the band the other two are measured from.

It kept 11. The numeric columns were scaled, so their weights are in Wh per standard deviation and can be compared with each other: `current_energy` 34.77, `hour_cos` −16.78, `hour_sin` −8.28, `lights` 6.63, `T3` 3.99, and four smaller ones (`hour2_cos`, `dow_sin`, `hour2_sin`, `Windspeed`). The tariff columns stay 0 or 1, so each weight is the Wh added in that band, compared with the standard band: the model adds 18.17 Wh in the peak band and takes off 0.72 Wh in the off-peak band. The model is built from the current energy, the time of day and the tariff band.

Leaving those two columns unscaled means the penalty falls a little unevenly on them. A column of 0 and 1 has a standard deviation below 1 (0.373 for peak, 0.493 for off-peak), so it needs a larger weight for the same effect and pays more penalty: per standard deviation the peak weight would be about 6.8 Wh, close to `lights`. One-hot columns are often left unscaled all the same, so that their weights read as Wh per band.

The peak column was kept because the tariff band follows the clock: every hour has one band, the same in both files, and peak covers 17:00 to 21:00 ([Q4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/03-one-change-at-a-time/)). It is a step that is 1 during the evening peak in the `hours` figure, on top of the smooth hour curves.

The notebook gives likely reasons, not proven ones. Room and weather readings change mainly with the season, so a relationship learned in the colder early weeks does not hold in the later folds. Occupancy probably went because the hour features and the tariff band already carry the same daily pattern.

## The results, and the model selected

```figure
scores
Test-file scores, where lower is better. The dashed line in each panel is the stronger reference: persistence for MAE, the training mean for RMSE. The Lasso bar stops well short of the line on RMSE and runs just past it on MAE.
```

| Model | MAE (Wh) | RMSE (Wh) | R² |
| --- | --- | --- | --- |
| Linear | 41.35 | 79.74 | 0.233 |
| Ridge | 41.52 | 79.37 | 0.240 |
| Lasso | 43.44 | 79.95 | 0.229 |

The scores of the two references are under Q2. Lasso is the selected model because it had the lowest cross-validation RMSE on the training file (89.62). The test file played no part in the choice. On the test file Ridge is slightly ahead, and choosing Ridge for that reason was rejected: picking by test score uses the test file to make a choice, so the test score would stop being a fair estimate. The three models are within 0.6 Wh of each other on test RMSE (79.37 to 79.95), so the choice changes little, and Lasso reaches its score with 11 features where the others use 39.

## Does it beat the baseline

By RMSE, yes. Lasso's 79.95 Wh is 17.03 Wh (17.6 percent) below persistence and 11.10 Wh (12.2 percent) below the training mean. Its $R^2$ is 0.229, where both references are at or below zero.

By MAE, no. Lasso's 43.44 Wh is 1.71 Wh worse than persistence (41.73), though 9.25 Wh better than the training mean. Linear and Ridge only match persistence on MAE (41.35 and 41.52). In a typical row, copying the current reading is as good as any of these models.

The reason, confirmed in [Q9](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/07-high-demand-and-deployment/), is that a least-squares model predicts the average outcome. With most readings low and a few very high, the average sits above the typical value. In the 3,622 test rows below 210 Wh (normal demand in Q9), Lasso predicts 98.99 Wh on average against an actual 72.97 Wh, too high in 87.5 percent of them, while persistence is often exactly right.

So the improvement is real and modest. The gain shows on RMSE and not on MAE, and an $R^2$ of 0.229 leaves about three quarters of the variation in the target unexplained.

## Test yourself

1. Which reference must a model beat on MAE, and which on RMSE, and why does each win its metric?
2. Persistence has $R^2 = -0.135$. Say in one sentence what that means, and why it does not make persistence useless.
3. Sketch the five folds of `TimeSeriesSplit(5)` over the training rows, and say why shuffled folds would be the wrong test here.
4. A colleague computes the medians and the scaling from the training and test files together "to have more data". What goes wrong?
5. Lasso was selected, but Ridge has the lower test RMSE. Why was Ridge not chosen, and is Lasso better than persistence?

> **Answers.**
>
> 1. Persistence on MAE (41.73 Wh against 52.68), because it is close in the many quiet rows. The training mean on RMSE (91.05 against 96.98), because persistence makes more of the large misses that RMSE weights most.
> 2. Its squared error is about 13.5 percent larger than that of always predicting the test mean, because of the large misses at the start and end of each burst. In most rows it is still close, which is why it has the best MAE of the two references.
> 3. Five bars on one time axis: each fold trains from the start up to a point and is scored on the block right after it. A shuffled fold would score the model on rows whose neighbours 10 minutes away it trained on, and would never test it on weeks after the ones it learned from.
> 4. The test rows help to set the numbers the model is built on, so the test score no longer measures rows the model has not seen.
> 5. The model is chosen by cross-validation RMSE on the training file, where Lasso was lowest. Choosing by test score would use the test file to make a choice. Lasso beats persistence on RMSE (79.95 against 96.98 Wh) and not on MAE (43.44 against 41.73).

## Figures

```html figure=burst
<svg viewBox="0 0 300 232" role="img" aria-label="Energy use on 8 May from 09:50 to 11:40, in the test file. The actual use sits near 50 to 80 Wh, jumps to 410 Wh at 10:00, and is back to 50 Wh by 10:20. The persistence prediction is the same line 30 minutes late: it is 80 Wh at 10:00, a miss of 330 Wh, and 410 Wh at 10:30 when the actual use is 60 Wh, a miss of 350 Wh. In the quiet rows it misses by 0 to 30 Wh. The training mean is a flat line at 98 Wh.">
  <style>.burst-dot { fill: var(--muted); } .burst-ring { fill: var(--bg); stroke: var(--accent); } .burst-bar { fill: var(--accent); } .burst-dash { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M34 124.0 H292 M34 124.0 V24"/>
  <text class="fig-note" x="30" y="39.1" text-anchor="end">400</text>
  <text class="fig-note" x="30" y="128" text-anchor="end">0</text>
  <path class="fig-line burst-dash" d="M34 102.2 H292"/>
  <text class="fig-note" x="290" y="97.2" text-anchor="end">training mean 98</text>
  <path class="fig-line" d="M40 106.2 L62.5 32.9 L85 84 L107.5 112.9 L130 110.7 L152.5 112.9 L175 110.7 L197.5 112.9 L220 112.9 L242.5 112.9 L265 112.9 L287.5 110.7"/>
  <path class="fig-line fig-focus" d="M40 110.7 L62.5 106.2 L85 106.2 L107.5 106.2 L130 32.9 L152.5 84 L175 112.9 L197.5 110.7 L220 112.9 L242.5 110.7 L265 112.9 L287.5 112.9"/>
  <circle class="burst-dot" cx="40" cy="106.2" r="2.5"/>
  <circle class="burst-dot" cx="62.5" cy="32.9" r="2.5"/>
  <circle class="burst-dot" cx="85" cy="84" r="2.5"/>
  <circle class="burst-dot" cx="107.5" cy="112.9" r="2.5"/>
  <circle class="burst-dot" cx="130" cy="110.7" r="2.5"/>
  <circle class="burst-dot" cx="152.5" cy="112.9" r="2.5"/>
  <circle class="burst-dot" cx="175" cy="110.7" r="2.5"/>
  <circle class="burst-dot" cx="197.5" cy="112.9" r="2.5"/>
  <circle class="burst-dot" cx="220" cy="112.9" r="2.5"/>
  <circle class="burst-dot" cx="242.5" cy="112.9" r="2.5"/>
  <circle class="burst-dot" cx="265" cy="112.9" r="2.5"/>
  <circle class="burst-dot" cx="287.5" cy="110.7" r="2.5"/>
  <circle class="burst-ring" cx="40" cy="110.7" r="2.5"/>
  <circle class="burst-ring" cx="62.5" cy="106.2" r="2.5"/>
  <circle class="burst-ring" cx="85" cy="106.2" r="2.5"/>
  <circle class="burst-ring" cx="107.5" cy="106.2" r="2.5"/>
  <circle class="burst-ring" cx="130" cy="32.9" r="2.5"/>
  <circle class="burst-ring" cx="152.5" cy="84" r="2.5"/>
  <circle class="burst-ring" cx="175" cy="112.9" r="2.5"/>
  <circle class="burst-ring" cx="197.5" cy="110.7" r="2.5"/>
  <circle class="burst-ring" cx="220" cy="112.9" r="2.5"/>
  <circle class="burst-ring" cx="242.5" cy="110.7" r="2.5"/>
  <circle class="burst-ring" cx="265" cy="112.9" r="2.5"/>
  <circle class="burst-ring" cx="287.5" cy="112.9" r="2.5"/>
  <text class="fig-text" x="70.5" y="36.9">actual</text>
  <text class="fig-text" x="138" y="36.9">persistence</text>
  <text class="fig-note" x="34" y="150">persistence misses by (Wh)</text>
  <path class="fig-line" d="M34 206 H292"/>
  <rect class="burst-bar" x="34" y="203.49" width="12" height="2.51" data-value="20" data-dim="h"/>
  <rect class="burst-bar" x="56.5" y="164.51" width="12" height="41.49" data-value="330" data-dim="h"/>
  <rect class="burst-bar" x="79" y="193.43" width="12" height="12.57" data-value="100" data-dim="h"/>
  <rect class="burst-bar" x="101.5" y="202.23" width="12" height="3.77" data-value="30" data-dim="h"/>
  <rect class="burst-bar" x="124" y="162.00" width="12" height="44.00" data-value="350" data-dim="h"/>
  <rect class="burst-bar" x="146.5" y="189.66" width="12" height="16.34" data-value="130" data-dim="h"/>
  <rect class="burst-bar" x="169" y="204.74" width="12" height="1.26" data-value="10" data-dim="h"/>
  <rect class="burst-bar" x="191.5" y="204.74" width="12" height="1.26" data-value="10" data-dim="h"/>
  <rect class="burst-bar" x="236.5" y="204.74" width="12" height="1.26" data-value="10" data-dim="h"/>
  <rect class="burst-bar" x="281.5" y="204.74" width="12" height="1.26" data-value="10" data-dim="h"/>
  <text class="fig-text" x="72.5" y="174.5">330</text>
  <text class="fig-text" x="140" y="172">350</text>
  <text class="fig-note" x="62.5" y="222" text-anchor="middle">10:00</text>
  <text class="fig-note" x="130" y="222" text-anchor="middle">10:30</text>
  <text class="fig-note" x="197.5" y="222" text-anchor="middle">11:00</text>
  <text class="fig-note" x="265" y="222" text-anchor="middle">11:30</text>
</svg>
```

```html figure=errs
<svg viewBox="0 0 300 172" role="img" aria-label="Two comparisons on the 3,947 test rows, as rows per 100 on one scale. Rows predicted within 10 Wh: persistence 61 in 100, training mean 11 in 100. Rows missed by more than 200 Wh: persistence 6.3 in 100 (249 rows), training mean 4.6 in 100 (183 rows).">
  <style>.errs-per { fill: var(--accent); } .errs-mean { fill: var(--muted); fill-opacity: 0.45; }</style>
  <text class="fig-text" x="8" y="20">Within 10 Wh</text>
  <text class="fig-note" x="8" y="42">persistence</text>
  <rect class="errs-per" x="104" y="30" width="122" height="16" data-value="61" data-dim="w"/>
  <text class="fig-note" x="232" y="42">61 in 100</text>
  <text class="fig-note" x="8" y="64">training mean</text>
  <rect class="errs-mean" x="104" y="52" width="22" height="16" data-value="11" data-dim="w"/>
  <text class="fig-note" x="132" y="64">11 in 100</text>
  <text class="fig-text" x="8" y="104">Over 200 Wh off</text>
  <text class="fig-note" x="8" y="126">persistence</text>
  <rect class="errs-per" x="104" y="114" width="12.6" height="16" data-value="6.3" data-dim="w"/>
  <text class="fig-note" x="122.6" y="126">6.3 in 100</text>
  <text class="fig-note" x="8" y="148">training mean</text>
  <rect class="errs-mean" x="104" y="136" width="9.2" height="16" data-value="4.6" data-dim="w"/>
  <text class="fig-note" x="119.2" y="148">4.6 in 100</text>
</svg>
```

```html figure=hours
<svg viewBox="0 0 300 150" role="img" aria-label="Mean energy 30 minutes ahead for each hour of the day in the training file, as 24 bars. About 50 Wh from midnight to 05:00, a rise to 137 Wh at 10:00, a dip to 103 Wh at 14:00, a peak of 198 Wh at 18:00, and back to 55 Wh by 23:00.">
  <style>.hours-bar { fill: var(--muted); fill-opacity: 0.45; } .hours-peak { fill: var(--accent); }</style>
  <g data-count="24">
    <rect class="hours-bar" x="12" y="96" width="9.5" height="26" data-value="52" data-dim="h" data-item/>
    <rect class="hours-bar" x="23.5" y="97.5" width="9.5" height="24.5" data-value="49" data-dim="h" data-item/>
    <rect class="hours-bar" x="35" y="98.5" width="9.5" height="23.5" data-value="47" data-dim="h" data-item/>
    <rect class="hours-bar" x="46.5" y="98" width="9.5" height="24" data-value="48" data-dim="h" data-item/>
    <rect class="hours-bar" x="58" y="97.5" width="9.5" height="24.5" data-value="49" data-dim="h" data-item/>
    <rect class="hours-bar" x="69.5" y="95.5" width="9.5" height="26.5" data-value="53" data-dim="h" data-item/>
    <rect class="hours-bar" x="81" y="90.5" width="9.5" height="31.5" data-value="63" data-dim="h" data-item/>
    <rect class="hours-bar" x="92.5" y="80" width="9.5" height="42" data-value="84" data-dim="h" data-item/>
    <rect class="hours-bar" x="104" y="63.5" width="9.5" height="58.5" data-value="117" data-dim="h" data-item/>
    <rect class="hours-bar" x="115.5" y="65.5" width="9.5" height="56.5" data-value="113" data-dim="h" data-item/>
    <rect class="hours-peak" x="127" y="53.5" width="9.5" height="68.5" data-value="137" data-dim="h" data-item/>
    <rect class="hours-bar" x="138.5" y="57" width="9.5" height="65" data-value="130" data-dim="h" data-item/>
    <rect class="hours-bar" x="150" y="60" width="9.5" height="62" data-value="124" data-dim="h" data-item/>
    <rect class="hours-bar" x="161.5" y="61" width="9.5" height="61" data-value="122" data-dim="h" data-item/>
    <rect class="hours-bar" x="173" y="70.5" width="9.5" height="51.5" data-value="103" data-dim="h" data-item/>
    <rect class="hours-bar" x="184.5" y="65.5" width="9.5" height="56.5" data-value="113" data-dim="h" data-item/>
    <rect class="hours-bar" x="196" y="60" width="9.5" height="62" data-value="124" data-dim="h" data-item/>
    <rect class="hours-bar" x="207.5" y="34.5" width="9.5" height="87.5" data-value="175" data-dim="h" data-item/>
    <rect class="hours-peak" x="219" y="23" width="9.5" height="99" data-value="198" data-dim="h" data-item/>
    <rect class="hours-bar" x="230.5" y="56" width="9.5" height="66" data-value="132" data-dim="h" data-item/>
    <rect class="hours-bar" x="242" y="62.5" width="9.5" height="59.5" data-value="119" data-dim="h" data-item/>
    <rect class="hours-bar" x="253.5" y="78.5" width="9.5" height="43.5" data-value="87" data-dim="h" data-item/>
    <rect class="hours-bar" x="265" y="92" width="9.5" height="30" data-value="60" data-dim="h" data-item/>
    <rect class="hours-bar" x="276.5" y="94.5" width="9.5" height="27.5" data-value="55" data-dim="h" data-item/>
  </g>
  <path class="fig-line" d="M8 122.5 H292"/>
  <text class="fig-text" x="223.8" y="17" text-anchor="middle">198 at 18:00</text>
  <text class="fig-text" x="131.8" y="47.5" text-anchor="middle">137 at 10:00</text>
  <text class="fig-note" x="12" y="89.5">about 50</text>
  <text class="fig-note" x="12" y="140">00:00</text>
  <text class="fig-note" x="81" y="140">06:00</text>
  <text class="fig-note" x="150" y="140">12:00</text>
  <text class="fig-note" x="219" y="140">18:00</text>
</svg>
```

```html figure=pipe
<svg viewBox="0 0 300 286" role="img" aria-label="The pipeline as a flow from top to bottom. The feature table has 35 columns. Its 33 numeric columns go left: missing values are filled with the median, then each column is scaled to mean 0 and standard deviation 1. Its 2 categorical columns go right: missing values are filled with the most frequent category, then one-hot encoding turns them into 6 columns of 0 and 1. The two sides join into 39 columns, which go to the model: Linear, Ridge or Lasso.">
  <style>.fig-box.pipe-key { fill: var(--accent); fill-opacity: 0.12; }</style>
  <defs><marker id="pipe-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="80" y="8" width="140" height="26" rx="3" id="pipe-x"/>
  <text class="fig-note" x="150" y="25" text-anchor="middle">35 columns</text>
  <path class="fig-line" d="M120 34 L76 52" marker-end="url(#pipe-arrow)" data-to="pipe-n0"/>
  <path class="fig-line" d="M180 34 L224 52" marker-end="url(#pipe-arrow)" data-to="pipe-c0"/>
  <rect class="fig-box" x="8" y="52" width="136" height="26" rx="3" id="pipe-n0"/>
  <text class="fig-note" x="76" y="69" text-anchor="middle">33 numeric</text>
  <rect class="fig-box" x="156" y="52" width="136" height="26" rx="3" id="pipe-c0"/>
  <text class="fig-note" x="224" y="69" text-anchor="middle">2 categorical</text>
  <path class="fig-line" d="M76 78 L76 96" marker-end="url(#pipe-arrow)" data-to="pipe-n1"/>
  <path class="fig-line" d="M224 78 L224 96" marker-end="url(#pipe-arrow)" data-to="pipe-c1"/>
  <rect class="fig-box" x="8" y="96" width="136" height="38" rx="3" id="pipe-n1"/>
  <text class="fig-text" x="76" y="112" text-anchor="middle">Fill gaps</text>
  <text class="fig-note" x="76" y="126" text-anchor="middle">median</text>
  <rect class="fig-box" x="156" y="96" width="136" height="38" rx="3" id="pipe-c1"/>
  <text class="fig-text" x="224" y="112" text-anchor="middle">Fill gaps</text>
  <text class="fig-note" x="224" y="126" text-anchor="middle">most frequent</text>
  <path class="fig-line" d="M76 134 L76 152" marker-end="url(#pipe-arrow)" data-to="pipe-n2"/>
  <path class="fig-line" d="M224 134 L224 152" marker-end="url(#pipe-arrow)" data-to="pipe-c2"/>
  <rect class="fig-box" x="8" y="152" width="136" height="38" rx="3" id="pipe-n2"/>
  <text class="fig-text" x="76" y="168" text-anchor="middle">Scale</text>
  <text class="fig-note" x="76" y="182" text-anchor="middle">mean 0, sd 1</text>
  <rect class="fig-box" x="156" y="152" width="136" height="38" rx="3" id="pipe-c2"/>
  <text class="fig-text" x="224" y="168" text-anchor="middle">One-hot</text>
  <text class="fig-note" x="224" y="182" text-anchor="middle">6 columns of 0, 1</text>
  <path class="fig-line" d="M76 190 L120 208" marker-end="url(#pipe-arrow)" data-to="pipe-j"/>
  <path class="fig-line" d="M224 190 L180 208" marker-end="url(#pipe-arrow)" data-to="pipe-j"/>
  <rect class="fig-box" x="80" y="208" width="140" height="26" rx="3" id="pipe-j"/>
  <text class="fig-note" x="150" y="225" text-anchor="middle">39 columns</text>
  <path class="fig-line" d="M150 234 L150 252" marker-end="url(#pipe-arrow)" data-to="pipe-m"/>
  <rect class="fig-box fig-focus pipe-key" x="52" y="252" width="196" height="26" rx="3" id="pipe-m"/>
  <text class="fig-text" x="150" y="269" text-anchor="middle">Linear, Ridge or Lasso</text>
</svg>
```

```html figure=folds
<svg viewBox="0 0 300 196" role="img" aria-label="Five folds over the 15,782 training rows, laid out in time from 11 January to 30 April. In fold 1 the model trains on the first 2,632 rows and is scored on the next 2,630. Each later fold trains on every row before its block and is scored on the next 2,630 rows, so fold 5 trains on 13,152 rows and is scored on the last 2,630. Below, one shuffled fold for comparison: its validation rows are scattered through the whole period, each between training rows.">
  <style>.folds-train { fill: var(--muted); fill-opacity: 0.3; } .folds-val { fill: var(--accent); }</style>
  <text class="fig-note" x="30" y="16">train</text>
  <text class="fig-text" x="73.7" y="16">score</text>
  <text class="fig-note" x="20" y="33" text-anchor="end">1</text>
  <rect class="folds-train" x="30" y="22" width="43.7" height="12" data-value="2632" data-dim="w"/>
  <rect class="folds-val" x="73.7" y="22" width="43.7" height="12" data-value="2630" data-dim="w"/>
  <text class="fig-note" x="20" y="51" text-anchor="end">2</text>
  <rect class="folds-train" x="30" y="40" width="87.4" height="12" data-value="5262" data-dim="w"/>
  <rect class="folds-val" x="117.4" y="40" width="43.7" height="12" data-value="2630" data-dim="w"/>
  <text class="fig-note" x="20" y="69" text-anchor="end">3</text>
  <rect class="folds-train" x="30" y="58" width="131" height="12" data-value="7892" data-dim="w"/>
  <rect class="folds-val" x="161" y="58" width="43.7" height="12" data-value="2630" data-dim="w"/>
  <text class="fig-note" x="20" y="87" text-anchor="end">4</text>
  <rect class="folds-train" x="30" y="76" width="174.7" height="12" data-value="10522" data-dim="w"/>
  <rect class="folds-val" x="204.7" y="76" width="43.7" height="12" data-value="2630" data-dim="w"/>
  <text class="fig-note" x="20" y="105" text-anchor="end">5</text>
  <rect class="folds-train" x="30" y="94" width="218.3" height="12" data-value="13152" data-dim="w"/>
  <rect class="folds-val" x="248.3" y="94" width="43.7" height="12" data-value="2630" data-dim="w"/>
  <text class="fig-note" x="30" y="136">shuffled: one fold of five</text>
  <rect class="folds-train" x="30" y="142" width="262" height="12"/>
  <g data-count="26">
    <rect class="folds-val" x="36" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="38" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="42" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="52" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="56" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="64" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="80" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="84" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="86" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="88" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="138" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="154" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="158" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="168" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="170" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="172" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="180" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="184" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="202" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="212" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="218" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="258" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="266" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="270" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="278" y="142" width="2" height="12" data-item/>
    <rect class="folds-val" x="290" y="142" width="2" height="12" data-item/>
  </g>
  <path class="fig-line" d="M30 168.5 H292"/>
  <text class="fig-note" x="30" y="184">11 Jan</text>
  <text class="fig-note" x="292" y="184" text-anchor="end">30 Apr</text>
</svg>
```

```html figure=alpha
<svg viewBox="0 0 300 176" role="img" aria-label="Mean cross-validation RMSE against alpha, on a log scale from 0.0001 to 10,000. With a tiny alpha both Ridge and Lasso score 93.57 Wh, the same as Linear. The Lasso curve falls to its lowest point, 89.62 Wh, at alpha 1.78, then climbs to 102.03 Wh from alpha 56 on, where every weight is zero. The Ridge curve falls later, to 90.20 Wh at alpha 1,778, and rises again after it.">
  <style>.alpha-dash { stroke-dasharray: 3 3; } .alpha-min { fill: var(--accent); } .alpha-ring { fill: var(--bg); stroke: var(--muted); }</style>
  <path class="fig-line" d="M36 152 H290 M36 152 V16"/>
  <text class="fig-note" x="31" y="130.5" text-anchor="end">90</text>
  <text class="fig-note" x="31" y="88" text-anchor="end">95</text>
  <text class="fig-note" x="31" y="45.5" text-anchor="end">100</text>
  <path class="fig-line alpha-dash" d="M36 96.1 H290"/>
  <path class="fig-line" d="M36 96.1 L43.9 96.1 L51.9 96.1 L59.8 96.1 L67.8 96.1 L75.7 96.1 L83.6 96.1 L91.6 96.1 L99.5 96.1 L107.4 96.2 L115.4 96.2 L123.3 96.2 L131.2 96.3 L139.2 96.4 L147.1 96.6 L155.1 96.9 L163 97.4 L170.9 98.2 L178.9 99.4 L186.8 101 L194.8 102.8 L202.7 104.6 L210.6 106.5 L218.6 108.7 L226.5 111.5 L234.4 114.9 L242.4 118.6 L250.3 121.8 L258.2 124.2 L266.2 124.8 L274.1 122.9 L282.1 117.2 L290 107.2"/>
  <path class="fig-line fig-focus" d="M36 96.1 L43.9 96.1 L51.9 96.2 L59.8 96.2 L67.8 96.2 L75.7 96.3 L83.6 96.4 L91.6 96.6 L99.5 97 L107.4 97.7 L115.4 98.9 L123.3 100.9 L131.2 104.3 L139.2 109 L147.1 115.2 L155.1 123.1 L163 126.8 L170.9 129.7 L178.9 128.8 L186.8 125.9 L194.8 119.1 L202.7 101.1 L210.6 73.5 L218.6 24.3 L226.5 24.3 L234.4 24.3 L242.4 24.3 L250.3 24.3 L258.2 24.3 L266.2 24.3 L274.1 24.3 L282.1 24.3 L290 24.3"/>
  <circle class="alpha-min" cx="170.9" cy="129.7" r="3"/>
  <circle class="alpha-ring" cx="266.2" cy="124.8" r="3"/>
  <text class="fig-text" x="170.9" y="147" text-anchor="middle">Lasso 89.62</text>
  <text class="fig-note" x="292" y="147" text-anchor="end">Ridge 90.20</text>
  <text class="fig-note" x="46" y="90.1">Linear 93.57</text>
  <text class="fig-note" x="290" y="40.2" text-anchor="end">all zero</text>
  <text class="fig-note" x="30" y="168" text-anchor="start">0.0001</text>
  <text class="fig-note" x="99.5" y="168" text-anchor="middle">0.01</text>
  <text class="fig-note" x="163" y="168" text-anchor="middle">1</text>
  <text class="fig-note" x="226.5" y="168" text-anchor="middle">100</text>
  <text class="fig-note" x="292" y="168" text-anchor="end">10,000</text>
</svg>
```

```html figure=scores
<svg viewBox="0 0 300 232" role="img" aria-label="Test-file scores as two sets of bars. MAE in Wh: persistence 41.73, training mean 52.68, Linear 41.35, Ridge 41.52, Lasso 43.44; a line marks the stronger reference, persistence, and the Lasso bar ends 1.71 Wh past it. RMSE in Wh: persistence 96.98, training mean 91.05, Linear 79.74, Ridge 79.37, Lasso 79.95; a line marks the stronger reference, the training mean, and all three model bars end about 11 Wh short of it.">
  <style>.scores-bar { fill: var(--muted); fill-opacity: 0.45; } .scores-pick { fill: var(--accent); } .scores-dash { stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="18">MAE, Wh</text>
  <text class="fig-note" x="8" y="37">Persistence</text>
  <rect class="scores-bar" x="100" y="26" width="62.6" height="13" data-value="41.73" data-dim="w"/>
  <text class="fig-note" x="292" y="37" text-anchor="end">41.73</text>
  <text class="fig-note" x="8" y="55">Training mean</text>
  <rect class="scores-bar" x="100" y="44" width="79" height="13" data-value="52.68" data-dim="w"/>
  <text class="fig-note" x="292" y="55" text-anchor="end">52.68</text>
  <text class="fig-note" x="8" y="73">Linear</text>
  <rect class="scores-bar" x="100" y="62" width="62" height="13" data-value="41.35" data-dim="w"/>
  <text class="fig-note" x="292" y="73" text-anchor="end">41.35</text>
  <text class="fig-note" x="8" y="91">Ridge</text>
  <rect class="scores-bar" x="100" y="80" width="62.3" height="13" data-value="41.52" data-dim="w"/>
  <text class="fig-note" x="292" y="91" text-anchor="end">41.52</text>
  <text class="fig-note" x="8" y="109">Lasso</text>
  <rect class="scores-pick" x="100" y="98" width="65.2" height="13" data-value="43.44" data-dim="w"/>
  <text class="fig-text" x="292" y="109" text-anchor="end">43.44</text>
  <path class="fig-line scores-dash" d="M162.6 22 V115"/>
  <text class="fig-text" x="8" y="134">RMSE, Wh</text>
  <text class="fig-note" x="8" y="153">Persistence</text>
  <rect class="scores-bar" x="100" y="142" width="145.5" height="13" data-value="96.98" data-dim="w"/>
  <text class="fig-note" x="292" y="153" text-anchor="end">96.98</text>
  <text class="fig-note" x="8" y="171">Training mean</text>
  <rect class="scores-bar" x="100" y="160" width="136.6" height="13" data-value="91.05" data-dim="w"/>
  <text class="fig-note" x="292" y="171" text-anchor="end">91.05</text>
  <text class="fig-note" x="8" y="189">Linear</text>
  <rect class="scores-bar" x="100" y="178" width="119.6" height="13" data-value="79.74" data-dim="w"/>
  <text class="fig-note" x="292" y="189" text-anchor="end">79.74</text>
  <text class="fig-note" x="8" y="207">Ridge</text>
  <rect class="scores-bar" x="100" y="196" width="119.1" height="13" data-value="79.37" data-dim="w"/>
  <text class="fig-note" x="292" y="207" text-anchor="end">79.37</text>
  <text class="fig-note" x="8" y="225">Lasso</text>
  <rect class="scores-pick" x="100" y="214" width="119.9" height="13" data-value="79.95" data-dim="w"/>
  <text class="fig-text" x="292" y="225" text-anchor="end">79.95</text>
  <path class="fig-line scores-dash" d="M236.6 138 V231"/>
</svg>
```

