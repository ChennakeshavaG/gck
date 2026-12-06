---
title: "[Draft] Q9 and Q10: high demand, and whether to deploy"
date: 2026-12-07
description: "Split at 210 Wh, the test rows show two different errors that the overall scores average together: on average Lasso predicts 26 Wh too high in normal rows and 191 Wh too low in high-demand rows. That decides the recommendation: not yet, for planning peaks."
---

Question 9 splits the test rows at 210 Wh into normal and high demand, asks for the MAE, the RMSE and the mean signed error (the average of prediction minus actual) of the selected model and of the baseline in each group, and asks whether the overall MAE or RMSE describes the model well. Question 10 asks for a recommendation of at most 150 words on whether to deploy the model, giving the model selected, the result that supports it, one limitation and one improvement to try next.

The selected model is the Lasso model of [Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/), chosen by cross-validation on the training file, and the baseline is persistence from Q2: the energy in 30 minutes is predicted to equal the energy now. Reading the Q9 numbers is the hard part, because the model makes two different errors and one overall number averages them into something that describes neither. In Q10 the hard part is the limit: 150 words hold about four of the results that nine questions produced.

## The way in: each prediction beside what happened

A score says how large the misses are, not where they are, so the first step is to plot every prediction against the value that was measured.

```figure
scatter
Every eighth test row, 494 of them: most dots left of 210 Wh lie above the diagonal (predicted too high), and the squares right of it lie far below. The rings, the means of five bands of actual energy over all test rows, stay almost flat.
```

A row on the diagonal was predicted exactly. The actual values reach 850 Wh in the whole test file, and the predictions stay between 37 and 372 Wh. The rings are the means of five bands of actual energy (below 50, 50 to 99, 100 to 209, 210 to 399, and 400 Wh or more): the mean actual rises from 37 to 525 Wh, and the mean prediction only from 74 to 172 Wh, then falls to 152 Wh. A good model's points would follow the diagonal.

The line at 210 Wh is the 90th percentile of the training target ([Q1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/)). It comes from the training file, so the test target plays no part in setting the line; the test target only decides which group each test row falls in. In the test file 325 of the 3,947 rows are high demand, 8.2 percent, and 3,622 are normal.

## Three numbers for each group

A short version of the notebook's Q9 code, for the selected model:

```python
HIGH = 210
high = (y_test >= HIGH).to_numpy()
groups = {"normal": ~high, "high": high}

results = {}
for name, mask in groups.items():
    mae, rmse, _ = report(y_test[mask], pred_best[mask])
    signed = (pred_best[mask] - y_test[mask]).mean()
    results[name] = (mae, rmse, signed)
```

`y_test >= HIGH` compares every row with 210 and gives a column of `True` and `False`, called a mask. Indexing with a mask, as in `pred_best[mask]`, keeps the rows where it is `True`, and `~` flips it. `report` is the assignment's function that returns MAE, RMSE and $R^2$, explained in [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/). The line that sets `signed` is the new number:

$$
\text{mean signed error} = \frac{1}{n} \sum_{i=1}^{n} \left( \hat{y}^{(i)} - y^{(i)} \right)
$$

Here $n$ is the number of rows in the group, $\hat{y}^{(i)}$ is the prediction for row $i$ and $y^{(i)}$ is the actual value. It is the MAE formula without the absolute value bars. The order is prediction minus actual, so a negative value means the prediction is too low on average.

Lasso, the selected model, with every value in Wh:

| Group | MAE | Mean signed error | RMSE |
| --- | --- | --- | --- |
| Normal | 29.74 | $+26.02$ | 39.58 |
| High | 196.15 | $-191.32$ | 245.30 |
| All | 43.44 | $+8.12$ | 79.95 |

Persistence, the baseline:

| Group | MAE | Mean signed error | RMSE |
| --- | --- | --- | --- |
| Normal | 24.86 | $+11.70$ | 59.65 |
| High | 229.75 | $-132.58$ | 273.07 |
| All | 41.73 | $-0.18$ | 96.98 |

In the normal rows the actual energy averages 73.0 Wh and Lasso predicts 99.0 Wh on average. In the high-demand rows the actual energy averages 357.3 Wh and Lasso predicts 165.9 Wh.

## What the sign adds

```figure
signed
Mean signed error in Wh. Lasso is 26 Wh too high in the normal rows and 191 Wh too low in the high-demand rows. Over all rows the two nearly cancel, and the bar almost disappears.
```

