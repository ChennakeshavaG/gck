# Facts for "One step of gradient descent, by hand"

Fragments on purpose: facts only, no wording to reuse. All numbers exact or rounded to the places shown, unless marked "about".

## Links (full addresses, use each once or more)
- update rule, iteration, learning rate, too large a rate diverges, epoch: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- formula for the slope, simultaneous update, why scaling shortens the walk, the loop in Java: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- prediction as a weighted sum, $x_0 = 1$, $\theta^T x$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- cost $J$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- standardization, z-score: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- ridge penalty and its gradient step: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- same step for logistic regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/
- exact limit of the learning rate: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/
- a fitted scikit-learn model and its coefficients: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/

## What problem this solves
- known already (links, do not derive again): the update rule and the formula for the slope of $J$
- one full iteration with pen and paper: what every symbol of the rule becomes on real rows
- a check at the end: did the step make the model better? the rule alone does not say
- three examples, same method each time: one feature, two features, the same two features scaled

## The recipe
- short fixed recipe near the top, as a numbered list. every example below follows these same four steps, by number
- gap of row $i$: prediction minus actual, $h_\theta(x^{(i)}) - y^{(i)}$. same order as in the two posts before. the figures and their column heads call it "error": say once that error and gap are the same thing here
- the rule, for every parameter $\theta_j$:

$$
\begin{aligned}
&\theta_j := \theta_j \\
&\quad - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
\end{aligned}
$$

- $n$ rows. $h_\theta(x^{(i)})$ prediction for row $i$, also written $\hat{y}^{(i)}$. $y^{(i)}$ actual value. $x_j^{(i)}$ row $i$'s value of feature $j$. $\alpha$ learning rate. $:=$ "becomes"
- steps in order:
  1. a prediction for every row, old parameters
  2. a gap for every row
  3. for each parameter: gaps times its feature, add, divide by $n$ (this is the slope of $J$), times $\alpha$, subtract from the old value
  4. check: $J$ with the old and with the new parameters
- all updates read the same gaps, from the old parameters (simultaneous update, link). so all gaps first. any other order that uses only the old parameters gives the same result
- the uses of the rule differ only in the last factor: 1 for the intercept, feature 1, feature 2
- cost, for the check:

$$
J = \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2
$$

## One feature first. Figure `single`
- three file uploads. $x$ size in GB, $y$ time in minutes: (1, 3), (2, 5), (4, 6). made-up numbers
- model $\hat{y} = \theta_0 + \theta_1 x$. start $\theta_0 = 1$, $\theta_1 = 1$. $\alpha = 0.1$
- predictions $1 + 1 = 2$, $1 + 2 = 3$, $1 + 4 = 5$. gaps $2 - 3 = -1$, $3 - 5 = -2$, $5 - 6 = -1$: all three too low
- intercept: gaps add to $-4$. slope of $J$: $-4/3 = -1.3333$. $\theta_0 = 1 - 0.1 \times (-1.3333) = 1.1333$
- line's slope: gap times $x$: $-1, -4, -4$, sum $-9$. slope of $J$: $-3$. $\theta_1 = 1 - 0.1 \times (-3) = 1.3$
- `single` holds the whole table: do not type it again
- cost before: $(1 + 4 + 1)/6 = 1$
- after: predictions 2.4333, 3.7333, 6.3333. gaps $-0.5667$, $-1.2667$, $0.3333$. squares 0.3211, 1.6044, 0.1111, sum 2.0367. $J = 2.0367/6 \approx 0.339$
- cost fell from 1 to about 0.34: this step helped. the third row is now predicted too high, the other two are still too low. one step is not the best line: that one is $2.5 + 0.93x$ (rounded), $J \approx 0.107$

## Two features: three patients. Figure `data`
- predict the relative risk of coronary heart disease ($y$) from BMI ($x_1$) and diastolic blood pressure in mm Hg ($x_2$). assumption: risk depends on these two only, and linearly
- the same patients also have a systolic pressure and a waist measurement. not used by the model, so not in the table
- rows (BMI, diastolic, risk): (35, 80, 1.81), (25, 80, 1.22), (30, 100, 1.71). `data` holds this table and the column of ones
- model:

$$
\hat{y} = \theta_0 + \theta_1 x_1 + \theta_2 x_2
$$

