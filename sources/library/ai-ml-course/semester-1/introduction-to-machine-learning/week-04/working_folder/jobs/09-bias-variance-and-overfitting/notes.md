# Facts for "Fitting too little and too much: bias, variance and overfitting"

Fragments on purpose: facts only, no wording to reuse. All numbers exact or rounded to the places shown, unless marked "about". Every error on the house data is an RMSE in lakhs.

## Links (full addresses, use each once or more)
- polynomial of degree M, higher degree bends more: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- RMSE, and predicting the mean as the baseline: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- overfitting and noise, first met with two classes; the bias term $b$ of a linear model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- training, validation and test set, hyperparameter: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- cost $J$, variance as a statistic: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- gradient descent, iterations, learning rate: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- epoch: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- scaling a column: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- regularization, ridge, the strength $\lambda$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- lasso, which can set weights to exactly 0: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/
- cross-validation, a steadier score than one validation set: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/
- zero cost in logistic regression, statement by statement: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/
- overfitting in trees; noise columns and outliers for a line, logistic regression and a tree: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/
- choosing a degree in Python: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python/
- early stopping with patience, for neural networks: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/

## What problem this solves
- known already (link): higher degree, more bends, follows data a line cannot
- new: the degree has to be chosen, and can be wrong in two directions. too low: cannot take the shape of the pattern. too high: follows the random part of the training rows too
- what this gives the reader: from two numbers, training error and validation error, say what is wrong with a model and what to change

## Where some things go
- early in the post, right after the three fits and the words underfitting and overfitting: one small table that goes from the two errors to the problem to the fixes. Columns: the errors, the problem, what to change. Rows: both high and close (underfitting, high bias; more features, higher degree, smaller penalty); training low, validation much higher (overfitting, high variance; more rows, simpler model, larger penalty, early stopping); both low and close (about right; keep it). This one table takes the place of the "Reading the two errors" table and of the Problem, Sign, Remedy table: do not repeat them later
- two side results start closed, each written as `<details class="answers">`, next line `<summary>Deeper: what it is about</summary>`, an empty line, the text, an empty line, `</details>`: the table of bias, spread and typical miss with its formula, and the noisy wave of degree 15 with its table. No figure or demo inside them

## The data. Figure `data`
- six houses. size $x$ in thousands of square feet, price $y$ in lakhs: (1, 22), (2, 46), (3, 59), (4, 62), (5, 75), (6, 78)
- price rises fast for small houses, levels off for large ones
- all errors on it: RMSE, size of a typical miss, in lakhs (link)

## Three fits of the same data. Figures `fits`, then `new`
- least squares polynomials of degree 1, 2, 5. ask before the figure: which would you use to price a seventh house?

$$
\begin{aligned}
h_\theta(x) &= \theta_0 + \theta_1 x \\
h_\theta(x) &= \theta_0 + \theta_1 x + \theta_2 x^2 \\
h_\theta(x) &= \theta_0 + \theta_1 x + \dots + \theta_5 x^5
\end{aligned}
$$

- $h_\theta(x)$ predicted price. each $\theta$ a parameter chosen by training. degree: highest power of $x$
- training errors 5.5, 3.0, 0. `fits` shows the three curves with these
- degree 5: six parameters, six rows of different sizes: enough to pass through every dot. cost $J(\theta)$ on the training rows 0. by training error alone, the best of the three
- five more houses, no part in the fitting: (1.5, 32), (2.5, 46), (3.5, 66), (4.5, 72), (5.5, 70). hollow dots
- they are a validation set (link): rows held back to choose a setting, here the degree. test set: kept apart from every choice, scored once at the end
- validation errors: 6.0, 3.7, 7.6. `new` shows them. degree 5 predicts 82.2 for the house of size 5.5, actual 70: 12 off
- the fit to aim for: the middle one
- **underfitting**: model too simple to take the shape of the pattern. line: 5.5 and 6.0, bad on old and new alike
- **overfitting** (link): model follows its training rows so closely that it fits their noise, and does worse on new rows. degree 5: 0 and 7.6
- overfitted model is sensitive to its data: one more house at size 5.5, price 70, and the old curve misses it by 12. trained again, the degree 5 curve predicts 73.5 there in place of 82.2
- same rule as for the learning rate (link): neither too little nor too much
- in software terms: degree 5 curve like a lookup table of six rows. exact for the keys it holds, unreliable for others

