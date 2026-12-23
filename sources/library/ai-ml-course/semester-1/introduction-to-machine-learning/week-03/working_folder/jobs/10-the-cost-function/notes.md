# Facts for "The cost function"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, feature, target, training, line, slope, intercept, $h_\theta(x)$, $\hat{y}$ already known from the post before: a one-line reminder each. Letters fixed, later posts use them: $\theta$, $h_\theta(x)$, $\hat{y}$, $J$, $n$ = number of rows, raised $(i)$ = row number.

Names later posts rely on, keep them: "residual", "sum of squared errors (SSE)", "mean squared error (MSE)", "line A", "line B", "the flat line at the mean", "least squares", "convex", "global minimum", "local minimum".

Two section headings are linked from other pages. Exactly these words: "Residuals" for the section that defines the residual, "The lowest point is the best line" for the section on the goal and on convex.

## Links (full addresses, use each once or more)
- the line, the hypothesis, the parameters, the hypothesis space, the plane (the post before): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- loss: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- mean: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- SSE of a clustering, centroid: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- outlier: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- standard deviation and variance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- activation functions of a neural network: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- slope of the cost curve, which way to move, minima: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- closed form solution: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- gradient descent, the half in the cost at work: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/

## The problem. Figure `which`
- linear regression: a number predicted by a line, $h_\theta(x) = \theta_0 + \theta_1 x$. $\theta_0$ intercept, $\theta_1$ slope (link: post before)
- each pair of values = a different line. training must choose one. needs one number: how far a line's predictions are from the true values
- that number = the **cost**, the loss of an earlier post (link). formula that computes it = the **cost function**. training looks for the line with the lowest cost
- data: six meals at a restaurant. bill = $x$, tip = $y$, dollars. (34, 5), (108, 17), (64, 11), (88, 8), (99, 14), (51, 5). mean bill 74, mean tip 10
- `which`: six dots, line A solid, line B dashed and steeper. reader guesses first: A or B?
- A nearer to four dots (meals 1, 3, 4, 5), B nearer to two (meals 2, 6). the eye cannot settle it
- A and B here: lines for the tips. not the lines A to D drawn for the houses in the post before
- cost easiest to build on the tips alone, no bill. then used unchanged on A and B

## Residuals. Figure `residuals`
- no bill: only the tips 5, 17, 11, 8, 14, 5. one guess for every meal: the mean (link), $60 / 6 = 10$ dollars
- as a hypothesis: flat line, $h_\theta(x) = \theta_0$, $\theta_0 = 10$, no slope
- mean = the best flat line: of all flat lines, lowest sum of squared errors, the score built below. check by numbers: flat line at 8 gives 144, at 9 gives 126, at 10 gives 120, at 11 gives 126
- **residual** = true value minus predicted value, $y - \hat{y}$, one per row. $y$ = tip actually left. $\hat{y}$ ("y hat") = the line's prediction
- meal 2: $17 - 10 = +7$. meal 1: $5 - 10 = -5$. all six: $-5, 7, 1, -2, 4, -5$
- positive: line predicted too little. negative: too much
- residuals also called errors
- `residuals`: each tip against the flat line at 10, gap drawn as a line with end ticks, size beside it. in all these figures a line with end ticks = a distance

## Why the residuals cannot simply be added
- six numbers, a score needs one. can they just be added up?
- on its own line: $-5 + 7 + 1 - 2 + 4 - 5 = 0$. would call the line perfect. it misses meal 2 by 7 dollars
- positives add to 12, negatives to $-12$: they cancel
- flat line at the mean: always cancel, any data. $\bar{y}$ ("y bar") = mean of the $n$ values, $\sum$ = add over all rows. $\sum (y^{(i)} - \bar{y}) = \sum y^{(i)} - n\bar{y}$ (own line). mean defined so that $n\bar{y} = \sum y^{(i)}$. difference 0
- other lines cancel too: every line through the point of the two means, here (74, 10), whatever its slope. such as a line far too high on one side and far too low on the other
- a plain sum lets misses in opposite directions hide each other