MAE and RMSE remove the sign of a miss before they average, MAE with the absolute value and RMSE by squaring, so they say how far the predictions are from the truth and not on which side. The mean signed error keeps the sign: misses in opposite directions cancel, and what remains is the part of the error that goes one way. For Lasso that part is large in both groups: the predictions are too high on average in the normal rows, and far too low at the peaks.

The mean signed error is read beside the MAE of the same rows. Its size is never larger than the MAE, and the two are equal only when every miss has the same sign.

- **Lasso, high demand.** MAE is 196.15 and the mean signed error is $-191.32$. The two are almost the same size, so almost every miss is on the low side: the prediction is too low in 92.6 percent of these rows.
- **Persistence, high demand.** MAE is 229.75 and the mean signed error is $-132.58$. The misses are larger and less one-sided: too low in 69.5 percent of the rows, too high in 29.5 percent, and exact in 3 rows.

## Why the model lands between the two levels

```figure
mean
A made-up case: ten rows that look the same to a model. The one prediction with the smallest squared error is their mean, 94 Wh. It is 34 Wh too high for nine rows and 306 Wh too low for one.
```

Lasso is fitted by making the squared error on the training rows as small as it can, with a penalty on the weights ([Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)). When several rows look the same to a model, it has to give them one prediction, and the prediction with the smallest squared error is the mean of their outcomes. In the figure, nine rows end at 60 Wh and one at 400 Wh, so the mean is $(9 \times 60 + 400) / 10 = 94$ Wh.

Predicting 60 Wh would be exact for nine rows, and it is still worse by squared error. The one miss of 340 Wh costs $340^2 = 115{,}600$, and the mean costs $9 \times 34^2 + 306^2 = 104{,}040$ in total. Squaring makes one large miss so expensive that the prediction moves towards the rare row. The result has the pattern of the Lasso table: a small error on the high side in the many rows, a large error on the low side in the few, and a mean signed error over all ten of $(9 \times 34 - 306) / 10 = 0$.

The ten rows cancel to exactly 0, and so do Lasso's training rows, because a least-squares fit with an intercept makes its errors cancel on the rows it was fitted on. The test file is a later month, May, where they cancel only in part, to $+8.12$ Wh.

Part of the split comes from how the groups are made. The test target decides the group, so the high-demand group holds the rows that turned out high. A prediction that cannot see a peak coming sits below those rows and above the quiet ones, as 94 Wh sits between 60 and 400. Even the best prediction these features allow would still be too low on average in the high group and too high in the normal group; only features that knew which rows will pass 210 Wh would remove the split. So the split is no sign that the model is too simple: Q5 and Q6 made it more complex, and every score got worse.

A model can tell the two kinds of row apart only as far as its features can. Even on its own training rows, plain Linear regression with these features reaches an $R^2$ of only 0.265, about a quarter of the variation (check (f) in [Q7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/05-the-r2-that-was-too-good/)). The features say when a peak is more likely, not whether one is coming or how large it will be. The current energy, the feature with the largest weight in the model, also explains why the last ring falls: 30 minutes before a peak of 400 Wh or more it averages 180 Wh (median 110), against 244 Wh (median 170) before a peak of 210 to 399 Wh. The largest peaks more often start from a quiet reading.

Lasso's penalty keeps predictions closer to the average, so it could add to the flattening. The notebook does not test this, but its numbers point one way: on the training rows Lasso reaches an $R^2$ of 0.251, close to the 0.265 of Linear regression with no penalty. A refit of the Q3 Linear model (not in the notebook) predicts even lower at the peaks, 162.3 Wh on average against Lasso's 165.9 and at most 336 Wh against 372. In the normal rows its mean signed error is $+18.4$ Wh against $+26.0$, so the penalty adds some of the over-prediction there.

## What the overall scores hide

```figure
share
Lasso on the test file. The high-demand rows are 8.2 percent of the rows. They supply 37.2 percent of the absolute error and 77.5 percent of the squared error.
```

Neither overall score describes the model well. Each averages two different errors, and each is decided by a different group.

- **The overall mean signed error is $+8.12$ Wh**, which looks as if the predictions were right on average. The 3,622 normal rows are too high by 94,235 Wh in total, and the 325 high-demand rows are too low by 62,179 Wh. The difference, 32,057 Wh, spread over 3,947 rows is 8.12 Wh. Two large one-sided errors in opposite directions cancel.
- **The overall MAE of 43.44 Wh** lies between 29.74 and 196.15 and fits neither group. MAE counts every row once, so the normal rows decide most of it: the high-demand rows give 37.2 percent of the absolute error.
- **The overall RMSE of 79.95 Wh** is decided mostly by the high-demand rows, which give 77.5 percent of the squared error. It still does not show that the RMSE at the peaks is 245.30 Wh.

