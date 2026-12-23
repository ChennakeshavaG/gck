# Facts for "Finding the lowest point: slope, minima and the cost surface"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- cost $J(\theta)$, the half and the $1/n$, convex, global and local minimum: first explained: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- line, slope as rise over run, intercept, $\hat{y}$, independent and dependent variable: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- the same five deliveries, line scored in minutes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- the derivative in full, from chord to tangent, with its rules: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- method 1, a formula: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- method 2, step by step, how far to move each time: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- telling a maximum from a minimum with second derivatives, several variables: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/
- one slope per parameter (partial derivative), long narrow rings and why scaling helps: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/

## What problem this solves
- training a linear regression = finding the parameters with the lowest cost $J(\theta)$. $J$: one number, how far the line's predictions are from the true values (half the mean squared gap)
- data fixed, so $J$ depends on the parameters only
- cost against one parameter: a convex curve, a single U. best line at the bottom
- how to find the bottom from where one stands? the slope of the curve there can be measured. its sign says on which side the bottom lies
- gradient descent is built on exactly this

## The example: five deliveries. Figure `lines`
- $x$ distance in km, $y$ time in minutes: (1, 4), (2, 3), (3, 7), (4, 11), (5, 10)
- mean distance 3, mean time 7
- a line has two parameters, intercept $\theta_0$ and slope $\theta_1$. to draw $J$ against one of them, the other has to be tied down
- here: only lines through $(3, 7)$, the two means. then the slope alone decides the line: $\hat{y} = 7 + \theta_1 (x - 3)$. intercept $\theta_0 = 7 - 3\theta_1$
- fair choice: the best line of all passes through the point of means (true for every least squares line with an intercept)
- slope 0: flat line at 7 minutes

| km | min | line | square |
| --- | --- | --- | --- |
| 1 | 4 | 7 | 9 |
| 2 | 3 | 7 | 16 |
| 3 | 7 | 7 | 0 |
| 4 | 11 | 7 | 16 |
| 5 | 10 | 7 | 9 |

- squares add to 50. $n = 5$ rows. $J = 50 / (2 \times 5) = 5$
- slope 2: squares 1, 4, 0, 4, 1, sum 10, $J = 10/10 = 1$
- slope 4: squares 25, 0, 0, 0, 25, sum 50, $J = 5$ again
- any slope: gap at a row is $(y - 7) - \theta_1 (x - 3)$
- the $y - 7$: $-3, -4, 0, 4, 3$. the $x - 3$: $-2, -1, 0, 1, 2$
- squares of the first add to 50. products (first times second) add to 20. squares of the second add to 10
- expand the square of each gap and add: $50 - 2 \times 20\,\theta_1 + 10\,\theta_1^2$
- divide by $2n = 10$: $5 - 4\theta_1 + \theta_1^2$, the same as

$$
J(\theta_1) = (\theta_1 - 2)^2 + 1
$$

- lowest cost 1, at $\theta_1 = 2$: a square is never below 0, and is 0 only there
- above zero because the five dots do not lie on one line
- `lines`: top, the dots and the lines of slope 0, 2, 4 through (3, 7). bottom, the cost of each line as one point. they lie on a U, lowest at slope 2
- trap: two different slopes from here on. $\theta_1$, slope of a line through the deliveries: a position on the horizontal axis of the cost curve. slope of the cost curve: how steeply $J$ rises or falls there. say it before the next part

## The slope of a curve at a point. Figure `tangent`
- straight line: slope = rise over run, how far up for each unit across. climbs 2 for 1 across: slope 2. falling line: negative (reminder, link)
- a curve is steeper in some places than others: a slope at each point
- **tangent** at a point: the straight line that touches the curve there and runs in the direction the curve has at that point. slope of the curve there = slope of its tangent
- **derivative**: the function that gives this slope at every point. rate at which the output changes for a unit change in the input. $dy/dx$ for $y$ against $x$. here $dJ/d\theta_1$. link for the full story
- finding it here: derivative of $u^2$ with respect to $u$ is $2u$. $u = \theta_1 - 2$ grows one for one with $\theta_1$, so no extra factor. a constant ($+1$) lifts the curve without tilting it, adds 0

$$
\frac{dJ}{d\theta_1} = 2(\theta_1 - 2)
$$