## Squaring: the sum of squared errors. Figure `squares`
- square each residual, then add. sign gone: $(-5)^2 = 25$, $7^2 = 49$. a miss in either direction adds to the total
- **sum of squared errors (SSE)**, on its own line: $\text{SSE} = \sum_{i=1}^{n} ( y^{(i)} - \hat{y}^{(i)} )^2$. $i$ counts the $n$ rows
- flat line at the mean: $25 + 49 + 1 + 4 + 16 + 25 = 120$
- order matters: square first, add after. add first, square after: $0^2 = 0$, the old fault back
- `squares`: top, residuals as bars, add to 0. bottom, a square built on each, area = residual squared, no area negative, add to 120
- same score as for clusters (link): there distance from a row to its cluster's centroid, here distance from a row to the line
- why squares, not the absolute value $|y - \hat{y}|$, which removes signs too? two reasons for the usual choice
  - square grows faster than the miss: one miss of 4 costs 16, two misses of 2 cost 8. absolute values: 4 and 4, no difference. so large misses punished most
  - $u^2$ = smooth curve. $|u|$ = sharp corner at 0, no slope there. lowest point of a sum of squares easier to find with calculus
- price of squares: one outlier (link) can pull the line a long way towards itself

## The cost function J and its 1/2n
- on its own line: $J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} ( h_\theta(x^{(i)}) - y^{(i)} )^2$ = SSE divided by $2n$
- $x^{(i)}$ = input of row $i$. $h_\theta(x^{(i)})$ = prediction for that row = $\hat{y}^{(i)}$. $\theta$ = all parameters together, here $\theta_0$ and $\theta_1$. $J(\theta)$ read "J of theta"
- sign, to say once: here prediction minus actual, the other way round from a residual. week 4 calls this the gap and keeps this order. $5 - 10 = -5$ and $10 - 5 = 5$, both square to 25. square the same, cost the same
- flat line at the mean: $J = 120 / (2 \times 6) = 120 / 12 = 10$
- cost never negative. 0 only when every row lies exactly on the line
- two features: line becomes a flat plane, residual = vertical gap from point to plane, $J$ computed the same way
- by hand, for any line, five steps: prediction of every row, residual of every row, square each, add (SSE), divide by $2n$ (twice the number of rows). usual slips: dividing by $n$ only, adding before squaring, a minus sign kept after squaring
- why $1/n$: average in place of a total = cost per row. SSE$/n$ = **mean squared error (MSE)**. tips: $120 / 6 = 20$. a sum grows with every row that is missed, so 1,000 rows would usually look worse than 10. without the average, costs on different numbers of rows cannot be compared
- why $1/2$: convenience for later. lowest point found with the derivative = rate at which $J$ changes as a parameter changes. derivative of a square brings down a 2: $\frac{d}{du}u^2 = 2u$. the half cancels it, no stray 2 in the formulas of week 4 (link: gradient descent)
- does the half change which line wins? no. every cost halved, like every price in a shop halved: the cheapest item stays the cheapest. same data: SSE, MSE and $J$ all pick the same best line. $J$ = half the MSE
- some books and programs leave the half out: then a cost is twice as large, best line the same
- is the cost a variance? close. **variance** of a column = standard deviation squared, $\sigma^2$ (link) = average squared distance from its mean, dividing by $n$ here (sample variance divides by $n - 1$)
  - MSE of the flat line at the mean = exactly that. variance of the tips 20, $J = 10$ = half of it
  - any other line: same average, measured from the line in place of the mean = spread of the dots round the line
  - many machine learning methods come down to a few quantities already met: distance, variance, standard deviation, correlation

## An aside: the cost function and activation functions
- question: is the cost function the same thing as the functions inside a neural network? no
- neural network = model of many layers of simple connected units. activation function (link) = part of the model, shapes the output of a unit before it is passed on
- cost function = outside the model, scores its predictions against the true values
- what carries over: a neural network too is trained by choosing weights that make a cost as small as possible. different model in place of $h_\theta(x)$, often a different cost