The comparison with persistence also changes with the group. In the normal rows persistence has the lower MAE (24.86 against 29.74) and the higher RMSE (59.65 against 39.58): just after a burst ends it still predicts the high reading, the second miss in the burst figure of [Q2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/). In the high-demand rows Lasso is better on both. So persistence's lower overall MAE comes from the normal rows only, and Lasso's lower overall RMSE from both groups.

## What a planner would get

The prediction is meant for planning energy use, and the direction of a miss decides what it costs. A prediction that is on average 26 Wh too high in quiet periods leaves energy to spare; one that is 191 Wh too low at peaks means energy that was not planned for. The notebook counts what a plan would see in the high-demand rows.

| In the test file | Lasso | Persistence |
| --- | --- | --- |
| Predicted energy in the high-demand rows, as a share of the energy used | 46.4 % | 62.9 % |
| High-demand rows predicted at 210 Wh or more, of 325 | 64 | 138 |
| Normal rows predicted at 210 Wh or more, of 3,622 | 57 | 185 |

A plan built on Lasso would cover less than half of the energy used in high-demand periods, and the prediction reaches 210 Wh in about one high-demand row in five. Persistence reaches 210 Wh more often, but only when the current reading is already that high, and it also does so in 185 normal rows, about three times Lasso's 57.

## Q10: what the earlier questions settled

Each earlier question settled something the recommendation relies on.

| Question | What it settled |
| --- | --- |
| [Q1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/) | The target is skewed (median 60 Wh, mean 98 Wh), and its bursts up to 1,080 Wh are real appliance use. |
| [Q2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/) | The bar to clear: persistence on MAE (41.73), the training mean on RMSE (91.05). |
| [Q3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/02-baselines-pipeline-and-model/) | Lasso, chosen on the training file. Test RMSE 79.95, $R^2$ 0.229, MAE 43.44. |
| [Q4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/03-one-change-at-a-time/) | No preprocessing change lowers the cross-validation RMSE. The log target lowers MAE and makes the peaks worse. |
| [Q5 and Q6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/04-polynomial-features/) | Polynomial features make every score worse. |
| [Q7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/05-the-r2-that-was-too-good/) | An $R^2$ of 0.997 came from a column not known at prediction time. The honest score is 0.229. |
| [Q8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/06-dropping-rows-and-outliers/) | Removing target outliers removes the peaks from training: high-demand MAE rises from 196 to 261 Wh. |
| Q9 | On average the model is 191 Wh too low at the peaks. |

The model was chosen and scored fairly (Q3, Q7), it beats both baselines on RMSE (Q2, Q3), and it fails at the peaks it is meant to help plan for (Q1, Q9). That gives the decision: not yet for planning peak demand, and at most a trial beside persistence. A plain "no" would ignore the 17.6 percent lower RMSE; a plain "yes" would rest on overall scores that Q9 showed to be averages of two different errors.

The table also points to the improvement. Q4, Q5 and Q8 changed the preprocessing, the complexity and the training rows, never adding new information. None lowered the RMSE, which the peaks dominate, and where the peaks were measured (the log target in Q4, and Q8) they got worse. What is left is new information. The model sees the energy at one moment, `current_energy`, and nothing about whether use has been rising or falling; the energy 10 to 60 minutes earlier would show that. Such features must be built from past rows only, because a feature taken from a later row would contain the target (Q7), and the high-demand error is the number to check.

## Fitting it into 150 words

```figure
budget
The four parts of the answer and the words each one takes. Together they use 145 of the 150 allowed.
```

The answer in the notebook:

> **The Q10 answer as submitted, 145 words.** I would not yet deploy the model to plan energy for peak demand; at most it should run in a trial beside the persistence baseline.
>
> I would select Lasso (alpha 1.78), which had the lowest time-series cross-validation RMSE on the training file and uses 11 of 39 features. On the test file its RMSE is 79.95 Wh, 17.6 % below persistence (96.98 Wh) and below the training mean (91.05 Wh), and its $R^2$ is 0.229 against $-0.135$ for persistence.
>
> The important limitation is that it misses peaks. In high-demand rows it forecasts 166 Wh on average against an actual 357 Wh, and its overall MAE (43.44 Wh) is 1.71 Wh worse than persistence (41.73 Wh).
>
> Next I would add features from the previous hour, such as the energy 10 to 60 minutes earlier, built from past rows only, and check whether the high-demand error falls.