- names used here: $\theta_0$ intercept, $\theta_1$ BMI weight, $\theta_2$ diastolic weight
- given: $\theta_0 = 5$. "slope of each feature is $-0.03$": one number for both, so $\theta_1 = \theta_2 = -0.03$. the $-0.03$ belongs to the features, the 5 to the intercept. $\alpha = 0.02$. one iteration
- starting values given, so nothing is picked at random
- also written with $w_0, w_1, w_2$, and $w_0', w_1', w_2'$ for the new values. some books $\beta$. three letters, same parameters
- question readers ask: what is the column of ones? it is $x_0$, a feature that is 1 in every row. gives the intercept a feature of its own: prediction $\theta_0 x_0 + \theta_1 x_1 + \theta_2 x_2$, one term per parameter, so it can be written as the product $\theta^T x$ (link), and all three parameters follow one rule

## Two features, predictions. Figure `predict`
- each feature times its weight, plus the intercept. row 1: $5 - 1.05 - 2.40 = 1.55$. row 2: $5 - 0.75 - 2.40 = 1.85$. row 3: $5 - 0.90 - 3.00 = 1.10$
- for every row, since the rule adds over all rows

## Two features, gaps. Figure `errors`
- $1.55 - 1.81 = -0.26$. $1.85 - 1.22 = 0.63$. $1.10 - 1.71 = -0.61$
- negative: predicted too low. rows 1 and 3 too low, row 2 too high
- `errors`: ring at the prediction, dot at the actual value, line with end ticks is the gap

## Two features, the three updates. Figure `updates`
- intercept: times 1, gaps go in unchanged. $\theta_1$: each gap times that row's BMI. $\theta_2$: each gap times that row's diastolic pressure
- `updates`: one column per parameter. holds every product, the sums $-0.24$, $-11.65$, $-31.40$, the means $-0.08$, $-3.8833$, $-10.4667$ (row "divided by 3": the three partial derivatives, the slopes of $J$), the steps $-0.0016$, $-0.0777$, $-0.2093$ (row "times 0.02"), old and new values
- written out for $\theta_2$:

$$
\begin{aligned}
\theta_2 &= -0.03 - \tfrac{0.02}{3} \times (-31.4) \\
&= -0.03 + 0.2093 = 0.1793
\end{aligned}
$$

- result: $\theta_0 = 5.0016$, $\theta_1 = 0.0477$, $\theta_2 = 0.1793$
- $\theta_1$ is exactly $0.047666\ldots$: cut off after four places without rounding it reads 0.0476

## What changed, and which way. Figure `moved`
- all three went up. every slope of $J$ was negative, minus times minus is plus
- slopes negative here because in each of the three sums the two rows predicted too low outweigh the one predicted too high
- very different distances: same three gaps, multiplied by 1, by numbers near 30, by numbers near 90. a column with large values tends to get a large slope
- `moved`: the three changes as bars on one scale. diastolic weight rose about 130 times as far as the intercept

## Did the step help? Figure `cost`
- one iteration does not tell how many more are needed. it can tell whether this step helped
- ask the reader before the figure: did $J$ fall?
- before:

$$
\begin{aligned}
J &= \frac{0.26^2 + 0.63^2 + 0.61^2}{2 \times 3} \\
&= \frac{0.8366}{6} \approx 0.14
\end{aligned}
$$

- after: predictions 21.02, 20.54, 24.36. gaps 19.21, 19.32, 22.65. $J = 209.23$. it rose
- why: diastolic weight up by 0.2093, multiplied by a pressure of 80 or 100. that alone lifts each prediction by 17 to 21
- step went past the lowest point and landed much higher on the other side. 0.02 is too large for these columns. a walk that keeps this rate diverges (link)
- columns unscaled: cost surface is a narrow valley, the rate has to suit its steepest direction (link to the scaling part of the post before)
- from this start on these three rows the cost falls at every step only for a rate below about 0.000235. where such a limit comes from: deeper (link)
- the arithmetic of the step is still correct. computing $J$ before and after is how a wrong rate is found