## A full example with a feature: bill and tip. Figure `bill`
- line A: $\hat{y} = 0.1462x - 0.8188$. $\theta_1 = 0.1462$, about 15 cents of tip per dollar of bill. $\theta_0 = -0.8188$
- meal 1, bill 34: $0.1462 \times 34 - 0.8188 = 4.15$. residual $5 - 4.15 = 0.85$. squared 0.72
- `bill`: line A for all six meals, a table. predicted 4.15, 14.97, 8.54, 12.05, 13.66, 6.64. residuals 0.85, 2.03, 2.46, $-4.05$, 0.34, $-1.64$. squares 0.72, 4.12, 6.05, 16.40, 0.12, 2.69, sum 30.10. $J = 30.10 / 12 = 2.51$
- residuals add to 0 before rounding: line A goes through (74, 10). a plain sum scores A and the flat line the same
- one meal gives more than half of the SSE: meal 4, 16.40 of 30.10
- unrounded predictions: SSE 30.07, $J$ still 2.51
- 2.51 against 10 for the flat line at the mean: the bill cuts the cost to a quarter
- line B: $\hat{y} = 0.2x - 5$. reader works it out first. predictions 1.8, 16.6, 7.8, 12.6, 14.8, 5.2. residuals 3.2, 0.4, 3.2, $-4.6$, $-0.8$, $-0.2$. squares 10.24, 0.16, 10.24, 21.16, 0.64, 0.04. SSE 42.48. $J = 42.48 / 12 = 3.54$
- A costs less than B: A fits better. answer to the opening guess
- line A = the lowest-cost line for these six meals, its two numbers rounded to four decimal places. how they are found: week 4

## J as a curve: one line, one point. Figure `panels`, demo `slope`
- $h_\theta(x)$ and $J(\theta)$ = functions of different things. $h$: $\theta$ fixed, input $x$, output a prediction. $J$: data fixed, input the parameters, output one cost
- so every line = one point on a graph of $J$ against $\theta$
- software comparison: $J$ = a benchmark. same fixed training rows, one configuration $\theta$ per run, one number reported
- on paper: only one parameter can vary. three rows (1, 1), (2, 2), (3, 3). all on a line with $y = 0$ at $x = 0$, and $\theta_0$ = value of $y$ at $x = 0$. so $\theta_0$ held at 0. every line through the origin, $h_\theta(x) = \theta_1 x$
- $n = 3$: factor $1 / (2 \times 3) = 1/6$
- `panels`: three rows, slopes 1, 0.5, 0. left the line, right its cost as a filled point, earlier points stay hollow. last row: dashed U through the costs of every slope. reader works out slope 0 before looking at the last row
- slope 1: predictions 1, 2, 3, all differences 0, $J = 0$
- slope 0.5: predictions 0.5, 1, 1.5. $J(0.5) = \frac{1}{6}[(0.5 - 1)^2 + (1 - 2)^2 + (1.5 - 3)^2] = \frac{1}{6}(0.25 + 1 + 2.25) = 3.5/6$, about 0.58 (break over lines)
- slope 0: predictions 0, 0, 0. $J = (1 + 4 + 9)/6 = 14/6$, about 2.33
- whole curve: prediction $\theta_1 x$, true value $x$, difference $(\theta_1 - 1)x$. $J(\theta_1) = \frac{1}{6}(\theta_1 - 1)^2 (1 + 4 + 9) = \frac{7}{3}(\theta_1 - 1)^2$ (own lines)
- = parabola, a U, lowest at $\theta_1 = 1$, symmetric about it. slope 1.5 costs 0.58, same as 0.5
- demo `slope`: same three rows. left line with its residuals, right a dot on the $J$ graph for each slope tried. drag along the track, or "less" and "more". slopes $-0.5$ to 2.5. starts at 0.5. "clear" removes the dots
- to ask before the demo: cost at slope 2? after: 2.33, same as slope 0. too steep by 1 misses as much as too flat by 1

## The lowest point is the best line. Figure `bowl`
- goal of training, own line: $\min_{\theta_0, \theta_1} J(\theta_0, \theta_1)$. read "the smallest value of J over all choices of theta nought and theta one". parameters that reach it = the best fit line
- lowest wanted, never highest: cost measures how wrong a line is
- **least squares** = fitting by making the sum of squared errors as small as possible
- three-row example: $\theta_1 = 1$, $J = 0$. real data: lowest cost almost always above 0, real points rarely all on one line
- four parts, a table of two columns:
  - hypothesis: $h_\theta(x) = \theta_0 + \theta_1 x$, the line
  - parameters: $\theta_0$, $\theta_1$, learned in training
  - cost function: $J(\theta_0, \theta_1)$, SSE divided by $2n$
  - goal: the $\theta_0$ and $\theta_1$ with the lowest $J$