## A training cost of 0
- $J = 0$ on the training rows. what follows, for least squares:
  - every training prediction equals its actual value: true. $J$ is a mean of squares, each 0 or more, so the mean is 0 only when each is 0
  - new rows predicted without error: false. $J$ looks at training rows only. degree 5: $J = 0$, a new house missed by 12 lakhs
  - all $\theta$ must be 0: false. then every prediction would be 0, and the houses are not free
  - aim of training: a low cost that holds on new rows
- a cost of 0 is not always overfitting: data with no noise, model of the right shape. on noisy data it means the noise was fitted
- same statements for logistic regression (link)

## Bias and variance. Figures `resample`, `darts`
- both show when the same kind of model is trained on several training sets
- house prices are made up: points on $74 - 2(x - 6)^2$ (the pattern), moved up or down by 1.5 to 4.5 lakhs at random (the noise). so any number of training sets of six houses can be made
- `resample`: three training sets, three lines on top, three degree 5 curves below. houses not drawn. lines agree with each other and all miss the bend. degree 5 curves each pass through their own houses and disagree
- **bias**: take the average of a kind of model's predictions over many training sets. bias is how far that average is from the pattern
  - line: high bias. house of size 3.5 (pattern 61.5): on average about 6 lakhs too low. the three lines drawn: about 5 too low. no line has the bend. more training sets do not remove it
- **variance**: how much the predictions change from one training set to another
  - degree 5: high variance. house of size 5.5: its three predictions 16 lakhs apart, the three lines 3 apart
  - its bias is low: averaged over many training sets the wiggles cancel. but only one training set is ever available, and a single curve can be far out
- two words with other uses. this bias is not the intercept $\theta_0$, also called the bias term (link). this variance is the statistic (link), average squared distance from the mean, applied to the predictions of many trained models for one house
- `darts`: centre of a board is the true price of one house. each cross the prediction of a model trained on a different training set
- underfitted: high bias, low variance. predictions agree, wrong together. overfitted: low bias, high variance. right on average, scattered
- **bias-variance trade-off**: a more flexible model usually has less bias and more variance, a simpler one the reverse. aim: the lowest error on new rows, where the two together are smallest
- deeper: for squared error, expected squared error on a new row = bias squared + variance + mean squared noise. condition: noise averages 0, and the noise of the new row has nothing to do with the training rows. typical miss: square root of that sum. computed for these houses, six rows at sizes 1 to 6, bias and spread as typical sizes over sizes 1 to 6, noise 3.1:

| Degree | Bias | Spread (root of variance) | Typical miss on new rows |
| --- | --- | --- | --- |
| 1 | 4.1 | 1.7 | 5.4 |
| 2 | 0 | 2.0 | 3.7 |
| 5 | 0 | 3.5 | 4.7 |

  - check for degree 1: $\sqrt{4.08^2 + 1.67^2 + 3.12^2} \approx 5.4$
  - bias exactly 0 for degree 2 and 5 since the pattern itself is of degree 2
  - averages over all possible training sets. the one set on this page is less lucky for degree 5: 7.6. no model beats the noise, about 3.1, on average on new rows

## As the model grows. Figure `curves`, demo `degree`
- **model complexity**: how freely a model can bend to its training rows. polynomial: the degree (parameters less one). more features also raise it. tree: number of questions, or depth (link)

| Degree | Training error | Validation error |
| --- | --- | --- |
| 1 | 5.5 | 6.0 |
| 2 | 3.0 | 3.7 |
| 3 | 2.2 | 4.4 |
| 4 | 1.5 | 6.0 |
| 5 | 0 | 7.6 |

- training error never rises with the degree, for least squares on the same training rows with no penalty. reason: degree 3 with $\theta_3 = 0$ is degree 2. every lower degree is among the candidates of a higher one, and least squares picks the lowest training error. it can stay the same
- validation error, usual shape: falls while the added complexity goes into the pattern, rises once it goes into the noise
- choose the lowest validation error: degree 2
- five houses are few: which degree wins can be luck when two scores are close. steadier: cross-validation (link)
- `curves`: both errors against degree, underfit end, overfit end, gap, lowest point
- demo `degree`: slider for degree 1 to 5, or tap "less", "more", "reset". filled dots training, rings new houses, dotted lines the misses on the new ones. shows both errors and a small chart of them. question first: which degree has the longest dotted misses? (degree 5, at size 5.5)
- after the demo: from degree 3 up the curve bends towards single houses. each degree closer to the dots, further from the rings
- same choice in Python (link)