| $\theta_1$ | $J$ | slope of $J$ |
| --- | --- | --- |
| 1 | 2 | $-2$ |
| 2 | 1 | 0 |
| 3 | 2 | $+2$ |
| 4 | 5 | $+4$ |

- check at $\theta_1 = 3$ from the curve itself. 3 to 3.1: $J$ from 2 to 2.21, rise 0.21 over run 0.1, ratio 2.1. 3 to 3.01: ratio 2.01. shrinking run: the ratio settles at 2. that limit is what the derivative means
- `tangent`: the cost curve with its tangents at 1 (falling, $-2$), 2 (flat, 0), 3 (rising, $+2$, with a triangle: run 1, rise 2)
- the two axes of that figure have different scales: read the slope from the numbers, not from the drawn angle

## Slope as the tan of an angle. Figure `angle`
- run and rise: the two short sides of a right triangle. tan of the angle at its base = rise / run
- so slope of a tangent line = tan of the angle it makes with the horizontal axis, angle measured anticlockwise. condition: both axes drawn to the same scale

| angle | slope |
| --- | --- |
| 0° | 0 |
| 30° | about 0.58 |
| 45° | 1 |
| 60° | about 1.73 |
| 90° | no value |
| 120° | about $-1.73$ |
| 135° | $-1$ |
| 150° | about $-0.58$ |
| 180° | 0 |

- between 0 and 90: leans right, positive. 45: rise equals run, so 1
- at 90: vertical, run zero, division by zero, no value. tan grows without limit as the angle nears 90 from below
- between 90 and 180: leans left, negative. just past 90 a very large negative number (at 91 degrees about $-57$), then climbs back to $-1$ at 135 and 0 at 180
- 0 and 180: flat
- the fitted line's own slope $\theta_1$ obeys the same rule: tan of the angle that line makes with the $x$ axis (same scale on both axes). $\theta_1$ is the tan, not the angle
- `angle`: nine lines from one point, each with its angle and slope

## Maxima and minima. Figure `extrema`
- **maximum**: a point higher than the points beside it, a hilltop. **minimum**: a point lower than the points beside it, a valley bottom
- on a smooth curve, away from the ends of its range: at both the tangent is parallel to the horizontal axis, slope $\tan 0^\circ = 0$
- condition matters: $|u|$ has a minimum at a sharp corner, where there is no single tangent and no slope. squared errors give a smooth curve, so no such corner
- slope zero alone does not say which of the two, or whether it is either: $u^3$ is flat at 0 and rises on both sides
- the slope on either side decides, left to right:
  - minimum: negative, zero, positive. falls into the valley, rises out
  - maximum: positive, zero, negative
- deeper: a test from the point alone, with second derivatives (link, maths post)
- `extrema`: two hilltops, a valley between, flat tangents at all three, slope signs on both sides of the minimum

### What are the minimum and the maximum for?
- the minimum of the cost: the parameters there give the line closest to the data, in the sense of the smallest mean squared gap. predicted minus actual as small as possible overall
- a maximum is never a target. on a curve with several valleys the maxima are the hills between them
- linear regression's cost has no maximum at all: a line can always be tilted further from the dots

## The rule: which way to move. Figure `rule`, then demo `move`
- question to the reader first, before the figure: the line's slope is 3, the cost curve's slope there is $+2$. should $\theta_1$ go up or down? answer: down, towards 2

| Slope of J | The curve | Move |
| --- | --- | --- |
| positive | rises to the right | left: lower $\theta_1$ |
| negative | falls to the right | right: raise $\theta_1$ |
| zero | is flat | stay |

- always against the sign of the slope
- uses only what can be measured at the current point, no knowledge of the rest of the curve
- what it promises: the direction in which the cost falls from here. on a convex curve that is also the side of the lowest point. on other curves only the way down into the nearest valley on that side
- a move that is too long can jump over the bottom. how far to move: gradient descent post (link)
- "stay" at zero: on a convex curve the bottom is reached. elsewhere a flat point can be a hilltop too
- `rule`: at 1 the slope is $-2$, arrow right. at 3 it is $+2$, arrow left. both arrows towards 2
- demo `move`: drag along the track, or tap "less" and "more" (steps of 0.1), to move $\theta_1$ from $-1$ to 5. starts at 4. shows the tangent, $J$, the slope of $J$, an arrow towards the lowest point. to watch: what the slope of $J$ does near the bottom
- seen in it: slope $+4$ at $\theta_1 = 4$, shrinks to 0 at 2, sign flips as soon as the point passes 2
- on this curve the size of the slope also says how far the bottom is: distance = half the slope's size. true for this parabola, not for curves in general