The question asks for the model, the result, one limitation and one improvement; the answer puts the decision in front of them, so a reader who stops after one sentence has the answer (Q9). Every number has its comparison beside it, because 79.95 Wh alone says nothing (Q2, Q3). The limitation is the peaks, because they decide the recommendation; the warmer test month and the outdoor sensor stuck at its floor are left out, since the question asks for one. The MAE loss sits in the same paragraph because it comes from the same pull towards the mean. The improvement is the one the earlier questions point to, with the condition from Q7 (past rows only) and the measure from Q9.

## Test yourself

1. In the high-demand rows Lasso has MAE 196.15 Wh and mean signed error $-191.32$ Wh. Persistence has 229.75 and $-132.58$. Say what each pair shows about the direction of the misses.
2. Lasso's overall mean signed error is $+8.12$ Wh. Show where that number comes from, and say why "right on average" is the wrong reading.
3. Ten rows look the same to a model. Eight end at 50 Wh and two at 300 Wh. Give the single prediction with the smallest squared error, and the mean signed error in each group and over all ten.
4. In the normal rows persistence has a lower MAE than Lasso (24.86 against 29.74 Wh) and a much higher RMSE (59.65 against 39.58 Wh). Explain how both can be true.

> **Answers.**
>
> 1. Lasso's two numbers are almost the same size, so almost every miss is low (92.6 percent of the rows). Persistence's are further apart, so its misses go both ways: too low in 69.5 percent of the rows and too high in 29.5 percent.
> 2. The normal rows are 94,235 Wh too high in total and the high-demand rows 62,179 Wh too low; the difference, 32,057 Wh, divided by 3,947 rows is 8.12. Neither group is right on average: their errors go opposite ways and cancel.
> 3. The mean, $(8 \times 50 + 2 \times 300) / 10 = 100$ Wh. It is $+50$ Wh in the group of eight and $-200$ Wh in the group of two. Over all ten it is $(8 \times 50 - 2 \times 200) / 10 = 0$.
> 4. In most quiet rows the energy 30 minutes later is close to the energy now, so the usual miss is small. Just after a burst ends, persistence still predicts the high reading, a miss of several hundred Wh in a row whose actual value is normal. RMSE squares those few misses, and MAE counts them once.

## Figures