## Reading the two errors (main skill of the post, give it room)

| Training error | Validation error | The model is |
| --- | --- | --- |
| high | high, close to it | underfitted: high bias, low variance |
| low | much higher | overfitted: low bias, high variance |
| low | low, close to it | about right |

- three steps every time: write both numbers and the gap. name it. choose a change that suits that side
- the sign of overfitting is the gap. a low training error alone does not show it. a high validation error alone does not either: an underfitted model has that too
- what counts as high: compare with the error the job can bear, with the size of the noise if known, with the error of always predicting the mean (link). houses: predicting the mean misses by 18.9 on the training rows. the line's 5.5 is far below that and still high: noise is about 3 and degree 2 reaches 3.0
- both can be wrong at once: high training error and a wide gap. high bias and high variance, the fourth board of `darts`
- scores where higher is better (accuracy, R-squared): turn the reading round. both low: underfitted. training high, validation much lower: overfitted. log loss is an error: lower is better
- validation error may come out a little below training error: luck of the rows, not a fault

### Worked: four models for one task
- monthly electricity use of flats, in units. RMSE. always predicting the mean: 60. needed: about 20. made-up numbers

| Model | Training | Validation |
| --- | --- | --- |
| A: line on 2 features | 48 | 51 |
| B: degree 6, 12 features | 4 | 57 |
| C: B with a moderate penalty | 15 | 19 |
| D: B with a very strong penalty | 44 | 46 |

- let the reader name A and B before the answer
- A: 48 and 51, gap 3. both high. high bias, low variance: underfitted. change: more features or a higher degree. more rows would not help
- B: 4 and 57, gap 53. low bias, high variance: overfitted. change: more rows, fewer features or lower degree, a penalty, early stopping
- C: 15 and 19, gap 4. use this one: lowest validation error
- D: 44 and 46, gap 2. high bias again, though the degree is high: the penalty flattened the model. change: smaller $\lambda$. a larger $\lambda$ would make it worse. choose $\lambda$ on validation rows or by cross-validation (link)
- B has the lowest training error and the highest validation error of the four

### Worked: a classifier
- accuracy: model E 0.97 on training rows, 0.74 on validation rows. model F 0.71 and 0.69. the job needs about 0.85
- E: gap 0.23, overfitted, high variance. F: gap 0.02, both low, underfitted, high bias
- other signs for E: log loss 0.09 on training rows, 0.80 on validation rows. some weights very large. weights change a lot when a few rows change. for E: penalty, fewer features, more rows, early stopping
- why weights grow large in logistic regression: when a boundary separates the training classes perfectly, larger weights always lower the training log loss, and nothing in the cost holds them back without a penalty

### Worked: "always take the higher degree, its training error is lower"
- degree 2 and degree 9 on the same 60 rows: training 6.1 and 2.4, validation 6.8 and 11.9
- the statement about training error is right (it can never be higher, same rows, least squares, no penalty). the advice is wrong: gaps 0.7 and 9.5. degree 9 has fitted noise and would do worse on new rows. choose degree 2, on validation error
- ways to keep degree 9 and generalize better: a penalty (ridge or lasso), more rows from the same source, early stopping
- cross-validation measures the problem and helps choose. it does not change a model by itself

## Handling overfitting: more data. Figures `more`, `learning`
- larger training set, same model
- `more`: degree 5 fitted to 6, 15 and 100 houses from the same pattern. typical distance of the curve from the pattern: 4.3, 2.5, 0.7 lakhs
- why: six parameters can absorb all the noise of six houses. with 100, houses of nearly the same size have noise in both directions, the curve cannot pass through all, least squares runs between them, close to the pattern. so a high degree needs a large training set
- another case: one noisy wave, noise 0.25, polynomial of degree 15 with no penalty. RMSE on new rows:

| Training rows | Training | New rows |
| --- | --- | --- |
| 20 | 0.17 | 0.99 |
| 30 | 0.18 | 0.30 |
| 40 | 0.20 | 0.28 |
| 60 | 0.20 | 0.25 |

  - at 60 rows the error is down to the size of the noise: enough here. how many are enough depends on the model and the noise