- **convex** function: the straight segment between any two points of its graph lies on or above the graph. graph = one bowl, no other dips
- so on a convex curve, a point where every small step leads uphill = the lowest point of all = the **global minimum**
- not convex: can have a higher dip = **local minimum**. a search that stops once every small step leads uphill can get stuck there
- `bowl`: left, convex, one lowest point. right, not convex, lowest point and a higher dip
- cost of linear regression with squared errors: convex, for any data and any number of features. both $\theta_0$ and $\theta_1$ free: a bowl-shaped surface over the plane of $(\theta_0, \theta_1)$, no higher dips
- exactly one lowest point, so one best line, when the $x$ values are not all the same. all the same $x$ (every bill 50 dollars): many lines tie for the lowest cost

## What comes next
- two methods for the lowest point of $J$: **closed form solution** (link), a formula. **gradient descent** (link), small steps downhill
- for a line both find the same $\theta_0$, $\theta_1$ when there is one best line. gradient descent to as many decimal places as wanted, with a suitable step size
- week 4 also: sign of the slope of $J$, positive or negative, tells which way to move a parameter (link: finding the lowest point)

## Symbols (table, two columns)
- $y^{(i)}$: "y i", true value in row $i$
- $\hat{y}^{(i)}$: "y hat i", prediction for row $i$, same as $h_\theta(x^{(i)})$
- $\bar{y}$: "y bar", mean of the true values
- $n$: "n", number of rows
- $\sum$: "sum", add over all rows
- SSE: "S S E", sum of squared errors
- MSE: "M S E", mean squared error, SSE divided by $n$
- $J(\theta)$: "J of theta", cost, SSE divided by $2n$
- $\min$: "min", the smallest value over all choices

## To remember
- residual = true minus predicted, $y - \hat{y}$, one per row
- not simply added: opposite misses cancel. around the mean always 0
- SSE: square each, then add. $J = \text{SSE} / 2n$ = half the MSE. $1/n$: cost per row. $1/2$: cancels a 2 in later calculus. neither changes which line is best
- $J$ = function of the parameters, data fixed. each line = one point on its graph
- linear regression: $J$ convex, one bowl, no higher dips. lowest point = best fit line

## Test yourself
1. line $\hat{y} = 2 + x$, rows (1, 4), (2, 3), (3, 6). residuals, SSE, $J$? -> predictions 3, 4, 5. residuals 1, $-1$, 1. SSE 3. $J = 3 / (2 \times 3) = 0.5$
2. residuals 3, $-3$, 3, $-3$. sum? SSE? what does the plain sum hide? -> 0. $9 \times 4 = 36$. a miss of 3 on every row
3. SSE 48 on 8 rows. MSE and $J$? every row copied once, 16 rows, same line: which of SSE, MSE, $J$ change? -> MSE 6, $J = 48/16 = 3$. SSE doubles to 96. MSE and $J$ stay, averages per row
4. draw from memory the $J$ curve for (1, 1), (2, 2), (3, 3), $\theta_0 = 0$. mark slopes 0, 0.5, 1, 1.5 with costs -> U, bottom at slope 1. 2.33, 0.58, 0, 0.58. $J = \frac{7}{3}(\theta_1 - 1)^2$
5. SSE scored clusters in (link: unsupervised learning). what plays the part of the line there? -> the centroid of each cluster: squared distance from each row to its centroid
6. model with many parameters, $J = 0$ on its training rows. a good model? -> not shown. can fit training rows exactly and be wrong on new rows, overfitting (link). cost on rows kept out of training shows how good it is
7. rows (0, 2), (1, 3), (2, 4), (4, 10). line P: $\hat{y} = 1 + 2x$. line Q: $\hat{y} = 3 + x$. sum of residuals and $J$ of each? which fits better, and what would the plain sum have said? -> P: predictions 1, 3, 5, 9, residuals 1, 0, $-1$, 1, sum 1, SSE 3, $J = 3/8 = 0.375$. Q: predictions 3, 4, 5, 7, residuals $-1, -1, -1, 3$, sum 0, SSE 12, $J = 12/8 = 1.5$. P fits better. the plain sum would have picked Q, its sum is 0