## The same step on scaled columns. Figure `scaled`
- standardize each feature column first (link): $z = (x - \mu)/\sigma$, $\mu$ mean and $\sigma$ standard deviation of the column, dividing by $n$. the column of ones and $y$ stay as they are
- BMI: $\mu = 30$, $\sigma \approx 4.0825$. $z_1$: $1.2247, -1.2247, 0$
- diastolic: $\mu \approx 86.6667$, $\sigma \approx 9.4281$. $z_2$: $-0.7071, -0.7071, 1.4142$
- model on scaled columns: $\hat{y} = \theta_0 + \theta_1 z_1 + \theta_2 z_2$. its parameters have other values than those for the columns as measured
- to compare fairly, start on the same plane, rewritten: $\theta_0 = 5 - 0.03 \times 30 - 0.03 \times 86.6667 = 1.5$. $\theta_1 = -0.03 \times 4.0825 = -0.1225$. $\theta_2 = -0.03 \times 9.4281 = -0.2828$
- same plane, so same predictions and same gaps: $-0.26, 0.63, -0.61$, $J \approx 0.14$
- $\alpha = 0.5$
- `scaled`: same layout as `updates`. columns are times 1, times $z_1$, times $z_2$. sums $-0.24$, $-1.0900$, $-1.1243$. slopes $-0.08$, $-0.3633$, $-0.3748$: the two weights now have slopes of about the same size (before: $-3.88$ and $-10.47$)
- new: $\theta_0 = 1.54$, $\theta_1 = 0.0592$, $\theta_2 = -0.0955$
- after: predictions 1.68, 1.535, 1.405. gaps $-0.13, 0.315, -0.305$: each exactly half of before. $J = 0.2092/6 \approx 0.0349$, a quarter of 0.1394 (half the gap, squared). it fell
- the exact halving belongs to these rows: the two scaled columns happen to be uncorrelated, and the plane can pass through all three rows. in general scaling makes a larger rate safe, no such exact factor
- if the exercise gives scaled columns with its own starting values, use those directly. the rewriting is only for comparing with the unscaled walk
- a new row must be scaled with the same $\mu$ and $\sigma$ before it is put in

## More steps. Demo `steps`
- three walks, same starting plane:

| walk | $J$ after 1 step | after 10 steps |
| --- | --- | --- |
| rate 0.02 | 209.23 | $2.6 \times 10^{42}$ |
| rate 0.0001 | 0.1323 | 0.1320 |
| scaled, rate 0.5 | 0.0349 | 0.0000001 |

- $J$ at the start: 0.1394
- rate 0.02: second step takes $J$ to 5.96 million, keeps rising
- rate 0.0001: $J$ falls in every step, but creeps after the first: still 0.1315 after 100 steps. one step from the start gives 5.000008, $-0.029612$, $-0.028953$
- scaled: each step cuts $J$ to a quarter
- lowest $J$ here is 0: three rows, three parameters, and here one plane passes through all three rows: $\hat{y} = -1.035 + 0.059 \, x_1 + 0.00975 \, x_2$. row 1: $-1.035 + 2.065 + 0.78 = 1.81$. with more rows than parameters the lowest cost is usually above 0
- demo `steps`: buttons "rate 0.02", "rate 0.0001", "scaled" choose the walk. "step" runs one iteration, "10 steps" ten, "start again" resets. shows the three parameters, $J$, and a chart of $J$ after each step, whose scale goes up in powers of ten
- to try: "rate 0.02", tap "step" until the walk stops (it stops once $J$ passes a million million, at step 4). then "rate 0.0001" and "10 steps" a few times. then the same with "scaled" (message after 6 steps: the plane meets all three rows)
- parameters always shown for the columns as measured, so the three walks can be compared. for the scaled walk they are therefore not the numbers of the figure `scaled`