```html figure=scatter
<svg viewBox="0 0 300 214" role="img" aria-label="Lasso prediction against actual energy for 494 test rows, every eighth row of the file. A diagonal line marks where prediction equals actual, and a vertical line marks 210 Wh. Left of 210 Wh the 447 normal rows form a cloud around 40 to 150 Wh, mostly above the diagonal. Right of it the 47 high-demand rows reach 790 Wh actual, while their predictions stay between 70 and 314 Wh, so 45 of them lie below the diagonal. Five rings joined by a line mark the mean actual and mean prediction of five bands of actual energy over all 3,947 test rows: 37 and 74 Wh, 63 and 90, 121 and 140, 285 and 172, 525 and 152.">
  <style>.scatter-dot { fill: var(--muted); fill-opacity: 0.55; } .scatter-high { fill: var(--accent); } .scatter-dash { stroke-dasharray: 3 3; } .scatter-band { fill: none; stroke: var(--fg); stroke-width: 1.5; } .scatter-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M34 180 H292 M34 180 V56"/>
  <path class="fig-line" d="M34 180 L154 60"/>
  <path class="fig-line scatter-dash" d="M97 36 V180"/>
  <g data-count="447">
    <circle class="scatter-dot" cx="64" cy="122.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="143.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="82.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="143.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="149.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="156.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="153" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="164.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="164.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="163.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="157.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="155" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="150.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="145.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="144.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="142.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="70" cy="141.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="70" cy="145.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="151.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="160.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="164.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="166" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="165.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="163.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="155.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="124.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="152.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="151.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="150.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="146.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="146.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="146.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="140" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="132.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="155.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="154.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="164.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="168.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="164.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="159.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="158.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="154.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="154.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="152.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="150.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="40" cy="150.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="148.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="149.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="139.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="144" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="158.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="165.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="165.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="164.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="165.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="156.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="157.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="149" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="144.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="147.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="145.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="147.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="146.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="141.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="140.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="146.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="156.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="158.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="40" cy="163.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="164.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="164.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="163.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="85" cy="156.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="150" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="150.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="143.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="76" cy="146.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="151.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="149.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="149.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="142.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="145.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="151.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="40" cy="163" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="164.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="163" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="159.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="148.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="144.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="145.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="123.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="144.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="119.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="146.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="139.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="129.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="76" cy="134.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="152.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="164.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="161.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="159" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="155.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="148.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="134.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="76" cy="118.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="143.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="144.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="142.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="143.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="139.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="70" cy="127" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="141.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="155.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="159.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="159.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="157.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="155.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="132.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="147.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="148.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="145.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="145.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="145.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="142" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="145" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="140.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="153" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="158.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="159.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="156" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="155.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="152.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="148.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="147.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="145.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="146.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="139.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="70" cy="132.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="141.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="149.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="159.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="162.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="160.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="158.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="151.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="149.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="147.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="147.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="145.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="146.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="146.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="140.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="139.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="142.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="154.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="158.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="162.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="159.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="158.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="153.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="148.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="151.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="146.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="148.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="145.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="145" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="145.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="139" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="139.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="143.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="155.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="158.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="160.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="158" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="156.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="150.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="148.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="149.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="147.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="146" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="146.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="143.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="140.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="140.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="159.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="159.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="156.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="123.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="140.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="140.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="124.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="135.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="154.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="159.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="160.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="160.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="157.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="154.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="127" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="148.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="144.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="143.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="139.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="70" cy="141.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="140.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="137.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="143.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="154.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="160.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="163" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="163.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="157.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="136.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="145.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="135.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="142.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="82" cy="141.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="145.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="138.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="133.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="85" cy="144.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="79" cy="138.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="156.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="158" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="162.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="158.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="155.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="150.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="140.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="82" cy="143" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="145" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="144.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="140.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="137.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="154.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="160.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="163.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="163.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="165" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="156.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="158.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="154.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="152.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="150.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="149.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="43" cy="148.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="148.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="148.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="91" cy="141.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="142.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="142" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="154.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="43" cy="162.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="165.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="163.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="157.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="155.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="151" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="153.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="150.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="148.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="145.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="145.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="146.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="140.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="123.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="135.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="160.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="164.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="163.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="156.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="156.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="154.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="43" cy="153.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="150.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="148.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="149.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="147" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="145.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="140" r="1.6" data-item/>
    <circle class="scatter-dot" cx="73" cy="144.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="155.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="163.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="166.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="153.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="153" r="1.6" data-item/>
    <circle class="scatter-dot" cx="85" cy="150.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="145.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="138.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="144" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="146.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="146.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="43" cy="148.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="142.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="143.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="146.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="156.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="159.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="164.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="163.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="162.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="159.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="155.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="119.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="137.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="135.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="136.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="139.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="147.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="156.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="159.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="156.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="150.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="142.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="126.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="140.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="139.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="142.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="94" cy="103.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="138.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="70" cy="144.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="148.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="154.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="161.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="160.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="157" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="150.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="151.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="148.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="147.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="146.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="147.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="145" r="1.6" data-item/>
    <circle class="scatter-dot" cx="85" cy="137.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="141.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="149.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="155.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="160.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="162.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="160.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="154.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="137.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="153.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="149.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="143.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="76" cy="142.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="82" cy="137.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="76" cy="135.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="82" cy="128.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="67" cy="139.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="140.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="153.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="154.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="163.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="46" cy="162.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.7" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="156.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="157" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="150.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="141.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="141" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="150.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="146.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="144.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="82" cy="140.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="70" cy="139.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="155.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="163.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="162.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="163.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="160.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="159.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="157.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="146" r="1.6" data-item/>
    <circle class="scatter-dot" cx="61" cy="125.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="58" cy="144.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="144.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="138.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="153" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="152.3" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="158.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="161.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="160.6" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="158.9" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="156.5" r="1.6" data-item/>
    <circle class="scatter-dot" cx="49" cy="155.2" r="1.6" data-item/>
    <circle class="scatter-dot" cx="55" cy="139.8" r="1.6" data-item/>
    <circle class="scatter-dot" cx="91" cy="129.1" r="1.6" data-item/>
    <circle class="scatter-dot" cx="52" cy="143.4" r="1.6" data-item/>
    <circle class="scatter-dot" cx="64" cy="140.1" r="1.6" data-item/>
  </g>
  <g data-count="47">
    <rect class="scatter-high" x="143" y="153" width="4" height="4" data-item/>
    <rect class="scatter-high" x="119" y="137" width="4" height="4" data-item/>
    <rect class="scatter-high" x="122" y="124" width="4" height="4" data-item/>
    <rect class="scatter-high" x="203" y="143.4" width="4" height="4" data-item/>
    <rect class="scatter-high" x="200" y="129.6" width="4" height="4" data-item/>
    <rect class="scatter-high" x="107" y="144.4" width="4" height="4" data-item/>
    <rect class="scatter-high" x="140" y="121.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="101" y="157.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="95" y="118.9" width="4" height="4" data-item/>
    <rect class="scatter-high" x="125" y="133.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="152" y="150.8" width="4" height="4" data-item/>
    <rect class="scatter-high" x="128" y="142.7" width="4" height="4" data-item/>
    <rect class="scatter-high" x="119" y="144.2" width="4" height="4" data-item/>
    <rect class="scatter-high" x="152" y="149.6" width="4" height="4" data-item/>
    <rect class="scatter-high" x="101" y="141.2" width="4" height="4" data-item/>
    <rect class="scatter-high" x="194" y="131.5" width="4" height="4" data-item/>
    <rect class="scatter-high" x="173" y="134.7" width="4" height="4" data-item/>
    <rect class="scatter-high" x="113" y="99.5" width="4" height="4" data-item/>
    <rect class="scatter-high" x="95" y="121.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="116" y="120.9" width="4" height="4" data-item/>
    <rect class="scatter-high" x="113" y="102" width="4" height="4" data-item/>
    <rect class="scatter-high" x="167" y="127.2" width="4" height="4" data-item/>
    <rect class="scatter-high" x="125" y="117.3" width="4" height="4" data-item/>
    <rect class="scatter-high" x="179" y="137.4" width="4" height="4" data-item/>
    <rect class="scatter-high" x="131" y="127.9" width="4" height="4" data-item/>
    <rect class="scatter-high" x="134" y="118.3" width="4" height="4" data-item/>
    <rect class="scatter-high" x="221" y="135.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="152" y="137.9" width="4" height="4" data-item/>
    <rect class="scatter-high" x="116" y="151.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="269" y="146.4" width="4" height="4" data-item/>
    <rect class="scatter-high" x="113" y="119.3" width="4" height="4" data-item/>
    <rect class="scatter-high" x="122" y="92.2" width="4" height="4" data-item/>
    <rect class="scatter-high" x="146" y="137.8" width="4" height="4" data-item/>
    <rect class="scatter-high" x="140" y="135.5" width="4" height="4" data-item/>
    <rect class="scatter-high" x="179" y="122.7" width="4" height="4" data-item/>
    <rect class="scatter-high" x="134" y="156.6" width="4" height="4" data-item/>
    <rect class="scatter-high" x="104" y="143.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="164" y="141.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="170" y="143.8" width="4" height="4" data-item/>
    <rect class="scatter-high" x="110" y="98" width="4" height="4" data-item/>
    <rect class="scatter-high" x="158" y="143.1" width="4" height="4" data-item/>
    <rect class="scatter-high" x="119" y="83.7" width="4" height="4" data-item/>
    <rect class="scatter-high" x="113" y="114.7" width="4" height="4" data-item/>
    <rect class="scatter-high" x="206" y="147.3" width="4" height="4" data-item/>
    <rect class="scatter-high" x="101" y="124.2" width="4" height="4" data-item/>
    <rect class="scatter-high" x="98" y="120" width="4" height="4" data-item/>
    <rect class="scatter-high" x="113" y="135.4" width="4" height="4" data-item/>
  </g>
  <path class="scatter-band" d="M45.1 157.8 L52.9 153.0 L70.3 138.1 L119.5 128.4 L191.5 134.4"/>
  <g data-count="5">
    <circle class="scatter-ring" cx="45.1" cy="157.8" r="3.5" data-item/>
    <circle class="scatter-ring" cx="52.9" cy="153.0" r="3.5" data-item/>
    <circle class="scatter-ring" cx="70.3" cy="138.1" r="3.5" data-item/>
    <circle class="scatter-ring" cx="119.5" cy="128.4" r="3.5" data-item/>
    <circle class="scatter-ring" cx="191.5" cy="134.4" r="3.5" data-item/>
  </g>
  <path class="fig-line" d="M191.5 120 V130"/>
  <text class="fig-text" x="191.5" y="116" text-anchor="middle">band means</text>
  <text class="fig-note" x="8" y="14">prediction, Wh</text>
  <text class="fig-note" x="38" y="32">normal</text>
  <text class="fig-text" x="101" y="32">high demand</text>
  <text class="fig-note" x="160" y="56">prediction = actual</text>
  <text class="fig-note" x="30" y="184" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="124" text-anchor="end">200</text>
  <text class="fig-note" x="30" y="64" text-anchor="end">400</text>
  <text class="fig-note" x="34" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="154" y="196" text-anchor="middle">400</text>
  <text class="fig-note" x="214" y="196" text-anchor="middle">600</text>
  <text class="fig-note" x="274" y="196" text-anchor="middle">800</text>
  <text class="fig-text" x="97" y="196" text-anchor="middle">210</text>
  <text class="fig-note" x="292" y="210" text-anchor="end">actual, Wh</text>
</svg>
```