## Local and global minima, and why the start matters. Figure `valleys`
- **global minimum**: lowest point of the whole curve. **local minimum**, as used here: bottom of a valley that is higher than the global one (reminder, link)
- a curve can have many minima, only one lowest value
- the rule moves downhill, in small enough steps, and stops where the slope is zero: ends at the bottom of the valley it started in
- `valleys`: top, convex curve, two starts, both end at the same point. bottom, three valleys: start 1 ends in a local minimum, start 2 in the global minimum
- start 1: nothing measured at its end point shows that a lower valley exists, since the slope is zero at the bottom of every valley
- so on such a curve one run cannot show the global minimum. trial and error: several starting values, follow each down, keep the lowest end point. three starts give three end points (some may coincide), and the best of them may still be a local minimum
- knowing the problem well helps to pick starting values already close
- a start close to the minimum: few steps. far away: many
- where such curves come from: models other than a straight line fitted with squared errors. even with the sizes of the errors, $|y - \hat{y}|$, in place of their squares, a straight line's cost is convex

### Why search at all?
- the parameters are not in the data. given: $x$, the independent variable, and $y$, the dependent variable, in regression a number and not a class label (link)
- parameters have to be estimated from those
- textbook names, same thing: parameters, regression coefficients, weights

## Two parameters: the bowl and its contour lines. Figure `bowl`
- intercept $\theta_0$ free as well: each line is a point on a floor, $\theta_0$ along one side, $\theta_1$ along the other
- question readers ask: what is the third axis? the cost, the error of the line, drawn as a height above that point. so the lowest point = the line with the least error, which is why the minimum is wanted
- all the heights together: the **cost surface**. for linear regression with squared errors: a bowl
- lowest point here: $\theta_0 = 1$, $\theta_1 = 2$, the line $\hat{y} = 1 + 2x$, $J = 1$
- **contour line**: joins the points of the surface with the same height
- slicing this bowl level at a height above its lowest point: an ellipse. from above: rings, one inside the other. like the height lines on a walking map
- larger ring, higher cost. lowest point inside the smallest ring
- rings drawn: $J = 2, 5, 10$

| line | $\theta_0$, $\theta_1$ | $J$ |
| --- | --- | --- |
| A: $4 + x$ | 4, 1 | 2 |
| flat: $7$ | 7, 0 | 5 |
| B: $5x - 8$ | $-8$, 5 | 10 |

- start B: five times the cost of start A, and much further to go
- a start on a small ring is usually the better one. usually: on long narrow rings a low-cost start can still need many steps (link, the full algorithm post)
- gradient descent walks from the start inwards, across the rings, to the centre
- the centre is where the cost is lowest, not where the parameters are 0
- cutting the bowl straight down gives a U. dashed line in the figure: the lines through $(3, 7)$. cost along it: $(\theta_1 - 2)^2 + 1$, the curve from the start of the post. both A and B lie on it
- `bowl`: top, the bowl with cost as height. bottom, the same from above, with A, B and the lowest point on both
- two parameters are the most that can be drawn as a surface. $d$ features: $d + 1$ parameters, a bowl in more dimensions than a picture shows. same rule for each parameter, each with its own slope (link)

## Why a convex cost is good news
- convex: the straight segment between any two points of the graph lies on or above the graph (reminder, link)
- linear regression with squared errors: convex for any data and any number of features
- why: each row adds one squared gap. the gap is a weighted sum of the parameters plus a constant, and the square of that is convex. a sum of convex functions is convex. dividing by $2n$, a positive number, changes nothing
- so no valley higher than the lowest one: every start reaches the lowest cost, with small enough steps. the start decides how long it takes
- deeper: is there one best line? only when no feature can be worked out from the others and there are enough rows. for one feature: when the $x$ values are not all the same. otherwise the bottom is a flat trough, many parameter values share the lowest cost, and the start decides which of them is reached. link closed form post
- other models, in general: many hills and valleys. picture: standing on a hill, walk down to the nearest valley, from there look again for lower ground close by. the rule alone does not do the second part: it stops in the first valley

