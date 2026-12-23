# Facts for "Scoring a regression network, and making training work"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- linear neuron, identity activation, bias as weight on a constant 1: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- update rule, why the half, checking a slope by a small nudge: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- matrix form, the full NumPy loop, sizes: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- loss bowl, learning rate, trying several rates, the three predictions used below: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- the car program (horsepower in, MPG out), factor $1 - 2\eta$, scaler fitted on training rows, the floor 0.388: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- MSE and its root, first met: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- training loop of a deep network, backpropagation in outline: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- the four scores in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- training, validation, test sets: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- overfitting, early stopping: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- feature scaling, both formulas: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- feature engineering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- scaling speeds descent, 195 steps against 33: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- regularization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/

Later posts, to be named as coming later:
- week 4, mini-batches: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- week 4, data leakage; choosing between classifiers: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- week 5, underfitting and overfitting: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- week 6, starting weights of a deep network, learning rate schedule: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/

## What problem this solves
- a neuron trained by gradient descent (links). two things left: is it any good on new data? what to do when training goes wrong?
- judging: a test set and a few scores, then a decision: good enough? which of two models to use?
- training well: learning rate chosen by watching the loss, a stopping rule, sensible start, scaled features

## Training error and test error. Figure `split`
- training error = mean squared error on the training rows. test error = same formula, test rows:

$$
\begin{aligned}
\text{MSE}_{\text{train}} &= \frac{1}{N_{\text{train}}} \sum_{\text{train}} (y_i - \hat{y}_i)^2 \\
\text{MSE}_{\text{test}} &= \frac{1}{N_{\text{test}}} \sum_{\text{test}} (y_i - \hat{y}_i)^2
\end{aligned}
$$

- $N_{\text{train}}$, $N_{\text{test}}$: rows in each part. $y_i$ true value of row $i$, $\hat{y}_i$ its prediction. only the rows and the count change
- no $\frac{1}{2}$: a score is for a person to read. the half in the loss $J$ only tidies the derivative (link)
- $\text{MSE} = 2J$ on the same rows, when $J = \frac{1}{2N}\sum e_i^2$
- `split`: the 392 cars of the car program, 313 training rows set $w$ and $b$, 79 test rows judge
- test error is the one that counts. a model can fit its training rows closely and do badly on new rows = overfitting (link)
- so test rows kept out of everything that shapes the model, settings such as the learning rate included. settings chosen on a separate validation set (link)
- how much to hold back: depends on data size. 90 to 99 percent for training suits large data: 1 percent of a million rows is still 10,000 test rows. the cars: 20 percent of 392, so that the test score rests on 79

## Four scores on one small example. Figure `scores`
(use exactly "Four scores on one small example" as the heading: another page links to it)
- three rows from the loss bowl post (link): $y = (1, 2, 3)$, $\hat{y} = (1.2, 1.9, 2.8)$
- errors $e_i = y_i - \hat{y}_i$: $-0.2, 0.1, 0.2$. squares 0.04, 0.01, 0.04, sum 0.09. sizes 0.2, 0.1, 0.2, sum 0.5
- `scores`: that table with sums, and the four results below it

$$
\begin{aligned}
\text{MSE} &= \frac{1}{N} \sum_{i=1}^{N} (y_i - \hat{y}_i)^2 \\
\text{RMSE} &= \sqrt{\text{MSE}} \\
\text{MAE} &= \frac{1}{N} \sum_{i=1}^{N} \lvert y_i - \hat{y}_i \rvert \\
R^2 &= 1 - \frac{\sum_i (y_i - \hat{y}_i)^2}{\sum_i (y_i - \bar{y})^2}
\end{aligned}
$$