- **learning curve**: both errors against the number of training rows, model kept the same. (the name is also used for the cost against iterations: read the axis. say this once)
- `learning`: computed by simulation on the house pattern, averages over many training sets of each size, scored on a large validation set drawn the same way. solid validation, dashed training
- as rows grow, all from the same source: training error tends to rise (harder to fit many rows), validation error tends to fall, the gap closes. variance falls. bias stays about the same
- degree 1: the two come close by about 30 rows and stay high, 4.8 and 4.9 at 80 rows. underfitted. more rows do not help
- degree 5: training error 0 up to six rows, validation error off the chart. gap closes, both end near 3 (3.0 and 3.2 at 80 rows). that is about the size of the noise, and lower than the line's errors at 80 rows
- few rows: the simpler model is the safer choice. many rows: the higher degree can be afforded
- how to tell from a chart whether more rows would help: a wide gap still closing, yes. two curves already together and high, no

## When more data did not help
- case: training rows doubled from 400 to 800. training RMSE went from 9 to 7. validation RMSE stayed at 30
- name: 7 against 30, gap 23. low bias, high variance: still overfitted
- "so more data never helps" does not follow. more rows from the same source reduce variance on average. possible reasons:
  - new rows come from another source than the rows to be predicted
  - new rows are noisier, or have wrong labels
  - new rows are copies of old ones, nothing new in them
  - the model is still too flexible for 800 rows
- shown on the houses, degree 5:
  - the six houses entered twice: 12 rows, same curve, training 0, validation 7.6 as before
  - six more houses of the same sizes from a town where each is 20 lakhs cheaper: training 10.0, validation 10.6, worse than 7.6
- what to do: check where the new rows came from and their quality. then a lower degree, fewer features, or a penalty
- other case: both errors high and close. then rows were never the problem: bias

## A simpler model
- lower degree, or fewer features. pattern of the houses is quadratic, degree 2 matches it
- degree 300 on quadratic data zigzags between the dots and shoots off at both ends
- come down in degree although a higher one never gives a higher training error
- not below what the pattern needs: a line is too low for a quadratic pattern, and $x^2$ is too low for a cubic one

## Early stopping. Figure `stop`
- same model, same data, end training sooner. for models trained step by step, such as gradient descent (link). not for the closed form: it has no steps
- start from parameters of zero: a flat, simple model. each iteration moves the curve closer to the training rows. so a model in training acts more complex as it goes
- the run: degree 5 on the houses, 2,000 iterations, sizes rescaled to run from $-1$ to 1 (link), learning rate 0.3, cost $J(\theta)$ with $1/2n$ (link), the five new houses as validation set
- both errors fall fast. after about iteration 200 the training error keeps falling, the validation error turns and rises
- **early stopping**: end training where the validation error is lowest, keep the parameters of that iteration
- here iteration 194: validation 5.4, training 1.6. at iteration 2,000: 6.0 and 1.3
- the turn is seen only after it has passed: keep a copy of the best parameters so far, stop when no better score comes for a set number of checks (link: patience). the name early stopping is also used for stopping a tree from growing, link to the trees post: say this once
- with epochs (link) on the horizontal axis: same thing
- after 100,000 iterations: the exact fit, 0 and 7.6
- helps, 5.4 against 7.6. on this data less than degree 2, which scores 3.7
- why it helps: parameters have had less time to grow into the shape of the noise. for linear and logistic regression started at zero they stay smaller, an effect much like a penalty

## Handling underfitting
- too simple: make it more complex. add features. higher degree. smaller $\lambda$ if there is a penalty. more iterations if gradient descent was stopped too soon
- houses: degree 1 to 2 cuts the validation error from 6.0 to 3.7
- if the kind of model must stay a line: give it more useful features, for example 15 in place of 2
- more rows do not cure it (the degree 1 chart of `learning`). neither does a stronger penalty: worse

## Which way each change pushes

| Change | Training error | Bias | Variance |
| --- | --- | --- | --- |
| higher degree, more features | falls or stays | falls | rises |
| more training rows, same source | tends to rise | about the same | falls |
| larger $\lambda$ | rises or stays | rises | falls |
| more iterations, from zero | falls | falls | rises |