```html figure=signed
<svg viewBox="0 0 300 206" role="img" aria-label="Mean signed error, prediction minus actual, in Wh, as bars from a zero line. Normal demand, 3,622 rows: Lasso plus 26.02, persistence plus 11.70. High demand, 325 rows: Lasso minus 191.32, persistence minus 132.58. All 3,947 test rows: Lasso plus 8.12, persistence minus 0.18.">
  <style>.signed-bar { fill: var(--muted); fill-opacity: 0.45; } .signed-pick { fill: var(--accent); }</style>
  <text class="fig-note" x="226" y="14" text-anchor="end">too low</text>
  <text class="fig-note" x="238" y="14">too high</text>
  <text class="fig-text" x="8" y="34">Normal demand</text>
  <text class="fig-note" x="292" y="34" text-anchor="end">3,622 rows</text>
  <text class="fig-note" x="8" y="51">Lasso</text>
  <rect class="signed-pick" x="232.00" y="40" width="18.21" height="13" data-value="26.02" data-dim="w"/>
  <text class="fig-text" x="254.2" y="51">+26.02</text>
  <text class="fig-note" x="8" y="69">Persistence</text>
  <rect class="signed-bar" x="232.00" y="58" width="8.19" height="13" data-value="11.7" data-dim="w"/>
  <text class="fig-note" x="244.2" y="69">+11.70</text>
  <path class="fig-line" d="M232 38 V73"/>
  <text class="fig-text" x="8" y="96">High demand</text>
  <text class="fig-note" x="292" y="96" text-anchor="end">325 rows</text>
  <text class="fig-note" x="8" y="113">Lasso</text>
  <rect class="signed-pick" x="98.08" y="102" width="133.92" height="13" data-value="191.32" data-dim="w"/>
  <text class="fig-text" x="94.1" y="113" text-anchor="end">-191.32</text>
  <text class="fig-note" x="8" y="131">Persistence</text>
  <rect class="signed-bar" x="139.19" y="120" width="92.81" height="13" data-value="132.58" data-dim="w"/>
  <text class="fig-note" x="135.2" y="131" text-anchor="end">-132.58</text>
  <path class="fig-line" d="M232 100 V135"/>
  <text class="fig-text" x="8" y="158">All test rows</text>
  <text class="fig-note" x="292" y="158" text-anchor="end">3,947 rows</text>
  <text class="fig-note" x="8" y="175">Lasso</text>
  <rect class="signed-pick" x="232.00" y="164" width="5.68" height="13" data-value="8.12" data-dim="w"/>
  <text class="fig-text" x="241.7" y="175">+8.12</text>
  <text class="fig-note" x="8" y="193">Persistence</text>
  <rect class="signed-bar" x="231.87" y="182" width="0.13" height="13"/>
  <text class="fig-note" x="227.9" y="193" text-anchor="end">-0.18</text>
  <path class="fig-line" d="M232 162 V197"/>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 150" role="img" aria-label="The share that the 325 high-demand rows have of three totals for the Lasso model on the test file: 8.2 percent of the rows, 37.2 percent of the absolute error, and 77.5 percent of the squared error.">
  <style>.share-rest { fill: var(--muted); fill-opacity: 0.3; } .share-high { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">High-demand rows</text>
  <text class="fig-note" x="8" y="39">of the rows</text>
  <text class="fig-text" x="292" y="39" text-anchor="end">8.2 %</text>
  <rect class="share-rest" x="8" y="44" width="284" height="12" data-value="100" data-dim="w"/>
  <rect class="share-high" x="8" y="44" width="23.3" height="12" data-value="8.2" data-dim="w"/>
  <text class="fig-note" x="8" y="79">of the absolute error</text>
  <text class="fig-text" x="292" y="79" text-anchor="end">37.2 %</text>
  <rect class="share-rest" x="8" y="84" width="284" height="12" data-value="100" data-dim="w"/>
  <rect class="share-high" x="8" y="84" width="105.6" height="12" data-value="37.2" data-dim="w"/>
  <text class="fig-note" x="8" y="119">of the squared error</text>
  <text class="fig-text" x="292" y="119" text-anchor="end">77.5 %</text>
  <rect class="share-rest" x="8" y="124" width="284" height="12" data-value="100" data-dim="w"/>
  <rect class="share-high" x="8" y="124" width="220.1" height="12" data-value="77.5" data-dim="w"/>
</svg>
```