- $\lvert \cdot \rvert$: size without sign. $\bar{y}$ = mean of the true values of the rows being scored, here 2
- top of the fraction: residual sum of squares, $SS_{\text{res}} = 0.09$. bottom: total sum of squares, $SS_{\text{tot}} = 1 + 0 + 1 = 2$
- **MSE**, mean squared error: $0.09 / 3 = 0.030$. in the units of $y$ squared, hard to picture
- **RMSE**, root mean squared error: $\sqrt{0.030} = 0.173$. units of $y$. typical miss about 0.17
- **MAE**, mean absolute error: $0.5 / 3 = 0.167$. average size of a miss, units of $y$
- MAE less sensitive to outliers, nothing squared: an error of 3 adds 3 to its sum, 9 to the sum of squares. third prediction off by 3 instead of 0.2: MAE 0.167 to 1.1, RMSE 0.173 to 1.737
- **R-squared**: $1 - 0.09 / 2 = 0.955$. compares with predicting the mean of $y$ for every row. squared misses 0.09 against 2: 95.5 percent of them removed
- $R^2 = 1$: perfect. $R^2 = 0$: no better than the mean. $R^2 < 0$: worse than the mean
- negative cannot happen on the training rows of a least squares line with a bias, trained to its lowest loss. can happen on test rows, or before training is finished
- not defined when all true values are equal (bottom is 0)
- $R^2 = 1 - \text{MSE} / \text{variance of } y$, same rows, variance found by dividing by $N$
- rule of thumb: $0.7 < R^2 < 0.9$ a good fit. depends on how noisy the target is: a starting point only

The car program (link):
- test MSE 22.15 MPG squared, test RMSE $\sqrt{22.15} \approx 4.7$ miles per gallon: size of a typical miss
- training loss settles at 0.388, on MPG scaled to mean 0, variance 1. so training $R^2 = 1 - 0.388 = 0.61$. below the rule of thumb
- no straight line through horsepower alone does better on those rows. the cars lie on a curve

## Is this prediction sensible? A worked example
- model of monthly rent, in rupees: $\hat{y} = 5000 + 12\,x_1 + 1500\,x_2$. $x_1$ area in square feet, $x_2$ number of bedrooms. trained on flats of 400 to 1,500 square feet, 1 to 3 bedrooms
- flat of 800 square feet, 2 bedrooms:

$$
\begin{aligned}
\hat{y} &= 5000 + 12 \times 800 \\
&\quad + 1500 \times 2 \\
&= 5000 + 9600 + 3000 \\
&= 17{,}600
\end{aligned}
$$

- three checks:
  - inputs inside the range of the training rows? yes. outside it (a 6,000 square foot house) the straight line has never been tested: **extrapolation**
  - result near known values of similar rows? rents in the test set 10,000 to 30,000, mean 18,000: yes
  - signs and sizes of the weights make sense? both positive: bigger flat, higher rent. 12 rupees more per extra square foot with bedrooms held fixed, 1,500 more per bedroom with area held fixed
- bias 5,000 = prediction at area 0, bedrooms 0. no such flat, so not a real rent. it only places the plane
- caution: when two inputs rise together, a single weight can have an odd sign and predictions still be good
- sensible is not the same as accurate: one prediction says nothing about the typical miss. that needs a score on test rows

## Is this RMSE acceptable? The same model
- test MSE 2,250,000 rupees squared. looks huge. take the root first: RMSE $= \sqrt{2{,}250{,}000} = 1500$ rupees
- an RMSE is large or small only beside the size of the target
- divide by typical values:

| Rent | RMSE as a share |
| --- | --- |
| 10,000 (lowest) | 15% |
| 18,000 (mean) | 8.3% |
| 30,000 (highest) | 5% |

- compare with the mean guess: standard deviation of the test rents 5,000. always guessing the mean has RMSE 5,000. so $R^2 = 1 - 1500^2 / 5000^2 = 0.91$
- compare with the use: a rough estimate for someone looking for a flat, 1,500 off is fine. setting a legal rent to the nearest 100, it is not
- answer: acceptable for a rough estimate. weakest for the cheapest flats, where 1,500 is 15 percent
- the order: root, share of the target, mean guess, use. then a yes or no with the reason
- same RMSE of 1,500 for a target around 2,000: useless
- RMSE is not a limit: some misses are larger

## Which of two models to use? A worked example
- same rents, same test rows. website where anyone can ask for an estimate and why

| | Model A | Model B |
| --- | --- | --- |
| Features | 3 | 20 |
| Test RMSE | 1,800 | 1,500 |
| Can be explained | yes | hardly |