- usual directions, for linear and polynomial regression. iterations row: with a learning rate small enough to converge
- validation error for rows 1, 3, 4: usually falls, then rises, so there is a best place. for row 2: tends to fall towards a level

| Problem | Sign | Remedy |
| --- | --- | --- |
| Underfitting, high bias | both errors high, small gap | more features, higher degree, smaller $\lambda$ |
| Overfitting, high variance | wide gap | more rows, fewer features or lower degree, larger $\lambda$, early stopping |

- columns of random numbers and outliers: how a line, logistic regression and a tree react is in the trees post (link). do not repeat

## What comes next: regularization
- fourth way: **regularization**. keeps the high degree, adds a penalty for large parameters to the cost, so training itself prefers a smoother curve. $\lambda$, "lambda": its strength. larger: simpler. smaller: more flexible. ridge (link), lasso (link)
- $\lambda$ is used earlier in this post: say in a few words what it is at its first use

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $h_\theta(x)$ | "h theta of x": the predicted price |
| $\theta_j$ | "theta j": the parameter of $x^j$. $\theta_0$ is the intercept |
| $J(\theta)$ | "J of theta": the cost on the training rows |
| $\lambda$ | "lambda": strength of the penalty |

## To remember
- underfitted: too simple, both errors high. overfitted: noise fitted, training error low, validation error much higher. write both numbers and the gap
- bias: how far the average prediction over many training sets is from the pattern. variance: how much predictions change from one training set to another. underfitting is high bias, overfitting high variance
- as complexity grows: training error never rises (least squares, same rows, no penalty). validation error usually falls, then rises. choose the lowest validation error
- as rows grow: the gap closes. helps high variance, not high bias
- overfitting: more data, simpler model, early stopping, regularization. underfitting: more features or a higher degree, smaller penalty
- a training cost of 0 says nothing about new rows

## Test yourself
1. one model: training RMSE 0.4, validation 6.1. another: 5.8 and 6.0. problem of each in terms of bias and variance, one remedy each? -> first: gap 5.7, overfitted, low bias, high variance. more data, lower degree, early stopping or regularization. second: gap 0.2, both high, underfitted, high bias, low variance. more complex model, such as a higher degree or more features
2. from the degree table: which degree would the training error choose, which the validation error, and why can the training error never rise with the degree? -> training: degree 5, 0. validation: degree 2, 3.7. a higher degree includes every lower one as the case where the extra parameters are 0, so least squares does at least as well on the same training rows
3. a team doubles its training set, both errors stay near 4.8. what is wrong, what to change? -> underfitted: both high, close, more rows did not move them. more features or a higher degree
4. validation error 9, 6, 5.2, 5.6, 6.3 at iterations 100, 200, 300, 400, 500. where does early stopping end up, which parameters are kept? -> lowest is 5.2 at iteration 300 (of those checked). keep the parameters of iteration 300. the rise at 400 is what shows it
5. degree 2 predictions for the five new houses: 33.8, 50.0, 62.5, 71.2, 76.1. actual 32, 46, 66, 72, 70. RMSE? -> actual minus predicted: $-1.8$, $-4.0$, 3.5, 0.8, $-6.1$. squares add to 69.3 (3.24, 16, 12.25, 0.64, 37.21), mean 13.9, root about 3.7 lakhs
6. ridge regression, training RMSE 31, validation RMSE 32, the job needs 12. bias or variance? raise or lower $\lambda$? would twice as many rows help? -> gap 1, both high: high bias. lower $\lambda$. if that is not enough, add features. more rows would not help
7. two learning curves, RMSE at 20, 60 and 200 rows. model P: training 14, 16, 17; validation 21, 18, 17.5. model Q: training 2, 5, 8; validation 40, 19, 12. which is the simpler model, which gains from still more rows, which to use at 20 rows? -> P is the simpler: errors close together early, both stay high. Q gains: gap still 4 at 200 and closing. at 20 rows use P (21 against 40), at 200 use Q (12 against 17.5)
8. draw from memory: two error curves against model complexity. mark the underfitted end, the overfitted end, the complexity to choose, the gap -> training curve falls all the way. validation curve falls, turns, rises. underfitting at the low end, both high. overfitting at the high end, gap widest. choose at the lowest point of the validation curve