```html figure=mean
<svg viewBox="0 0 300 172" role="img" aria-label="Ten rows that look the same to a model, drawn on a line from 0 to 400 Wh. Nine of them end at 60 Wh and one ends at 400 Wh. The one prediction with the smallest squared error is their mean, 94 Wh. It is 34 Wh too high for each of the nine rows and 306 Wh too low for the one row.">
  <style>.mean-dot { fill: var(--muted); } .mean-peak { fill: var(--accent); } .mean-ring { fill: var(--bg); stroke: var(--accent); }</style>
  <text class="fig-note" x="20" y="16">9 rows at 60 Wh</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">1 row at 400 Wh</text>
  <g data-count="9">
    <circle class="mean-dot" cx="59" cy="86" r="3" data-item/>
    <circle class="mean-dot" cx="59" cy="79" r="3" data-item/>
    <circle class="mean-dot" cx="59" cy="72" r="3" data-item/>
    <circle class="mean-dot" cx="59" cy="65" r="3" data-item/>
    <circle class="mean-dot" cx="59" cy="58" r="3" data-item/>
    <circle class="mean-dot" cx="59" cy="51" r="3" data-item/>
    <circle class="mean-dot" cx="59" cy="44" r="3" data-item/>
    <circle class="mean-dot" cx="59" cy="37" r="3" data-item/>
    <circle class="mean-dot" cx="59" cy="30" r="3" data-item/>
  </g>
  <rect class="mean-peak" x="277" y="83" width="6" height="6"/>
  <path class="fig-line" d="M20 94 H292"/>
  <text class="fig-note" x="20" y="110" text-anchor="middle">0</text>
  <text class="fig-note" x="85" y="110" text-anchor="middle">100</text>
  <text class="fig-note" x="150" y="110" text-anchor="middle">200</text>
  <text class="fig-note" x="215" y="110" text-anchor="middle">300</text>
  <text class="fig-note" x="280" y="110" text-anchor="middle">400</text>
  <text class="fig-text" x="87.1" y="134">prediction 94</text>
  <path class="fig-line" d="M59 146 H78.1 M59 142 V150"/>
  <path class="fig-line" d="M84.1 146 H280 M280 142 V150"/>
  <circle class="mean-ring" cx="81.1" cy="146" r="3"/>
  <text class="fig-note" x="70" y="166" text-anchor="middle">+34</text>
  <text class="fig-text" x="180.6" y="166" text-anchor="middle">-306</text>
</svg>
```