## What this is for on real data. Figure `rows`
- question behind it: where is the real problem in all this?
- a data set: $n$ rows, each with $d$ features and one value to predict
- ten students: hours studied, hours in the library, assignments solved, and a CGPA (grade average) on record. an eleventh: 7, 3, 9, no CGPA yet. predict it

| student | hours, library, solved | CGPA |
| --- | --- | --- |
| 1 | 6, 2, 8 | 7.5 |
| 2 | 3, 1, 4 | 5.0 |
| 3 | 9, 4, 10 | 8.8 |
| 11 | 7, 3, 9 | ? |

- made-up numbers. seven more rows not shown. so no fitted answer is given for student 11
- four numbers to a row: cannot be drawn as a flat scatter. the pattern can still be fitted, as a line to a scatter
- the fit, a weighted sum:

$$
\begin{aligned}
\hat{y} = \theta_0 &+ \theta_1 x_1 + \theta_2 x_2 \\
&+ \theta_3 x_3
\end{aligned}
$$

- $x_1, x_2, x_3$: the three features of a student. four $\theta$ values: $\theta_0$ the constant, the others the weights
- weights known: the eleventh CGPA is one calculation
- the right weights: the ones at the lowest point of $J$. two methods find it
  - closed form: set the slope of $J$ to zero for every parameter, solve with matrix calculations (link)
  - gradient descent: start from chosen weights, apply the rule again and again until the cost stops falling (link)
- `rows`: that table, features grouped as X, target as y, the unknown CGPA marked

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\theta_0$, $\theta_1$ | "theta nought", "theta one": intercept and slope of the line |
| $\hat{y}$ | "y hat": the prediction |
| $J(\theta)$ | "J of theta": the cost, half the mean squared gap |
| $dJ/d\theta_1$ | "d J by d theta one": the slope of the cost curve |
| $\tan$ | "tan": rise over run, from the angle |
| $n$, $d$ | number of rows, number of features |

## To remember
- slope of a curve at a point = slope of its tangent. the derivative gives it. = tan of the tangent's angle, on equal scales
- smooth curve: slope zero at a maximum and at a minimum. through a minimum, left to right: negative, zero, positive
- slope of $J$ positive: lower the parameter. negative: raise it
- local minimum: bottom of a higher valley. global: lowest of all. the start decides which one is reached, and how long it takes
- two parameters: a surface, seen from above as contour lines. larger ring, higher cost
- linear regression with squared errors: convex, no local minima, any start reaches the lowest cost with small enough steps

## Test yourself
1. deliveries, $J(\theta_1) = (\theta_1 - 2)^2 + 1$. slope of $J$ at $\theta_1 = 0.5$? which way to move? -> $2(0.5 - 2) = -3$. negative: raise $\theta_1$
2. another data set, $J(\theta_1) = 3(\theta_1 - 4)^2 + 2$, slope $6(\theta_1 - 4)$. where is the minimum, cost there, which way from $\theta_1 = 6$? -> slope zero at 4, cost 2. at 6 the slope is $+12$: move left, lower $\theta_1$
3. a tangent at 135 degrees to the horizontal axis (equal scales). slope? rising or falling? -> $\tan 135^\circ = -1$. falling
4. slope zero at a point, positive just to its left, negative just to its right. maximum or minimum? -> maximum: the curve rises up to it and falls after it
5. flat line at the mean of the five times, sum of squares 50. $J$, $\theta_0$, $\theta_1$, and which ring? -> $50/(2 \times 5) = 5$. $\theta_0 = 7$, $\theta_1 = 0$. ring of cost 5, the middle one
6. a model other than linear regression, searched twice from different starts, ends at costs 4.1 and 2.7, slope zero at both. what does that say about each end point? -> 4.1 is not the global minimum, since a lower point exists: a local one (if it is a valley bottom). 2.7 may be the global minimum or another local one: two runs cannot tell
7. draw from memory a contour map with three rings. mark the lowest point, a start with low cost, a start with high cost -> rings one inside the other, lowest point inside the smallest. low start on or inside the smallest ring, high start on the largest