## The same step with a ridge penalty (short)
- back to the three uploads from the start of the post, same four steps
- some costs add a penalty on the weights, to keep them small: ridge regression (link, explained there)
- say the cost has $\frac{\lambda}{2n}\theta_1^2$ added. $\lambda$, "lambda": strength of the penalty. its derivative is $\frac{\lambda}{n}\theta_1$: added to the slope for $\theta_1$ only. the intercept has no penalty, so its update is unchanged
- the three uploads, $\lambda = 3$: extra slope $\frac{3}{3} \times 1 = 1$, with the old $\theta_1$. slope for $\theta_1$: $-3 + 1 = -2$. $\theta_1 = 1 + 0.2 = 1.2$ in place of 1.3. $\theta_0 = 1.1333$ as before
- cost includes the penalty, both times. before: $1 + \frac{3}{6} \times 1^2 = 1.5$. after, with $\theta_1 = 1.2$: predictions 2.3333, 3.5333, 5.9333. gaps $-0.6667$, $-1.4667$, $-0.0667$. squares add to 2.6, $2.6/6 = 0.4333$. penalty $\frac{3}{6} \times 1.44 = 0.72$. total about 1.153. fell
- the constant in front of the penalty differs between books. the ridge post writes $\frac{\lambda}{2}$, whose slope is $\lambda\theta_1$. use the constant of the cost in front of you

## What the size of a slope says
- $\partial J / \partial \theta_1$ large, $\partial J / \partial \theta_2$ near 0, usual reading: $\theta_1$ is still far from its best value. $\theta_2$ is near its best value for now, or its feature has little effect on the prediction
- exactly: a slope says how much $J$ changes per small change of that one parameter, the others held where they are. near zero can change later, when the others have moved
- comparison between parameters needs features on similar scales. the patients, unscaled: the diastolic weight has the largest slope, $-10.47$, though with the other two held fixed its best value is $-0.0286$, close to $-0.03$. large because the column holds 80 and 100
- intercept slope $-0.08$: with the two weights held at $-0.03$ the best intercept is 5.08, close to 5. in the exact fit it is $-1.035$, far away. near zero says "near best for now", never "finished"

## What the size of a coefficient says. Figure `scale`
- a coefficient $\theta_j$: change in the prediction when feature $j$ rises by one unit, the other features the same
- after training, a large magnitude is read as: this feature has a large effect. small: counts for less. if the BMI weight ends up large and the diastolic weight small, BMI is probably the more important feature for this prediction
- holds only under two conditions:
  - the walk has converged. after the one unscaled step $\theta_2 = 0.1793$ is the larger weight because diastolic pressure has the largest values and the step went too far. even at the safe rate 0.0001 it moves furthest. says nothing about how much diastolic pressure matters
  - features on the same scale. a coefficient is per unit of its feature. diastolic pressure in units ten times larger (8, 8, 10): weight in the exact fit 0.0975, larger than the BMI weight 0.059, and the model makes the same predictions
- a change of unit rescales the coefficient and changes no prediction (plain linear regression, no penalty)
- standardized columns: each weight is the change in prediction for one standard deviation of its feature, so weights can be compared. here one standard deviation of BMI (4.08) adds 0.241, one of diastolic pressure (9.43) adds 0.092. BMI counts for more in these three rows, by a factor of 2.6
- even then a caution: when features strongly overlap, they share the weight between them, and one weight alone says little
- three rows are far too few to say anything about patients in general
- `scale`: weights of the exact fit as bars. as measured: BMI weight six times the diastolic weight. standardized: 2.6 times