- question to the reader before the answer: which one goes on the website?
- step 1, size of the gain: 300 rupees, $300 / 1800 = 17$ percent lower. beside the mean rent: 10 percent off against 8.3 percent. real, but a visitor would hardly notice
- step 2, what the gain costs: visitor must supply 20 values, 20 values to collect and keep correct, no simple reason for an estimate. a wrong or unfair estimate is hard to find and hard to defend. some fields have rules that ask for reasons
- step 3, choose: A. says "12 rupees per square foot, 1,500 per bedroom", so users can check it and trust it
- step 4, the drawback: typical miss 300 larger. can be shown as a range beside the estimate
- when B wins: predictions used inside a company, nobody needs the reason, many large sums, so 300 each adds up. or a gain much larger than this
- both scores must come from the same test rows, never from training rows: more features always fit the training rows of a least squares fit at least as well (adding a feature to the same model, trained to its lowest loss)
- lower RMSE alone does not decide
- choosing between classifiers, where one kind of mistake costs more: later (link, week 4)

## Choosing the learning rate
- no formula gives the best rate for a new problem in advance. try several, ten times apart: 0.001, 0.01, 0.1, 1.0. plot loss against epochs. rises: lower. falls too slowly: raise (link, loss bowl post)
- effect on one update. $w = (3, 10)$, gradient $\nabla J = (4, 20)$, rule $w \leftarrow w - \eta \nabla J$:

| $\eta$ | Change | New $w$ |
| --- | --- | --- |
| 0.01 | $(-0.04, -0.2)$ | $(2.96, 9.8)$ |
| 1.0 | $(-4, -20)$ | $(-1, -10)$ |

- same direction, 100 times as far. the large step may land past the bottom, on the other side, higher than before. then the next gradient is larger still: diverges. the small step is safe on most bowls but may need very many steps. one update alone does not show which: watch the loss
- the change ($-4, -20$) and the new weight ($-1, -10$) are different things
- the car neuron (its loss has no half): at 1.0 the weight jumps from side to side, never settles. above 1.0 the loss grows, and if the run is long enough turns NaN (not a number: what a computer gives after an overflow)
- deeper: each epoch multiplies the distance to the best weight by $1 - 2\eta$ (link, car post). at 1.0 that is $-1$. with the half in the loss: $1 - \eta$. holds for inputs standardized to mean 0, variance 1

## When to stop. Figure `stop`
(use exactly "When to stop" as the heading: other pages link to it)
Stop at the first rule met:
1. gradient tiny: $\lVert \nabla J \rVert < \epsilon$. $\lVert \cdot \rVert$ length of the vector, $\epsilon$ (epsilon) small number such as $10^{-4}$
2. loss has stopped changing: $\lvert J^{(t)} - J^{(t-1)} \rvert < \epsilon$. $t$ counts the updates
3. a set number of iterations, such as 1,000 or 10,000
4. loss on a validation set starts to rise
- caution for rule 2: with a very small learning rate the loss changes little per step even far from the bottom, so it can stop too soon. look at the curve as well
- `stop`: training loss of the car program at rate 0.05, rings = printed values every 20 epochs. $\epsilon = 0.0001$: rule 2 stops at epoch 36, rule 1 at epoch 93. the run went on to 200
- the car program used rule 3, 200 epochs. most changed nothing: looks flat at 0.388 from about epoch 40, no change at six decimals from epoch 80
- **early stopping** = rule 4. a different purpose: ends training when validation loss turns upward, first sign that the model fits noise in the training rows (link). rule 2 asks: finished? rule 4 asks: getting worse on new data?
- a line with two parameters has almost no room to overfit: on the car data validation loss would be expected to level off too

## Starting weights
(use exactly "Starting weights" as the heading: another page links to it)
- linear regression: every weight and the bias at 0 works. one bowl (link), so any start leads to the lowest loss, with a small enough rate
- car program: $w$ small random, $b = 0$. comes to the same thing
- large starting values: best avoided. for one linear neuron they do not by themselves make training diverge: each step multiplies the distance by the same factors whatever its size. a far start costs extra epochs. extremely large numbers can still overflow
- hidden layers: zeros fail. every hidden neuron of a layer computes the same value, gets the same gradient, stays identical: the layer acts as one neuron. (week 6, link)