```html figure=budget
<svg viewBox="0 0 300 126" role="img" aria-label="The words used by each part of the recommendation, as bars: decision 25, model and result 54, limitation 36, improvement 30. The total is 145 words, just under the limit of 150, which is marked by a dashed line.">
  <style>.budget-bar { fill: var(--muted); fill-opacity: 0.45; } .budget-all { fill: var(--accent); } .budget-dash { stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="292" y="14" text-anchor="end">limit 150</text>
  <path class="fig-line budget-dash" d="M272 20 V120"/>
  <text class="fig-note" x="8" y="35">Decision</text>
  <rect class="budget-bar" x="122" y="24" width="25" height="13" data-value="25" data-dim="w"/>
  <text class="fig-note" x="151" y="35">25</text>
  <text class="fig-note" x="8" y="53">Model and result</text>
  <rect class="budget-bar" x="122" y="42" width="54" height="13" data-value="54" data-dim="w"/>
  <text class="fig-note" x="180" y="53">54</text>
  <text class="fig-note" x="8" y="71">Limitation</text>
  <rect class="budget-bar" x="122" y="60" width="36" height="13" data-value="36" data-dim="w"/>
  <text class="fig-note" x="162" y="71">36</text>
  <text class="fig-note" x="8" y="89">Improvement</text>
  <rect class="budget-bar" x="122" y="78" width="30" height="13" data-value="30" data-dim="w"/>
  <text class="fig-note" x="156" y="89">30</text>
  <text class="fig-text" x="8" y="113">Total 145</text>
  <rect class="budget-all" x="122" y="102" width="145" height="13" data-value="145" data-dim="w"/>
</svg>
```