## Who does this in practice
- question readers ask: nobody trains by hand, so can the weights inside a library's model still be seen? yes
- a library, or a loop of one's own (link), runs the iterations. own loop: print the parameters and $J$ after every iteration. fitted scikit-learn linear model: `intercept_` and `coef_` (link)
- two usual ways to leave the run to the system: set a number of epochs (passes over all the rows), say 200, let it finish, keep the parameters with the best score. or, with experience in the field: the error to expect is known, set it as the threshold, take the weights where training stopped
- worth looking at the weights: whoever has checked them against a calculation like this knows what the model is doing, and notices at once when $J$ rises after a step
- the same table works for logistic regression with the usual cost (log loss): only the prediction changes, the weighted sum goes through the sigmoid function first (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\theta_j$ | "theta j": parameter $j$. $\theta_0$ is the intercept. also written $w_j$ or $\beta_j$ |
| $\hat{y}$, $h_\theta(x^{(i)})$ | "y hat", "h theta of x i": the prediction |
| $x_j^{(i)}$ | "x j, i": value of feature $j$ in row $i$. $x_0$ is always 1 |
| $\alpha$ | "alpha": learning rate |
| $J$ | "J": the cost |
| $n$ | "n": number of rows |
| $z_1$, $z_2$ | "z one", "z two": the standardized columns |
| $\mu$, $\sigma$ | "mu", "sigma": mean and standard deviation of a column |
| $\lambda$ | "lambda": strength of the ridge penalty |

## To remember
- one iteration: predictions for all rows, gaps for all rows, then one update per parameter, all from the old parameters
- update of $\theta_j$: subtract $\alpha$ times the mean of gap times $x_j$. for the intercept $x_0 = 1$
- $w$, $\theta$, $\beta$: three names for the same parameters
- patients: from 5, $-0.03$, $-0.03$ with $\alpha = 0.02$ to 5.0016, 0.0477, 0.1793
- compute $J$ before and after. there it rose from 0.14 to 209.23: rate too large for unscaled columns. scaled, rate 0.5: fell to 0.035
- ridge penalty: one extra term in the slope of each weight, none for the intercept
- size of a coefficient shows how much its feature counts only after convergence and only with features on the same scale

## Test yourself
1. two rows: $x = 1$, $y = 3$ and $x = 3$, $y = 5$. start $\theta_0 = 0$, $\theta_1 = 1$, $\alpha = 0.1$. both predictions, both gaps, both new parameters, $J$ before and after? -> predictions 1 and 3. gaps $-2$, $-2$. sums $-4$ and $-2 - 6 = -8$, divided by 2: $-2$ and $-4$. $\theta_0 = 0.2$, $\theta_1 = 1.4$. $J$ before $(4 + 4)/4 = 2$. after: predictions 1.6, 4.4, gaps $-1.4$, $-0.6$, $J = (1.96 + 0.36)/4 = 0.58$
2. same rows and start, with $\frac{\lambda}{2n}\theta_1^2$ added to the cost, $\lambda = 2$. new parameters, cost before and after? -> extra slope $\frac{2}{2} \times 1 = 1$, slope for $\theta_1$ is $-3$. $\theta_0 = 0.2$ unchanged, $\theta_1 = 1.3$. before $2 + \frac{2}{4} \times 1 = 2.5$. after: predictions 1.5, 4.1, gaps $-1.5$, $-0.9$, $(2.25 + 0.81)/4 = 0.765$, penalty $\frac{2}{4} \times 1.69 = 0.845$, total 1.61
3. two features, centred and on similar scales. rows $(z_1, z_2, y)$: $(-1, 1, 2)$, $(0, -2, 3)$, $(1, 1, 7)$. start $\theta_0 = 1$, $\theta_1 = 1$, $\theta_2 = 0$, $\alpha = 0.3$. new parameters, $J$ before and after? -> predictions 0, 1, 2. gaps $-2, -2, -5$. sums: $-9$; $2 + 0 - 5 = -3$; $-2 + 4 - 5 = -3$. slopes $-3, -1, -1$. new: 1.9, 1.3, 0.3. before $33/6 = 5.5$. after: predictions 0.9, 1.3, 3.5, gaps $-1.1, -1.7, -3.5$, squares $1.21 + 2.89 + 12.25 = 16.35$, $J = 2.725$
4. the three patients with $\alpha = 0.0001$, from the row "divided by 3" of the figure. new parameters? -> steps $0.0001$ times $-0.08$, $-3.8833$, $-10.4667$. new 5.000008, $-0.029612$, $-0.028953$
5. why did the diastolic weight move about 130 times as far as the intercept, from the same three gaps? -> each gap is multiplied by the parameter's own feature before the sum: 1 for the intercept, 80 or 100 for diastolic pressure
6. a fitted model: weight 0.5 for age in years, 0.0001 for income in rupees a year. which feature has the larger effect, or what is missing to decide? -> cannot be decided from the weights: per year and per rupee. standardize both columns, fit again, compare those weights
7. $J$ is higher after an iteration than before. two repairs? -> lower the learning rate. or scale the features, then choose the rate again. (first check the arithmetic and the sign of the gap)
8. four features. how many columns does the table of updates have beside the error column, and what does the first multiply the gaps by? -> five, for $\theta_0$ to $\theta_4$. the first by $x_0 = 1$
9. draw from memory the table that turns three gaps into three new parameters -> columns: error, error times 1, error times feature 1, error times feature 2. rows: one per data row, the sum, the sum divided by $n$, that times $\alpha$, the old value, the new value (old minus the step)