## Feature engineering
- **feature engineering**: new features built from the given ones, with knowledge of the problem (link)
- **feature selection**: dropping features that are irrelevant or repeat others (redundant)
- a derived feature comes from the inputs, never from the target. house price: its own price per square foot needs the price being predicted, so not allowed. average price per square foot of other houses already sold in the same locality: allowed

## Feature scaling. Figures `contours`, `minmax`
Question first: same model, trained once on raw area (400 to 2,000 square feet), once on standardized area. which needs fewer epochs, and why?
- standardized
- areas 400, 800, 1200, 1600, 2000, cost with the half. steepness of the bowl along a weight = mean of its input squared
  - raw: along $w$ mean of $x^2$ = 1,760,000. along $b$ its input is always 1, so 1
  - safe rate below about $2 / 1{,}760{,}000 \approx 0.0000011$. at that rate the bias hardly moves: a very large number of epochs
  - standardized: 1 along both. any rate above 0 and below 2 settles. rate 1 reaches the bottom in one step
- picture: raw = long thin valley, path zigzags across and creeps along. standardized = round bowl, path goes straight in
- `contours`: seen from above, rings of equal loss. top, different scales: 15 steps. bottom, scaled: 5 steps
- rate must be small enough for the steep direction, and is then tiny for the shallow one. round bowl: one rate suits every direction
- condition: exactly round when the scaled features are uncorrelated and have mean 0. features that rise together leave the rings somewhat stretched, still far rounder than raw
- where each sits: scaling does not change the best predictions of a linear model without regularization, only how fast descent gets there
- real example: 195 steps raw, 33 scaled (link)

**Min-max scaling** (link): smallest to 0, largest to 1

$$
x'_j = \frac{x_j - \min(x_j)}{\max(x_j) - \min(x_j)}
$$

- $x_j$ a value of feature $j$ (there are $d$ features). min and max over the training rows
- values 2, 200, 500, 10, 50. min 2, max 500. $200$: $(200 - 2) / (500 - 2) = 198 / 498 = 0.398$
- `minmax`: points keep their relative places, the line is renumbered

**Standardization**, or z-score: mean 0, standard deviation 1

$$
x'_j = \frac{x_j - \mu_j}{\sigma_j}
$$

- $\mu_j$ mean, $\sigma_j$ standard deviation of feature $j$ over the training rows, dividing by $N$ as `StandardScaler` does. five values: $\mu = 152.4$, $\sigma = 187.87$

| $x_j$ | min-max | z-score |
| --- | --- | --- |
| 2 | 0 | $-0.801$ |
| 200 | 0.398 | 0.253 |
| 500 | 1 | 1.850 |
| 10 | 0.016 | $-0.758$ |
| 50 | 0.096 | $-0.545$ |

- both fail for a feature with one constant value: division by 0 in the formula

Question: ready-made in Python, or prepared by hand? ready-made in scikit-learn: `MinMaxScaler`, `StandardScaler`. car program uses `StandardScaler`. formula still worth knowing: says what the scaler stores, and why test rows are treated as they are

```python
from sklearn.preprocessing import MinMaxScaler

scaler = MinMaxScaler()
X_train_s = scaler.fit_transform(X_train)  # learns min and max, then scales
X_test_s = scaler.transform(X_test)        # reuses the training min and max
```

- test value outside the training range lands below 0 or above 1: expected
- fitting the scaler on test rows too: test data shapes the model (link, car post) = data leakage (link, week 4)

## The debugging checklist
(use exactly "The debugging checklist" as the heading: another page links to it)

| What you see | Likely cause | What to do |
| --- | --- | --- |
| NaN or infinite loss | rate too large; unscaled features overflow | lower $\eta$, scale |
| Loss goes up and down | rate too large | lower $\eta$, or a schedule |
| Loss falls very slowly, or not at all | rate too small; gradient bug | raise $\eta$, check gradient |
| Loss rises even at a tiny rate | wrong sign in the update | step against the gradient |
| Training loss low, test error high | overfitting | regularization, more data, simpler model |

- links: regularization, overfitting (week 5), schedule (week 6)
- caveat, row 2: one linear neuron, all rows at once, one weight with its input standardized: loss falls, stays or grows, never up and down in turn (factor $1 - 2\eta$). up and down in turn: mini-batches (link, week 4), and networks with hidden layers
- loss falls, then flat at its lowest value: not a fault. converged, as the car program. only change: stop sooner
- telling a wrong sign from a rate too large: lower the rate a hundredfold. still climbs: check the sign
- the sign: with $e = y - \hat{y}$: $w \leftarrow w + \eta\,e\,x$. with the gradient: $w \leftarrow w - \eta \, \partial L / \partial w$. plus with the gradient, or minus with $e$: uphill
- wrong gradient: nudge check (link, update rule post). change one weight by 0.01, loss should move by about gradient times 0.01

Faults in the code of the loop. Correct lines, from the NumPy loop of the matrix form post (link):

```python
y_hat = X @ w
J = np.mean((y_hat - y) ** 2) / 2
grad = X.T @ (y_hat - y) / len(y)
w = w - eta * grad
```

Four usual slips, each with its sign. data: the three houses of that post, $X$ 3 by 2, $\eta = 0.1$, start at 0. correct costs 7.5, 1.51, ...
- square missing, `np.mean(y_hat - y) / 2`: cost starts at $-1.833$. a squared error is never negative. positive and negative misses also cancel. weights still train correctly, since `grad` does not use `J`; only the report is wrong
- `X.T` missing, `X @ (y_hat - y)`: sizes do not fit, 3 by 2 times 3, NumPy stops with an error. with as many rows as columns it runs, and is silently wrong
- plus in the update, `w + eta * grad`: cost rises every epoch
- division by `len(y)` missing: gradient $N$ times as large, same direction. acts as a rate $N$ times as large, may diverge
- check first which way the error is written. here $\hat{y} - y$, so the update has a minus. with $y - \hat{y}$ in `grad` and no minus there, a plus is right

## The whole method on one page. Figure `loop`
(use `loop` as the figure's name: another page links to it)
- `loop`: four boxes, clockwise. data and start (scaled features, $w = 0$), "forward", model ($\hat{y} = w^T x$), "compute", objective (loss $J$, half the mean squared error), "gradient", learning (a step downhill), "iterate" back
- design matrix with scaled features, weights 0. one neuron with identity activation, $\hat{y} = w^T x$, bias as $w_0$ on a constant 1 (link). objective $J$, one bowl. repeat $w \leftarrow w - \eta \nabla J$ until a stopping rule is met. then score once on the test rows
- one full pass with numbers, cost with the half, $\eta = 0.05$, start $w = (1, 2)$ (bias first). rows of $X$: $(1, 2)$ and $(1, 4)$, targets 8, 15
  - predictions: $1 + 2 \times 2 = 5$, $1 + 2 \times 4 = 9$
  - $\hat{y} - y$: $-3$, $-6$. squares 9, 36
  - cost: $J = 45 / (2 \times 2) = 11.25$

$$
\begin{aligned}
\nabla J &= \frac{1}{2} \begin{bmatrix} -3 - 6 \\ 2(-3) + 4(-6) \end{bmatrix} \\
&= \begin{bmatrix} -4.5 \\ -15 \end{bmatrix}
\end{aligned}
$$

  - the $\frac{1}{2}$ here is $\frac{1}{N}$ with $N = 2$
  - update: $w_0 = 1 + 0.05 \times 4.5 = 1.225$, $w_1 = 2 + 0.05 \times 15 = 2.75$
  - check: predictions 6.725, 12.225. $J = 2.332$, down from 11.25
  - RMSE $= \sqrt{2J}$: 4.74 before, 2.16 after
  - with the plain MSE as the cost: gradient twice as large, $(-9, -30)$. so say which cost is used
- deep networks keep the loop: model grows into many layers, gradient comes from backpropagation (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $y_i$, $\hat{y}_i$ | "y i", "y hat i": true value and prediction of row $i$ |
| $\bar{y}$ | "y bar": mean of the true values |
| $N$, $d$ | "capital N", "d": number of rows, number of inputs |
| $R^2$ | "R squared": share of the mean guess's squared error removed |
| $SS_{\text{res}}$, $SS_{\text{tot}}$ | "S S residual", "S S total": squared misses of the model, of the mean |
| $J$, $\nabla J$ | "J", "grad J": the cost, its slopes for all weights |
| $\eta$ | "eta": the learning rate |
| $\epsilon$ | "epsilon": a small number, the stopping limit |
| $\lVert \nabla J \rVert$ | "norm of grad J": its length |
| $J^{(t)}$ | "J at step t": the cost after $t$ updates |
| $x'_j$ | "x j prime": scaled value of feature $j$ |
| $\mu_j$, $\sigma_j$ | "mu j", "sigma j": mean and standard deviation of feature $j$ |

## To remember
- one neuron with identity activation = linear regression. squared error: one bowl, walked down by $w \leftarrow w - \eta \nabla J$
- test error, on rows never seen, is the one that counts
- MSE squared units. RMSE, MAE units of $y$, MAE less affected by outliers. $R^2$: 1 perfect, 0 no better than the mean
- RMSE judged beside the size of the target, the mean guess and the use
- two models: size of the gain against what it costs, then name the drawback
- rate: plot the loss for a few. rises or NaN: lower. crawls: raise
- stop on small gradient, small change, or a limit. early stopping watches validation loss
- zero start: fine for linear regression, not for hidden layers
- scaled features: rounder bowl, faster. scaler fitted on training rows only

## Test yourself
1. $y = (2, 4, 6)$, $\hat{y} = (3, 4, 4)$. MSE, RMSE, MAE, $R^2$? -> errors $-1, 0, 2$, squares 1, 0, 4, sum 5. MSE $5/3 = 1.667$. RMSE 1.291. MAE $3/3 = 1.0$. mean of $y$ 4, $SS_{\text{tot}} = 4 + 0 + 4 = 8$, $R^2 = 1 - 5/8 = 0.375$
2. a model predicts exam scores out of 100, test MSE 144, scores mostly 40 to 90, standard deviation 15. acceptable? -> RMSE 12 marks. 12 of a score of 60 is 20 percent. mean guess 15, so $R^2 = 1 - 144/225 = 0.36$: only a little better. not good enough to grade anyone, at most a rough early warning
3. min-max scale the training values 4, 8, 20, 12. a test row has 24. what does it become, is that a problem? -> min 4, max 20: 0, 0.25, 1, 0.5. test $(24 - 4)/16 = 1.25$. expected: training min and max are kept, outside the range falls outside 0 to 1
4. match to a cause: (a) loss rises every epoch even at $\eta = 0.0001$, features scaled. (b) NaN after a few epochs, $\eta = 1$, features in the thousands. (c) training loss 0.02, test error five times larger. (d) falls for 30 epochs, flat for the next 170. (e) the printed cost is negative -> (a) wrong sign: a rate too large would stop climbing at so small a rate. (b) rate too large, made worse by unscaled features. (c) overfitting. (d) converged, could have stopped near 30. (e) the square is missing in the cost
5. training loss has a $\frac{1}{2}$, MSE as a score has not. what is the half for, why does a score leave it out? (link, update rule post) -> cancels the 2 from the square, so the slope is $-e_i x_i$ with no extra factor. does not move the lowest point. a score is read by a person: plain mean of the squared errors
6. car neuron: each epoch multiplies the gap to the best weight by $1 - 2\eta$ (link). which rates diverge? epochs at $\eta = 0.05$ to cut the gap to 1 percent? -> diverges when $\lvert 1 - 2\eta \rvert > 1$, for positive rates $\eta > 1$. at exactly 1 the gap keeps its size. at 0.05 factor 0.9, $0.9^n = 0.01$, $n \approx 44$, close to epoch 40 where the curve starts to look flat
7. from memory, draw the four-part loop: boxes, what each holds, label on each arrow. where are the test rows used? -> data and start (scaled features, $w = 0$), "forward", model ($\hat{y} = w^T x$), "compute", objective (loss $J$), "gradient", learning ($w \leftarrow w - \eta \nabla J$), "iterate" back to the start. test rows once, after a stopping rule ends the loop
